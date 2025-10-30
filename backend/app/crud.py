from sqlalchemy.orm import Session
from sqlalchemy import func
from . import models, schemas
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
import os

# Configuración para hashing de contraseñas
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Configuración para JWT
SECRET_KEY = "your-secret-key-here"  # En producción, usar variable de entorno
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# Funciones CRUD para usuarios administradores
def get_user(db: Session, user_id: int):
    return db.query(models.AdminUser).filter(models.AdminUser.id == user_id).first()

def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.AdminUser).offset(skip).limit(limit).all()

def get_user_by_username(db: Session, username: str):
    return db.query(models.AdminUser).filter(models.AdminUser.username == username).first()

def create_user(db: Session, user: schemas.UserLogin):
    hashed_password = get_password_hash(user.password)
    db_user = models.AdminUser(username=user.username, password_hash=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def authenticate_user(db: Session, username: str, password: str):
    user = get_user_by_username(db, username)
    if not user:
        return False
    if not verify_password(password, user.password_hash):
        return False
    return user

# Funciones CRUD para productos
def get_products(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Product).offset(skip).limit(limit).all()

def get_product(db: Session, product_id: int):
    return db.query(models.Product).filter(models.Product.id == product_id).first()

def create_product(db: Session, product: schemas.ProductCreate, user_id: int = 1):
    db_product = models.Product(**product.dict(), created_by_id=user_id)
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

def update_product(db: Session, product_id: int, product: schemas.ProductUpdate):
    db_product = get_product(db, product_id)
    if db_product:
        for key, value in product.dict(exclude_unset=True).items():
            setattr(db_product, key, value)
        db.commit()
        db.refresh(db_product)
    return db_product

def delete_product(db: Session, product_id: int):
    db_product = get_product(db, product_id)
    if db_product:
        db.delete(db_product)
        db.commit()
        return True
    return False

# Funciones CRUD para clientes
def get_customers(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Customer).offset(skip).limit(limit).all()

def get_customer(db: Session, customer_id: int):
    return db.query(models.Customer).filter(models.Customer.id == customer_id).first()

def create_customer(db: Session, customer: schemas.CustomerCreate, user_id: int = 1):
    db_customer = models.Customer(**customer.dict(), created_by_id=user_id)
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return db_customer

# Funciones CRUD para ventas
def get_sales(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Sale).offset(skip).limit(limit).all()

def create_sale(db: Session, sale: schemas.SaleCreate, user_id: int = 1):
    # Verificar stock disponible
    product = get_product(db, sale.product_id)
    if not product or product.stock < sale.quantity:
        raise ValueError("Stock insuficiente")

    # Actualizar stock
    product.stock -= sale.quantity

    # Crear venta
    db_sale = models.Sale(**sale.dict(), created_by_id=user_id)
    db.add(db_sale)

    # Actualizar deuda del cliente
    customer = get_customer(db, sale.customer_id)
    if customer:
        customer.debt += sale.total_amount

    db.commit()
    db.refresh(db_sale)
    return db_sale

# Funciones CRUD para pagos
def get_payments(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Payment).offset(skip).limit(limit).all()

def create_payment(db: Session, payment: schemas.PaymentCreate, user_id: int = 1):
    # Verificar que el cliente existe
    customer = get_customer(db, payment.customer_id)
    if not customer:
        raise ValueError("Cliente no encontrado")

    # Verificar que la deuda sea suficiente
    if customer.debt < payment.amount:
        raise ValueError("El monto del pago excede la deuda del cliente")

    # Crear pago
    db_payment = models.Payment(**payment.dict(), created_by_id=user_id)
    db.add(db_payment)

    # Actualizar deuda del cliente
    customer.debt -= payment.amount

    db.commit()
    db.refresh(db_payment)
    return db_payment

# Función para obtener resumen de deudas de clientes
def get_customer_debt_summary(db: Session):
    result = db.query(
        models.Customer.id,
        models.Customer.name,
        models.Customer.debt
    ).filter(models.Customer.debt > 0).all()

    return [{"customer_id": r.id, "customer_name": r.name, "total_debt": r.debt} for r in result]

# Función para calcular precio recomendado (compra + 30%)
def calculate_recommended_price(purchase_price: float):
    return purchase_price * 1.3
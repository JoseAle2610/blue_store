from pydantic import BaseModel
from typing import Optional
from datetime import datetime

# Esquemas para autenticación
class UserLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

# Esquemas para productos
class ProductBase(BaseModel):
    name: str
    purchase_price: float
    sale_price: float
    stock: int

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    purchase_price: Optional[float] = None
    sale_price: Optional[float] = None
    stock: Optional[int] = None

class Product(ProductBase):
    id: int
    created_by_id: int

    class Config:
        from_attributes = True

# Esquemas para clientes
class CustomerBase(BaseModel):
    name: str
    email: str
    phone: str
    debt: float = 0.0

class CustomerCreate(CustomerBase):
    pass

class CustomerUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    debt: Optional[float] = None

class Customer(CustomerBase):
    id: int
    created_by_id: int

    class Config:
        from_attributes = True

# Esquemas para compras
class PurchaseBase(BaseModel):
    product_id: int
    quantity: int
    supplier: str

class PurchaseCreate(PurchaseBase):
    pass

class Purchase(PurchaseBase):
    id: int
    purchase_date: datetime

    class Config:
        from_attributes = True

# Esquemas para ventas
class SaleBase(BaseModel):
    product_id: int
    customer_id: int
    quantity: int
    total_amount: float

class SaleCreate(SaleBase):
    pass

class Sale(SaleBase):
    id: int
    sale_date: datetime
    created_by_id: int

    class Config:
        from_attributes = True

# Esquemas para pagos
class PaymentBase(BaseModel):
    customer_id: int
    amount: float
    description: str

class PaymentCreate(PaymentBase):
    pass

class Payment(PaymentBase):
    id: int
    payment_date: datetime
    created_by_id: int

    class Config:
        from_attributes = True

# Esquemas para dashboard
class CustomerDebt(BaseModel):
    customer_id: int
    customer_name: str
    total_debt: float

class AdminUserBase(BaseModel):
    username: str
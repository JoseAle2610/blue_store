from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password_hash = Column(String)

    # Relaciones
    products = relationship("Product", back_populates="created_by")
    customers = relationship("Customer", back_populates="created_by")
    sales = relationship("Sale", back_populates="created_by")
    payments = relationship("Payment", back_populates="created_by")

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    purchase_price = Column(Float)
    sale_price = Column(Float)
    stock = Column(Integer, default=0)
    created_by_id = Column(Integer, ForeignKey("admin_users.id"))

    # Relaciones
    created_by = relationship("AdminUser", back_populates="products")
    purchases = relationship("Purchase", back_populates="product")
    sales = relationship("Sale", back_populates="product")

class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String)
    debt = Column(Float, default=0.0)
    created_by_id = Column(Integer, ForeignKey("admin_users.id"))

    # Relaciones
    created_by = relationship("AdminUser", back_populates="customers")
    sales = relationship("Sale", back_populates="customer")
    payments = relationship("Payment", back_populates="customer")

class Purchase(Base):
    __tablename__ = "purchases"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    quantity = Column(Integer)
    purchase_date = Column(DateTime(timezone=True), server_default=func.now())
    supplier = Column(String)

    # Relaciones
    product = relationship("Product", back_populates="purchases")

class Sale(Base):
    __tablename__ = "sales"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"))
    customer_id = Column(Integer, ForeignKey("customers.id"))
    quantity = Column(Integer)
    sale_date = Column(DateTime(timezone=True), server_default=func.now())
    total_amount = Column(Float)
    created_by_id = Column(Integer, ForeignKey("admin_users.id"))

    # Relaciones
    product = relationship("Product", back_populates="sales")
    customer = relationship("Customer", back_populates="sales")
    created_by = relationship("AdminUser", back_populates="sales")

class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"))
    amount = Column(Float)
    payment_date = Column(DateTime(timezone=True), server_default=func.now())
    description = Column(String)
    created_by_id = Column(Integer, ForeignKey("admin_users.id"))

    # Relaciones
    customer = relationship("Customer", back_populates="payments")
    created_by = relationship("AdminUser", back_populates="payments")
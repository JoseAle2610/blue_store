#!/usr/bin/env python3

from app.database import SessionLocal, engine
from app import models, crud, schemas
from sqlalchemy.orm import Session

def init_db():
    # Crear las tablas
    models.Base.metadata.create_all(bind=engine)

    # Crear una sesión de base de datos
    db: Session = SessionLocal()

    try:
        # Verificar si ya existe un usuario administrador
        admin_user = crud.get_user_by_username(db, "admin")
        if not admin_user:
            # Crear usuario administrador por defecto
            admin_data = {"username": "admin", "password": "admin123"}
            crud.create_user(db, schemas.UserLogin(**admin_data))
            print("Usuario administrador creado: admin / admin123")
        else:
            print("Usuario administrador ya existe")

    finally:
        db.close()

if __name__ == "__main__":
    init_db()
    print("Base de datos inicializada correctamente")
from jose import JWTError, jwt
from sqlalchemy.orm import Session
from . import models

SECRET_KEY = "your-secret-key-here"  # En producción, usar variable de entorno
ALGORITHM = "HS256"

def verify_token(token: str, db: Session):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: int = payload.get("id")
        if user_id is None:
            return None
        user = db.query(models.AdminUser).filter(models.AdminUser.id == user_id).first()
        return user
    except JWTError:
        return None
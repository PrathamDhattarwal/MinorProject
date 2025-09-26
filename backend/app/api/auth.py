from fastapi import APIRouter, HTTPException
from app.models.user import UserCreate, UserLogin
from app.services.user_service import create_user, authenticate_user, get_user_by_email
from datetime import datetime, timedelta
import jwt
from app.core.config import settings

router = APIRouter()

def create_access_token(data: dict, expires_delta: int = settings.JWT_EXPIRATION):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=expires_delta)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM)

@router.post("/register")
async def register(user: UserCreate):
    try:
        created = await create_user(user)
        return {"message": "User registered successfully", "user": created}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/login")
async def login(user: UserLogin):
    db_user = await authenticate_user(user.email, user.password)
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": str(db_user["_id"]), "role": db_user["role"]})
    return {"access_token": token, "token_type": "bearer"}

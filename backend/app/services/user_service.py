from app.database import get_db
from app.models.user_model import UserCreate
from passlib.hash import bcrypt
from datetime import datetime

async def create_user(user: UserCreate):
    db = get_db()
    existing = await db.users.find_one({"email": user.email})
    if existing:
        raise ValueError("User already exists")

    hashed_pw = bcrypt.hash(user.password)
    user_dict = {
        "name": user.name,
        "email": user.email,
        "password": hashed_pw,
        "role": user.role,
        "created_at": datetime.utcnow()
    }
    result = await db.users.insert_one(user_dict)
    return {**user_dict, "_id": str(result.inserted_id)}

async def get_user_by_email(email: str):
    db = get_db()
    return await db.users.find_one({"email": email})

async def authenticate_user(email: str, password: str):
    db = get_db()
    user = await db.users.find_one({"email": email})
    if not user or not bcrypt.verify(password, user["password"]):
        return None
    return user

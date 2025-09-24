from app.database import db
from app.models.user import UserCreate
from app.core.security import hash_password, verify_password
from bson import ObjectId
from datetime import datetime

# Convert Mongo document to dict with string ID
def user_helper(user) -> dict:
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "created_at": user["created_at"],
        "password_hash": user["password_hash"],  # internal use only
    }

# Create new user
async def create_user(user: UserCreate):
    existing = await db.users.find_one({"email": user.email})
    if existing:
        return None  # email already exists

    hashed = hash_password(user.password)
    new_user = {
        "name": user.name,
        "email": user.email,
        "password_hash": hashed,
        "role": user.role,
        "created_at": datetime.utcnow(),
    }
    result = await db.users.insert_one(new_user)
    created_user = await db.users.find_one({"_id": result.inserted_id})
    return user_helper(created_user)

# Fetch user by email
async def get_user_by_email(email: str):
    user = await db.users.find_one({"email": email})
    if user:
        return user_helper(user)
    return None

# Authenticate user
async def authenticate_user(email: str, password: str):
    user = await db.users.find_one({"email": email})
    if not user:
        return None
    if not verify_password(password, user["password_hash"]):
        return None
    return user_helper(user)

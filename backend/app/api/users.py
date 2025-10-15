from fastapi import APIRouter, HTTPException
from app.database import get_db
from app.models.user_model import UserOut
from bson import ObjectId

router = APIRouter()


@router.get("/{email}", response_model=UserOut)
async def get_user_by_email(email: str):
    """
    Fetch a user's details by email.
    """
    db = get_db()
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user["id"] = str(user["_id"])
    return user


@router.get("/id/{user_id}", response_model=UserOut)
async def get_user_by_id(user_id: str):
    """
    Fetch a user's details by ID.
    """
    db = get_db()
    user = await db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user["id"] = str(user["_id"])
    return user


@router.put("/{email}")
async def update_user_profile(email: str, data: dict):
    """
    Update a user's profile details by email.
    """
    db = get_db()
    result = await db.users.update_one({"email": email}, {"$set": data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "Profile updated successfully"}

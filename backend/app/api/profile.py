from fastapi import APIRouter, Form, UploadFile, File, HTTPException
from app.database import get_db
from datetime import datetime
import os
import shutil

router = APIRouter()
PROFILE_DIR = os.path.join("uploads", "profile_photos")
os.makedirs(PROFILE_DIR, exist_ok=True)


@router.get("/get")
async def get_profile(email: str):
    db = get_db()
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Ensure defaults for missing fields
    user.setdefault("profile", {})
    user.setdefault("resumes", [])
    user.setdefault("bookmarks", [])
    user["_id"] = str(user["_id"])
    return user


@router.post("/update")
async def update_profile(
    email: str = Form(...),
    address: str = Form(""),
    institution: str = Form(""),
    skills: str = Form(""),
    contact: str = Form(""),
    photo: UploadFile = File(None),
):
    db = get_db()
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    update_data = {
        "profile.address": address,
        "profile.institution": institution,
        "profile.contact": contact,
        "profile.skills": [s.strip() for s in skills.split(",") if s.strip()],
    }

    if photo:
        safe_name = f"{int(datetime.utcnow().timestamp())}_{photo.filename.replace(' ', '_')}"
        out_path = os.path.join(PROFILE_DIR, safe_name)
        with open(out_path, "wb") as f:
            shutil.copyfileobj(photo.file, f)
        update_data["profile.photo_url"] = f"/uploads/profile_photos/{safe_name}"

    await db.users.update_one({"email": email}, {"$set": update_data})
    return {"message": "Profile updated successfully"}

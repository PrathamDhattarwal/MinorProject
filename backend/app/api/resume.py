# app/api/resume.py
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Depends
from app.database import get_db
from app.services.ats_service import parse_resume_and_score
from datetime import datetime
import os
from bson import ObjectId
import shutil

router = APIRouter()
UPLOAD_DIR = os.path.join("uploads", "resumes")
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_resume(email: str = Form(...), description: str = Form(""), resume: UploadFile = File(...)):
    db = get_db()
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    safe_name = f"{int(datetime.utcnow().timestamp())}_{resume.filename.replace(' ', '_')}"
    out_path = os.path.join(UPLOAD_DIR, safe_name)

    with open(out_path, "wb") as f:
        shutil.copyfileobj(resume.file, f)

    resume_entry = {
        "filename": safe_name,
        "original_name": resume.filename,
        "upload_date": datetime.utcnow(),
        "description": description,
        "score": None,
        "ats_summary": None
    }

    await db.users.update_one({"email": email}, {"$push": {"resumes": resume_entry}})
    return {"message": "Resume uploaded", "resume": resume_entry}

@router.post("/update_description")
async def update_resume_description(email: str = Form(...), filename: str = Form(...), description: str = Form("")):
    db = get_db()
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    await db.users.update_one(
        {"email": email, "resumes.filename": filename},
        {"$set": {"resumes.$.description": description}}
    )
    return {"ok": True}

@router.post("/compare")
async def compare_resume(email: str = Form(...), resume_name: str = Form(...), job_id: str = Form(...)):
    db = get_db()
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    job = await db.jobs.find_one({"_id": ObjectId(job_id)})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    resume_path = os.path.join(UPLOAD_DIR, resume_name)
    if not os.path.exists(resume_path):
        raise HTTPException(status_code=404, detail="Resume file not found")

    job_skills = job.get("skills_required", [])
    ats = await parse_resume_and_score(resume_path, job_skills)

    # store summary in user's resume entry and last_match
    await db.users.update_one(
        {"email": email, "resumes.filename": resume_name},
        {"$set": {"resumes.$.score": ats["score"], "resumes.$.ats_summary": {"matched": ats["matched"], "missing": ats["missing"]}}}
    )

    await db.users.update_one(
        {"email": email},
        {"$set": {"last_match": {"job_id": str(job["_id"]), "score": ats["score"], "missing_skills": ats["missing"], "resume_used": resume_name}}}
    )

    return {"ats_score": ats["score"], "matched": ats["matched"], "missing_skills": ats["missing"]}

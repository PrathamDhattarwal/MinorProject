from fastapi import APIRouter, HTTPException
from app.database import get_db
import random

router = APIRouter()


@router.post("/bookmark")
async def bookmark_job(data: dict):
    db = get_db()
    email = data.get("email")
    job_id = data.get("job_id")
    title = data.get("title")

    if not all([email, job_id, title]):
        raise HTTPException(status_code=400, detail="Missing fields")

    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    bookmarks = user.get("bookmarks", [])
    if any(b["job_id"] == job_id for b in bookmarks):
        raise HTTPException(status_code=400, detail="Already bookmarked")

    bookmarks.append({"job_id": job_id, "title": title})
    await db.users.update_one({"email": email}, {"$set": {"bookmarks": bookmarks}})

    return {"message": "Bookmarked successfully", "bookmarks": bookmarks}


@router.get("/bookmarks")
async def get_bookmarks(email: str):
    db = get_db()
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"bookmarks": user.get("bookmarks", [])}


@router.post("/match")
async def match_resume_with_job(data: dict):
    """
    Simulated ATS resume-job matching.
    Creates a random score, finds missing skills, and updates user ATS summary.
    """
    db = get_db()
    email = data.get("email")
    resume_name = data.get("resume_name")
    job_id = data.get("job_id")

    if not all([email, resume_name, job_id]):
        raise HTTPException(status_code=400, detail="Missing required fields")

    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Simulate an ATS score and missing skills
    score = random.randint(65, 95)
    missing_skills = random.sample(
        ["Leadership", "Machine Learning", "React", "Communication", "SQL", "Docker", "Kubernetes"],
        3
    )

    # Find job title from bookmarks
    bookmarks = user.get("bookmarks", [])
    matched_job = next((b for b in bookmarks if b.get("job_id") == job_id), None)
    job_title = matched_job.get("title") if matched_job else "Unknown Job"

    summary_entry = {
        "resume_name": resume_name,
        "job_title": job_title,
        "score": score,
        "missing_skills": missing_skills,
        "description": f"Resume '{resume_name}' scored {score}% for '{job_title}'. Missing skills: {', '.join(missing_skills)}."
    }

    ats_summary = user.get("ats_summary", [])
    ats_summary.append(summary_entry)

    await db.users.update_one(
        {"email": email},
        {"$set": {"ats_summary": ats_summary}}
    )

    return {"message": "Job match completed", "result": summary_entry}

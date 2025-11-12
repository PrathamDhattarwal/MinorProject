from fastapi import APIRouter, HTTPException
from app.database import get_db
from bson import ObjectId
import random, json, os

router = APIRouter(tags=["Jobs"])

JOBS_FILE_PATH = os.path.join(os.path.dirname(__file__), "../data/jobs_data.json")


# -----------------------------
# Helper: Serialize Mongo ObjectIds
# -----------------------------
def serialize_doc(doc):
    if isinstance(doc, list):
        return [serialize_doc(item) for item in doc]
    if isinstance(doc, dict):
        return {k: serialize_doc(v) for k, v in doc.items()}
    if isinstance(doc, ObjectId):
        return str(doc)
    return doc


# -----------------------------
# 1. Get All Jobs
# -----------------------------
@router.get("/all")
async def get_all_jobs():
    db = get_db()
    jobs_cursor = db.jobs.find()
    jobs = await jobs_cursor.to_list(100)

    # If no jobs exist, seed from JSON file
    if not jobs:
        if not os.path.exists(JOBS_FILE_PATH):
            raise HTTPException(status_code=500, detail="Jobs data file missing")
        with open(JOBS_FILE_PATH, "r") as f:
            data = json.load(f)
        await db.jobs.insert_many(data)
        jobs = data

    return serialize_doc(jobs)


# -----------------------------
# 2. Bookmark a Job
# -----------------------------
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

    bookmarks.append({
        "job_id": job_id,
        "title": title,
        "company": data.get("company", ""),
        "description": data.get("description", "")
    })

    await db.users.update_one({"email": email}, {"$set": {"bookmarks": bookmarks}})
    return {"message": "Bookmarked successfully", "bookmarks": bookmarks}


# -----------------------------
# 3. Get Bookmarks
# -----------------------------
@router.get("/bookmarks")
async def bookmark_job(data: dict):
    db = get_db()
    email = data.get("email")
    job_id = data.get("job_id") or data.get("_id") or data.get("title")
    title = data.get("title")

    if not all([email, job_id, title]):
        raise HTTPException(status_code=400, detail="Missing fields")

    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    bookmarks = user.get("bookmarks", [])
    if any(b.get("job_id") == job_id for b in bookmarks):
        raise HTTPException(status_code=400, detail="Already bookmarked")

    bookmarks.append({
        "job_id": job_id,
        "title": title,
        "company": data.get("company", ""),
        "description": data.get("description", "")
    })

    await db.users.update_one({"email": email}, {"$set": {"bookmarks": bookmarks}})
    return {"message": "Bookmarked successfully", "bookmarks": bookmarks}

@router.post("/unbookmark")
async def unbookmark_job(data: dict):
    db = get_db()
    email = data.get("email")
    job_id = data.get("job_id")

    if not all([email, job_id]):
        raise HTTPException(status_code=400, detail="Missing fields")

    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    bookmarks = user.get("bookmarks", [])
    updated_bookmarks = [b for b in bookmarks if b.get("job_id") != job_id]

    await db.users.update_one({"email": email}, {"$set": {"bookmarks": updated_bookmarks}})

    return {"message": "Bookmark removed", "bookmarks": updated_bookmarks}

# -----------------------------
# 4. Match Resume with Job
# -----------------------------
@router.post("/match")
async def match_resume_with_job(data: dict):
    db = get_db()
    email = data.get("email")
    resume_name = data.get("resume_name")
    job_id = data.get("job_id")

    if not all([email, resume_name, job_id]):
        raise HTTPException(status_code=400, detail="Missing required fields")

    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    score = random.randint(65, 95)
    missing_skills = random.sample(
        ["Leadership", "Machine Learning", "React", "Communication", "SQL", "Docker", "Kubernetes"], 3
    )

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

    await db.users.update_one({"email": email}, {"$set": {"ats_summary": ats_summary}})

    return {"message": "Job match completed", "result": summary_entry}

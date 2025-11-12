# app/api/institution.py

from fastapi import APIRouter, HTTPException, Body, File, UploadFile
from pydantic import BaseModel, EmailStr
from datetime import datetime
import app.database as database
import os

router = APIRouter(prefix="/institution", tags=["Institution"])

# ---------- MODELS ----------

class VerifyStudentRequest(BaseModel):
    student_email: EmailStr
    institution_email: EmailStr
    action: str  # "approve" or "reject"


class ForwardResumeRequest(BaseModel):
    student_email: EmailStr 
    recruiter_email: EmailStr
    job_id: str | None = None
    message: str | None = None


# ---------- ENDPOINTS ----------

@router.get("/dashboard")
async def get_institution_dashboard(email: str):
    """Dashboard summary for institution"""
    institution = await database._db.users.find_one({"email": email, "role": "institution"})
    if not institution:
        raise HTTPException(status_code=404, detail="Institution not found")

    total_students = await database._db.users.count_documents(
        {"institution_link.institution_email": email}
    )
    linked_students = await database._db.users.count_documents(
        {"institution_link.institution_email": email, "institution_link.status": "linked"}
    )
    pending_requests = await database._db.users.count_documents(
        {"institution_link.institution_email": email, "institution_link.status": "requested"}
    )
    forwarded_resumes = await database._db.applications.count_documents(
        {"institution_email": email}
    )

    # recent activity feed
    activities_cursor = database._db.applications.find({"institution_email": email}).sort("created_at", -1).limit(5)
    activities = [
        {
            "student_email": a["student_email"],
            "recruiter_email": a["recruiter_email"],
            "created_at": a["created_at"],
            "status": a.get("status", "forwarded")
        }
        async for a in activities_cursor
    ]

    return {
        "institution": institution["name"],
        "total_students": total_students,
        "linked_students": linked_students,
        "pending_requests": pending_requests,
        "forwarded_resumes": forwarded_resumes,
        "recent_activity": activities
    }


@router.get("/requests")
async def get_pending_requests(email: str):
    """Fetch all pending link requests"""
    cursor = database._db.users.find({
        "institution_link.institution_email": email,
        "institution_link.status": "requested"
    })
    requests = [
        {
            "name": u.get("name"),
            "email": u.get("email"),
            "skills": u.get("profile", {}).get("skills", []),
            "requested_at": u.get("institution_link", {}).get("requested_at")
        }
        async for u in cursor
    ]
    return {"count": len(requests), "requests": requests}


@router.get("/students")
async def get_verified_students(email: str):
    """Fetch all verified (linked) students"""
    cursor = database._db.users.find({
        "institution_link.institution_email": email,
        "institution_link.status": "linked"
    })
    students = [
        {
            "name": u.get("name"),
            "email": u.get("email"),
            "skills": u.get("profile", {}).get("skills", []),
            "linked_at": u.get("institution_link", {}).get("verified_at"),
            "resume_url": u.get("profile", {}).get("resume_url")
        }
        async for u in cursor
    ]
    return {"count": len(students), "students": students}


@router.post("/verify-student")
async def verify_student(data: VerifyStudentRequest):
    """Approve or reject student link requests"""
    student = await database._db.users.find_one({"email": data.student_email, "role": "candidate"})
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")

    status_value = "linked" if data.action == "approve" else "rejected"
    await database._db.users.update_one(
        {"email": data.student_email},
        {
            "$set": {
                "institution_link.status": status_value,
                "institution_link.verified_by": data.institution_email,
                "institution_link.verified_at": datetime.utcnow()
            }
        }
    )
    return {"message": f"Student {data.action} successfully"}


@router.post("/forward-resume")
async def forward_resume(data: ForwardResumeRequest):
    """Forward verified student resume to a recruiter"""
    student = await database._db.users.find_one({"email": data.student_email})
    recruiter = await database._db.users.find_one({"email": data.recruiter_email})
    if not student or not recruiter:
        raise HTTPException(status_code=404, detail="Student or recruiter not found")

    doc = {
        "student_email": data.student_email,
        "recruiter_email": data.recruiter_email,
        "job_id": data.job_id,
        "institution_email": student["institution_link"]["institution_email"],
        "message": data.message,
        "status": "forwarded",
        "created_at": datetime.utcnow()
    }
    await database._db.applications.insert_one(doc)
    return {"message": "Resume forwarded successfully"}


@router.get("/jobs")
async def get_recruiter_jobs():
    """List all recruiter-posted jobs"""
    cursor = database._db.jobs.find({})
    jobs = [
        {
            "title": j.get("title"),
            "company": j.get("company"),
            "location": j.get("location"),
            "recruiter_email": j.get("posted_by")
        }
        async for j in cursor
    ]
    return {"count": len(jobs), "jobs": jobs}


@router.get("/analytics")
async def get_institution_analytics(email: str):
    """Return basic skill distribution and placement rate"""
    cursor = database._db.users.find({
        "institution_link.institution_email": email,
        "institution_link.status": "linked"
    })

    skills_count = {}
    placed = 0
    total = 0

    async for user in cursor:
        total += 1
        for s in user.get("profile", {}).get("skills", []):
            skills_count[s] = skills_count.get(s, 0) + 1
        if "ats_summary" in user:
            placed += 1

    placement_rate = round((placed / total) * 100, 2) if total > 0 else 0

    return {"skills": skills_count, "placement_rate": placement_rate}

# ---------- PROFILE MANAGEMENT ----------

@router.get("/profile")
async def get_institution_profile(email: str):
    """Fetch institution profile details"""
    institution = await database._db.users.find_one({"email": email, "role": "institution"})
    if not institution:
        raise HTTPException(status_code=404, detail="Institution not found")

    profile = {
        "name": institution.get("name"),
        "user_name": institution.get("user_name", ""),
        "email": institution.get("email"),
        "description": institution.get("description", ""),
        "address": institution.get("address", ""),
        "contact": institution.get("contact", ""),
        "logo_url": institution.get("logo_url", ""),
        "created_at": institution.get("created_at"),
    }
    return profile

@router.post("/profile/update")
async def update_institution_profile(payload: dict):
    """Update institution profile fields"""
    # print("=== PROFILE UPDATE PAYLOAD ===")
    # print(payload)

    email = payload.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="Missing email")

    allowed_fields = ["name", "user_name", "description", "address", "contact", "logo_url"]
    update_data = {k: v for k, v in payload.items() if k in allowed_fields and v is not None}

    print("=== UPDATE DATA ===", update_data)

    if not update_data:
        raise HTTPException(status_code=400, detail="No valid fields to update")

    result = await database._db.users.update_one(
        {"email": email, "role": "institution"},
        {"$set": update_data}
    )
    print("=== UPDATE RESULT ===", result.modified_count)

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Institution not found")
    else:
        return {"message": "Profile updated successfully"}

    return {"message": "Profile updated successfully"}


UPLOAD_DIR = "uploads/institution_logos"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/profile/upload-logo")
async def upload_logo(email: str, file: UploadFile = File(...)):
    """Upload institution logo and save path in DB"""
    if not email:
        raise HTTPException(status_code=400, detail="Missing email")

    ext = os.path.splitext(file.filename)[1]
    filename = f"{email.replace('@', '_')}_logo{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)

    with open(filepath, "wb") as f:
        f.write(await file.read())

    logo_url = f"/uploads/institution_logos/{filename}"

    await database._db.users.update_one(
        {"email": email, "role": "institution"},
        {"$set": {"logo_url": logo_url}}
    )

    return {"logo_url": logo_url, "message": "Logo uploaded successfully"}
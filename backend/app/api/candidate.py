# app/api/candidate.py

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from datetime import datetime
import app.database as database

router = APIRouter(prefix="/candidate", tags=["Candidate"])

class LinkInstitutionRequest(BaseModel):
    candidate_email: EmailStr
    institution_email: EmailStr


@router.post("/link-institution")
async def link_institution(data: LinkInstitutionRequest):
    """Send a link request from candidate to institution"""

    candidate = await database._db.users.find_one({"email": data.candidate_email, "role": "candidate"})
    institution = await database._db.users.find_one({"email": data.institution_email, "role": "institution"})

    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    if not institution:
        raise HTTPException(status_code=404, detail="Institution not found")

    # Prevent duplicate requests
    existing_link = candidate.get("institution_link", {})
    if existing_link and existing_link.get("institution_email") == data.institution_email:
        status = existing_link.get("status")
        if status in ["requested", "linked"]:
            raise HTTPException(status_code=400, detail=f"Already {status} with this institution")

    # Save the new link request
    await database._db.users.update_one(
        {"email": data.candidate_email},
        {
            "$set": {
                "institution_link": {
                    "institution_email": data.institution_email,
                    "status": "requested",
                    "requested_at": datetime.utcnow(),
                }
            }
        },
    )

    return {"message": "Link request sent successfully"}

from app.database import get_db

async def match_candidate_to_jobs(candidate_email: str):
    db = get_db()
    user = await db.users.find_one({"email": candidate_email})
    if not user or "profile" not in user:
        return []

    candidate_skills = set(user["profile"].get("skills", []))
    jobs = await db.jobs.find().to_list(length=None)

    matches = []
    for job in jobs:
        job_skills = set(job.get("skills_required", []))
        overlap = len(candidate_skills.intersection(job_skills))
        total = len(job_skills)
        score = int((overlap / total) * 100) if total > 0 else 0
        matches.append({**job, "match_score": score})

    matches.sort(key=lambda x: x["match_score"], reverse=True)
    return matches

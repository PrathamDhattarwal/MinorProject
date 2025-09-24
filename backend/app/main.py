from fastapi import FastAPI
from app.api import auth
from app.database import init_db

app = FastAPI(title="HireSync API")

# Initialize database connection
@app.on_event("startup")
async def startup_db_client():
    await init_db()

# Include routes
app.include_router(auth.router, prefix="/auth", tags=["auth"])

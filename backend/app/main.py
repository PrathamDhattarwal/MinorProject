from fastapi import FastAPI
from app.api import auth
from app.database import init_db

app = FastAPI(title="HireSync API")

@app.on_event("startup")
async def startup_db_client():
    await init_db()

# Root route
@app.get("/")
async def root():
    return {"message": "HireSync API is running 🚀"}

# Include routes
app.include_router(auth.router, prefix="/auth", tags=["auth"])

from fastapi import APIRouter, HTTPException, Request
from app.models.user_model import UserCreate, UserLogin
from app.services.user_service import create_user, authenticate_user, get_user_by_email
from datetime import datetime, timedelta
import jwt
from app.core.config import settings

router = APIRouter()

# Helper: create JWT token
def create_access_token(data: dict, expires_delta: int = settings.JWT_EXPIRATION):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=expires_delta)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM)


# ✅ Register route
@router.post("/register")
async def register(user: UserCreate):
    try:
        created = await create_user(user)
        return {"message": "User registered successfully", "user": created}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


# ✅ Login route
@router.post("/login")
async def login(user: UserLogin):
    db_user = await authenticate_user(user.email, user.password)
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # --- ROLE VALIDATION FIX ---
    # Ensure that login role is included in request
    if not hasattr(user, "role") or not user.role:
        raise HTTPException(status_code=400, detail="Missing user role")

    # Check if role matches what’s stored in DB
    if db_user.get("role") != user.role:
        raise HTTPException(
            status_code=403,
            detail=f"This account is registered as a '{db_user.get('role')}', not a '{user.role}'."
        )

    token = create_access_token({
        "sub": db_user["email"],
        "role": db_user["role"]
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": db_user["role"],
        "email": db_user["email"],
        "name": db_user.get("name", "")
    }


# ✅ Current user route
@router.get("/me")
async def get_current_user(request: Request):
    auth_header = request.headers.get("authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")

    token = auth_header.split(" ")[1]

    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.JWT_ALGORITHM])
        email = payload.get("sub")
        role = payload.get("role")

        if not email:
            raise HTTPException(status_code=401, detail="Invalid token")

        user = await get_user_by_email(email)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        return {
            "id": str(user["_id"]),
            "name": user["name"],
            "email": user["email"],
            "role": user["role"]
        }

    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

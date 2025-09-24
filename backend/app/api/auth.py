from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import OAuth2PasswordBearer
from app.models.user import UserCreate, UserLogin, UserOut
from app.services.user_service import create_user, authenticate_user, get_user_by_email
from app.core.security import create_access_token, decode_access_token

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

# Register new user
@router.post("/register", response_model=UserOut)
async def register(user: UserCreate):
    created = await create_user(user)
    if not created:
        raise HTTPException(status_code=400, detail="Email already registered")
    return created

# Login user
@router.post("/login")
async def login(user: UserLogin):
    auth_user = await authenticate_user(user.email, user.password)
    if not auth_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token({"sub": auth_user["id"], "role": auth_user["role"]})
    return {"access_token": token, "token_type": "bearer"}

# Get current user (example protected route)
@router.get("/me", response_model=UserOut)
async def read_users_me(token: str = Depends(oauth2_scheme)):
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    user = await get_user_by_email(payload.get("email"))
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

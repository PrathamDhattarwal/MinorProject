from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# Input schema for registration
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str  # candidate | employer | institution

# Input schema for login
class UserLogin(BaseModel):
    email: EmailStr
    password: str

# Output schema
class UserOut(BaseModel):
    id: str
    name: str
    email: EmailStr
    role: str
    created_at: datetime

    class Config:
        orm_mode = True

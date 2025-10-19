from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthCredentials
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.user import UserCreate, UserLogin, UserResponse
from utils.auth import get_password_hash, verify_password, create_access_token, decode_token
import os

router = APIRouter(prefix="/api/auth", tags=["authentication"])
security = HTTPBearer()

# Database dependency (will be set in server.py)
async def get_db():
    from server import db
    return db

@router.post("/register", response_model=dict)
async def register(user: UserCreate, database: AsyncIOMotorDatabase = Depends(get_db)):
    # Check if user exists
    existing_user = await database.users.find_one({"username": user.username})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already registered"
        )
    
    existing_email = await database.users.find_one({"email": user.email})
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create new user
    from datetime import datetime
    import uuid
    user_dict = {
        "id": str(uuid.uuid4()),
        "username": user.username,
        "email": user.email,
        "password_hash": get_password_hash(user.password),
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    await database.users.insert_one(user_dict)
    
    return {
        "success": True,
        "message": "User registered successfully",
        "user_id": user_dict["id"]
    }

@router.post("/login", response_model=dict)
async def login(user: UserLogin, database: AsyncIOMotorDatabase = Depends(get_db)):
    # Find user
    db_user = await database.users.find_one({"username": user.username})
    if not db_user or not verify_password(user.password, db_user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password"
        )
    
    # Create access token
    access_token = create_access_token(data={"sub": db_user["id"], "username": db_user["username"]})
    
    return {
        "success": True,
        "token": access_token,
        "user": {
            "id": db_user["id"],
            "username": db_user["username"]
        }
    }

async def get_current_user(credentials: HTTPAuthCredentials = Depends(security), database: AsyncIOMotorDatabase = Depends(get_db)):
    token = credentials.credentials
    payload = decode_token(token)
    
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials"
        )
    
    user_id = payload.get("sub")
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials"
        )
    
    user = await database.users.find_one({"id": user_id})
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found"
        )
    
    return user

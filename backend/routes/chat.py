from fastapi import APIRouter, HTTPException, Depends, Query
from motor.motor_asyncio import AsyncIOMotorDatabase
from routes.auth import get_current_user
from models.chat import SendMessageRequest
from datetime import datetime
import uuid

router = APIRouter(prefix="/api/chat", tags=["chat"])

async def get_db():
    from server import db
    return db

@router.get("/messages", response_model=dict)
async def get_messages(
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    messages = await database.chat_messages.find().sort("timestamp", -1).skip(offset).limit(limit).to_list(limit)
    messages.reverse()  # Show oldest first
    
    return {
        "messages": [
            {
                "id": msg["id"],
                "character_name": msg.get("character_name"),
                "message": msg["message"],
                "type": msg["type"],
                "timestamp": msg["timestamp"].strftime("%H:%M")
            }
            for msg in messages
        ]
    }

@router.post("/send", response_model=dict)
async def send_message(
    request: SendMessageRequest,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    # Verify character belongs to user
    character = await database.characters.find_one({"id": request.character_id, "user_id": current_user["id"]})
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    
    # Create message
    message_dict = {
        "id": str(uuid.uuid4()),
        "character_id": request.character_id,
        "character_name": character["name"],
        "message": request.message,
        "type": request.type,
        "timestamp": datetime.utcnow()
    }
    
    await database.chat_messages.insert_one(message_dict)
    
    return {
        "success": True,
        "message": message_dict
    }

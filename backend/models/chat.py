from pydantic import BaseModel, Field
from datetime import datetime
import uuid

class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    character_id: str
    character_name: str
    message: str
    type: str  # system, local, trade, combat, magic, info, error
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class SendMessageRequest(BaseModel):
    character_id: str
    message: str
    type: str = "local"

class ChatMessageResponse(BaseModel):
    id: str
    character_name: Optional[str] = None
    message: str
    type: str
    timestamp: str

from typing import Optional

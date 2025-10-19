from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class Position(BaseModel):
    x: int = 10
    y: int = 10
    map: str = "main"

class Character(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    name: str
    char_class: str = Field(alias="class")
    level: int = 8
    experience: int = 0
    hp: int
    max_hp: int
    mana: int
    max_mana: int
    soul: int = 100
    capacity: int = 450
    position: Position = Field(default_factory=Position)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "name": "Hero",
                "class": "knight",
                "level": 8,
                "hp": 185,
                "max_hp": 185
            }
        }

class CharacterCreate(BaseModel):
    name: str
    char_class: str = Field(alias="class")

    class Config:
        populate_by_name = True

class CharacterResponse(BaseModel):
    id: str
    name: str
    char_class: str = Field(alias="class")
    level: int
    experience: int
    hp: int
    max_hp: int
    mana: int
    max_mana: int
    soul: int
    capacity: int
    position: Position

    class Config:
        populate_by_name = True

class PositionUpdate(BaseModel):
    x: int
    y: int

class StatsUpdate(BaseModel):
    hp: Optional[int] = None
    mana: Optional[int] = None

from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class MonsterPosition(BaseModel):
    x: int
    y: int

class Monster(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    hp: int
    max_hp: int
    experience_reward: int
    position: MonsterPosition
    spawned_at: datetime = Field(default_factory=datetime.utcnow)

class AttackRequest(BaseModel):
    monster_id: str
    character_id: str

class AttackResponse(BaseModel):
    success: bool
    damage_dealt: int
    monster_hp: int
    monster_killed: bool
    experience_gained: int = 0
    loot: list = Field(default_factory=list)
    message: str

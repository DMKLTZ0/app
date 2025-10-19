from pydantic import BaseModel, Field
from typing import Optional
import uuid

class SkillData(BaseModel):
    level: int = 10
    progress: int = 0

class Skills(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    character_id: str
    fist_fighting: SkillData = Field(default_factory=SkillData)
    club_fighting: SkillData = Field(default_factory=SkillData)
    sword_fighting: SkillData = Field(default_factory=lambda: SkillData(level=25, progress=78))
    axe_fighting: SkillData = Field(default_factory=SkillData)
    distance_fighting: SkillData = Field(default_factory=lambda: SkillData(level=12, progress=30))
    shielding: SkillData = Field(default_factory=lambda: SkillData(level=18, progress=60))
    fishing: SkillData = Field(default_factory=lambda: SkillData(level=8, progress=15))
    magic_level: SkillData = Field(default_factory=lambda: SkillData(level=5, progress=40))

class SkillResponse(BaseModel):
    name: str
    level: int
    progress: int

class SkillUpdate(BaseModel):
    progress: int

from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
import uuid

class Spell(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    words: str
    mana_cost: int
    level_required: int
    type: str  # attack, healing, support
    effect: Dict[str, Any] = Field(default_factory=dict)

class CastSpellRequest(BaseModel):
    spell_id: str

class CastSpellResponse(BaseModel):
    success: bool
    effect: Optional[Dict[str, Any]] = None
    mana_consumed: int
    new_mana: int
    message: str

from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uuid

class InventoryItem(BaseModel):
    item_id: str
    name: str
    type: str
    count: int = 1
    properties: Dict[str, Any] = Field(default_factory=dict)

class Inventory(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    character_id: str
    items: List[InventoryItem] = Field(default_factory=list)
    total_weight: float = 0.0

class UseItemRequest(BaseModel):
    item_id: str

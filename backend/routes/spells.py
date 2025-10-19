from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from routes.auth import get_current_user
from models.spell import CastSpellRequest
from datetime import datetime
from typing import List

router = APIRouter(prefix="/api", tags=["spells"])

async def get_db():
    from server import db
    return db

# Static spell data
STATIC_SPELLS = [
    {"id": "1", "name": "Light", "words": "utevo lux", "mana_cost": 20, "level_required": 8, "type": "support"},
    {"id": "2", "name": "Find Person", "words": "exiva", "mana_cost": 20, "level_required": 8, "type": "support"},
    {"id": "3", "name": "Magic Shield", "words": "utamo vita", "mana_cost": 50, "level_required": 14, "type": "support"},
    {"id": "4", "name": "Fireball", "words": "adori flam", "mana_cost": 30, "level_required": 10, "type": "attack"},
    {"id": "5", "name": "Energy Strike", "words": "exori vis", "mana_cost": 20, "level_required": 12, "type": "attack"},
    {"id": "6", "name": "Heal", "words": "exura", "mana_cost": 20, "level_required": 9, "type": "healing"},
    {"id": "7", "name": "Intense Healing", "words": "exura gran", "mana_cost": 70, "level_required": 20, "type": "healing"}
]

@router.get("/spells", response_model=dict)
async def get_spells():
    return {"spells": STATIC_SPELLS}

@router.post("/characters/{character_id}/cast-spell", response_model=dict)
async def cast_spell(
    character_id: str,
    request: CastSpellRequest,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    # Verify character belongs to user
    character = await database.characters.find_one({"id": character_id, "user_id": current_user["id"]})
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    
    # Find spell
    spell = None
    for s in STATIC_SPELLS:
        if s["id"] == request.spell_id:
            spell = s
            break
    
    if not spell:
        raise HTTPException(status_code=404, detail="Spell not found")
    
    # Check mana
    if character["mana"] < spell["mana_cost"]:
        return {
            "success": False,
            "effect": None,
            "mana_consumed": 0,
            "new_mana": character["mana"],
            "message": "Not enough mana!"
        }
    
    # Check level
    if character["level"] < spell["level_required"]:
        return {
            "success": False,
            "effect": None,
            "mana_consumed": 0,
            "new_mana": character["mana"],
            "message": f"You need level {spell['level_required']} to cast this spell"
        }
    
    # Cast spell
    new_mana = character["mana"] - spell["mana_cost"]
    await database.characters.update_one(
        {"id": character_id},
        {"$set": {"mana": new_mana, "updated_at": datetime.utcnow()}}
    )
    
    effect = {}
    if spell["type"] == "healing":
        heal_amount = 50 if spell["name"] == "Heal" else 150
        new_hp = min(character["max_hp"], character["hp"] + heal_amount)
        await database.characters.update_one(
            {"id": character_id},
            {"$set": {"hp": new_hp}}
        )
        effect = {"heal": heal_amount, "new_hp": new_hp}
    
    return {
        "success": True,
        "effect": effect,
        "mana_consumed": spell["mana_cost"],
        "new_mana": new_mana,
        "message": f"You cast {spell['name']} ({spell['words']})"
    }

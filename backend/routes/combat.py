from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from routes.auth import get_current_user
from models.monster import AttackRequest
from utils.game_utils import calculate_damage
from datetime import datetime
import random
import uuid

router = APIRouter(prefix="/api", tags=["combat"])

async def get_db():
    from server import db
    return db

# Monster templates
MONSTER_TEMPLATES = [
    {"name": "Rat", "hp": 20, "max_hp": 20, "exp": 20},
    {"name": "Cave Rat", "hp": 30, "max_hp": 30, "exp": 30},
    {"name": "Orc", "hp": 70, "max_hp": 70, "exp": 50},
    {"name": "Troll", "hp": 50, "max_hp": 50, "exp": 40},
    {"name": "Spider", "hp": 20, "max_hp": 20, "exp": 22}
]

@router.get("/game/monsters", response_model=dict)
async def get_monsters(
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    # Get all active monsters
    monsters = await database.active_monsters.find().to_list(1000)
    
    # If no monsters, spawn some
    if len(monsters) < 5:
        for i in range(5):
            template = random.choice(MONSTER_TEMPLATES)
            monster_dict = {
                "id": str(uuid.uuid4()),
                "name": template["name"],
                "hp": template["hp"],
                "max_hp": template["max_hp"],
                "experience_reward": template["exp"],
                "position": {
                    "x": random.randint(5, 15),
                    "y": random.randint(5, 15)
                },
                "spawned_at": datetime.utcnow()
            }
            await database.active_monsters.insert_one(monster_dict)
        
        monsters = await database.active_monsters.find().to_list(1000)
    
    return {
        "monsters": [
            {
                "id": m["id"],
                "name": m["name"],
                "hp": m["hp"],
                "max_hp": m["max_hp"],
                "position": m["position"]
            }
            for m in monsters
        ]
    }

@router.post("/combat/attack", response_model=dict)
async def attack_monster(
    request: AttackRequest,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    # Verify character belongs to user
    character = await database.characters.find_one({"id": request.character_id, "user_id": current_user["id"]})
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    
    # Find monster
    monster = await database.active_monsters.find_one({"id": request.monster_id})
    if not monster:
        raise HTTPException(status_code=404, detail="Monster not found")
    
    # Calculate damage
    damage = calculate_damage(character["level"])
    new_hp = max(0, monster["hp"] - damage)
    
    monster_killed = new_hp == 0
    experience_gained = 0
    loot = []
    
    if monster_killed:
        # Remove monster
        await database.active_monsters.delete_one({"id": request.monster_id})
        
        # Give experience
        experience_gained = monster["experience_reward"]
        new_exp = character["experience"] + experience_gained
        
        await database.characters.update_one(
            {"id": request.character_id},
            {"$set": {"experience": new_exp, "updated_at": datetime.utcnow()}}
        )
        
        # Random loot
        if random.random() > 0.5:
            loot = [{"name": "Gold Coin", "count": random.randint(1, 10)}]
    else:
        # Update monster HP
        await database.active_monsters.update_one(
            {"id": request.monster_id},
            {"$set": {"hp": new_hp}}
        )
    
    return {
        "success": True,
        "damage_dealt": damage,
        "monster_hp": new_hp,
        "monster_killed": monster_killed,
        "experience_gained": experience_gained,
        "loot": loot,
        "message": f"You deal {damage} damage to {monster['name']}"
    }

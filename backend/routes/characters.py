from fastapi import APIRouter, HTTPException, Depends, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.character import CharacterCreate, CharacterResponse, PositionUpdate, StatsUpdate
from routes.auth import get_current_user
from utils.game_utils import get_character_stats, calculate_experience_for_level
from typing import List
import uuid
from datetime import datetime

router = APIRouter(prefix="/api/characters", tags=["characters"])

async def get_db():
    from server import db
    return db

@router.get("", response_model=List[dict])
async def get_characters(current_user: dict = Depends(get_current_user), database: AsyncIOMotorDatabase = Depends(get_db)):
    characters = await database.characters.find({"user_id": current_user["id"]}).to_list(100)
    return [
        {
            "id": char["id"],
            "name": char["name"],
            "class": char["class"],
            "level": char["level"]
        }
        for char in characters
    ]

@router.post("", response_model=dict)
async def create_character(
    character: CharacterCreate,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    # Check if character name exists
    existing = await database.characters.find_one({"name": character.char_class})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Character name already exists"
        )
    
    # Get stats for class
    stats = get_character_stats(character.char_class)
    
    # Create character
    char_dict = {
        "id": str(uuid.uuid4()),
        "user_id": current_user["id"],
        "name": character.name,
        "class": character.char_class,
        "level": 8,
        "experience": 0,
        "hp": stats["hp"],
        "max_hp": stats["max_hp"],
        "mana": stats["mana"],
        "max_mana": stats["max_mana"],
        "soul": 100,
        "capacity": 450,
        "position": {"x": 10, "y": 10, "map": "main"},
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    await database.characters.insert_one(char_dict)
    
    # Create initial skills
    skills_dict = {
        "id": str(uuid.uuid4()),
        "character_id": char_dict["id"],
        "fist_fighting": {"level": 10, "progress": 45},
        "club_fighting": {"level": 10, "progress": 20},
        "sword_fighting": {"level": 25, "progress": 78},
        "axe_fighting": {"level": 10, "progress": 5},
        "distance_fighting": {"level": 12, "progress": 30},
        "shielding": {"level": 18, "progress": 60},
        "fishing": {"level": 8, "progress": 15},
        "magic_level": {"level": 5, "progress": 40}
    }
    await database.skills.insert_one(skills_dict)
    
    # Create initial inventory
    inventory_dict = {
        "id": str(uuid.uuid4()),
        "character_id": char_dict["id"],
        "items": [
            {"item_id": "1", "name": "Sword", "type": "weapon", "count": 1, "properties": {"damage": "15-25", "weight": 45}},
            {"item_id": "2", "name": "Leather Armor", "type": "armor", "count": 1, "properties": {"defense": 4, "weight": 60}},
            {"item_id": "3", "name": "Health Potion", "type": "consumable", "count": 5, "properties": {"weight": 2}},
            {"item_id": "4", "name": "Mana Potion", "type": "consumable", "count": 3, "properties": {"weight": 2}},
            {"item_id": "5", "name": "Gold Coin", "type": "currency", "count": 150, "properties": {"weight": 0.1}},
            {"item_id": "6", "name": "Rope", "type": "tool", "count": 1, "properties": {"weight": 10}},
            {"item_id": "7", "name": "Torch", "type": "light", "count": 2, "properties": {"weight": 5}},
            {"item_id": "8", "name": "Bread", "type": "food", "count": 10, "properties": {"weight": 6}}
        ],
        "total_weight": 216.0
    }
    await database.inventory.insert_one(inventory_dict)
    
    return {
        "success": True,
        "character": char_dict
    }

@router.get("/{character_id}", response_model=dict)
async def get_character(
    character_id: str,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    character = await database.characters.find_one({"id": character_id, "user_id": current_user["id"]})
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    
    return {"character": character}

@router.put("/{character_id}/position", response_model=dict)
async def update_position(
    character_id: str,
    position: PositionUpdate,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    result = await database.characters.update_one(
        {"id": character_id, "user_id": current_user["id"]},
        {"$set": {"position.x": position.x, "position.y": position.y, "updated_at": datetime.utcnow()}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Character not found")
    
    return {
        "success": True,
        "position": {"x": position.x, "y": position.y}
    }

@router.put("/{character_id}/stats", response_model=dict)
async def update_stats(
    character_id: str,
    stats: StatsUpdate,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    update_data = {"updated_at": datetime.utcnow()}
    if stats.hp is not None:
        update_data["hp"] = stats.hp
    if stats.mana is not None:
        update_data["mana"] = stats.mana
    
    result = await database.characters.update_one(
        {"id": character_id, "user_id": current_user["id"]},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Character not found")
    
    return {
        "success": True,
        "stats": update_data
    }

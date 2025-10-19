from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from routes.auth import get_current_user
from models.inventory import UseItemRequest
from datetime import datetime

router = APIRouter(prefix="/api/characters/{character_id}/inventory", tags=["inventory"])

async def get_db():
    from server import db
    return db

@router.get("", response_model=dict)
async def get_inventory(
    character_id: str,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    # Verify character belongs to user
    character = await database.characters.find_one({"id": character_id, "user_id": current_user["id"]})
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    
    # Get inventory
    inventory = await database.inventory.find_one({"character_id": character_id})
    if not inventory:
        return {"items": [], "total_weight": 0.0}
    
    return {
        "items": inventory["items"],
        "total_weight": inventory["total_weight"]
    }

@router.post("/use", response_model=dict)
async def use_item(
    character_id: str,
    request: UseItemRequest,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    # Verify character belongs to user
    character = await database.characters.find_one({"id": character_id, "user_id": current_user["id"]})
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    
    # Get inventory
    inventory = await database.inventory.find_one({"character_id": character_id})
    if not inventory:
        raise HTTPException(status_code=404, detail="Inventory not found")
    
    # Find item
    item = None
    for inv_item in inventory["items"]:
        if inv_item["item_id"] == request.item_id:
            item = inv_item
            break
    
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    # Use item
    effect = {}
    updated_stats = {}
    
    if item["name"] == "Health Potion":
        heal_amount = 100
        new_hp = min(character["max_hp"], character["hp"] + heal_amount)
        await database.characters.update_one(
            {"id": character_id},
            {"$set": {"hp": new_hp, "updated_at": datetime.utcnow()}}
        )
        effect = {"heal": heal_amount}
        updated_stats = {"hp": new_hp}
        
        # Decrease item count
        if item["count"] > 1:
            await database.inventory.update_one(
                {"character_id": character_id, "items.item_id": request.item_id},
                {"$inc": {"items.$.count": -1}}
            )
        else:
            await database.inventory.update_one(
                {"character_id": character_id},
                {"$pull": {"items": {"item_id": request.item_id}}}
            )
    
    elif item["name"] == "Mana Potion":
        mana_amount = 80
        new_mana = min(character["max_mana"], character["mana"] + mana_amount)
        await database.characters.update_one(
            {"id": character_id},
            {"$set": {"mana": new_mana, "updated_at": datetime.utcnow()}}
        )
        effect = {"mana_restore": mana_amount}
        updated_stats = {"mana": new_mana}
        
        # Decrease item count
        if item["count"] > 1:
            await database.inventory.update_one(
                {"character_id": character_id, "items.item_id": request.item_id},
                {"$inc": {"items.$.count": -1}}
            )
        else:
            await database.inventory.update_one(
                {"character_id": character_id},
                {"$pull": {"items": {"item_id": request.item_id}}}
            )
    
    return {
        "success": True,
        "effect": effect,
        "updated_stats": updated_stats
    }

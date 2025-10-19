from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from routes.auth import get_current_user
from typing import List

router = APIRouter(prefix="/api/characters/{character_id}/skills", tags=["skills"])

async def get_db():
    from server import db
    return db

@router.get("", response_model=dict)
async def get_skills(
    character_id: str,
    current_user: dict = Depends(get_current_user),
    database: AsyncIOMotorDatabase = Depends(get_db)
):
    # Verify character belongs to user
    character = await database.characters.find_one({"id": character_id, "user_id": current_user["id"]})
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    
    # Get skills
    skills = await database.skills.find_one({"character_id": character_id})
    if not skills:
        raise HTTPException(status_code=404, detail="Skills not found")
    
    # Format skills for response
    skill_list = [
        {"name": "Fist Fighting", "level": skills["fist_fighting"]["level"], "progress": skills["fist_fighting"]["progress"]},
        {"name": "Club Fighting", "level": skills["club_fighting"]["level"], "progress": skills["club_fighting"]["progress"]},
        {"name": "Sword Fighting", "level": skills["sword_fighting"]["level"], "progress": skills["sword_fighting"]["progress"]},
        {"name": "Axe Fighting", "level": skills["axe_fighting"]["level"], "progress": skills["axe_fighting"]["progress"]},
        {"name": "Distance Fighting", "level": skills["distance_fighting"]["level"], "progress": skills["distance_fighting"]["progress"]},
        {"name": "Shielding", "level": skills["shielding"]["level"], "progress": skills["shielding"]["progress"]},
        {"name": "Fishing", "level": skills["fishing"]["level"], "progress": skills["fishing"]["progress"]},
        {"name": "Magic Level", "level": skills["magic_level"]["level"], "progress": skills["magic_level"]["progress"]}
    ]
    
    return {"skills": skill_list}

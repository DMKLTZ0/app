# Character class stat calculator

CLASS_STATS = {
    "knight": {
        "base_hp": 185,
        "base_mana": 35,
        "hp_gain": 15,
        "mana_gain": 5
    },
    "paladin": {
        "base_hp": 145,
        "base_mana": 60,
        "hp_gain": 10,
        "mana_gain": 15
    },
    "sorcerer": {
        "base_hp": 125,
        "base_mana": 90,
        "hp_gain": 5,
        "mana_gain": 30
    },
    "druid": {
        "base_hp": 125,
        "base_mana": 90,
        "hp_gain": 5,
        "mana_gain": 30
    }
}

def get_character_stats(char_class: str, level: int = 8):
    """Calculate character stats based on class and level"""
    if char_class not in CLASS_STATS:
        raise ValueError(f"Invalid character class: {char_class}")
    
    stats = CLASS_STATS[char_class]
    return {
        "hp": stats["base_hp"],
        "max_hp": stats["base_hp"],
        "mana": stats["base_mana"],
        "max_mana": stats["base_mana"]
    }

def calculate_experience_for_level(level: int) -> int:
    """Calculate total experience needed for a level"""
    return ((50 * level * level * level) - (150 * level * level) + (400 * level)) // 3

def calculate_damage(level: int, weapon_damage: tuple = (10, 30)) -> int:
    """Calculate damage based on level and weapon"""
    import random
    base_damage = random.randint(weapon_damage[0], weapon_damage[1])
    level_bonus = level * 0.5
    return int(base_damage + level_bonus)

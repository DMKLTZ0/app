// Mock data for Tibia 7.6 clone

export const characterClasses = [
  {
    id: 'knight',
    name: 'Knight',
    description: 'Masters of melee combat with high defense',
    baseHP: 185,
    baseMana: 35,
    hpGain: 15,
    manaGain: 5
  },
  {
    id: 'paladin',
    name: 'Paladin',
    description: 'Skilled with distance weapons and supportive magic',
    baseHP: 145,
    baseMana: 60,
    hpGain: 10,
    manaGain: 15
  },
  {
    id: 'sorcerer',
    name: 'Sorcerer',
    description: 'Powerful offensive magic wielders',
    baseHP: 125,
    baseMana: 90,
    hpGain: 5,
    manaGain: 30
  },
  {
    id: 'druid',
    name: 'Druid',
    description: 'Nature magic users with healing abilities',
    baseHP: 125,
    baseMana: 90,
    hpGain: 5,
    manaGain: 30
  }
];

export const mockInventoryItems = [
  { id: 1, name: 'Sword', type: 'weapon', slot: 'rightHand', damage: '15-25', weight: 45 },
  { id: 2, name: 'Leather Armor', type: 'armor', slot: 'body', defense: 4, weight: 60 },
  { id: 3, name: 'Health Potion', type: 'consumable', count: 5, weight: 2 },
  { id: 4, name: 'Mana Potion', type: 'consumable', count: 3, weight: 2 },
  { id: 5, name: 'Gold Coin', type: 'currency', count: 150, weight: 0.1 },
  { id: 6, name: 'Rope', type: 'tool', count: 1, weight: 10 },
  { id: 7, name: 'Torch', type: 'light', count: 2, weight: 5 },
  { id: 8, name: 'Bread', type: 'food', count: 10, weight: 6 }
];

export const mockSkills = [
  { name: 'Fist Fighting', level: 10, progress: 45 },
  { name: 'Club Fighting', level: 10, progress: 20 },
  { name: 'Sword Fighting', level: 25, progress: 78 },
  { name: 'Axe Fighting', level: 10, progress: 5 },
  { name: 'Distance Fighting', level: 12, progress: 30 },
  { name: 'Shielding', level: 18, progress: 60 },
  { name: 'Fishing', level: 8, progress: 15 },
  { name: 'Magic Level', level: 5, progress: 40 }
];

export const mockSpells = [
  { id: 1, name: 'Light', words: 'utevo lux', mana: 20, level: 8, type: 'support' },
  { id: 2, name: 'Find Person', words: 'exiva', mana: 20, level: 8, type: 'support' },
  { id: 3, name: 'Magic Shield', words: 'utamo vita', mana: 50, level: 14, type: 'support' },
  { id: 4, name: 'Fireball', words: 'adori flam', mana: 30, level: 10, type: 'attack' },
  { id: 5, name: 'Energy Strike', words: 'exori vis', mana: 20, level: 12, type: 'attack' },
  { id: 6, name: 'Heal', words: 'exura', mana: 20, level: 9, type: 'healing' },
  { id: 7, name: 'Intense Healing', words: 'exura gran', mana: 70, level: 20, type: 'healing' }
];

export const mockMonsters = [
  { id: 1, name: 'Rat', hp: 20, maxHp: 20, x: 5, y: 8, sprite: '🐀' },
  { id: 2, name: 'Cave Rat', hp: 30, maxHp: 30, x: 8, y: 5, sprite: '🐁' },
  { id: 3, name: 'Orc', hp: 70, maxHp: 70, x: 12, y: 10, sprite: '👹' },
  { id: 4, name: 'Troll', hp: 50, maxHp: 50, x: 15, y: 7, sprite: '👺' },
  { id: 5, name: 'Spider', hp: 20, maxHp: 20, x: 10, y: 12, sprite: '🕷️' }
];

export const mockMapTiles = [
  { type: 'grass', walkable: true, sprite: '🟩' },
  { type: 'stone', walkable: true, sprite: '⬜' },
  { type: 'water', walkable: false, sprite: '🟦' },
  { type: 'wall', walkable: false, sprite: '⬛' },
  { type: 'tree', walkable: false, sprite: '🌲' },
  { type: 'road', walkable: true, sprite: '🟫' }
];

export const mockCharacter = {
  name: 'Hero',
  class: 'knight',
  level: 15,
  experience: 42500,
  expToNextLevel: 50000,
  hp: 285,
  maxHp: 285,
  mana: 80,
  maxMana: 80,
  cap: 450,
  x: 10,
  y: 10,
  soul: 100
};

export const mockChatMessages = [
  { id: 1, type: 'system', message: 'Welcome to Tibia!', timestamp: '12:00' },
  { id: 2, type: 'info', message: 'You advanced to level 15.', timestamp: '12:05' },
  { id: 3, type: 'local', sender: 'Player1', message: 'Hello!', timestamp: '12:10' },
  { id: 4, type: 'trade', sender: 'Merchant', message: 'Selling sword 100gp', timestamp: '12:15' }
];

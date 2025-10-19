# Tibia 7.6 Clone - API Contracts & Backend Implementation Plan

## Overview
This document outlines the API contracts, backend architecture, and integration plan for the Tibia 7.6 clone.

## Current Mock Data (To Be Replaced)

### Frontend Mock Files
- `/app/frontend/src/mockData.js` - Contains all mock data:
  - `characterClasses` - Character class definitions
  - `mockInventoryItems` - Player inventory
  - `mockSkills` - Skill levels and progress
  - `mockSpells` - Available spells
  - `mockMonsters` - Monster spawns
  - `mockCharacter` - Player character data
  - `mockChatMessages` - Chat history

### Mock Data to Real Backend Migration
All mock data will be replaced with real API calls to fetch/update data from MongoDB.

---

## Database Schema (MongoDB)

### 1. Users Collection
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  created_at: DateTime,
  updated_at: DateTime
}
```

### 2. Characters Collection
```javascript
{
  _id: ObjectId,
  user_id: ObjectId (ref: Users),
  name: String (unique),
  class: String (knight/paladin/sorcerer/druid),
  level: Number,
  experience: Number,
  hp: Number,
  max_hp: Number,
  mana: Number,
  max_mana: Number,
  soul: Number,
  capacity: Number,
  position: {
    x: Number,
    y: Number,
    map: String
  },
  created_at: DateTime,
  updated_at: DateTime
}
```

### 3. Skills Collection
```javascript
{
  _id: ObjectId,
  character_id: ObjectId (ref: Characters),
  fist_fighting: { level: Number, progress: Number },
  club_fighting: { level: Number, progress: Number },
  sword_fighting: { level: Number, progress: Number },
  axe_fighting: { level: Number, progress: Number },
  distance_fighting: { level: Number, progress: Number },
  shielding: { level: Number, progress: Number },
  fishing: { level: Number, progress: Number },
  magic_level: { level: Number, progress: Number }
}
```

### 4. Inventory Collection
```javascript
{
  _id: ObjectId,
  character_id: ObjectId (ref: Characters),
  items: [
    {
      item_id: String,
      name: String,
      type: String,
      count: Number,
      properties: Object (damage, defense, weight, etc.)
    }
  ],
  total_weight: Number
}
```

### 5. Monsters Collection (Static Data)
```javascript
{
  _id: ObjectId,
  name: String,
  hp: Number,
  max_hp: Number,
  experience_reward: Number,
  loot_table: Array,
  spawn_locations: Array
}
```

### 6. ActiveMonsters Collection (Dynamic)
```javascript
{
  _id: ObjectId,
  monster_id: ObjectId (ref: Monsters),
  name: String,
  hp: Number,
  max_hp: Number,
  position: { x: Number, y: Number },
  map: String,
  spawned_at: DateTime
}
```

### 7. ChatMessages Collection
```javascript
{
  _id: ObjectId,
  character_id: ObjectId (ref: Characters),
  character_name: String,
  message: String,
  type: String (system/local/trade/combat/magic),
  timestamp: DateTime
}
```

### 8. Spells Collection (Static Data)
```javascript
{
  _id: ObjectId,
  name: String,
  words: String,
  mana_cost: Number,
  level_required: Number,
  type: String (attack/healing/support),
  effect: Object
}
```

---

## API Endpoints

### Authentication Endpoints

#### POST /api/auth/register
Register new user account
```javascript
Request: {
  username: String,
  email: String,
  password: String
}
Response: {
  success: Boolean,
  message: String,
  user_id: String
}
```

#### POST /api/auth/login
Login to existing account
```javascript
Request: {
  username: String,
  password: String
}
Response: {
  success: Boolean,
  token: String (JWT),
  user: { id: String, username: String }
}
```

### Character Endpoints

#### GET /api/characters
Get all characters for logged-in user
```javascript
Headers: { Authorization: "Bearer <token>" }
Response: {
  characters: [
    {
      id: String,
      name: String,
      class: String,
      level: Number
    }
  ]
}
```

#### POST /api/characters
Create new character
```javascript
Headers: { Authorization: "Bearer <token>" }
Request: {
  name: String,
  class: String
}
Response: {
  success: Boolean,
  character: Object
}
```

#### GET /api/characters/:character_id
Get full character data
```javascript
Headers: { Authorization: "Bearer <token>" }
Response: {
  character: {
    id: String,
    name: String,
    class: String,
    level: Number,
    experience: Number,
    hp: Number,
    max_hp: Number,
    mana: Number,
    max_mana: Number,
    soul: Number,
    capacity: Number,
    position: { x: Number, y: Number }
  }
}
```

#### PUT /api/characters/:character_id/position
Update character position (movement)
```javascript
Headers: { Authorization: "Bearer <token>" }
Request: {
  x: Number,
  y: Number
}
Response: {
  success: Boolean,
  position: { x: Number, y: Number }
}
```

#### PUT /api/characters/:character_id/stats
Update character stats (HP, Mana)
```javascript
Headers: { Authorization: "Bearer <token>" }
Request: {
  hp: Number,
  mana: Number
}
Response: {
  success: Boolean,
  stats: Object
}
```

### Skills Endpoints

#### GET /api/characters/:character_id/skills
Get character skills
```javascript
Headers: { Authorization: "Bearer <token>" }
Response: {
  skills: [
    {
      name: String,
      level: Number,
      progress: Number
    }
  ]
}
```

#### PUT /api/characters/:character_id/skills/:skill_name
Update skill progress
```javascript
Headers: { Authorization: "Bearer <token>" }
Request: {
  progress: Number
}
Response: {
  success: Boolean,
  skill: Object
}
```

### Inventory Endpoints

#### GET /api/characters/:character_id/inventory
Get character inventory
```javascript
Headers: { Authorization: "Bearer <token>" }
Response: {
  items: Array,
  total_weight: Number
}
```

#### POST /api/characters/:character_id/inventory/use
Use item from inventory
```javascript
Headers: { Authorization: "Bearer <token>" }
Request: {
  item_id: String
}
Response: {
  success: Boolean,
  effect: Object,
  updated_stats: Object
}
```

### Spells Endpoints

#### GET /api/spells
Get all available spells
```javascript
Response: {
  spells: Array
}
```

#### POST /api/characters/:character_id/cast-spell
Cast a spell
```javascript
Headers: { Authorization: "Bearer <token>" }
Request: {
  spell_id: String
}
Response: {
  success: Boolean,
  effect: Object,
  mana_consumed: Number,
  new_mana: Number
}
```

### Combat Endpoints

#### GET /api/game/monsters
Get all active monsters in the world
```javascript
Headers: { Authorization: "Bearer <token>" }
Response: {
  monsters: [
    {
      id: String,
      name: String,
      hp: Number,
      max_hp: Number,
      position: { x: Number, y: Number }
    }
  ]
}
```

#### POST /api/combat/attack
Attack a monster
```javascript
Headers: { Authorization: "Bearer <token>" }
Request: {
  monster_id: String,
  character_id: String
}
Response: {
  success: Boolean,
  damage_dealt: Number,
  monster_hp: Number,
  monster_killed: Boolean,
  experience_gained: Number,
  loot: Array
}
```

### Chat Endpoints

#### GET /api/chat/messages
Get recent chat messages
```javascript
Headers: { Authorization: "Bearer <token>" }
Query: {
  limit: Number (default 50),
  offset: Number
}
Response: {
  messages: Array
}
```

#### POST /api/chat/send
Send chat message
```javascript
Headers: { Authorization: "Bearer <token>" }
Request: {
  character_id: String,
  message: String,
  type: String
}
Response: {
  success: Boolean,
  message: Object
}
```

---

## Backend Implementation Plan

### Phase 1: Database Setup & Models
1. Create MongoDB connection setup
2. Define Mongoose schemas for all collections
3. Create seed data for spells and monster templates
4. Setup database indexes

### Phase 2: Authentication System
1. Implement JWT-based authentication
2. Password hashing with bcrypt
3. Protected route middleware
4. Login/Register endpoints

### Phase 3: Character Management
1. Character CRUD operations
2. Character creation with class-based stats
3. Character selection logic
4. Position tracking

### Phase 4: Game Mechanics
1. Skills system with progress tracking
2. Inventory management
3. Spell casting logic
4. Combat system with damage calculation
5. Experience and leveling system

### Phase 5: Real-time Features
1. Monster spawning system
2. Combat interactions
3. Chat system
4. State synchronization

### Phase 6: Frontend Integration
1. Replace mock data with API calls
2. Add authentication flow
3. Implement token storage
4. Error handling
5. Loading states

---

## Frontend Integration Changes

### Files to Update

#### 1. Create API Service Layer
`/app/frontend/src/services/api.js`
- Axios instance with auth headers
- All API call functions
- Error handling

#### 2. Create Auth Context
`/app/frontend/src/contexts/AuthContext.jsx`
- User authentication state
- Login/logout functions
- Token management

#### 3. Update Character Select
`/app/frontend/src/pages/CharacterSelect.jsx`
- Remove mock data
- Add API calls to fetch/create characters
- Add authentication check

#### 4. Update Game Component
`/app/frontend/src/pages/Game.jsx`
- Replace all mock data with API calls
- Add WebSocket for real-time updates (future)
- Implement auto-save for position/stats

#### 5. Update All Game Components
- `GameCanvas.jsx` - Fetch monsters from API
- `StatsPanel.jsx` - Real-time stats from API
- `SkillsPanel.jsx` - Skills from API
- `SpellsPanel.jsx` - Spells from API
- `InventoryPanel.jsx` - Inventory from API
- `ChatPanel.jsx` - Chat messages from API

---

## Implementation Order

1. ✅ Frontend with mock data (COMPLETED)
2. 🔄 Backend API development (NEXT)
3. 🔄 Frontend-Backend integration
4. 🔄 Testing and bug fixes
5. 🔄 Real-time features (WebSocket)
6. 🔄 Advanced features (quests, trading, PvP)

---

## Notes

- All API endpoints require authentication except /auth/register and /auth/login
- Use JWT tokens stored in localStorage
- Implement rate limiting for combat and spell casting
- Add validation for all user inputs
- Implement proper error handling and logging
- Consider caching for static data (spells, monster templates)

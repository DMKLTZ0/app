# Tibia 7.6 Clone - Game Features

## Overview
A browser-based clone of the classic MMORPG Tibia 7.6, featuring retro-style graphics, multiple character classes, and classic gameplay mechanics.

## Core Features

### Character System
- **4 Character Classes**:
  - Knight: Melee combat specialist with high HP
  - Paladin: Balanced ranged fighter
  - Sorcerer: Offensive magic wielder
  - Druid: Support and healing magic user
  
- **Character Stats**:
  - HP (Hit Points) with visual bar
  - Mana Points with visual bar
  - Experience with progress tracking
  - Level system
  - Soul points
  - Capacity (Cap)

### Game Interface

#### Main Game View
- **Canvas-based Game World**:
  - 20x15 tile isometric view
  - Multiple terrain types (grass, stone, road)
  - Pixel-art rendering style
  - Real-time character movement
  - Monster spawns with HP bars

#### Left Panel
- **Character Stats Display**:
  - Character name and level
  - HP/Mana bars with gradient effects
  - Experience progress bar
  - Soul and Capacity stats

- **Mini Map**:
  - 15x15 tile overview
  - Player position (center)
  - Monster positions (red dots)
  - Real-time position tracking
  - Terrain visualization

#### Right Panel (Tabbed)
1. **Skills Panel**:
   - 8 different skills with progress bars
   - Fist Fighting
   - Club/Sword/Axe Fighting
   - Distance Fighting
   - Shielding
   - Fishing
   - Magic Level

2. **Spells Panel**:
   - Spell categorization (Attack, Healing, Support)
   - Color-coded spell cards
   - Mana cost and level requirements
   - Magic words (e.g., "exura", "utevo lux")
   - Cast button with cooldown

3. **Inventory Panel**:
   - Item listing with categories
   - Weight tracking system
   - Usable items (potions)
   - Equipment display
   - Color-coded by type

#### Bottom Panel
- **Chat System**:
  - Multiple chat types (system, combat, magic, local, trade)
  - Color-coded messages
  - Timestamp display
  - Message input with send button
  - Auto-scroll to latest messages

### Gameplay Mechanics

#### Movement
- WASD keys for movement
- Arrow keys support
- 21x21 game world (expandable)
- Real-time position updates

#### Combat
- Click-to-attack monsters
- Damage calculation system
- Monster HP tracking
- Experience gain on kills
- Combat log messages

#### Magic System
- 7 different spells
- Mana consumption
- Level requirements
- Spell categories
- Cast confirmation messages

#### Inventory System
- Multiple item types
- Weight management
- Usable consumables (Health/Mana potions)
- Item stacking
- Equipment slots

### Visual Design

#### Color Scheme
- Dark theme with amber/gold accents
- Retro gaming aesthetic
- Gradient health/mana bars
- Color-coded messages and items

#### UI Elements
- Shadcn UI components
- Smooth transitions
- Hover effects
- Responsive design
- Border highlighting

### Mock Data (Current Implementation)
All game data is currently mocked for frontend demonstration:
- Character stats and progression
- Monster spawns and AI
- Inventory items
- Skills progression
- Spell system
- Chat messages

### Technical Features
- React with hooks (useState, useEffect, useCallback)
- HTML5 Canvas rendering
- Local storage for character data
- Keyboard event handling
- Real-time state management
- Component-based architecture

## Future Enhancements (Backend Integration)
- Player authentication
- Persistent character data
- Real-time multiplayer
- Monster AI and respawning
- Quest system
- Trading system
- Guild features
- PvP combat
- Map expansion
- More spells and items

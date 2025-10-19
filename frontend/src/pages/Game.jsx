import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import GameCanvas from '../components/GameCanvas';
import StatsPanel from '../components/StatsPanel';
import InventoryPanel from '../components/InventoryPanel';
import SkillsPanel from '../components/SkillsPanel';
import SpellsPanel from '../components/SpellsPanel';
import ChatPanel from '../components/ChatPanel';
import MiniMap from '../components/MiniMap';
import { mockCharacter, mockInventoryItems, mockSkills, mockSpells, mockChatMessages, mockMonsters } from '../mockData';

const Game = () => {
  const navigate = useNavigate();
  const [character, setCharacter] = useState(mockCharacter);
  const [inventory, setInventory] = useState(mockInventoryItems);
  const [skills, setSkills] = useState(mockSkills);
  const [spells, setSpells] = useState(mockSpells);
  const [chatMessages, setChatMessages] = useState(mockChatMessages);
  const [monsters, setMonsters] = useState(mockMonsters);
  const [activePanel, setActivePanel] = useState('skills'); // skills, spells, inventory

  useEffect(() => {
    const savedCharacter = localStorage.getItem('tibiaCharacter');
    if (!savedCharacter) {
      navigate('/');
    }
  }, [navigate]);

  const handleMove = useCallback((direction) => {
    setCharacter(prev => {
      const newPos = { ...prev };
      switch(direction) {
        case 'up': newPos.y = Math.max(0, prev.y - 1); break;
        case 'down': newPos.y = Math.min(20, prev.y + 1); break;
        case 'left': newPos.x = Math.max(0, prev.x - 1); break;
        case 'right': newPos.x = Math.min(20, prev.x + 1); break;
        default: break;
      }
      return newPos;
    });
  }, []);

  const handleAttack = useCallback((monsterId) => {
    setMonsters(prev => prev.map(monster => {
      if (monster.id === monsterId) {
        const damage = Math.floor(Math.random() * 20) + 10;
        const newHp = Math.max(0, monster.hp - damage);
        
        // Add combat message
        setChatMessages(prev => [...prev, {
          id: Date.now(),
          type: 'combat',
          message: `You deal ${damage} damage to ${monster.name}`,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        }]);

        if (newHp === 0) {
          const exp = Math.floor(Math.random() * 50) + 20;
          setCharacter(prev => ({ ...prev, experience: prev.experience + exp }));
          setChatMessages(prev => [...prev, {
            id: Date.now() + 1,
            type: 'info',
            message: `${monster.name} has been defeated. You gained ${exp} experience.`,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
          }]);
        }
        
        return { ...monster, hp: newHp };
      }
      return monster;
    }).filter(m => m.hp > 0));
  }, []);

  const handleUsePotion = useCallback((type) => {
    if (type === 'health') {
      const healAmount = 100;
      setCharacter(prev => ({
        ...prev,
        hp: Math.min(prev.maxHp, prev.hp + healAmount)
      }));
      setChatMessages(prev => [...prev, {
        id: Date.now(),
        type: 'info',
        message: `You healed ${healAmount} HP`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
    } else if (type === 'mana') {
      const manaAmount = 80;
      setCharacter(prev => ({
        ...prev,
        mana: Math.min(prev.maxMana, prev.mana + manaAmount)
      }));
      setChatMessages(prev => [...prev, {
        id: Date.now(),
        type: 'info',
        message: `You restored ${manaAmount} Mana`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  }, []);

  const handleCastSpell = useCallback((spell) => {
    if (character.mana >= spell.mana) {
      setCharacter(prev => ({ ...prev, mana: prev.mana - spell.mana }));
      setChatMessages(prev => [...prev, {
        id: Date.now(),
        type: 'magic',
        message: `You cast ${spell.name} (${spell.words})`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
    } else {
      setChatMessages(prev => [...prev, {
        id: Date.now(),
        type: 'error',
        message: 'Not enough mana!',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  }, [character.mana]);

  return (
    <div className="h-screen bg-gray-900 flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-b-2 border-amber-700 p-2 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-amber-500" style={{ fontFamily: 'serif' }}>TIBIA 7.6</h1>
        <Button
          onClick={() => {
            localStorage.removeItem('tibiaCharacter');
            navigate('/');
          }}
          variant="outline"
          className="bg-red-900 hover:bg-red-800 text-white border-red-700"
        >
          Logout
        </Button>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-64 bg-gray-800 border-r-2 border-gray-700 flex flex-col">
          <StatsPanel character={character} />
          <MiniMap character={character} monsters={monsters} />
        </div>

        {/* Center - Game Canvas */}
        <div className="flex-1 bg-black flex items-center justify-center">
          <GameCanvas 
            character={character}
            monsters={monsters}
            onMove={handleMove}
            onAttack={handleAttack}
          />
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-gray-800 border-l-2 border-gray-700 flex flex-col">
          {/* Panel Tabs */}
          <div className="flex bg-gray-900 border-b-2 border-gray-700">
            <button
              onClick={() => setActivePanel('skills')}
              className={`flex-1 py-2 px-4 text-sm font-semibold transition-colors ${
                activePanel === 'skills' ? 'bg-amber-700 text-white' : 'text-gray-400 hover:bg-gray-700'
              }`}
            >
              Skills
            </button>
            <button
              onClick={() => setActivePanel('spells')}
              className={`flex-1 py-2 px-4 text-sm font-semibold transition-colors ${
                activePanel === 'spells' ? 'bg-amber-700 text-white' : 'text-gray-400 hover:bg-gray-700'
              }`}
            >
              Spells
            </button>
            <button
              onClick={() => setActivePanel('inventory')}
              className={`flex-1 py-2 px-4 text-sm font-semibold transition-colors ${
                activePanel === 'inventory' ? 'bg-amber-700 text-white' : 'text-gray-400 hover:bg-gray-700'
              }`}
            >
              Inventory
            </button>
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto">
            {activePanel === 'skills' && <SkillsPanel skills={skills} />}
            {activePanel === 'spells' && <SpellsPanel spells={spells} onCastSpell={handleCastSpell} character={character} />}
            {activePanel === 'inventory' && <InventoryPanel inventory={inventory} onUsePotion={handleUsePotion} />}
          </div>
        </div>
      </div>

      {/* Bottom - Chat */}
      <div className="h-48 bg-gray-800 border-t-2 border-gray-700">
        <ChatPanel messages={chatMessages} onSendMessage={(msg) => {
          setChatMessages(prev => [...prev, {
            id: Date.now(),
            type: 'local',
            sender: character.name,
            message: msg,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
          }]);
        }} />
      </div>
    </div>
  );
};

export default Game;

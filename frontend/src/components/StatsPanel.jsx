import React from 'react';
import { Progress } from './ui/progress';

const StatsPanel = ({ character }) => {
  const hpPercent = (character.hp / character.maxHp) * 100;
  const manaPercent = (character.mana / character.maxMana) * 100;
  const expPercent = (character.experience / character.expToNextLevel) * 100;

  return (
    <div className="p-4 space-y-4 border-b-2 border-gray-700">
      <div className="text-center">
        <h2 className="text-xl font-bold text-amber-400">{character.name}</h2>
        <p className="text-sm text-gray-400">
          Level {character.level} {character.class.charAt(0).toUpperCase() + character.class.slice(1)}
        </p>
      </div>

      {/* Health */}
      <div>
        <div className="flex justify-between text-xs mb-1">
          <span className="text-red-400 font-semibold">Hit Points</span>
          <span className="text-white">{character.hp} / {character.maxHp}</span>
        </div>
        <div className="h-5 bg-gray-900 rounded-sm border border-gray-700 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-red-600 to-red-500 transition-all duration-300"
            style={{ width: `${hpPercent}%` }}
          />
        </div>
      </div>

      {/* Mana */}
      <div>
        <div className="flex justify-between text-xs mb-1">
          <span className="text-blue-400 font-semibold">Mana</span>
          <span className="text-white">{character.mana} / {character.maxMana}</span>
        </div>
        <div className="h-5 bg-gray-900 rounded-sm border border-gray-700 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 to-blue-500 transition-all duration-300"
            style={{ width: `${manaPercent}%` }}
          />
        </div>
      </div>

      {/* Experience */}
      <div>
        <div className="flex justify-between text-xs mb-1">
          <span className="text-amber-400 font-semibold">Experience</span>
          <span className="text-white">{character.experience} / {character.expToNextLevel}</span>
        </div>
        <div className="h-3 bg-gray-900 rounded-sm border border-gray-700 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-amber-600 to-amber-500 transition-all duration-300"
            style={{ width: `${expPercent}%` }}
          />
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-gray-700">
        <div className="bg-gray-700 p-2 rounded">
          <div className="text-gray-400">Soul</div>
          <div className="text-purple-400 font-bold">{character.soul}</div>
        </div>
        <div className="bg-gray-700 p-2 rounded">
          <div className="text-gray-400">Cap</div>
          <div className="text-green-400 font-bold">{character.cap}</div>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;

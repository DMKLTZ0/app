import React from 'react';
import { Button } from './ui/button';
import { Wand2, Heart, Shield } from 'lucide-react';

const SpellsPanel = ({ spells, onCastSpell, character }) => {
  const getSpellIcon = (type) => {
    switch(type) {
      case 'attack': return <Wand2 className="w-4 h-4" />;
      case 'healing': return <Heart className="w-4 h-4" />;
      case 'support': return <Shield className="w-4 h-4" />;
      default: return null;
    }
  };

  const getSpellColor = (type) => {
    switch(type) {
      case 'attack': return 'border-red-600 bg-red-950';
      case 'healing': return 'border-green-600 bg-green-950';
      case 'support': return 'border-blue-600 bg-blue-950';
      default: return 'border-gray-600 bg-gray-700';
    }
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-bold text-amber-400 mb-4">Spell Book</h3>
      <div className="space-y-2">
        {spells.map((spell) => {
          const canCast = character.mana >= spell.mana && character.level >= spell.level;
          return (
            <div
              key={spell.id}
              className={`p-3 rounded border-2 transition-all ${
                canCast ? getSpellColor(spell.type) + ' hover:shadow-lg' : 'bg-gray-800 border-gray-700 opacity-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-2">
                  <div className="mt-1">
                    {getSpellIcon(spell.type)}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{spell.name}</div>
                    <div className="text-xs text-gray-400 italic mt-1">'{spell.words}'</div>
                    <div className="text-xs text-gray-400 mt-1">
                      Mana: <span className="text-blue-400">{spell.mana}</span> | 
                      Level: <span className="text-amber-400">{spell.level}</span>
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => onCastSpell(spell)}
                  disabled={!canCast}
                  className="bg-purple-700 hover:bg-purple-600 text-white text-xs px-3 py-1 h-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cast
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SpellsPanel;

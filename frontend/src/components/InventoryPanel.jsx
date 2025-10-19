import React from 'react';
import { Button } from './ui/button';

const InventoryPanel = ({ inventory, onUsePotion }) => {
  const handleUseItem = (item) => {
    if (item.name === 'Health Potion') {
      onUsePotion('health');
    } else if (item.name === 'Mana Potion') {
      onUsePotion('mana');
    }
  };

  const getItemColor = (type) => {
    switch(type) {
      case 'weapon': return 'text-orange-400';
      case 'armor': return 'text-blue-400';
      case 'consumable': return 'text-green-400';
      case 'currency': return 'text-yellow-400';
      case 'tool': return 'text-gray-400';
      case 'food': return 'text-amber-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-bold text-amber-400 mb-4">Inventory</h3>
      <div className="space-y-2">
        {inventory.map((item) => (
          <div
            key={item.id}
            className="bg-gray-700 p-3 rounded border border-gray-600 hover:border-amber-600 transition-colors cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className={`font-semibold ${getItemColor(item.type)}`}>
                  {item.name}
                  {item.count > 1 && <span className="text-gray-400 ml-1">x{item.count}</span>}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {item.damage && <div>Damage: {item.damage}</div>}
                  {item.defense && <div>Defense: {item.defense}</div>}
                  <div>Weight: {item.weight * (item.count || 1)} oz</div>
                </div>
              </div>
              {(item.name === 'Health Potion' || item.name === 'Mana Potion') && (
                <Button
                  size="sm"
                  onClick={() => handleUseItem(item)}
                  className="ml-2 bg-green-700 hover:bg-green-600 text-white text-xs px-2 py-1 h-auto"
                >
                  Use
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-700 text-sm text-gray-400">
        <div className="flex justify-between">
          <span>Total Weight:</span>
          <span className="text-white">
            {inventory.reduce((acc, item) => acc + (item.weight * (item.count || 1)), 0).toFixed(1)} oz
          </span>
        </div>
      </div>
    </div>
  );
};

export default InventoryPanel;

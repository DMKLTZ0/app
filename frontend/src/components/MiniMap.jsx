import React from 'react';

const MiniMap = ({ character, monsters }) => {
  const mapSize = 15;
  const tileSize = 12;

  return (
    <div className="p-4 border-t-2 border-gray-700">
      <h3 className="text-sm font-bold text-amber-400 mb-2">Mini Map</h3>
      <div 
        className="bg-black border-2 border-gray-600 relative"
        style={{ width: mapSize * tileSize, height: mapSize * tileSize }}
      >
        {/* Map tiles background */}
        {Array.from({ length: mapSize }).map((_, y) =>
          Array.from({ length: mapSize }).map((_, x) => {
            const tileType = (x + y) % 3;
            let color = '#2d5016';
            if (tileType === 1) color = '#4a4a4a';
            if (tileType === 2) color = '#1e3a1e';
            
            return (
              <div
                key={`${x}-${y}`}
                className="absolute"
                style={{
                  left: x * tileSize,
                  top: y * tileSize,
                  width: tileSize,
                  height: tileSize,
                  backgroundColor: color,
                  border: '0.5px solid #000'
                }}
              />
            );
          })
        )}

        {/* Monsters */}
        {monsters.filter(m => m.hp > 0).map((monster) => {
          const dx = monster.x - character.x;
          const dy = monster.y - character.y;
          const mx = Math.floor(mapSize / 2) + dx;
          const my = Math.floor(mapSize / 2) + dy;

          if (mx >= 0 && mx < mapSize && my >= 0 && my < mapSize) {
            return (
              <div
                key={monster.id}
                className="absolute bg-red-500 rounded-sm"
                style={{
                  left: mx * tileSize + 2,
                  top: my * tileSize + 2,
                  width: tileSize - 4,
                  height: tileSize - 4
                }}
              />
            );
          }
          return null;
        })}

        {/* Player (center) */}
        <div
          className="absolute bg-blue-500 rounded-sm border-2 border-yellow-400"
          style={{
            left: Math.floor(mapSize / 2) * tileSize + 1,
            top: Math.floor(mapSize / 2) * tileSize + 1,
            width: tileSize - 2,
            height: tileSize - 2
          }}
        />
      </div>

      <div className="mt-2 text-xs text-gray-400">
        Position: ({character.x}, {character.y})
      </div>
    </div>
  );
};

export default MiniMap;

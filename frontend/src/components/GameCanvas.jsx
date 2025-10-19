import React, { useEffect, useRef } from 'react';
import { Button } from './ui/button';

const GameCanvas = ({ character, monsters, onMove, onAttack }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const tileSize = 32;
    const viewWidth = 20;
    const viewHeight = 15;

    // Clear canvas
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    for (let x = 0; x < viewWidth; x++) {
      for (let y = 0; y < viewHeight; y++) {
        // Tile background
        const tileType = (x + y) % 3;
        if (tileType === 0) {
          ctx.fillStyle = '#2d5016'; // grass
        } else if (tileType === 1) {
          ctx.fillStyle = '#4a4a4a'; // stone
        } else {
          ctx.fillStyle = '#1e3a1e'; // dark grass
        }
        ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);

        // Grid lines
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 0.5;
        ctx.strokeRect(x * tileSize, y * tileSize, tileSize, tileSize);
      }
    }

    // Draw monsters
    monsters.forEach(monster => {
      if (monster.hp > 0) {
        const mx = monster.x - character.x + Math.floor(viewWidth / 2);
        const my = monster.y - character.y + Math.floor(viewHeight / 2);
        
        if (mx >= 0 && mx < viewWidth && my >= 0 && my < viewHeight) {
          // Monster body
          ctx.fillStyle = '#cc0000';
          ctx.fillRect(mx * tileSize + 8, my * tileSize + 8, 16, 16);
          
          // HP bar
          const hpPercent = monster.hp / monster.maxHp;
          ctx.fillStyle = '#000000';
          ctx.fillRect(mx * tileSize + 4, my * tileSize + 2, 24, 4);
          ctx.fillStyle = hpPercent > 0.5 ? '#00ff00' : hpPercent > 0.25 ? '#ffff00' : '#ff0000';
          ctx.fillRect(mx * tileSize + 4, my * tileSize + 2, 24 * hpPercent, 4);

          // Name
          ctx.fillStyle = '#ffffff';
          ctx.font = '8px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(monster.name, mx * tileSize + 16, my * tileSize + 30);
        }
      }
    });

    // Draw character (center)
    const cx = Math.floor(viewWidth / 2);
    const cy = Math.floor(viewHeight / 2);
    
    // Character body
    ctx.fillStyle = '#3366ff';
    ctx.fillRect(cx * tileSize + 6, cy * tileSize + 6, 20, 20);
    
    // Character outline
    ctx.strokeStyle = '#ffff00';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx * tileSize + 6, cy * tileSize + 6, 20, 20);

    // Character name
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(character.name, cx * tileSize + 16, cy * tileSize - 2);

  }, [character, monsters]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      switch(e.key) {
        case 'ArrowUp':
        case 'w':
          onMove('up');
          break;
        case 'ArrowDown':
        case 's':
          onMove('down');
          break;
        case 'ArrowLeft':
        case 'a':
          onMove('left');
          break;
        case 'ArrowRight':
        case 'd':
          onMove('right');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onMove]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const tileSize = 32;
    const viewWidth = 20;
    const viewHeight = 15;
    
    const clickedX = Math.floor(x / tileSize) + character.x - Math.floor(viewWidth / 2);
    const clickedY = Math.floor(y / tileSize) + character.y - Math.floor(viewHeight / 2);

    // Check if clicked on monster
    monsters.forEach(monster => {
      if (monster.x === clickedX && monster.y === clickedY && monster.hp > 0) {
        onAttack(monster.id);
      }
    });
  };

  return (
    <div className="flex flex-col items-center">
      <canvas
        ref={canvasRef}
        width={640}
        height={480}
        onClick={handleCanvasClick}
        className="border-4 border-amber-700 cursor-crosshair"
        style={{ imageRendering: 'pixelated' }}
      />
      <div className="mt-4 flex gap-2">
        <div className="bg-gray-800 px-4 py-2 rounded border border-gray-600 text-gray-300 text-sm">
          <span className="text-amber-400">WASD</span> or <span className="text-amber-400">Arrow Keys</span> to move
        </div>
        <div className="bg-gray-800 px-4 py-2 rounded border border-gray-600 text-gray-300 text-sm">
          Click on monsters to attack
        </div>
      </div>
    </div>
  );
};

export default GameCanvas;

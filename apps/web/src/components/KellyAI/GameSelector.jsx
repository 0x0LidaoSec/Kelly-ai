import React from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

const PLATFORM_GAMES = {
  'Android': [
    'Free Fire',
    'PUBG Mobile',
    'COD Mobile',
    'Fortnite Mobile',
    'Blood Strike',
    'Standoff 2',
  ],
  'iPhone': [
    'Free Fire',
    'PUBG Mobile',
    'COD Mobile',
    'Fortnite Mobile',
    'Blood Strike',
    'Standoff 2',
  ],
  'PC': [
    'Valorant',
    'Counter Strike 2 (CS2)',
    'Call of Duty Warzone',
    'Apex Legends',
    'Fortnite',
  ],
};

export default function GameSelector({ platform, selected, onSelect }) {
  if (!platform) {
    return (
      <div className="py-6 px-4 bg-gradient-to-br from-[#1a1d2e] to-[#15172a] border border-secondary/30 rounded-[14px] text-[#8B92A9] text-center text-[13.5px] tracking-wide font-medium mx-1 mt-4 shadow-md shadow-secondary/5 flex items-center justify-center">
        Select a platform first
      </div>
    );
  }

  const games = PLATFORM_GAMES[platform] || [];
  const isCustomGame = selected && !games.includes(selected);

  return (
    <div className="w-full mt-5">
      <h3 className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em] mx-1 mt-6 mb-3 block w-full">
        JEU
      </h3>
      
      <div className="grid grid-cols-2 gap-2">
        {games.map((game) => (
          <Button
            key={game}
            onClick={() => onSelect(game)}
            variant="outline"
            className={`transition-all text-xs h-auto min-h-[44px] py-2 px-1 whitespace-normal leading-tight text-center font-semibold rounded-[10px] ${
              selected === game && !isCustomGame
                ? 'bg-secondary/15 hover:bg-secondary/20 text-white shadow-[0_0_12px_rgba(255,0,0,0.3)] border border-secondary/60'
                : 'bg-[#212530]/70 hover:bg-[#2A2F3D] hover:border-secondary/40 text-[#8B92A9] border border-secondary/20'
            }`}
          >
            {game}
          </Button>
        ))}
      </div>
      
      {/* Custom field to add unlisted game */}
      <div className="pt-3 mt-2">
        <label className="text-[11px] font-medium text-secondary/70 mb-2 block uppercase tracking-wider">
          Other game?
        </label>
        <Input 
          placeholder="e.g. Minecraft, Roblox, GTA 5..."
          value={isCustomGame ? selected : ''}
          onChange={(e) => onSelect(e.target.value)}
          className={`bg-[#1a1d2e] border border-secondary/20 text-[#E3E4E8] text-sm focus-visible:ring-1 focus-visible:ring-secondary/50 placeholder:text-[#5a6372] rounded-[10px] ${
            isCustomGame ? 'border-secondary/50 ring-1 ring-secondary/40' : ''
          }`}
        />
      </div>
    </div>
  );
}

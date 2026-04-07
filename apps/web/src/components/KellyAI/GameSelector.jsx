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
      <div className="py-5 px-4 bg-[#0A0D14] border border-secondary/10 rounded-[14px] text-[#A1A1AA] text-center text-[13.5px] tracking-wide font-medium mx-1 mt-4 shadow-sm flex items-center justify-center">
        Sélectionne une plateforme d'abord
      </div>
    );
  }

  const games = PLATFORM_GAMES[platform] || [];
  const isCustomGame = selected && !games.includes(selected);

  return (
    <div className="w-full mt-5">
      <h3 className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em] mx-1 mt-1 mb-2 block w-full">
        Jeu
      </h3>
      
      <div className="grid grid-cols-2 gap-2">
        {games.map((game) => (
          <Button
            key={game}
            onClick={() => onSelect(game)}
            variant="outline"
            className={`transition-all text-xs h-auto min-h-[44px] py-2 px-1 whitespace-normal leading-tight text-center ${
              selected === game && !isCustomGame
                ? 'bg-secondary hover:bg-secondary text-secondary-foreground shadow-[0_0_15px_rgba(255,0,0,0.5)] border-secondary'
                : 'bg-background/40 hover:bg-secondary/20 hover:text-secondary text-foreground border-secondary/30'
            }`}
          >
            {game}
          </Button>
        ))}
      </div>
      
      {/* Champ personnalisé pour ajouter un jeu non listé */}
      <div className="pt-1">
        <label className="text-[11px] font-medium text-muted-foreground mb-1 block">
          Le jeu n'est pas dans la liste ? Écris-le ci-dessous :
        </label>
        <Input 
          placeholder="Ex: Minecraft, Roblox, GTA 5..."
          value={isCustomGame ? selected : ''}
          onChange={(e) => onSelect(e.target.value)}
          className={`bg-background/40 border-secondary/30 text-foreground text-sm focus-visible:ring-secondary ${
            isCustomGame ? 'ring-1 ring-secondary border-secondary' : ''
          }`}
        />
      </div>
    </div>
  );
}

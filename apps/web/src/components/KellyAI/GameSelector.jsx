import React from 'react';
import { Button } from '../ui/button';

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
      <div className="p-4 bg-gray-800 rounded-lg text-gray-300 text-center text-sm">
        Sélectionne une plateforme d'abord
      </div>
    );
  }

  const games = PLATFORM_GAMES[platform] || [];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
        Jeu
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {games.map((game) => (
          <Button
            key={game}
            onClick={() => onSelect(game)}
            className={`transition-all text-xs h-auto min-h-[44px] py-2 px-1 whitespace-normal leading-tight text-center ${
              selected === game
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {game}
          </Button>
        ))}
      </div>
    </div>
  );
}

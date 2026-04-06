import React from 'react';
import { Button } from '../ui/button';
import { Monitor, Smartphone } from 'lucide-react';

const PLATFORMS = [
  { id: 'PC', label: '🖥️ PC', icon: Monitor },
  { id: 'Android', label: '📱 Android', icon: Smartphone },
  { id: 'iPhone', label: '🍎 iPhone', icon: Smartphone },
];

export default function PlatformSelector({ selected, onSelect }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
        Plateforme
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {PLATFORMS.map((platform) => (
          <Button
            key={platform.id}
            onClick={() => onSelect(platform.id)}
            className={`h-20 transition-all ${
              selected === platform.id
                ? 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg scale-105'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">{platform.label.split(' ')[0]}</span>
              <span className="text-xs font-medium">{platform.label.split(' ')[1]}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}

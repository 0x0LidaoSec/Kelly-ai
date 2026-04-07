import React from 'react';

const PLATFORMS = [
  { id: 'PC', label: '🖥️ PC' },
  { id: 'Android', label: '📱 Android' },
  { id: 'iPhone', label: '🍎 iPhone' },
];

export default function PlatformSelector({ selected, onSelect }) {
  return (
    <div className="space-y-3">
      <h3 className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em] mx-1">
        PLATEFORME
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {PLATFORMS.map((platform) => (
          <button
            key={platform.id}
            onClick={() => onSelect(platform.id)}
            className={'h-[76px] rounded-[14px] transition-all duration-200 border flex flex-col items-center justify-center gap-1.5 ' + (
              selected === platform.id
                ? 'bg-secondary/10 shadow-[0_0_15px_rgba(255,0,0,0.1)] border-secondary/50 text-white'
                : 'bg-[#212530] hover:bg-[#2A2F3D] border-transparent text-[#9DA3B4]'
            )}
          >
            <span className="text-[26px] drop-shadow-md pb-0.5">{platform.label.split(' ')[0]}</span>
            <span className="text-xs font-semibold">{platform.label.split(' ')[1]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
import React from 'react';
import { VIBES } from '../constants';
import { VibeOption } from '../types';

interface VibeSelectorProps {
  selectedVibe: VibeOption;
  onSelect: (vibe: VibeOption) => void;
}

const VibeSelector: React.FC<VibeSelectorProps> = ({ selectedVibe, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {VIBES.map((vibe) => {
        const isSelected = selectedVibe === vibe.id;
        return (
          <button
            key={vibe.id}
            onClick={() => onSelect(vibe.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-200
              ${isSelected
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-rose-500/20 scale-105'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'}
            `}
          >
            <span className="text-lg">{vibe.emoji}</span>
            <span>{vibe.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default VibeSelector;
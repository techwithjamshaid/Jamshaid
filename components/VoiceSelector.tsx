import React from 'react';
import { VOICES } from '../constants';
import { VoiceOption, VoiceConfig } from '../types';

interface VoiceSelectorProps {
  selectedVoice: VoiceOption;
  onSelect: (voice: VoiceOption) => void;
}

const VoiceSelector: React.FC<VoiceSelectorProps> = ({ selectedVoice, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {VOICES.map((voice: VoiceConfig) => {
        const isSelected = selectedVoice === voice.id;
        return (
          <button
            key={voice.id}
            onClick={() => onSelect(voice.id)}
            className={`
              relative p-4 rounded-xl border-2 transition-all duration-200 text-left
              flex flex-col gap-2 group hover:shadow-lg
              ${isSelected 
                ? 'border-indigo-500 bg-indigo-900/20 shadow-indigo-500/10' 
                : 'border-slate-700 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800'}
            `}
          >
            <div className="flex justify-between items-center w-full">
              <span className={`font-semibold text-lg ${isSelected ? 'text-indigo-400' : 'text-slate-200'}`}>
                {voice.name}
              </span>
              <span className="text-xs px-2 py-1 rounded-full bg-slate-700 text-slate-300">
                {voice.gender}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {voice.description}
            </p>
            <div className={`absolute top-4 right-4 w-3 h-3 rounded-full transition-colors ${isSelected ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.6)]' : 'bg-slate-700'}`} />
          </button>
        );
      })}
    </div>
  );
};

export default VoiceSelector;
import React from 'react';
import { LANGUAGES } from '../constants';
import { LanguageOption } from '../types';

interface LanguageSelectorProps {
  selectedLanguage: LanguageOption;
  onSelect: (lang: LanguageOption) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onSelect }) => {
  return (
    <div className="relative">
      <select
        value={selectedLanguage}
        onChange={(e) => onSelect(e.target.value as LanguageOption)}
        className="w-full appearance-none bg-slate-800 border border-slate-700 text-white py-3 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-slate-700 focus:border-indigo-500 transition-colors cursor-pointer"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </div>
    </div>
  );
};

export default LanguageSelector;
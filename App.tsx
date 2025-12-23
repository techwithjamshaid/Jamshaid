import React, { useState } from 'react';
import { VoiceOption, VibeOption, LanguageOption, GenerationState } from './types';
import { VOICES } from './constants';
import VoiceSelector from './components/VoiceSelector';
import VibeSelector from './components/VibeSelector';
import LanguageSelector from './components/LanguageSelector';
import AudioPlayer from './components/AudioPlayer';
import { rewriteText, generateSpeech } from './services/geminiService';

const App: React.FC = () => {
  const [text, setText] = useState('');
  const [voice, setVoice] = useState<VoiceOption>(VoiceOption.Alloy);
  const [vibe, setVibe] = useState<VibeOption>(VibeOption.Sincere);
  const [language, setLanguage] = useState<LanguageOption>(LanguageOption.English);
  
  const [genState, setGenState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    audioUrl: null,
    rewrittenText: null
  });

  const handleGenerate = async () => {
    if (!text.trim()) return;

    setGenState(prev => ({ ...prev, isLoading: true, error: null, audioUrl: null, rewrittenText: null }));

    try {
      // Step 1: Rewrite Text for Vibe/Lang
      const rewritten = await rewriteText(text, vibe, language);
      
      // Step 2: Generate Audio
      const selectedVoiceConfig = VOICES.find(v => v.id === voice);
      if (!selectedVoiceConfig) throw new Error("Invalid voice selected");

      const { audioUrl } = await generateSpeech(rewritten, selectedVoiceConfig);

      setGenState({
        isLoading: false,
        error: null,
        audioUrl,
        rewrittenText: rewritten
      });

    } catch (error: any) {
      console.error(error);
      setGenState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || "Something went wrong. Please check your API key and try again."
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-20">
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Gemini Vox
          </h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-10">
        
        {/* Input Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-xs text-indigo-400 border border-slate-700">1</span>
              Enter Text
            </h2>
            <div className="w-48">
               <LanguageSelector selectedLanguage={language} onSelect={setLanguage} />
            </div>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something you want to hear..."
            className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-lg"
          />
        </section>

        {/* Vibe Selection */}
        <section className="space-y-4">
           <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-xs text-rose-400 border border-slate-700">2</span>
            Choose Vibe
          </h2>
          <VibeSelector selectedVibe={vibe} onSelect={setVibe} />
        </section>

        {/* Voice Selection */}
        <section className="space-y-4">
           <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-xs text-teal-400 border border-slate-700">3</span>
            Select Voice
          </h2>
          <VoiceSelector selectedVoice={voice} onSelect={setVoice} />
        </section>

        {/* Error Message */}
        {genState.error && (
          <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-200 flex items-center gap-3">
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {genState.error}
          </div>
        )}

        {/* Generate Action */}
        <div className="sticky bottom-6 z-40">
           <button
            onClick={handleGenerate}
            disabled={genState.isLoading || !text.trim()}
            className={`
              w-full py-4 rounded-xl font-bold text-lg shadow-xl transition-all duration-300
              flex items-center justify-center gap-3
              ${genState.isLoading || !text.trim()
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-indigo-500/25 hover:scale-[1.01] active:scale-[0.99]'}
            `}
          >
            {genState.isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing Vibe & Generating Audio...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                Generate Speech
              </>
            )}
          </button>
        </div>

        {/* Results Area */}
        {genState.audioUrl && (
          <div className="scroll-mt-24" id="results">
            <AudioPlayer src={genState.audioUrl} rewrittenText={genState.rewrittenText} />
          </div>
        )}

      </main>
    </div>
  );
};

export default App;
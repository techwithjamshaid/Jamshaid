import { VoiceOption, VibeOption, LanguageOption, VoiceConfig } from './types';

export const VOICES: VoiceConfig[] = [
  {
    id: VoiceOption.Alloy,
    name: 'Alloy',
    description: 'Balanced, professional, and versatile.',
    geminiVoiceName: 'Zephyr',
    gender: 'Female'
  },
  {
    id: VoiceOption.Ash,
    name: 'Ash',
    description: 'Deep, calm, and authoritative.',
    geminiVoiceName: 'Fenrir',
    gender: 'Male'
  },
  {
    id: VoiceOption.Ballad,
    name: 'Ballad',
    description: 'Emotional, storytelling, and expressive.',
    geminiVoiceName: 'Puck',
    gender: 'Male'
  },
  {
    id: VoiceOption.Coral,
    name: 'Coral',
    description: 'Bright, friendly, and engaging.',
    geminiVoiceName: 'Kore',
    gender: 'Female'
  },
  {
    id: VoiceOption.Echo,
    name: 'Echo',
    description: 'Energetic, dynamic, and bold.',
    geminiVoiceName: 'Zephyr', // Reusing Zephyr as it's quite versatile
    gender: 'Male'
  },
  {
    id: VoiceOption.Fable,
    name: 'Fable',
    description: 'Soft, cinematic, and soothing.',
    geminiVoiceName: 'Charon',
    gender: 'Male'
  }
];

export const VIBES = [
  { id: VibeOption.Sincere, label: 'Sincere', emoji: '🤝' },
  { id: VibeOption.Pirate, label: 'Pirate', emoji: '🏴‍☠️' },
  { id: VibeOption.NYCCabbie, label: 'NYC Cabbie', emoji: '🚕' },
  { id: VibeOption.Professional, label: 'Professional', emoji: '💼' },
  { id: VibeOption.Calm, label: 'Calm', emoji: '🌿' },
  { id: VibeOption.Motivational, label: 'Motivational', emoji: '🔥' }
];

export const LANGUAGES = [
  LanguageOption.English,
  LanguageOption.Urdu,
  LanguageOption.Spanish,
  LanguageOption.French,
  LanguageOption.German,
  LanguageOption.Japanese
];
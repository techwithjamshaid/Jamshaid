export enum VoiceOption {
  Alloy = 'Alloy',
  Ash = 'Ash',
  Ballad = 'Ballad',
  Coral = 'Coral',
  Echo = 'Echo',
  Fable = 'Fable'
}

export enum VibeOption {
  Sincere = 'Sincere',
  Pirate = 'Pirate',
  NYCCabbie = 'NYC Cabbie',
  Professional = 'Professional',
  Calm = 'Calm',
  Motivational = 'Motivational'
}

export enum LanguageOption {
  English = 'English',
  Urdu = 'Urdu',
  Spanish = 'Spanish',
  French = 'French',
  German = 'German',
  Japanese = 'Japanese'
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  audioUrl: string | null;
  rewrittenText: string | null;
}

export interface VoiceConfig {
  id: VoiceOption;
  name: string;
  description: string;
  geminiVoiceName: string; // Mapping to Gemini's actual voice names
  gender: 'Male' | 'Female' | 'Neutral';
}
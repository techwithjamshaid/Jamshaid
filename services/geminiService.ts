import { GoogleGenAI, Modality } from "@google/genai";
import { VoiceConfig, VibeOption, LanguageOption } from '../types';
import { decodeBase64, decodeAudioData, audioBufferToWav } from './audioUtils';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Step 1: Rewrite text to match Vibe and Language using Gemini Flash.
 */
export const rewriteText = async (
  text: string,
  vibe: VibeOption,
  language: LanguageOption
): Promise<string> => {
  // If the vibe is 'Sincere' (default-ish) and language is English, we might skip rewriting
  // if we wanted to be cheap, but to ensure high quality "Sincere" tone and correct language, we always process.
  
  const prompt = `
    You are an expert copywriter and translator.
    
    Task:
    1. Translate the following text into ${language}.
    2. Rewrite the translated text to strictly match the "${vibe}" vibe/style.
    
    Vibe Guide:
    - Pirate: Use nautical slang, "Ahoy", "Matey", enthusiastic.
    - NYC Cabbie: Direct, slightly brusque but friendly, street slang, "Hey buddy".
    - Professional: Formal, concise, polite, no slang.
    - Sincere: Warm, genuine, heartfelt.
    - Calm: Soothing, slow-paced, gentle.
    - Motivational: High energy, inspiring, call-to-action oriented.

    Original Text: "${text}"

    Output ONLY the final spoken text. Do not include quotes or explanations.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text?.trim() || text;
  } catch (error) {
    console.error("Text rewrite failed:", error);
    // Fallback to original text if rewrite fails
    return text;
  }
};

/**
 * Step 2: Generate Speech from Text.
 */
export const generateSpeech = async (
  text: string,
  voiceConfig: VoiceConfig
): Promise<{ audioUrl: string; audioBuffer: AudioBuffer }> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-tts',
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceConfig.geminiVoiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!base64Audio) {
      throw new Error("No audio data received from Gemini.");
    }

    // Decode base64 to raw bytes
    const audioBytes = decodeBase64(base64Audio);

    // Create an offline context for decoding (we don't need to play it immediately, just process it)
    // Note: Safari uses webkitAudioContext
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass({ sampleRate: 24000 });

    // Convert raw PCM to AudioBuffer
    const audioBuffer = await decodeAudioData(audioBytes, ctx);

    // Convert AudioBuffer to WAV Blob for easy playback in <audio> tag
    const wavBlob = audioBufferToWav(audioBuffer);
    const audioUrl = URL.createObjectURL(wavBlob);

    return { audioUrl, audioBuffer };

  } catch (error) {
    console.error("TTS generation failed:", error);
    throw error;
  }
};
import React, { useRef, useEffect, useState } from 'react';

interface AudioPlayerProps {
  src: string | null;
  rewrittenText: string | null;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, rewrittenText }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const animationRef = useRef<number>();
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  useEffect(() => {
    if (src && audioRef.current && !analyserRef.current) {
      // Setup Audio Context for visualization
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      const analyser = audioCtx.createAnalyser();
      
      // Connect audio element to analyser
      if (!sourceRef.current) {
        sourceRef.current = audioCtx.createMediaElementSource(audioRef.current);
        sourceRef.current.connect(analyser);
        analyser.connect(audioCtx.destination);
      }
      
      analyser.fftSize = 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      analyserRef.current = analyser;
      dataArrayRef.current = dataArray;
    }
  }, [src]);

  const draw = () => {
    if (!canvasRef.current || !analyserRef.current || !dataArrayRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const analyser = analyserRef.current;
    const dataArray = dataArrayRef.current;

    animationRef.current = requestAnimationFrame(draw);

    analyser.getByteFrequencyData(dataArray);

    ctx.fillStyle = '#1e293b'; // slate-800
    ctx.fillRect(0, 0, width, height);

    const barWidth = (width / dataArray.length) * 2.5;
    let barHeight;
    let x = 0;

    for (let i = 0; i < dataArray.length; i++) {
      barHeight = dataArray[i] / 2;

      // Create gradient
      const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight);
      gradient.addColorStop(0, '#6366f1'); // indigo-500
      gradient.addColorStop(1, '#ec4899'); // pink-500

      ctx.fillStyle = gradient;
      ctx.fillRect(x, height - barHeight, barWidth, barHeight);

      x += barWidth + 1;
    }
  };

  useEffect(() => {
    if (isPlaying) {
      draw();
    } else {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);
  const handleEnded = () => setIsPlaying(false);

  if (!src) return null;

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl space-y-4 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-white">Generated Output</h3>
        <a 
          href={src} 
          download="gemini-vox-output.wav"
          className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          Download WAV
        </a>
      </div>

      <div className="relative h-32 w-full bg-slate-900 rounded-lg overflow-hidden border border-slate-700">
        <canvas 
          ref={canvasRef} 
          width={600} 
          height={128} 
          className="w-full h-full object-cover"
        />
      </div>

      <audio 
        ref={audioRef}
        controls 
        className="w-full mt-4 custom-audio" 
        src={src}
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handleEnded}
      />

      {rewrittenText && (
        <div className="mt-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700/50">
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Spoken Text (Rewritten for Vibe)</p>
          <p className="text-slate-300 italic leading-relaxed">"{rewrittenText}"</p>
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;
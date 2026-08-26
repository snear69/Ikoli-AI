import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export const AudioAtmosphere: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);

  const startAtmosphere = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 3);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Pentatonic warm chords: D4 (293.66), F#4 (369.99), A4 (440.00), B4 (493.88), D5 (587.33)
      const freqs = [293.66, 369.99, 440.0, 493.88, 587.33, 220.0];
      
      const playTone = () => {
        if (!ctx || ctx.state === 'closed') return;
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        
        // Random note from pentatonic chord
        const f = freqs[Math.floor(Math.random() * freqs.length)];
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);

        noteGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        noteGain.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 2);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 7);

        osc.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start();
        osc.stop(ctx.currentTime + 7.5);
      };

      // Play initial harmony
      playTone();
      setTimeout(playTone, 1200);

      // Loop meditative tones
      intervalRef.current = window.setInterval(() => {
        playTone();
      }, 3500);

      setIsPlaying(true);
    } catch {
      console.warn("AudioContext not supported or blocked.");
    }
  };

  const stopAtmosphere = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (gainNodeRef.current && audioCtxRef.current) {
      try {
        gainNodeRef.current.gain.linearRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 1);
        setTimeout(() => {
          audioCtxRef.current?.close();
          audioCtxRef.current = null;
        }, 1000);
      } catch {
        // Safe fallback
      }
    }
    setIsPlaying(false);
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAtmosphere();
    } else {
      startAtmosphere();
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      title={isPlaying ? "Mute Documentary Soundscape" : "Play Ambient Soundscape"}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
        isPlaying
          ? 'bg-terracotta/20 text-terracotta border border-terracotta/40 shadow-sm'
          : 'bg-charcoal/5 hover:bg-charcoal/10 text-charcoal/70 hover:text-charcoal border border-charcoal/10'
      }`}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-terracotta animate-pulse" />
          <span className="hidden sm:inline">Atmosphere On</span>
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-terracotta"></span>
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 opacity-60" />
          <span className="hidden sm:inline">Audio Atmosphere</span>
          <Sparkles className="w-3 h-3 text-gold opacity-60" />
        </>
      )}
    </button>
  );
};

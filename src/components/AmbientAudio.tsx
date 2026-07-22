import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export const AmbientAudio: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);

  const toggleAudio = () => {
    if (!isPlaying) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.03, ctx.currentTime); // Low ambient volume
        gainNode.connect(ctx.destination);
        gainNodeRef.current = gainNode;

        // Ambient drone oscillator 1 (Low C note - Skyrim atmospheric feel)
        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(65.41, ctx.currentTime); // C2

        // Ambient drone oscillator 2 (Deep fifth - G2)
        const osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(98.0, ctx.currentTime); // G2

        osc1.connect(gainNode);
        osc2.connect(gainNode);

        osc1.start();
        osc2.start();

        osc1Ref.current = osc1;
        osc2Ref.current = osc2;

        setIsPlaying(true);
      } catch (e) {
        console.error('Audio initialization error:', e);
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      onClick={toggleAudio}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-serif transition-all duration-300 ${
        isPlaying
          ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#f3e5ab] shadow-[0_0_12px_rgba(212,175,55,0.3)]'
          : 'bg-[#1a1d24]/80 border-[#d4af37]/30 text-amber-200/60 hover:border-[#d4af37]/70 hover:text-amber-200'
      }`}
      title="Alternar Música e Inmersión Ambiental de Skyrim"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#d4af37] animate-pulse" />
          <span>Ambiente Místico Activo</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-amber-200/50" />
          <span>Música Ambiental</span>
        </>
      )}
    </button>
  );
};

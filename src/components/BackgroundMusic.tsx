import React, { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const BackgroundMusic: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rainNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);

  const startRainSynth = () => {
    // Initialize AudioContext
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    // Create pink noise buffer for rain sound
    const bufferSize = ctx.sampleRate * 4; // 4 seconds loop
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Pink noise filtering variables
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      b6 = white * 0.115926;
      
      // Add a tiny bit of random crackle (raindrops hitting window)
      let crackle = 0;
      if (Math.random() < 0.00015) {
        crackle = (Math.random() * 2 - 1) * 0.6;
      }
      
      data[i] = (pink * 0.08) + crackle;
    }

    // Audio graph
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    // Lowpass filter to make it sound like it's outside the window
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, ctx.currentTime);
    filter.Q.setValueAtTime(1, ctx.currentTime);

    // Gain node for smooth volume transitions
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 1.5); // Fade in

    // Connect
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    // Play
    source.start(0);

    // Save refs
    rainNodeRef.current = source;
    gainNodeRef.current = gain;
    filterNodeRef.current = filter;
  };

  const stopRainSynth = () => {
    const ctx = audioCtxRef.current;
    const source = rainNodeRef.current;
    const gain = gainNodeRef.current;

    if (ctx && source && gain) {
      // Fade out
      gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.5);

      setTimeout(() => {
        try {
          source.stop();
          ctx.close();
        } catch (e) {
          console.warn('Audio cleanup issue', e);
        }
        audioCtxRef.current = null;
        rainNodeRef.current = null;
        gainNodeRef.current = null;
      }, 600);
    }
  };

  const togglePlayback = async () => {
    if (!isPlaying) {
      try {
        startRainSynth();
        setIsPlaying(true);
      } catch (err) {
        console.error('Failed to play audio:', err);
      }
    } else {
      stopRainSynth();
      setIsPlaying(false);
    }
  };

  return (
    <button
      onClick={togglePlayback}
      aria-label="Toggle ambient rain sound"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 100,
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        backgroundColor: isPlaying ? 'var(--color-gold)' : 'rgba(11, 12, 16, 0.8)',
        border: '1.5px solid var(--color-gold)',
        color: isPlaying ? 'var(--color-ink)' : 'var(--color-gold)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      }}
      className="music-toggle-btn"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.15) rotate(15deg)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
      }}
    >
      {isPlaying ? (
        <Volume2 size={22} style={{ animation: 'pulse 1.5s infinite ease-in-out' }} />
      ) : (
        <VolumeX size={22} />
      )}
      
      {/* Mini floating notes / steam indicator */}
      {isPlaying && (
        <div
          style={{
            position: 'absolute',
            top: '-15px',
            fontSize: '12px',
            color: 'var(--color-gold)',
            fontFamily: 'var(--font-handwritten)',
            animation: 'floatUp 2s infinite ease-in-out',
            pointerEvents: 'none',
          }}
        >
          ~ rainy ambient ~
        </div>
      )}

      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(5px); opacity: 0; }
          50% { opacity: 0.8; }
          100% { transform: translateY(-15px); opacity: 0; }
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
      `}</style>
    </button>
  );
};

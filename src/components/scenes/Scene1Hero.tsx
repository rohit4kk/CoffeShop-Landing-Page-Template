import React from 'react';
import { RainCanvas } from '../RainCanvas';

export const Scene1Hero: React.FC = () => {
  return (
    <section
      id="scene-hero"
      className="scene"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: 'var(--color-rain-bg)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 2rem',
        color: '#fff',
      }}
    >
      {/* Background Rain Effect */}
      <RainCanvas intensity={80} />

      {/* Sketched City Skyline (Subtle Silhouette in background) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '40vh',
          zIndex: 1,
          opacity: 0.15,
          pointerEvents: 'none',
        }}
      >
        <svg
          viewBox="0 0 1440 400"
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          style={{ stroke: '#ffffff', fill: '#000000', strokeWidth: 1.5 }}
        >
          {/* Hand-drawn look city skyline */}
          <path d="M 0 400 L 0 320 Q 20 310 40 320 L 70 200 L 100 210 L 130 150 L 160 160 L 200 300 Q 230 280 260 290 L 300 120 L 350 140 L 390 350 L 450 330 L 480 80 L 520 90 L 560 300 L 610 280 L 650 190 L 690 200 L 740 310 L 790 320 L 820 110 L 870 120 L 910 280 L 960 290 L 1010 170 L 1060 180 L 1100 350 L 1150 330 L 1190 100 L 1230 110 L 1280 320 L 1340 310 Q 1390 280 1440 300 L 1440 400 Z" />
        </svg>
      </div>

      {/* Floating Sketches (Cloud outline, stars) */}
      <div
        className="floating-cloud"
        style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          opacity: 0.25,
          zIndex: 1,
          animation: 'drift 25s infinite linear',
        }}
      >
        <svg width="150" height="80" viewBox="0 0 150 80" style={{ fill: 'none', stroke: '#ffffff', strokeWidth: 1.5 }}>
          <path d="M 20 50 Q 10 40 20 30 Q 30 15 50 20 Q 70 5 95 20 Q 120 10 130 30 Q 145 40 135 55 Q 125 70 100 65 Q 90 75 70 70 Q 50 75 35 65 Q 15 70 20 50 Z" />
        </svg>
      </div>

      {/* Flickering Streetlamp */}
      <div
        style={{
          position: 'absolute',
          right: '15%',
          bottom: '10%',
          zIndex: 3,
          width: '120px',
          height: '400px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <svg
          viewBox="0 0 100 400"
          width="100%"
          height="100%"
          style={{ fill: 'none', stroke: '#ffffff', strokeWidth: 2 }}
        >
          {/* Post */}
          <path d="M 50 400 L 50 100" />
          <path d="M 40 400 L 60 400" />
          {/* Curved Bracket */}
          <path d="M 50 150 Q 30 130 30 110" />
          {/* Lamp Shade */}
          <path d="M 20 110 L 40 110 L 35 90 L 25 90 Z" fill="#222" />
          {/* Bulb/Glass */}
          <path d="M 27 110 A 5 5 0 0 0 33 110 Z" fill="var(--color-rain-glow)" style={{ filter: 'drop-shadow(0 0 15px var(--color-rain-glow))', animation: 'flicker 4s infinite' }} />
        </svg>
        {/* Glow Overlay */}
        <div
          style={{
            position: 'absolute',
            top: '80px',
            right: '55px',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 210, 255, 0.45) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 1,
            animation: 'flicker-glow 4s infinite',
          }}
        />
      </div>

      {/* Editorial Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          textAlign: 'center',
          maxWidth: '900px',
        }}
      >
        <p
          className="handwritten"
          style={{
            color: 'var(--color-rain-glow)',
            marginBottom: '1rem',
            letterSpacing: '0.1em',
            opacity: 0.85,
          }}
        >
          ~ the rain brings quiet secrets ~
        </p>
        
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            lineHeight: 1.1,
            marginBottom: '2rem',
            color: '#fff',
            textShadow: '0 10px 30px rgba(0,0,0,0.5)',
          }}
        >
          Some Places Are<br />
          <span style={{ color: 'transparent', WebkitTextStroke: '1px #fff' }}>Meant To Be</span><br />
          Rediscovered
        </h1>

        <p
          style={{
            fontSize: '1.1rem',
            fontFamily: 'var(--font-sans)',
            fontWeight: 300,
            opacity: 0.7,
            maxWidth: '500px',
            margin: '0 auto',
            lineHeight: 1.6,
          }}
        >
          Down a winding city alley, hidden within the storm, lies a sanctuary for thinkers, dreamers, and slow moments.
        </p>
      </div>

      {/* Interactive Scroll Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '40px',
          zIndex: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          cursor: 'pointer',
        }}
      >
        <span
          className="handwritten"
          style={{
            color: 'var(--color-rain-glow)',
            fontSize: '1.2rem',
            marginBottom: '0.5rem',
            animation: 'bounce 2s infinite',
          }}
        >
          Scroll Downwards
        </span>
        <svg
          width="24"
          height="40"
          viewBox="0 0 24 40"
          style={{ fill: 'none', stroke: 'var(--color-rain-glow)', strokeWidth: 1.5 }}
        >
          <rect x="2" y="2" width="20" height="36" rx="10" />
          <line x1="12" y1="10" x2="12" y2="20" style={{ animation: 'scroll-wheel 1.5s infinite' }} />
        </svg>
      </div>

      {/* Styles */}
      <style>{`
        @keyframes drift {
          0% { transform: translateX(0); }
          50% { transform: translateX(30px) translateY(10px); }
          100% { transform: translateX(0); }
        }
        @keyframes flicker {
          0%, 100% { opacity: 1; fill: var(--color-rain-glow); }
          41% { opacity: 0.95; }
          42% { opacity: 0.3; fill: #111; }
          43% { opacity: 1; fill: var(--color-rain-glow); }
          75% { opacity: 1; }
          76% { opacity: 0.4; fill: #111; }
          78% { opacity: 1; fill: var(--color-rain-glow); }
        }
        @keyframes flicker-glow {
          0%, 100% { opacity: 1; transform: scale(1); }
          42% { opacity: 0.2; transform: scale(0.8); }
          43% { opacity: 1; transform: scale(1); }
          76% { opacity: 0.3; transform: scale(0.9); }
          78% { opacity: 1; transform: scale(1); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes scroll-wheel {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(10px); opacity: 0; }
        }
      `}</style>
    </section>
  );
};
export default Scene1Hero;

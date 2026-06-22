import React from 'react';

export const Scene2Facade: React.FC = () => {
  return (
    <section
      id="scene-facade"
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
        zIndex: 3,
      }}
    >
      {/* Decorative Organic Sketch Lines Framing */}
      <div
        style={{
          position: 'absolute',
          top: '5%',
          left: '5%',
          right: '5%',
          bottom: '5%',
          border: '1.5px dashed rgba(255, 255, 255, 0.1)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Main Content Layout: Split Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          width: '100%',
          maxWidth: '1200px',
          gap: '4rem',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Left Side: Editorial Story */}
        <div style={{ textAlign: 'left' }}>
          <span
            className="handwritten"
            style={{
              color: 'var(--color-gold)',
              fontSize: '1.4rem',
              display: 'block',
              marginBottom: '1rem',
            }}
          >
            No. 42, The Alley of Whispers
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontFamily: 'var(--font-serif)',
              textTransform: 'uppercase',
              color: '#fff',
              marginBottom: '2rem',
              lineHeight: 1.2,
            }}
          >
            A Quiet Corner <br />
            <span style={{ color: 'var(--color-gold)' }}>Of The City</span>
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 300,
              fontSize: '1.05rem',
              color: 'rgba(255, 255, 255, 0.75)',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
              maxWidth: '500px',
            }}
          >
            Follow the warm amber light escaping through rain-swept windows. Listen for the faint, steady rattle of steam, the aroma of ground coffee, and the quiet crackle of paper pages.
          </p>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 300,
              fontSize: '1.05rem',
              color: 'rgba(255, 255, 255, 0.75)',
              lineHeight: 1.8,
              maxWidth: '500px',
            }}
          >
            This is not a shop. It is a sketchbook you can step inside.
          </p>
        </div>

        {/* Right Side: Sketched Shop Front facade with swinging sign */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '450px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Shop facade graphic (wobbly SVG) */}
          <svg
            viewBox="0 0 400 450"
            width="100%"
            height="100%"
            style={{ fill: 'none', stroke: '#ffffff', strokeWidth: 1.8, zIndex: 2 }}
          >
            {/* Wall Outline */}
            <path d="M 50 400 L 50 120 L 350 120 L 350 400" />
            {/* Awning/Roof (sketched tiles) */}
            <path d="M 30 120 L 50 70 L 350 70 L 370 120 Z" />
            <path d="M 30 120 C 50 130 70 110 90 120 C 110 130 130 110 150 120 C 170 130 190 110 210 120 C 230 130 250 110 270 120 C 290 130 310 110 330 120 C 350 130 370 110 370 120" />
            
            {/* Window Outline */}
            <path d="M 80 180 L 220 180 L 220 320 L 80 320 Z" />
            {/* Window Panes */}
            <line x1="150" y1="180" x2="150" y2="320" />
            <line x1="80" y1="250" x2="220" y2="250" />
            
            {/* Warm Window Glow (Behind window) */}
            <rect
              x="82"
              y="182"
              width="136"
              height="136"
              fill="url(#amber-window-glow)"
              stroke="none"
              style={{ mixBlendMode: 'screen' }}
            />

            {/* Door outline (Entrance hint) */}
            <path d="M 260 200 L 330 200 L 330 400 L 260 400 Z" />
            <circle cx="315" cy="300" r="4" fill="#fff" />

            {/* Bracket for swinging sign */}
            <path d="M 50 160 L 15 160 Q 5 165 15 170" />
            
            {/* Ambient gradients */}
            <defs>
              <radialGradient id="amber-window-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 157, 0, 0.45)" />
                <stop offset="50%" stopColor="rgba(255, 157, 0, 0.2)" />
                <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
              </radialGradient>
            </defs>
          </svg>

          {/* Swinging Sign (Absolute positioned over the bracket) */}
          <div
            style={{
              position: 'absolute',
              top: '158px',
              left: 'calc(50% - 170px)',
              transformOrigin: '50% 0%',
              animation: 'swing 6s infinite ease-in-out',
              zIndex: 3,
              cursor: 'pointer',
            }}
            className="swinging-sign"
          >
            {/* Chains (SVG) */}
            <svg width="60" height="40" viewBox="0 0 60 40" style={{ fill: 'none', stroke: '#ffffff', strokeWidth: 1.5 }}>
              <line x1="15" y1="0" x2="10" y2="30" />
              <line x1="45" y1="0" x2="50" y2="30" />
            </svg>
            {/* Sketched Wooden Sign Board */}
            <div
              style={{
                width: '100px',
                height: '70px',
                backgroundColor: '#1b1a1f',
                border: '1.8px solid #fff',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 16px rgba(0,0,0,0.4)',
                padding: '4px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '9px',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  fontWeight: '600',
                  color: '#fff',
                }}
              >
                THE INK &
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  fontWeight: '800',
                  color: 'var(--color-gold)',
                }}
              >
                BEAN
              </span>
              {/* Steaming mug outline */}
              <svg width="20" height="15" viewBox="0 0 20 15" style={{ fill: 'none', stroke: 'var(--color-gold)', strokeWidth: 1.2, marginTop: '2px' }}>
                <path d="M 5 5 L 13 5 Q 15 5 15 7 L 15 11 Q 15 13 13 13 L 5 13 Q 3 13 3 11 L 3 7 Q 3 5 5 5 Z" />
                <path d="M 15 7 Q 18 7 18 9 Q 18 11 15 11" />
                <path d="M 6 3 Q 7 1 8 3" />
                <path d="M 10 3 Q 11 1 12 3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes swing {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
      `}</style>
    </section>
  );
};
export default Scene2Facade;

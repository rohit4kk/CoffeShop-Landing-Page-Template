import React, { useState, useRef, useEffect } from 'react';

export const Scene4Alchemy: React.FC = () => {
  const [isPouring, setIsPouring] = useState(false);
  const [coffeeLevel, setCoffeeLevel] = useState(20); // starts partially filled
  const [kettlePos, setKettlePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Keep track of relative position to trigger kettle tilt
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Position the kettle near the cursor
    setKettlePos({ x: x - 400, y: y - 100 });
  };

  useEffect(() => {
    let timer: number;
    if (isPouring) {
      timer = window.setInterval(() => {
        setCoffeeLevel((prev) => Math.min(80, prev + 0.5));
      }, 50);
    }
    return () => clearInterval(timer);
  }, [isPouring]);

  return (
    <section
      ref={containerRef}
      id="scene-alchemy"
      className="scene notebook-page"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPouring(true)}
      onMouseLeave={() => {
        setIsPouring(false);
        // Slowly reset coffee level over time
      }}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: 'var(--color-parchment)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 2rem',
        color: 'var(--color-ink)',
        zIndex: 3,
      }}
    >
      {/* Coffee stains */}
      <div className="coffee-stain" style={{ bottom: '10%', left: '8%', width: '220px', height: '200px', transform: 'rotate(15deg)' }} />
      <div className="coffee-stain" style={{ top: '15%', right: '12%', width: '130px', height: '140px', opacity: 0.2 }} />

      {/* Main Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          width: '100%',
          maxWidth: '1200px',
          gap: '4rem',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Left column: The Interactive Brewer */}
        <div
          style={{
            position: 'relative',
            height: '480px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Sketchy Drip Station */}
          <svg
            viewBox="0 0 300 400"
            width="250"
            height="350"
            style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 2 }}
          >
            {/* The Metal Stand */}
            <path d="M 60 370 L 60 100 L 170 100" />
            <path d="M 40 370 L 260 370" />
            <path d="M 170 100 A 15 15 0 0 1 185 115 L 185 130" />
            {/* Ring holding filter */}
            <ellipse cx="185" cy="130" rx="25" ry="5" />

            {/* Glass Dripper (V60 shape) */}
            <path d="M 155 130 L 215 130 L 195 190 L 175 190 Z" />
            {/* Paper Filter inside */}
            <path d="M 158 127 L 212 127 L 185 175 Z" style={{ strokeDasharray: '4 2' }} />

            {/* Coffee Carafe below */}
            <path d="M 155 240 L 215 240 L 235 340 Q 235 350 225 350 L 145 350 Q 135 350 135 340 Z" />
            <path d="M 155 240 Q 185 230 215 240" />
            {/* Carafe Handle */}
            <path d="M 225 260 Q 255 280 230 320" />

            {/* Coffee Liquid inside carafe (Dynamic height based on state) */}
            <path
              d={`M ${155 + (80 - coffeeLevel) * 0.2} ${350 - coffeeLevel} 
                 L ${215 - (80 - coffeeLevel) * 0.2} ${350 - coffeeLevel} 
                 L ${235 - 3} 340 
                 Q 235 348 225 348 
                 L 145 348 
                 Q 135 348 135 340 Z`}
              fill="rgba(84, 58, 38, 0.75)"
              stroke="none"
            />

            {/* Falling Coffee Droplets (If pouring) */}
            {isPouring && (
              <>
                <circle cx="185" cy="205" r="3" fill="var(--color-ink)" className="drop-1" />
                <circle cx="185" cy="225" r="2.5" fill="var(--color-ink)" className="drop-2" />
                <circle cx="185" cy="245" r="2" fill="var(--color-ink)" className="drop-3" />
              </>
            )}
          </svg>

          {/* Steaming doodles rising from the cup */}
          <div
            style={{
              position: 'absolute',
              bottom: '160px',
              left: 'calc(50% - 15px)',
              width: '30px',
              height: '80px',
              pointerEvents: 'none',
            }}
          >
            {isPouring && (
              <>
                <span className="steam-line s-1">~</span>
                <span className="steam-line s-2">s</span>
                <span className="steam-line s-3">~</span>
              </>
            )}
          </div>

          {/* Sketched Kettle (Follows cursor, tilts when hovering section) */}
          <div
            style={{
              position: 'absolute',
              top: '40px',
              left: '180px',
              transform: `translate(${Math.min(50, Math.max(-100, kettlePos.x))}px, ${Math.min(30, Math.max(-80, kettlePos.y))}px) rotate(${isPouring ? '-35deg' : '0deg'})`,
              transition: 'transform 0.4s ease-out',
              pointerEvents: 'none',
              zIndex: 5,
            }}
          >
            {/* Kettle SVG */}
            <svg
              width="150"
              height="100"
              viewBox="0 0 150 100"
              style={{ fill: '#f4eee1', stroke: 'var(--color-ink)', strokeWidth: 2 }}
            >
              {/* Body */}
              <path d="M 40 80 Q 30 50 45 30 L 105 30 Q 120 50 110 80 Z" />
              {/* Lid */}
              <path d="M 55 30 Q 75 20 95 30 Z" />
              <circle cx="75" cy="20" r="4" />
              {/* Handle */}
              <path d="M 42 40 Q 15 45 42 75" />
              {/* Spout */}
              <path d="M 105 65 Q 135 60 145 30 L 140 28 Q 130 55 105 58 Z" />
            </svg>

            {/* Pouring water stream */}
            {isPouring && (
              <svg
                width="100"
                height="150"
                viewBox="0 0 100 150"
                style={{
                  position: 'absolute',
                  top: '18px',
                  left: '128px',
                  fill: 'none',
                  stroke: 'rgba(0, 210, 255, 0.4)',
                  strokeWidth: 1.5,
                  strokeDasharray: '4 4',
                  animation: 'dash 1s infinite linear',
                }}
              >
                <path d="M 5 0 Q -20 60 30 110" />
              </svg>
            )}
          </div>
        </div>

        {/* Right column: Tasting Notes & Poetry */}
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
            Slow Craft Alchemy
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontFamily: 'var(--font-serif)',
              color: 'var(--color-ink)',
              textTransform: 'uppercase',
              marginBottom: '2rem',
            }}
          >
            Brewed For <br />
            Slow Moments
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 400,
              fontSize: '1rem',
              color: 'var(--color-pencil)',
              lineHeight: 1.7,
              marginBottom: '2rem',
            }}
          >
            Hover or move your mouse near the brewer to pour hot water. Watch the steam bloom and the coffee level rise. We measure our extraction not in seconds, but in sentences written, pages turned, and thoughts cleared.
          </p>

          {/* Floating Tasting Notes Checklist */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {[
              { title: 'The Roast Profile', text: 'Single-origin washed Ethiopian, roasted light to preserve floral notes.' },
              { title: 'The Water Temp', text: 'Exactly 94°C, drawn from rain-filtered reservoirs.' },
              { title: 'The Tasting Note', text: 'Subtle notes of jasmine, orange blossom, and damp earth.' },
            ].map((note, idx) => (
              <div
                key={idx}
                style={{
                  borderLeft: '2.5px solid var(--color-gold)',
                  paddingLeft: '1.2rem',
                  transform: `rotate(${(idx - 1) * 0.8}deg)`,
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.03) rotate(0deg)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = `rotate(${(idx - 1) * 0.8}deg)`;
                }}
              >
                <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-ink)', fontSize: '1.05rem', marginBottom: '0.2rem' }}>
                  {note.title}
                </h4>
                <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-pencil)', fontSize: '0.9rem' }}>
                  {note.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes dash {
          to { strokeDashoffset: -20; }
        }
        .steam-line {
          position: absolute;
          font-family: var(--font-handwritten);
          font-size: 1.8rem;
          color: var(--color-stain-dark);
          opacity: 0;
          font-weight: bold;
        }
        .s-1 {
          left: 5px;
          animation: steam-float 2.5s infinite linear;
        }
        .s-2 {
          left: 12px;
          animation: steam-float 2.2s infinite linear 0.7s;
        }
        .s-3 {
          left: -2px;
          animation: steam-float 2.8s infinite linear 1.4s;
        }
        @keyframes steam-float {
          0% { transform: translateY(10px) scale(0.7) rotate(0deg); opacity: 0; }
          30% { opacity: 0.6; }
          80% { opacity: 0.2; }
          100% { transform: translateY(-70px) scale(1.4) rotate(15deg); opacity: 0; }
        }
        .drop-1 { animation: drip 1.2s infinite linear; }
        .drop-2 { animation: drip 1.2s infinite linear 0.4s; }
        .drop-3 { animation: drip 1.2s infinite linear 0.8s; }
        @keyframes drip {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(80px); opacity: 0; }
        }
      `}</style>
    </section>
  );
};
export default Scene4Alchemy;

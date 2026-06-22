import React, { useState } from 'react';

interface LoungeCard {
  title: string;
  annot: string;
  desc: string;
  doodle: React.ReactNode;
  gridArea: string;
}

export const Scene5CozyLounge: React.FC = () => {
  const [tilt, setTilt] = useState<{ [key: number]: { x: number; y: number } }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const angleX = (yc - y) / 12; // cap tilt
    const angleY = (x - xc) / 12;

    setTilt((prev) => ({
      ...prev,
      [idx]: { x: angleX, y: angleY },
    }));
  };

  const handleMouseLeave = (idx: number) => {
    setTilt((prev) => ({
      ...prev,
      [idx]: { x: 0, y: 0 },
    }));
  };

  const cards: LoungeCard[] = [
    {
      title: 'The Fireside Lounge',
      annot: '— page 12 of journal',
      desc: 'Warm leather armchairs gathered around a crackling stone fireplace. Perfect for conversations that stretch into the early morning.',
      gridArea: '1 / 1 / 2 / 3', // spans 2 columns
      doodle: (
        <svg viewBox="0 0 100 60" width="80" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.2 }}>
          {/* Fireplace sketch */}
          <path d="M 10 50 L 90 50 L 80 15 L 20 15 Z" />
          <path d="M 30 50 Q 50 25 70 50" fill="rgba(255,157,0,0.1)" />
          {/* Steaming logs */}
          <line x1="38" y1="48" x2="62" y2="40" />
          <line x1="62" y1="48" x2="38" y2="40" />
          {/* Sparkles */}
          <path d="M 45 30 Q 47 25 45 20 M 55 25 Q 57 20 55 15" />
        </svg>
      ),
    },
    {
      title: 'The Attic Library',
      annot: '— high above the street',
      desc: 'Hundreds of antique books lining dusty oak shelves. Soft dust motes dance in the light of low hanging green desk lamps.',
      gridArea: '1 / 3 / 3 / 4', // spans 2 rows
      doodle: (
        <svg viewBox="0 0 60 100" width="45" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.2 }}>
          {/* Bookshelf sketch */}
          <path d="M 5 5 L 5 95 M 55 5 L 55 95" />
          <line x1="5" y1="30" x2="55" y2="30" />
          <line x1="5" y1="65" x2="55" y2="65" />
          {/* Leaning books */}
          <rect x="10" y="10" width="10" height="20" />
          <rect x="23" y="8" width="12" height="22" />
          <path d="M 40 10 L 48 26 L 52 25 L 44 9 Z" />
          {/* Lower shelf books */}
          <rect x="8" y="40" width="8" height="25" />
          <rect x="18" y="42" width="8" height="23" />
          <rect x="28" y="40" width="9" height="25" />
        </svg>
      ),
    },
    {
      title: 'The Silent Nook',
      annot: '— corner seat reserved',
      desc: 'A single leather stool tucked behind heavy velvet drapes. Designed specifically for deep focus or daydreaming.',
      gridArea: '2 / 1 / 3 / 2',
      doodle: (
        <svg viewBox="0 0 80 80" width="50" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.2 }}>
          {/* Inkwell and quill */}
          <path d="M 25 55 A 15 15 0 0 0 55 55 Z" />
          <line x1="40" y1="40" x2="65" y2="15" />
          <path d="M 60 20 Q 65 10 70 15 Z" fill="var(--color-ink)" />
          {/* Ink splats */}
          <circle cx="20" cy="60" r="1.5" fill="var(--color-ink)" />
          <circle cx="15" cy="50" r="1" fill="var(--color-ink)" />
        </svg>
      ),
    },
    {
      title: 'Analog Audio Room',
      annot: '— soft jazz sounds',
      desc: 'A curated collection of vintage vinyl records. Listen to low-fidelity jazz and acoustic city blues humming from the tubes.',
      gridArea: '2 / 2 / 3 / 3',
      doodle: (
        <svg viewBox="0 0 80 80" width="50" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.2 }}>
          {/* Vinyl record player sketch */}
          <rect x="10" y="20" width="60" height="50" rx="4" />
          <circle cx="35" cy="45" r="18" />
          <circle cx="35" cy="45" r="5" fill="var(--color-ink)" />
          {/* Tonearm */}
          <path d="M 60 30 L 50 30 L 45 42 L 42 41" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="scene-lounge"
      className="scene notebook-page"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: 'var(--color-parchment)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '5rem 2rem',
        color: 'var(--color-ink)',
        zIndex: 3,
      }}
    >
      {/* Torn paper texture header */}
      <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '700px', position: 'relative', zIndex: 2 }}>
        <span
          className="handwritten"
          style={{
            color: 'var(--color-gold)',
            fontSize: '1.5rem',
            display: 'block',
            marginBottom: '0.5rem',
          }}
        >
          ~ Spatial Journal ~
        </span>
        <h2
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontFamily: 'var(--font-serif)',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}
        >
          Our Cozy Hideaways
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '1.05rem',
            color: 'var(--color-pencil)',
            fontWeight: 400,
          }}
        >
          Each room within the cafe represents a different page in our travel log. Select a corner that matches your mood today.
        </p>
      </div>

      {/* Bento Grid (Torn-paper cards) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gridAutoRows: 'minmax(220px, auto)',
          width: '100%',
          maxWidth: '1200px',
          gap: '2.5rem',
          position: 'relative',
          zIndex: 2,
          perspective: '1000px',
        }}
        className="bento-grid"
      >
        {cards.map((card, idx) => {
          const cardTilt = tilt[idx] || { x: 0, y: 0 };
          return (
            <div
              key={idx}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              style={{
                gridArea: window.innerWidth > 768 ? card.gridArea : 'auto',
                backgroundColor: '#ffffff',
                border: '1.5px solid var(--color-ink)',
                borderRadius: '8px',
                padding: '2.5rem 2rem',
                position: 'relative',
                boxShadow: '0 8px 24px rgba(32, 26, 21, 0.08)',
                cursor: 'pointer',
                transform: `rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg) scale(1.01)`,
                transition: 'transform 0.1s ease-out, box-shadow 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
              className="bento-card"
            >
              {/* Notebook binding/punched holes simulation at the top of card */}
              <div
                style={{
                  position: 'absolute',
                  top: '-10px',
                  left: '10%',
                  right: '10%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  pointerEvents: 'none',
                }}
              >
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: '10px',
                      height: '10px',
                      backgroundColor: 'var(--color-parchment)',
                      border: '1.2px solid var(--color-ink)',
                      borderRadius: '50%',
                    }}
                  />
                ))}
              </div>

              {/* Card Header */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.5rem',
                      color: 'var(--color-ink)',
                    }}
                  >
                    {card.title}
                  </h3>
                  <span className="handwritten" style={{ fontSize: '1.1rem', color: 'var(--color-gold)' }}>
                    {card.annot}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.95rem',
                    color: 'var(--color-pencil)',
                    lineHeight: 1.6,
                    marginTop: '1rem',
                  }}
                >
                  {card.desc}
                </p>
              </div>

              {/* Sketched Doodle at Bottom */}
              <div style={{ alignSelf: 'flex-end', opacity: 0.75 }}>
                {card.doodle}
              </div>
            </div>
          );
        })}
      </div>

      {/* Media Query / Grid override styles */}
      <style>{`
        @media (max-width: 900px) {
          .bento-grid {
            grid-template-columns: 1fr !important;
          }
          .bento-card {
            grid-area: auto !important;
          }
        }
      `}</style>
    </section>
  );
};
export default Scene5CozyLounge;

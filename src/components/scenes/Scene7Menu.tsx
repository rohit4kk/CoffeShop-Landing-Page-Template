import React, { useState } from 'react';

interface CoffeeItem {
  name: string;
  price: string;
  origin: string;
  notes: string;
  doodle: React.ReactNode;
  attributes: { label: string; val: number }[];
}

export const Scene7Menu: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const menuItems: CoffeeItem[] = [
    {
      name: 'Midnight Lavender Brew',
      price: '$7.5',
      origin: 'Ethiopia (Washed)',
      notes: 'Slow cold extraction infused with fresh organic lavender buds and dark charcoal honey syrup. Clean, deeply floral, mysterious.',
      attributes: [
        { label: 'Aroma', val: 90 },
        { label: 'Acidity', val: 75 },
        { label: 'Body', val: 50 },
        { label: 'Slow vibe', val: 95 },
      ],
      doodle: (
        <svg viewBox="0 0 100 120" width="80" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.5 }}>
          {/* Lavender flower & bottle/glass */}
          <path d="M 50 110 L 50 40" style={{ strokeDasharray: '2 2' }} />
          {/* Lavender sprigs */}
          <circle cx="50" cy="50" r="3" fill="var(--color-ink)" />
          <circle cx="45" cy="55" r="2.5" fill="var(--color-ink)" />
          <circle cx="55" cy="55" r="2.5" fill="var(--color-ink)" />
          <circle cx="50" cy="62" r="3.5" fill="var(--color-ink)" />
          <circle cx="43" cy="68" r="3" fill="var(--color-ink)" />
          <circle cx="57" cy="68" r="3" fill="var(--color-ink)" />
          
          {/* Highball coffee glass */}
          <path d="M 35 70 L 40 110 L 60 110 L 65 70 Z" />
          {/* Ice blocks inside */}
          <rect x="42" y="85" width="12" height="12" transform="rotate(15 42 85)" />
          {/* Liquid level */}
          <line x1="38" y1="80" x2="62" y2="80" />
        </svg>
      ),
    },
    {
      name: 'Honeycomb Steam Latte',
      price: '$8.0',
      origin: 'Colombia & Honeycomb',
      notes: 'Double shot espresso steamed with raw oat milk, folded with house-made honeycomb sugar shards and cardamom dust. Sweet, warming, comforting.',
      attributes: [
        { label: 'Aroma', val: 85 },
        { label: 'Acidity', val: 40 },
        { label: 'Body', val: 85 },
        { label: 'Slow vibe', val: 90 },
      ],
      doodle: (
        <svg viewBox="0 0 100 120" width="80" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.5 }}>
          {/* Coffee mug with honeycomb hexagons */}
          <path d="M 30 50 C 30 85 35 95 50 95 C 65 95 70 85 70 50 Z" />
          <ellipse cx="50" cy="50" rx="20" ry="5" />
          <path d="M 70 60 Q 82 60 82 70 Q 82 80 70 80" />
          {/* Honeycomb outline */}
          <path d="M 45 65 L 53 65 L 57 72 L 53 79 L 45 79 L 41 72 Z" />
          <path d="M 53 65 L 61 65 L 65 72 L 61 79 L 53 79" />
        </svg>
      ),
    },
    {
      name: 'Smoked Rosemary Mist',
      price: '$8.5',
      origin: 'Guatemala (Smoked)',
      notes: 'Cold brew shaken over wood smoke, topped with salted cardamom foam and a charred fresh rosemary sprig. Herbaceous, complex, campfire-inspired.',
      attributes: [
        { label: 'Aroma', val: 95 },
        { label: 'Acidity', val: 60 },
        { label: 'Body', val: 70 },
        { label: 'Slow vibe', val: 88 },
      ],
      doodle: (
        <svg viewBox="0 0 100 120" width="80" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.5 }}>
          {/* Smoke glass and branch */}
          <path d="M 35 55 L 65 55 L 60 105 L 40 105 Z" />
          {/* Rosemary sprig leaning inside */}
          <path d="M 30 115 L 75 45" />
          {/* Small leaves along stem */}
          <line x1="45" y1="91" x2="38" y2="85" />
          <line x1="50" y1="84" x2="58" y2="78" />
          <line x1="55" y1="76" x2="48" y2="70" />
          <line x1="62" y1="65" x2="70" y2="59" />
          
          {/* Smoke lines */}
          <path d="M 42 42 Q 40 30 45 20 M 55 45 Q 58 35 52 25" style={{ strokeDasharray: '3 2' }} />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="scene-menu"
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
      {/* Background Coffee Stains */}
      <div className="coffee-stain" style={{ top: '5%', left: '8%', width: '180px', height: '170px' }} />
      <div className="coffee-stain" style={{ bottom: '8%', right: '5%', width: '250px', height: '240px', transform: 'rotate(-45deg)' }} />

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
          ~ The Alchemist's Ledger ~
        </span>
        <h2
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontFamily: 'var(--font-serif)',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}
        >
          Collectible Signature Brews
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '1.05rem',
            color: 'var(--color-pencil)',
            fontWeight: 400,
          }}
        >
          Hover over each signature card to reveal its details, ingredients, and flavor attributes.
        </p>
      </div>

      {/* Collectible Cards List */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          width: '100%',
          maxWidth: '1200px',
          gap: '3rem',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {menuItems.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                backgroundColor: '#ffffff',
                border: '1.8px solid var(--color-ink)',
                borderRadius: '6px',
                padding: '2.5rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: isHovered
                  ? '0 15px 35px rgba(32, 26, 21, 0.15), inset 0 0 15px rgba(197, 160, 89, 0.1)'
                  : '0 8px 24px rgba(32, 26, 21, 0.05)',
                transform: isHovered ? 'translateY(-10px) rotate(1.5deg)' : 'translateY(0) rotate(0deg)',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                cursor: 'pointer',
                minHeight: '520px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Coffee spill effect inside card */}
              {isHovered && (
                <div
                  className="coffee-stain"
                  style={{
                    bottom: '-40px',
                    left: '-40px',
                    width: '120px',
                    height: '120px',
                    opacity: 0.25,
                  }}
                />
              )}

              {/* Card Top: Header & Origin */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span
                    className="handwritten"
                    style={{
                      fontSize: '1.1rem',
                      color: 'var(--color-gold)',
                    }}
                  >
                    {item.origin}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--color-ink)',
                    }}
                  >
                    {item.price}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.6rem',
                    color: 'var(--color-ink)',
                    margin: '0.8rem 0 1.2rem',
                    lineHeight: 1.2,
                  }}
                >
                  {item.name}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.92rem',
                    color: 'var(--color-pencil)',
                    lineHeight: 1.6,
                    marginBottom: '2rem',
                  }}
                >
                  {item.notes}
                </p>
              </div>

              {/* Card Middle: Illustration */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: '1rem 0 2rem',
                  transform: isHovered ? 'scale(1.08) rotate(-3deg)' : 'scale(1) rotate(0deg)',
                  transition: 'transform 0.4s ease',
                  opacity: 0.85,
                }}
              >
                {item.doodle}
              </div>

              {/* Card Bottom: Tasting sliders / attributes */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                  borderTop: '1px dashed rgba(32, 26, 21, 0.15)',
                  paddingTop: '1.5rem',
                }}
              >
                {item.attributes.map((attr, aIdx) => (
                  <div key={aIdx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-handwritten)',
                        fontSize: '1.1rem',
                        color: 'var(--color-pencil)',
                      }}
                    >
                      {attr.label}
                    </span>
                    {/* Sketched bar */}
                    <div
                      style={{
                        width: '120px',
                        height: '6px',
                        backgroundColor: 'rgba(32,26,21,0.06)',
                        borderRadius: '3px',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${isHovered ? attr.val : 10}%`, // Animates on hover
                          height: '100%',
                          backgroundColor: 'var(--color-gold)',
                          transition: 'width 0.8s cubic-bezier(0.19, 1, 0.22, 1)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
export default Scene7Menu;

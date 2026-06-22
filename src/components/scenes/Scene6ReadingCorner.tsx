import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const Scene6ReadingCorner: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const container = containerRef.current;

    if (!section || !container) return;

    // Calculate how far to scroll horizontally
    // 4 pages, each 100vw, so total width is 400vw.
    // We scroll the container by the width of the extra pages (300vw).
    const scrollWidth = container.offsetWidth - window.innerWidth;

    const scrollTween = gsap.to(container, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: `+=${scrollWidth}`,
        invalidateOnRefresh: true,
        // markers: true
      },
    });

    return () => {
      scrollTween.scrollTrigger?.kill();
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      style={{
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: 'var(--color-parchment)',
        zIndex: 3,
      }}
    >
      {/* Absolute fixed coffee stains across the slider area */}
      <div className="coffee-stain" style={{ top: '25%', left: '45%', width: '160px', height: '150px', zIndex: 1 }} />

      {/* Spiral wire spine overlaying center to simulate sketchbook binder */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '40px',
          height: '100%',
          background: 'linear-gradient(90deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.05) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-around',
          alignItems: 'center',
          padding: '10px 0',
          zIndex: 10,
          pointerEvents: 'none',
          boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)',
        }}
      >
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              width: '45px',
              height: '14px',
              border: '2.5px solid #4a4a4a',
              borderRadius: '8px',
              backgroundColor: '#dcdcdc',
              boxShadow: '2px 2px 5px rgba(0,0,0,0.2)',
              transform: 'rotate(-5deg)',
            }}
          />
        ))}
      </div>

      {/* Horizontal Slides Container */}
      <div
        ref={containerRef}
        style={{
          display: 'flex',
          height: '100%',
          width: '400vw', // 4 slides
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* PAGE 1: COVER PAGE */}
        <div
          style={{
            width: '100vw',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem 10% 2rem 5%',
            position: 'relative',
          }}
        >
          <div style={{ maxWidth: '500px', textAlign: 'right', marginRight: '5%' }}>
            <span className="handwritten" style={{ color: 'var(--color-gold)', fontSize: '1.8rem', display: 'block' }}>
              Vol. IX
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                textTransform: 'uppercase',
                margin: '1rem 0',
              }}
            >
              The Secret <br />
              Reading Corner
            </h2>
            <p className="handwritten" style={{ fontSize: '1.4rem', color: 'var(--color-pencil)' }}>
              "A catalog of whispers, recipes, and sketches left behind by those who came before..."
            </p>
            <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: 'var(--color-pencil)', fontStyle: 'italic' }}>
              Swipe or scroll to flip through the guestbook →
            </p>
          </div>
        </div>

        {/* PAGE 2: GUEST ENTRY 1 */}
        <div
          style={{
            width: '100vw',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 10%',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', maxWidth: '1000px', width: '100%' }}>
            {/* Left page content */}
            <div style={{ borderRight: '1px dashed var(--color-stain-dark)', paddingRight: '2rem' }}>
              <span className="handwritten" style={{ color: 'var(--color-gold)', display: 'block', marginBottom: '1rem' }}>
                October 14th — Rainy Tuesday
              </span>
              <p
                className="handwritten"
                style={{
                  fontSize: '1.5rem',
                  color: 'var(--color-ink)',
                  lineHeight: 1.6,
                }}
              >
                "I sat here for three hours today, listening to the rain tap against the window. The barista gave me a lavender latte with extra honey. I wrote two letters I probably will never mail. Some days are meant to be slow. I think I will come back when it storm again."
              </p>
              <p className="handwritten" style={{ textAlign: 'right', marginTop: '1.5rem', fontWeight: 'bold' }}>
                — Evelyn K.
              </p>
            </div>

            {/* Right page doodle */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
              <svg viewBox="0 0 100 100" width="160" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.5 }}>
                {/* Hand sketched cup with steam */}
                <path d="M 25 45 C 25 70 30 75 50 75 C 70 75 75 70 75 45 Z" />
                <path d="M 75 50 Q 88 50 88 58 Q 88 66 75 66" />
                <ellipse cx="50" cy="45" rx="25" ry="6" />
                {/* Plate */}
                <ellipse cx="50" cy="80" rx="35" ry="7" />
                {/* Steam trails */}
                <path d="M 40 32 Q 43 25 40 18" />
                <path d="M 50 30 Q 53 20 48 12" />
                <path d="M 60 34 Q 57 24 60 16" />
              </svg>
              <span className="handwritten" style={{ fontSize: '1.1rem', color: 'var(--color-pencil)', marginTop: '1rem' }}>
                Sketch of Evelyn's mug
              </span>
            </div>
          </div>
        </div>

        {/* PAGE 3: GUEST ENTRY 2 (THE MAP) */}
        <div
          style={{
            width: '100vw',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 10%',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem', maxWidth: '1000px', width: '100%' }}>
            {/* Left page: Map */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <svg viewBox="0 0 300 200" width="100%" height="200" style={{ fill: 'none', stroke: 'var(--color-ink)', strokeWidth: 1.5 }}>
                {/* Wobbly Sketch map grid */}
                <rect x="10" y="10" width="280" height="180" rx="4" style={{ strokeDasharray: '4 4' }} />
                {/* Streets */}
                <path d="M 60 10 L 60 190 M 180 10 L 210 190 M 10 70 L 290 80 M 10 140 L 290 130" />
                {/* Buildings */}
                <rect x="80" y="20" width="40" height="30" />
                <rect x="230" y="30" width="40" height="35" />
                <rect x="20" y="90" width="30" height="40" />
                {/* The Cafe spot (marked with X) */}
                <path d="M 115 100 L 125 110 M 125 100 L 115 110" style={{ stroke: 'red', strokeWidth: 2 }} />
                <circle cx="120" cy="105" r="15" style={{ stroke: 'var(--color-gold)', strokeWidth: 1.5, strokeDasharray: '3 2' }} />
                
                {/* Map labels */}
                <text x="140" y="110" fontFamily="var(--font-handwritten)" fontSize="18" fill="var(--color-ink)">Secret Cafe</text>
                <text x="75" y="170" fontFamily="var(--font-handwritten)" fontSize="14" fill="var(--color-pencil)">Rainy Boulevard</text>
                <text x="175" y="160" fontFamily="var(--font-handwritten)" fontSize="12" fill="var(--color-pencil)">The Alley</text>
              </svg>
              <span className="handwritten" style={{ fontSize: '1.2rem', color: 'var(--color-gold)', marginTop: '1rem' }}>
                — "How to find the entrance"
              </span>
            </div>

            {/* Right page notes */}
            <div style={{ borderLeft: '1px dashed var(--color-stain-dark)', paddingLeft: '2rem' }}>
              <span className="handwritten" style={{ color: 'var(--color-gold)', display: 'block', marginBottom: '1rem' }}>
                November 3rd
              </span>
              <p
                className="handwritten"
                style={{
                  fontSize: '1.4rem',
                  color: 'var(--color-ink)',
                  lineHeight: 1.6,
                }}
              >
                "Three blocks down from the central cathedral, make a sharp left when you spot the glowing yellow streetlamp. If you hit the bookstore with the green door, you went too far. It is hidden, but that is the beauty of it."
              </p>
              <p className="handwritten" style={{ textAlign: 'right', marginTop: '1rem', fontWeight: 'bold' }}>
                — Arthur M.
              </p>
            </div>
          </div>
        </div>

        {/* PAGE 4: GUEST ENTRY 3 */}
        <div
          style={{
            width: '100vw',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 5% 2rem 10%',
          }}
        >
          <div style={{ maxWidth: '600px', textAlign: 'left', marginLeft: '5%' }}>
            <span className="handwritten" style={{ color: 'var(--color-gold)', fontSize: '1.4rem' }}>
              A Final Thought
            </span>
            <p
              className="handwritten"
              style={{
                fontSize: '1.6rem',
                color: 'var(--color-ink)',
                lineHeight: 1.6,
                marginTop: '1.5rem',
              }}
            >
              "We write because we forget. We brew coffee because we need to warm our hands. And we come to places like this because we need to remember that the world does not have to be so fast."
            </p>
            <p className="handwritten" style={{ marginTop: '2rem', fontSize: '1.3rem', color: 'var(--color-pencil)', fontStyle: 'italic' }}>
              — Leaf left on page 94
            </p>
            
            {/* Draw a tiny leaf sketch */}
            <svg width="60" height="40" viewBox="0 0 60 40" style={{ fill: 'none', stroke: 'var(--color-gold)', strokeWidth: 1.5, marginTop: '1rem' }}>
              <path d="M 10 30 Q 30 15 50 10" />
              <path d="M 10 30 Q 20 5 45 10 Q 30 35 10 30 Z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Scene6ReadingCorner;

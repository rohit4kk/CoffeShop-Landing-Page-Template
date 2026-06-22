import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const Scene3Entry: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const parchmentContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const leftDoor = leftDoorRef.current;
    const rightDoor = rightDoorRef.current;
    const parchmentContent = parchmentContentRef.current;

    if (!container || !leftDoor || !rightDoor || !parchmentContent) return;

    // Timeline for the door opening sequence
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: '+=150%', // Scroll length of pinning
        pin: true,
        scrub: 1,
        // markers: true // debug
      },
    });

    // Animate door flaps opening & background color shift
    tl.to(leftDoor, {
      xPercent: -100,
      rotateY: -45,
      ease: 'power2.inOut',
    }, 0)
    .to(rightDoor, {
      xPercent: 100,
      rotateY: 45,
      ease: 'power2.inOut',
    }, 0)
    .fromTo(parchmentContent, {
      scale: 0.85,
      opacity: 0,
    }, {
      scale: 1,
      opacity: 1,
      ease: 'power2.out',
    }, 0.2);

    return () => {
      // Cleanup scroll trigger
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === container) t.kill();
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: 'var(--color-rain-bg)',
        overflow: 'hidden',
        perspective: '1200px',
        zIndex: 4,
      }}
    >
      {/* Underlying Parchment Page (Fades & zooms in as doors open) */}
      <div
        ref={parchmentContentRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'var(--color-parchment)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          zIndex: 1,
        }}
        className="notebook-page"
      >
        <div style={{ maxWidth: '800px', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          {/* Decorative coffee ring stain */}
          <div
            className="coffee-stain"
            style={{
              top: '-80px',
              right: '-60px',
              width: '180px',
              height: '180px',
            }}
          />

          <span
            className="handwritten"
            style={{
              fontSize: '1.8rem',
              display: 'block',
              marginBottom: '1rem',
              color: 'var(--color-ink)',
              opacity: 0.65,
            }}
          >
            ~ Step inside ~
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 5vw, 4.5rem)',
              color: 'var(--color-ink)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1.5rem',
            }}
          >
            Entering the <br />
            Journal
          </h2>
          <p
            className="handwritten"
            style={{
              fontSize: '1.6rem',
              color: 'var(--color-pencil)',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.5,
            }}
          >
            "Leave the storm behind. Shake off the rain, find a comfortable stool, and flip to the next page..."
          </p>
        </div>
      </div>

      {/* Double Doors (Split in half) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        {/* Left Door */}
        <div
          ref={leftDoorRef}
          style={{
            flex: 1,
            height: '100%',
            backgroundColor: '#16151b',
            borderRight: '1px solid rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingRight: '2rem',
            transformOrigin: 'left center',
            boxShadow: '10px 0 30px rgba(0,0,0,0.5)',
          }}
        >
          {/* Left Door Details (SVG handle, paneling) */}
          <svg
            width="120"
            height="300"
            viewBox="0 0 120 300"
            style={{ fill: 'none', stroke: '#ffffff', strokeWidth: 1.5, opacity: 0.7 }}
          >
            {/* Panel sketch */}
            <path d="M 20 20 L 100 20 L 100 130 L 20 130 Z" />
            <path d="M 20 160 L 100 160 L 100 280 L 20 280 Z" />
            {/* Door Handle */}
            <path d="M 95 135 L 105 135 L 105 165 L 95 165 Z" fill="#222" />
            <path d="M 100 140 Q 115 145 100 160" />
          </svg>
        </div>

        {/* Right Door */}
        <div
          ref={rightDoorRef}
          style={{
            flex: 1,
            height: '100%',
            backgroundColor: '#16151b',
            borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingLeft: '2rem',
            transformOrigin: 'right center',
            boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
          }}
        >
          {/* Right Door Details */}
          <svg
            width="120"
            height="300"
            viewBox="0 0 120 300"
            style={{ fill: 'none', stroke: '#ffffff', strokeWidth: 1.5, opacity: 0.7 }}
          >
            {/* Panel sketch */}
            <path d="M 20 20 L 100 20 L 100 130 L 20 130 Z" />
            <path d="M 20 160 L 100 160 L 100 280 L 20 280 Z" />
            {/* Door Handle Plate */}
            <path d="M 15 135 L 25 135 L 25 165 L 15 165 Z" fill="#222" />
            <path d="M 20 140 Q 5 145 20 160" />
            {/* Keyhole */}
            <circle cx="20" cy="158" r="2.5" fill="#fff" />
            <path d="M 20 160 L 20 163 L 22 163 Z" fill="#fff" />
          </svg>
        </div>
      </div>
    </div>
  );
};
export default Scene3Entry;

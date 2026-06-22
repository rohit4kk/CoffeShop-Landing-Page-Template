import React, { useState } from 'react';

export const Scene8Reservation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', date: '', brew: 'Midnight Lavender Brew' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.date) return;
    setIsSubmitted(true);
  };

  return (
    <section
      id="scene-reservation"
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
      {/* Coffee stains */}
      <div className="coffee-stain" style={{ top: '12%', right: '15%', width: '190px', height: '180px' }} />
      <div className="coffee-stain-drip" style={{ bottom: '15%', left: '10%', width: '100px', height: '150px' }} />

      <div style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '700px', position: 'relative', zIndex: 2 }}>
        <span
          className="handwritten"
          style={{
            color: 'var(--color-gold)',
            fontSize: '1.5rem',
            display: 'block',
            marginBottom: '0.5rem',
          }}
        >
          ~ Final Page ~
        </span>
        <h2
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontFamily: 'var(--font-serif)',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}
        >
          The Ledger of Secrets
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '1.05rem',
            color: 'var(--color-pencil)',
            fontWeight: 400,
          }}
        >
          To secure your corner seat in the storm, write your name in the cafe guestbook.
        </p>
      </div>

      {/* Interactive Letter / Envelope Container */}
      <div
        style={{
          width: '100%',
          maxWidth: '550px',
          height: '420px',
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          perspective: '1000px',
          zIndex: 3,
        }}
      >
        {/* ENVELOPE (Show if not open) */}
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#eae3d2',
              border: '2px solid var(--color-ink)',
              borderRadius: '8px',
              boxShadow: '0 15px 30px rgba(32, 26, 21, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              position: 'absolute',
              transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
            }}
            className="envelope-sealed"
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.03) rotate(-1deg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
            }}
          >
            {/* Envelope Back Flaps Outline (SVG) */}
            <svg
              viewBox="0 0 500 350"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                fill: 'none',
                stroke: 'rgba(32, 26, 21, 0.15)',
                strokeWidth: 2,
                pointerEvents: 'none',
              }}
            >
              {/* Diagonal lines to make it look like envelope folds */}
              <path d="M 0 0 L 250 175 L 500 0" />
              <path d="M 0 350 L 200 150" />
              <path d="M 500 350 L 300 150" />
            </svg>

            {/* Red Wax Seal */}
            <div
              style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                backgroundColor: '#a32b2b',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                position: 'relative',
                zIndex: 2,
                animation: 'pulse-slow 2s infinite ease-in-out',
              }}
            >
              {/* Custom coffee bean stamp inside seal */}
              <svg width="35" height="35" viewBox="0 0 100 100" style={{ fill: 'none', stroke: '#fff', strokeWidth: 4 }}>
                <ellipse cx="50" cy="50" rx="35" ry="22" transform="rotate(45 50 50)" />
                <path d="M 25 25 Q 50 40 75 75" />
              </svg>
            </div>

            <span
              className="handwritten"
              style={{
                color: 'var(--color-ink)',
                fontSize: '1.4rem',
                marginTop: '1.5rem',
                zIndex: 2,
              }}
            >
              Break seal to open letter
            </span>
            <span
              style={{
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--color-pencil)',
                marginTop: '0.4rem',
                zIndex: 2,
              }}
            >
              Slow Table Request
            </span>
          </div>
        )}

        {/* UNFOLDED LETTER PAGE */}
        {isOpen && (
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#fff',
              border: '1.8px solid var(--color-ink)',
              borderRadius: '6px',
              padding: '2.5rem',
              boxShadow: '0 20px 40px rgba(32, 26, 21, 0.12)',
              position: 'absolute',
              top: '-20px', // slight shift upward
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              animation: 'slide-up-letter 0.6s cubic-bezier(0.19, 1, 0.22, 1) forwards',
            }}
          >
            {/* Ink drop stain */}
            <div
              className="coffee-stain"
              style={{
                top: '-15px',
                left: '-15px',
                width: '60px',
                height: '60px',
                opacity: 0.2,
              }}
            />

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <h3
                  className="handwritten"
                  style={{
                    fontSize: '1.8rem',
                    color: 'var(--color-gold)',
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                  }}
                >
                  Guest Reservation Log
                </h3>

                {/* Name Input */}
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '1.5rem' }}>
                  <label className="handwritten" style={{ fontSize: '1.25rem', color: 'var(--color-pencil)' }}>
                    Your Name:
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Evelyn Archer"
                    style={{
                      border: 'none',
                      borderBottom: '1.5px dashed var(--color-ink)',
                      fontFamily: 'var(--font-handwritten)',
                      fontSize: '1.5rem',
                      padding: '4px 0',
                      outline: 'none',
                      color: 'var(--color-ink)',
                      backgroundColor: 'transparent',
                    }}
                  />
                </div>

                {/* Date Input */}
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '1.5rem' }}>
                  <label className="handwritten" style={{ fontSize: '1.25rem', color: 'var(--color-pencil)' }}>
                    When the rain falls (Date):
                  </label>
                  <input
                    type="text"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    placeholder="Next stormy evening"
                    style={{
                      border: 'none',
                      borderBottom: '1.5px dashed var(--color-ink)',
                      fontFamily: 'var(--font-handwritten)',
                      fontSize: '1.5rem',
                      padding: '4px 0',
                      outline: 'none',
                      color: 'var(--color-ink)',
                      backgroundColor: 'transparent',
                    }}
                  />
                </div>

                {/* Drink Select */}
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '2.5rem' }}>
                  <label className="handwritten" style={{ fontSize: '1.25rem', color: 'var(--color-pencil)' }}>
                    Barista Selection:
                  </label>
                  <select
                    value={form.brew}
                    onChange={(e) => setForm({ ...form, brew: e.target.value })}
                    style={{
                      border: 'none',
                      borderBottom: '1.5px dashed var(--color-ink)',
                      fontFamily: 'var(--font-handwritten)',
                      fontSize: '1.4rem',
                      padding: '4px 0',
                      outline: 'none',
                      color: 'var(--color-ink)',
                      backgroundColor: 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="Midnight Lavender Brew">Midnight Lavender Brew</option>
                    <option value="Honeycomb Steam Latte">Honeycomb Steam Latte</option>
                    <option value="Smoked Rosemary Mist">Smoked Rosemary Mist</option>
                  </select>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  style={{
                    backgroundColor: 'var(--color-ink)',
                    color: 'var(--color-parchment)',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-gold)';
                    e.currentTarget.style.color = 'var(--color-ink)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-ink)';
                    e.currentTarget.style.color = 'var(--color-parchment)';
                  }}
                >
                  Seal into Ledger
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '1rem' }}>
                <span className="handwritten" style={{ fontSize: '2.5rem', color: 'var(--color-gold)', display: 'block', marginBottom: '1.5rem' }}>
                  Slow Table Secured.
                </span>
                <p
                  className="handwritten"
                  style={{
                    fontSize: '1.6rem',
                    color: 'var(--color-ink)',
                    lineHeight: 1.5,
                    marginBottom: '2rem',
                  }}
                >
                  "We have set aside your quill and notebook, {form.name}. A warm mug of {form.brew} will be waiting for you on {form.date}. Keep the secret."
                </p>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <svg width="40" height="40" viewBox="0 0 100 100" style={{ fill: 'none', stroke: 'var(--color-gold)', strokeWidth: 3 }}>
                    <path d="M 20 50 L 45 75 L 85 30" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes slide-up-letter {
          from { transform: translateY(50px) scale(0.9); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};
export default Scene8Reservation;

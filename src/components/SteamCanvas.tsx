import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  anchorX: number;
  anchorY: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  type: 'bean' | 'leaf' | 'star' | 'splatter' | 'spiral';
  opacity: number;
  pulseSpeed: number;
  pulseTime: number;
}

export const SteamCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Helper functions for sketched shapes
    const drawCoffeeBean = (c: CanvasRenderingContext2D, size: number) => {
      // Draw outer bean
      c.beginPath();
      c.ellipse(0, 0, size * 1.3, size * 0.8, 0, 0, Math.PI * 2);
      c.stroke();
      // Draw center seam (wavy line)
      c.beginPath();
      c.moveTo(-size * 1.1, 0);
      c.bezierCurveTo(-size * 0.5, -size * 0.2, size * 0.5, size * 0.2, size * 1.1, 0);
      c.stroke();
    };

    const drawLeaf = (c: CanvasRenderingContext2D, size: number) => {
      c.beginPath();
      c.moveTo(-size, 0);
      // Top half
      c.quadraticCurveTo(0, -size, size, 0);
      // Bottom half
      c.quadraticCurveTo(0, size, -size, 0);
      c.stroke();
      // Stem line
      c.beginPath();
      c.moveTo(-size, 0);
      c.lineTo(size * 0.7, 0);
      c.stroke();
    };

    const drawStar = (c: CanvasRenderingContext2D, size: number) => {
      c.beginPath();
      // 4-point sketch star
      for (let i = 0; i < 4; i++) {
        c.moveTo(0, 0);
        c.lineTo(0, -size * 1.4);
        c.rotate(Math.PI / 2);
      }
      c.stroke();
      // Tiny details
      c.beginPath();
      c.arc(0, 0, size * 0.25, 0, Math.PI * 2);
      c.stroke();
    };

    const drawSplatter = (c: CanvasRenderingContext2D, size: number) => {
      c.beginPath();
      // Organic wobbly ink drop
      const points = 8;
      for (let i = 0; i < points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const rad = size * (0.8 + Math.sin(angle * 3) * 0.2 + Math.random() * 0.15);
        const px = Math.cos(angle) * rad;
        const py = Math.sin(angle) * rad;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
      c.fillStyle = ctx.strokeStyle; // use current stroke style
      c.fill();
      // Extra speckles
      c.fillRect(size * 1.3, size * 0.5, size * 0.2, size * 0.2);
      c.fillRect(-size * 1.2, -size * 0.8, size * 0.15, size * 0.15);
    };

    const drawSpiral = (c: CanvasRenderingContext2D, size: number) => {
      c.beginPath();
      let r = 0;
      for (let a = 0; a < Math.PI * 4; a += 0.2) {
        r = (a / (Math.PI * 4)) * size;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (a === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.stroke();
    };

    const types: Particle['type'][] = ['bean', 'leaf', 'star', 'splatter', 'spiral'];
    const particles: Particle[] = [];
    const count = 50;

    // Distribute anchors across the page
    for (let i = 0; i < count; i++) {
      const anchorX = Math.random() * width;
      const anchorY = Math.random() * height;
      particles.push({
        x: anchorX,
        y: anchorY,
        anchorX,
        anchorY,
        vx: 0,
        vy: 0,
        size: Math.random() * 8 + 6,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        type: types[Math.floor(Math.random() * types.length)],
        opacity: Math.random() * 0.4 + 0.3,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseTime: Math.random() * Math.PI,
      });
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      // Redistribute anchors if resized
      particles.forEach((p) => {
        p.anchorX = Math.random() * width;
        p.anchorY = Math.random() * height;
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY + window.scrollY; // Align canvas to absolute page coords if needed, or viewport relative
      mouseRef.current.active = true;
    };

    const handleScroll = () => {
      // If client coords are stored, convert relative to page scroll
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Animation Tick
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // We can get scrolling offset to match viewport
      const scrollY = window.scrollY;

      particles.forEach((p) => {
        // Find distance to mouse (accounting for viewport relative mouse)
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y - scrollY; // page-scroll relative

        const dx = p.x - mx;
        const dy = (p.y - scrollY) - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Disperse logic
        if (dist < 150) {
          const force = (150 - dist) / 150;
          const angle = Math.atan2(p.y - mouseRef.current.y, p.x - mx);
          
          // push particle away
          p.vx += Math.cos(angle) * force * 4;
          p.vy += Math.sin(angle) * force * 4;
        }

        // Return to anchor / Spring system
        const ax = p.anchorX;
        const ay = p.anchorY;

        // Force towards anchor
        const springX = (ax - p.x) * 0.015;
        const springY = (ay - p.y) * 0.015;

        p.vx += springX;
        p.vy += springY;

        // Friction / Dampening
        p.vx *= 0.88;
        p.vy *= 0.88;

        // Update positions
        p.x += p.vx;
        p.y += p.vy;

        // Rotation & pulse
        p.rotation += p.rotSpeed;
        p.pulseTime += p.pulseSpeed;
        const pulse = 0.8 + Math.sin(p.pulseTime) * 0.2;

        // Set style: Charcoal ink
        ctx.strokeStyle = `rgba(32, 26, 21, ${p.opacity * pulse})`;
        ctx.lineWidth = 1.2;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y - scrollY); // Render viewport-relative
        ctx.rotate(p.rotation);

        switch (p.type) {
          case 'bean':
            drawCoffeeBean(ctx, p.size);
            break;
          case 'leaf':
            drawLeaf(ctx, p.size);
            break;
          case 'star':
            drawStar(ctx, p.size);
            break;
          case 'splatter':
            drawSplatter(ctx, p.size);
            break;
          case 'spiral':
            drawSpiral(ctx, p.size);
            break;
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    />
  );
};

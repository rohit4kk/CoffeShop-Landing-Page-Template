import React, { useEffect, useRef } from 'react';

interface RainCanvasProps {
  intensity?: number;
  color?: string;
  glow?: boolean;
}

export const RainCanvas: React.FC<RainCanvasProps> = ({
  intensity = 60,
  color = 'rgba(0, 210, 255, 0.4)',
  glow = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, vx: 0, vy: 0, lastX: 0, lastY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Rain drop definition
    class Drop {
      x = 0;
      y = 0;
      length = 0;
      speed = 0;
      opacity = 0;
      weight = 0;

      constructor() {
        this.reset();
        this.y = Math.random() * height; // Start at random heights initially
      }

      reset() {
        this.x = Math.random() * width;
        this.y = -20;
        this.length = Math.random() * 25 + 10;
        this.speed = Math.random() * 15 + 15;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.weight = Math.random() * 1.5 + 0.5;
      }

      update() {
        // Apply gravity & speed
        this.y += this.speed;
        
        // Wind influence from mouse velocity
        const wind = mouseRef.current.vx * 0.05;
        this.x += wind + (this.weight - 1) * 2;

        // Mouse collision - push away rain slightly if mouse is close
        const dx = this.x - mouseRef.current.x;
        const dy = this.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          this.x += (dx / dist) * force * 15;
        }

        // Reset if goes off screen
        if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
          this.reset();
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.strokeStyle = color;
        c.lineWidth = this.weight;
        c.lineCap = 'round';
        c.moveTo(this.x, this.y);
        c.lineTo(this.x + (mouseRef.current.vx * 0.05), this.y + this.length);
        c.stroke();
      }
    }

    // Splashes for when rain hits ground or cursor
    class Splash {
      x = 0;
      y = 0;
      vx = 0;
      vy = 0;
      radius = 0;
      life = 0;
      maxLife = 0;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 6;
        this.vy = -Math.random() * 4 - 2;
        this.radius = Math.random() * 1.5 + 0.5;
        this.life = 0;
        this.maxLife = Math.random() * 20 + 10;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.2; // Gravity
        this.life++;
      }

      draw(c: CanvasRenderingContext2D) {
        const opacity = 1 - this.life / this.maxLife;
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = `rgba(0, 210, 255, ${opacity * 0.4})`;
        c.fill();
      }
    }

    // Initialize drops
    const drops: Drop[] = [];
    for (let i = 0; i < intensity; i++) {
      drops.push(new Drop());
    }

    const splashes: Splash[] = [];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const mouse = mouseRef.current;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.vx = e.clientX - mouse.lastX;
      mouse.vy = e.clientY - mouse.lastY;
      mouse.lastX = e.clientX;
      mouse.lastY = e.clientY;

      // Occasionally add splashes at mouse
      if (Math.random() < 0.2) {
        splashes.push(new Splash(e.clientX, e.clientY));
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      mouseRef.current.vx = 0;
      mouseRef.current.vy = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Animation Loop
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Dampen mouse velocity
      mouseRef.current.vx *= 0.95;
      mouseRef.current.vy *= 0.95;

      // Blur/glow setup if enabled
      if (glow) {
        ctx.shadowBlur = 4;
        ctx.shadowColor = 'rgba(0, 210, 255, 0.6)';
      }

      // Update & Draw Drops
      drops.forEach((drop) => {
        drop.update();
        drop.draw(ctx);

        // Splashes at the bottom
        if (drop.y + drop.length >= height - 10 && Math.random() < 0.05) {
          splashes.push(new Splash(drop.x, height - 10));
        }
      });

      if (glow) {
        ctx.shadowBlur = 0;
      }

      // Update & Draw Splashes
      for (let i = splashes.length - 1; i >= 0; i--) {
        const splash = splashes[i];
        splash.update();
        splash.draw(ctx);
        if (splash.life >= splash.maxLife) {
          splashes.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [intensity, color, glow]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
};

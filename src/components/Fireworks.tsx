import React, { useEffect, useRef } from 'react';

interface FireworksProps {
  active: boolean;
  burstTrigger?: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const FIREWORK_COLORS = ['#F2D08A', '#F1B4D0', '#D8C8F8', '#FDE68A', '#E9D5FF'];

export const Fireworks: React.FC<FireworksProps> = ({ active, burstTrigger = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);

  const spawnBurst = (width: number, height: number, count: number) => {
    const cx = width * (0.18 + Math.random() * 0.64);
    const cy = height * (0.14 + Math.random() * 0.36);
    const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.15;
      const speed = 1.4 + Math.random() * 3.8;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        color,
        size: 1.5 + Math.random() * 1.8,
      });
    }
  };

  useEffect(() => {
    if (burstTrigger <= 0) return;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const count = width < 768 ? 26 : 42;
    spawnBurst(width, height, count);
    spawnBurst(width, height, count);
  }, [burstTrigger]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    spawnBurst(width, height, width < 768 ? 26 : 40);

    const intervalId = window.setInterval(() => {
      if (sparksRef.current.length < 220) {
        spawnBurst(width, height, width < 768 ? 24 : 38);
      }
    }, 1850);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const remaining: Spark[] = [];

      for (const s of sparksRef.current) {
        s.vy += 0.045;
        s.vx *= 0.985;
        s.vy *= 0.985;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha > 0.02) {
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
          remaining.push(s);
        }
      }

      ctx.globalAlpha = 1;
      sparksRef.current = remaining;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[15]" />;
};

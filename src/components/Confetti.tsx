import React, { useEffect, useRef } from 'react';

interface ConfettiProps {
  waveTrigger: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rotation: number;
  vr: number;
  color: string;
  alpha: number;
}

const CONFETTI_COLORS = ['#F2D08A', '#F1B4D0', '#C4B5FD', '#FDE68A', '#E879F9', '#FFFFFF'];

export const Confetti: React.FC<ConfettiProps> = ({ waveTrigger }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const piecesRef = useRef<ConfettiPiece[]>([]);

  useEffect(() => {
    if (waveTrigger <= 0) return;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 768;
    const count = isMobile ? 55 : 105;

    // Two party-popper bursts from left & right + top shower
    const newPieces: ConfettiPiece[] = Array.from({ length: count }, (_, idx) => {
      const origin = idx % 3;
      if (origin === 0) {
        return {
          x: width * 0.12,
          y: height * 0.8,
          vx: 2 + Math.random() * 6.5,
          vy: -(7 + Math.random() * 8),
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.18,
          color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
          alpha: 1,
        };
      }
      if (origin === 1) {
        return {
          x: width * 0.88,
          y: height * 0.8,
          vx: -(2 + Math.random() * 6.5),
          vy: -(7 + Math.random() * 8),
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 4,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.18,
          color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
          alpha: 1,
        };
      }
      return {
        x: Math.random() * width,
        y: -20 - Math.random() * 80,
        vx: (Math.random() - 0.5) * 2.5,
        vy: 2.2 + Math.random() * 3.5,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.14,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
        alpha: 1,
      };
    });

    piecesRef.current = [...piecesRef.current.slice(-180), ...newPieces];
  }, [waveTrigger]);

  useEffect(() => {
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

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      const next: ConfettiPiece[] = [];

      for (const p of piecesRef.current) {
        p.vy += 0.14;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        if (p.y > height * 0.88) {
          p.alpha -= 0.02;
        }

        if (p.alpha > 0.02 && p.y < height + 40) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
          next.push(p);
        }
      }

      piecesRef.current = next;
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30" />;
};

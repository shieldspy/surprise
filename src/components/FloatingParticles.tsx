import React, { useEffect, useRef } from 'react';

interface FloatingParticlesProps {
  mode?: 'dust' | 'snow' | 'fireflies' | 'stars';
  intensity?: number; // 0.2 to 1.5
  interactive?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  color: string;
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  mode = 'snow',
  intensity = 1,
  interactive = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -999, y: -999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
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

    const isMobile = width < 768;
    const baseCount = isMobile ? 28 : 54;
    const count = Math.max(10, Math.round(baseCount * intensity));

    const paletteByMode: Record<typeof mode, string[]> = {
      dust: ['216, 200, 248', '242, 208, 138'],
      snow: ['255, 255, 255', '232, 224, 250'],
      fireflies: ['242, 208, 138', '216, 180, 254', '241, 180, 208'],
      stars: ['255, 248, 220', '216, 200, 248', '241, 180, 208'],
    };

    const colors = paletteByMode[mode];
    const particles: Particle[] = Array.from({ length: count }, () => {
      const isSnow = mode === 'snow';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isSnow ? 0.35 : 0.25),
        vy: isSnow ? 0.35 + Math.random() * 0.75 : (Math.random() - 0.5) * 0.22,
        radius: mode === 'dust' ? 0.8 + Math.random() * 1.1 : 1.1 + Math.random() * 2.1,
        alpha: mode === 'dust' ? 0.12 + Math.random() * 0.2 : 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStatic();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    if (interactive) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }
    window.addEventListener('resize', resize);

    let tick = 0;
    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.16;
        p.y += p.vy;

        if (interactive && pointerRef.current.active) {
          const dx = p.x - pointerRef.current.x;
          const dy = p.y - pointerRef.current.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 9000 && distSq > 4) {
            const force = (1 - Math.sqrt(distSq) / 95) * 0.65;
            p.x += (dx / Math.sqrt(distSq)) * force;
            p.y += (dy / Math.sqrt(distSq)) * force;
          }
        }

        if (p.y > height + 8) p.y = -8;
        if (p.y < -8) p.y = height + 8;
        if (p.x > width + 8) p.x = -8;
        if (p.x < -8) p.x = width + 8;

        const twinkle = 0.72 + Math.sin(tick * 1.6 + p.phase) * 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (interactive) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
    };
  }, [mode, intensity, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  );
};

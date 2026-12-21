import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface CountdownSceneProps {
  onComplete: () => void;
}

type CountdownPhase = 'line1' | 'line2' | 'count3' | 'count2' | 'count1' | 'done';

export const CountdownScene: React.FC<CountdownSceneProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<CountdownPhase>('line1');

  useEffect(() => {
    const timers: number[] = [];

    timers.push(window.setTimeout(() => setPhase('line2'), 1400));
    timers.push(
      window.setTimeout(() => {
        setPhase('count3');
        audioEngine.playSfx('countdown', 3);
      }, 2800)
    );
    timers.push(
      window.setTimeout(() => {
        setPhase('count2');
        audioEngine.playSfx('countdown', 2);
      }, 3900)
    );
    timers.push(
      window.setTimeout(() => {
        setPhase('count1');
        audioEngine.playSfx('countdown', 1);
      }, 5000)
    );
    timers.push(
      window.setTimeout(() => {
        setPhase('done');
        onComplete();
      }, 6100)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onComplete]);

  const countDigit = phase === 'count3' ? '3' : phase === 'count2' ? '2' : phase === 'count1' ? '1' : null;

  return (
    <section
      aria-labelledby="countdown-heading"
      className="relative min-h-screen w-full bg-[#030208] flex flex-col items-center justify-center px-6 text-center overflow-hidden"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-1000 ${
          countDigit
            ? 'bg-[radial-gradient(circle_at_center,rgba(242,208,138,0.22)_0%,rgba(167,139,250,0.08)_36%,rgba(0,0,0,0.98)_76%)]'
            : 'bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.12)_0%,rgba(0,0,0,0.98)_70%)]'
        }`}
      />

      <div className="relative z-10 max-w-xl w-full flex flex-col items-center">
        {!countDigit ? (
          <div className="space-y-5">
            <h1
              id="countdown-heading"
              className="font-display text-3xl sm:text-5xl text-slate-100 transition-opacity duration-700"
            >
              Okay, enough surprises...
            </h1>

            <p
              className={`font-display italic text-2xl sm:text-4xl text-amber-200 transition-all duration-700 ${
                phase === 'line2' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              There&apos;s one thing left.
            </p>
          </div>
        ) : (
          <div key={countDigit} className="relative flex items-center justify-center animate-fade-in-up">
            <div
              aria-hidden="true"
              className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-amber-200/35 animate-pulse-aura"
            />
            <div
              aria-hidden="true"
              className="absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full border border-purple-300/20"
            />
            <span
              id="countdown-heading"
              className="font-display text-8xl sm:text-9xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-200 to-rose-200 drop-shadow-[0_0_40px_rgba(242,208,138,0.45)]"
            >
              {countDigit}
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={onComplete}
          className="mt-14 inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full text-xs text-slate-400 hover:text-amber-200 border border-white/10 hover:border-amber-200/35 transition-colors cursor-pointer"
        >
          <span>Reveal Now</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

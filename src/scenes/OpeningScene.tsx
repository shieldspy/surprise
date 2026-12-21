import React, { useEffect, useState } from 'react';
import { VISUAL_ASSETS } from '../data/visualAssets';
import { Envelope } from '../components/Envelope';
import { FloatingParticles } from '../components/FloatingParticles';

interface OpeningSceneProps {
  onNext: () => void;
}

export const OpeningScene: React.FC<OpeningSceneProps> = ({ onNext }) => {
  const [lineStep, setLineStep] = useState(1);

  useEffect(() => {
    const t1 = window.setTimeout(() => setLineStep(2), 550);
    const t2 = window.setTimeout(() => setLineStep(3), 1050);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <section
      aria-labelledby="opening-heading"
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4 pt-20 pb-14"
    >
      {/* Night sky & snow background */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={VISUAL_ASSETS.skyArrivalCastle}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07050f]/80 via-[#120b24]/55 to-[#06040d]/95" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-amber-200/10 blur-3xl animate-pulse-aura"
      />

      <FloatingParticles mode="snow" intensity={0.85} interactive />

      <div className="relative z-10 max-w-2xl w-full text-center">
        <p className="text-xs tracking-[0.26em] uppercase text-amber-200/85 mb-5">
          25 December · Afreen Qazi
        </p>

        <h1
          id="opening-heading"
          className="font-display text-3xl sm:text-5xl text-slate-50 leading-tight mb-4 transition-all duration-700"
        >
          Some surprises are better discovered than expected.
        </h1>

        <p
          className={`font-display italic text-xl sm:text-2xl text-amber-100/90 mb-10 transition-all duration-700 ${
            lineStep >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          There&apos;s something here for you.
        </p>

        <div
          className={`transition-all duration-700 ${
            lineStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <Envelope onContinue={onNext} />
        </div>
      </div>
    </section>
  );
};

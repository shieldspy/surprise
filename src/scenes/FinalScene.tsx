import React, { useEffect, useState } from 'react';
import { Lock, Music, RotateCcw, Sparkles } from 'lucide-react';
import { FINAL_CLOSING_MESSAGE, HIDDEN_FINAL_MESSAGE } from '../data/birthdayMessages';
import { STORY_CONFIG } from '../data/configuration';
import { VISUAL_ASSETS } from '../data/visualAssets';
import { FloatingParticles } from '../components/FloatingParticles';
import { audioEngine } from '../utils/audioEngine';

interface FinalSceneProps {
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onReplay: () => void;
  onRestartLock: () => void;
}

export const FinalScene: React.FC<FinalSceneProps> = ({
  musicEnabled,
  onToggleMusic,
  onReplay,
  onRestartLock,
}) => {
  const [postscriptOpen, setPostscriptOpen] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStep(5);
      return;
    }

    const timers: number[] = [
      window.setTimeout(() => setStep(2), 550),
      window.setTimeout(() => setStep(3), 1300),
      window.setTimeout(() => setStep(4), 2200),
      window.setTimeout(() => setStep(5), 3000),
    ];

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <section
      aria-labelledby="final-heading"
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center px-4 sm:px-8 pt-24 pb-16 text-center"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={VISUAL_ASSETS.skyArrivalCastle}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover animate-final-zoom opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06040d]/78 via-[#0e081d]/65 to-[#05030a]/95" />
      </div>

      <FloatingParticles mode="snow" intensity={0.9} interactive />

      <div className="relative z-10 max-w-2xl w-full flex flex-col items-center">
        <div className="w-full rounded-3xl border border-amber-200/25 bg-[#100a1f]/90 px-6 py-9 sm:px-11 sm:py-12 shadow-[0_24px_90px_rgba(0,0,0,0.65)] mb-8">
          <p className="text-xs tracking-[0.26em] uppercase text-amber-200/90 mb-4 animate-gentle-reveal">
            {FINAL_CLOSING_MESSAGE.eyebrow}
          </p>

          <h1
            id="final-heading"
            className={`font-display text-4xl sm:text-6xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-pink-100 to-purple-200 leading-tight mb-6 ${
              step >= 2 ? 'animate-milestone-glow opacity-100' : 'opacity-0'
            }`}
          >
            {FINAL_CLOSING_MESSAGE.headline}
          </h1>

          <p
            className={`text-sm sm:text-lg text-slate-100/95 leading-[1.8] max-w-xl mx-auto mb-6 ${
              step >= 3 ? 'animate-gentle-reveal opacity-100' : 'opacity-0'
            }`}
          >
            {FINAL_CLOSING_MESSAGE.body}
          </p>

          <p
            className={`font-display italic text-2xl sm:text-3xl text-amber-100 mb-7 ${
              step >= 4 ? 'animate-gentle-reveal opacity-100' : 'opacity-0'
            }`}
          >
            {FINAL_CLOSING_MESSAGE.wish}
          </p>

          <footer
            className={`pt-6 border-t border-white/10 ${
              step >= 5 ? 'animate-gentle-reveal opacity-100' : 'opacity-0'
            }`}
          >
            <p className="font-display italic text-lg sm:text-xl text-amber-200/90">
              {FINAL_CLOSING_MESSAGE.signOff}
            </p>
            <p className="mt-1 font-display text-2xl sm:text-3xl text-slate-100 font-medium">
              {STORY_CONFIG.senderSignature}
            </p>
          </footer>
        </div>

        <button
          type="button"
          onClick={() => {
            audioEngine.playSfx('star', 3);
            setPostscriptOpen((v) => !v);
          }}
          aria-expanded={postscriptOpen}
          aria-label="Reveal hidden final note"
          className="group mb-6 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border border-amber-200/25 bg-black/65 text-xs text-amber-200/90 hover:border-amber-200/60 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{postscriptOpen ? 'Hide Note' : 'One More Note'}</span>
        </button>

        {postscriptOpen && (
          <div className="mb-7 w-full rounded-2xl border border-amber-200/35 bg-[#120b24]/94 p-5 text-sm sm:text-base text-amber-50 leading-relaxed shadow-2xl animate-fade-in-up">
            {HIDDEN_FINAL_MESSAGE}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('chime');
              onReplay();
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-purple-200 to-amber-200 text-[#0c0818] text-xs sm:text-sm font-semibold tracking-wide hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Replay Surprise</span>
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full border border-white/20 bg-black/45 hover:bg-white/10 text-xs sm:text-sm font-medium text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Music className="w-4 h-4 text-amber-200" aria-hidden="true" />
            <span>{musicEnabled ? 'Pause Music' : 'Play Music'}</span>
          </button>

          <button
            type="button"
            onClick={onRestartLock}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full border border-white/15 bg-black/35 hover:bg-white/10 text-xs sm:text-sm font-medium text-slate-300 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Lock Screen</span>
          </button>
        </div>
      </div>
    </section>
  );
};

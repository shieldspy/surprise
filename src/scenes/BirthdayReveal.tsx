import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, PartyPopper, Sparkles } from 'lucide-react';
import { STORY_CONFIG } from '../data/configuration';
import { FIFTEENTH_BIRTHDAY_REVEAL } from '../data/birthdayMessages';
import { BirthdayCake } from '../components/BirthdayCake';
import { Confetti } from '../components/Confetti';
import { Fireworks } from '../components/Fireworks';
import { FloatingParticles } from '../components/FloatingParticles';
import { audioEngine } from '../utils/audioEngine';

interface BirthdayRevealProps {
  onNext: () => void;
}

const BALLOONS = [
  { left: '8%', color: '#F1B4D0', delay: '0s', duration: '11s' },
  { left: '22%', color: '#C4B5FD', delay: '2.4s', duration: '13s' },
  { left: '76%', color: '#F2D08A', delay: '1.2s', duration: '12s' },
  { left: '90%', color: '#E879F9', delay: '3.6s', duration: '11.5s' },
];

export const BirthdayReveal: React.FC<BirthdayRevealProps> = ({ onNext }) => {
  const [confettiWave, setConfettiWave] = useState(1);
  const [fireworkBurst, setFireworkBurst] = useState(1);
  const [balloonsBoost, setBalloonsBoost] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [revealStep, setRevealStep] = useState(0);
  const messageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    audioEngine.playSfx('celebrate');
    const secondWave = window.setTimeout(() => {
      setConfettiWave((w) => w + 1);
    }, 1000);
    return () => window.clearTimeout(secondWave);
  }, []);

  useEffect(() => {
    if (!candlesBlown) {
      setRevealStep(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRevealStep(6);
      messageRef.current?.scrollIntoView({ behavior: 'auto', block: 'nearest' });
      return;
    }

    // Stagger each line gently so the 15th birthday message feels unhurried and personal
    setRevealStep(1);
    const timers: number[] = [
      window.setTimeout(() => {
        messageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 150),
      window.setTimeout(() => setRevealStep(2), 700),
      window.setTimeout(() => setRevealStep(3), 1500),
      window.setTimeout(() => setRevealStep(4), 2650),
      window.setTimeout(() => setRevealStep(5), 3750),
      window.setTimeout(() => setRevealStep(6), 4750),
    ];

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [candlesBlown]);

  const triggerCelebrationWave = () => {
    audioEngine.playSfx('celebrate');
    setConfettiWave((w) => w + 1);
    setFireworkBurst((b) => b + 1);
    setBalloonsBoost(true);
  };

  const handleCandlesBlown = () => {
    setCandlesBlown(true);
    triggerCelebrationWave();
  };

  const handleCandlesRelit = () => {
    setCandlesBlown(false);
    setRevealStep(0);
  };

  return (
    <section
      aria-labelledby="reveal-heading"
      className="relative min-h-screen w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#2a1647_0%,#110a22_48%,#05030b_100%)] px-4 sm:px-8 pt-24 pb-16 flex flex-col items-center justify-center"
    >
      <FloatingParticles mode="stars" intensity={0.95} interactive />
      <Fireworks active burstTrigger={fireworkBurst} />
      <Confetti waveTrigger={confettiWave} />

      {/* Rising Balloons */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
        {BALLOONS.map((b, i) => (
          <div
            key={`${i}-${balloonsBoost ? 'boost' : 'base'}`}
            style={{
              left: b.left,
              animation: `balloonRise ${b.duration} linear ${b.delay} infinite`,
            }}
            className="absolute bottom-0 w-9 h-12 rounded-full opacity-80"
          >
            <div
              className="w-9 h-11 rounded-full shadow-inner"
              style={{
                background: `radial-gradient(circle at 35% 30%, #ffffff99, ${b.color})`,
              }}
            />
            <div className="w-[1px] h-10 bg-white/35 mx-auto" />
          </div>
        ))}
      </div>

      <div className="relative z-20 max-w-3xl w-full text-center flex flex-col items-center">
        <p className="text-xs tracking-[0.26em] uppercase text-amber-200 mb-3">
          Turning 15 · {STORY_CONFIG.birthdayDate} · {STORY_CONFIG.recipientFullName}
        </p>

        <h1
          id="reveal-heading"
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-pink-100 to-purple-200 drop-shadow-[0_6px_32px_rgba(242,208,138,0.28)] mb-3 animate-fade-in-up"
        >
          HAPPY 15TH BIRTHDAY, AFREEN!
        </h1>

        <p className="text-sm sm:text-base text-slate-200/90 max-w-lg mb-8">
          {candlesBlown
            ? 'Make a wish for year fifteen.'
            : 'Tap the cake to blow out the candles.'}
        </p>

        <BirthdayCake
          onCandlesBlown={handleCandlesBlown}
          onCandlesRelit={handleCandlesRelit}
        />

        {candlesBlown && (
          <div
            ref={messageRef}
            role="status"
            aria-live="polite"
            className="mt-7 w-full max-w-2xl rounded-3xl border border-amber-200/35 bg-[#120c22]/94 px-6 py-8 sm:px-10 sm:py-10 shadow-[0_24px_90px_rgba(0,0,0,0.68),0_0_40px_rgba(242,208,138,0.12)] text-left"
          >
            <div className="text-center">
              {revealStep >= 1 && (
                <p className="inline-flex items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-amber-200 mb-3 animate-milestone-glow">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{FIFTEENTH_BIRTHDAY_REVEAL.eyebrow}</span>
                </p>
              )}

              {revealStep >= 2 && (
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-pink-100 to-purple-200 mb-7 animate-milestone-glow">
                  {FIFTEENTH_BIRTHDAY_REVEAL.headline}
                </h2>
              )}
            </div>

            <div className="space-y-4 sm:space-y-5 text-sm sm:text-base text-slate-100/95 leading-[1.78]">
              {FIFTEENTH_BIRTHDAY_REVEAL.paragraphs.map((paragraph, index) => {
                const requiredStep = index + 3;
                if (revealStep < requiredStep) return null;
                const isClosingLine = index === FIFTEENTH_BIRTHDAY_REVEAL.paragraphs.length - 1;
                return (
                  <p
                    key={index}
                    className={`animate-gentle-reveal ${
                      isClosingLine
                        ? 'pt-2 text-center font-display text-2xl sm:text-3xl font-medium text-amber-100'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <button
            type="button"
            onClick={triggerCelebrationWave}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-200 via-rose-200 to-purple-200 text-[#0d0818] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase shadow-[0_12px_40px_rgba(242,208,138,0.34)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <PartyPopper className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>LET THE CELEBRATION BEGIN</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('chime');
              onNext();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 rounded-full border border-purple-200/35 bg-white/[0.08] hover:bg-white/[0.14] text-xs sm:text-sm font-semibold text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Read Your Letter</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

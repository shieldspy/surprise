import React, { useState } from 'react';
import { ArrowRight, Gift, Sparkles, Star } from 'lucide-react';
import { CHRISTMAS_GIFT_MESSAGE } from '../data/birthdayMessages';
import { STORY_CONFIG } from '../data/configuration';
import { VISUAL_ASSETS } from '../data/visualAssets';
import { FloatingParticles } from '../components/FloatingParticles';
import { audioEngine } from '../utils/audioEngine';

interface ChristmasSceneProps {
  collectedStars: string[];
  onCollectStar: (starId: string) => void;
  onNext: () => void;
}

export const ChristmasScene: React.FC<ChristmasSceneProps> = ({
  collectedStars,
  onCollectStar,
  onNext,
}) => {
  const [giftOpened, setGiftOpened] = useState(false);
  const starCollected = collectedStars.includes('star-christmas');

  const handleOpenGift = () => {
    audioEngine.playSfx('celebrate');
    setGiftOpened(true);
  };

  return (
    <section
      aria-labelledby="christmas-heading"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center px-4 sm:px-8 pt-24 pb-16"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={VISUAL_ASSETS.christmasWonderland}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080512]/80 via-[#150c27]/55 to-[#06040d]/92" />
      </div>

      {/* String Lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-0 right-0 flex justify-around px-4 opacity-85"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full ${
              i % 3 === 0
                ? 'bg-amber-200 shadow-[0_0_12px_rgba(242,208,138,0.85)]'
                : i % 3 === 1
                ? 'bg-pink-200 shadow-[0_0_12px_rgba(241,180,208,0.8)]'
                : 'bg-purple-200 shadow-[0_0_12px_rgba(216,180,254,0.8)]'
            }`}
          />
        ))}
      </div>

      <FloatingParticles mode="snow" intensity={1.1} interactive />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <div className="rounded-3xl border border-amber-200/25 bg-[#110b20]/90 p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-amber-200/90 mb-2">
                {STORY_CONFIG.birthdayDate} · Christmas &amp; Birthday
              </p>
              <h1 id="christmas-heading" className="font-display text-3xl sm:text-5xl text-slate-50">
                A DECEMBER BIRTHDAY
              </h1>
            </div>

            <button
              type="button"
              onClick={() => onCollectStar('star-christmas')}
              disabled={starCollected}
              aria-label={starCollected ? 'Third star already collected' : 'Collect third birthday star'}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border text-xs font-medium transition-all whitespace-nowrap ${
                starCollected
                  ? 'border-amber-200/40 bg-amber-200/15 text-amber-100 cursor-default'
                  : 'border-amber-200/35 bg-white/[0.06] text-slate-100 hover:border-amber-200 cursor-pointer'
              }`}
            >
              <Star
                className={`w-4 h-4 ${starCollected ? 'text-amber-200 fill-amber-200' : 'text-amber-200'}`}
                aria-hidden="true"
              />
              <span>{starCollected ? 'Star Collected (3 / 3)' : 'Collect Star 3'}</span>
            </button>
          </div>

          <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed mb-8 max-w-2xl">
            Snow outside, warm Christmas lights everywhere, and right in the middle of 25 December is your birthday,{' '}
            {STORY_CONFIG.recipientFirstName}.
          </p>

          <div className="rounded-2xl border border-purple-200/20 bg-black/35 p-6 text-center mb-8">
            {!giftOpened ? (
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={handleOpenGift}
                  aria-label="Open 25 December present"
                  className="w-24 h-24 rounded-2xl bg-gradient-to-br from-rose-300/25 via-purple-400/20 to-amber-200/25 border border-amber-200/45 flex items-center justify-center mb-4 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                >
                  <Gift className="w-11 h-11 text-amber-200 animate-float-slow" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleOpenGift}
                  className="min-h-[46px] px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-200 to-rose-200 text-[#0d0818] text-xs sm:text-sm font-semibold tracking-wide hover:brightness-105 cursor-pointer"
                >
                  Open Your 25 December Gift
                </button>
              </div>
            ) : (
              <div className="max-w-xl mx-auto animate-fade-in-up">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-200 mb-2">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  25 December
                </div>
                <p className="font-display text-xl sm:text-2xl text-slate-50 leading-relaxed">
                  {CHRISTMAS_GIFT_MESSAGE}
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('chime');
                onNext();
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-purple-200 to-amber-200 text-[#0c0818] text-sm font-semibold hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Almost Time</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

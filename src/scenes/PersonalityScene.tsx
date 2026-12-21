import React, { useState } from 'react';
import { ArrowRight, Compass, Heart, Sparkles, Star, Sun, Theater, Zap } from 'lucide-react';
import { PERSONALITY_CARDS, PersonalityCard } from '../data/birthdayMessages';
import { VISUAL_ASSETS } from '../data/visualAssets';
import { FloatingParticles } from '../components/FloatingParticles';
import { audioEngine } from '../utils/audioEngine';

interface PersonalitySceneProps {
  collectedStars: string[];
  onCollectStar: (starId: string) => void;
  onNext: () => void;
}

export const PersonalityScene: React.FC<PersonalitySceneProps> = ({
  collectedStars,
  onCollectStar,
  onNext,
}) => {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const starCollected = collectedStars.includes('star-personality');

  const toggleReveal = (id: string) => {
    audioEngine.playSfx('tap');
    setRevealedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const renderMotif = (card: PersonalityCard) => {
    if (card.motif === 'anime') {
      return (
        <div className="relative h-36 w-full rounded-xl overflow-hidden mb-4 border border-purple-200/20">
          <img
            src={VISUAL_ASSETS.animeTributeArt}
            alt="Starry balcony with floating books and lantern light"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120d22] via-transparent to-transparent" />
        </div>
      );
    }

    const iconMap = {
      heart: <Heart className="w-6 h-6" style={{ color: card.accentColor }} aria-hidden="true" />,
      compass: <Compass className="w-6 h-6" style={{ color: card.accentColor }} aria-hidden="true" />,
      curtain: <Theater className="w-6 h-6" style={{ color: card.accentColor }} aria-hidden="true" />,
      prism: <Zap className="w-6 h-6" style={{ color: card.accentColor }} aria-hidden="true" />,
      sunburst: <Sun className="w-6 h-6" style={{ color: card.accentColor }} aria-hidden="true" />,
    };

    return (
      <div
        className="relative h-28 w-full rounded-xl mb-4 border border-white/10 overflow-hidden flex items-center justify-center"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${card.accentColor}22 0%, rgba(18, 13, 34, 0.9) 75%)`,
        }}
      >
        <svg viewBox="0 0 240 90" className="absolute inset-0 w-full h-full opacity-35" aria-hidden="true">
          <circle cx="120" cy="45" r="34" stroke={card.accentColor} strokeWidth="0.8" fill="none" strokeDasharray="3 4" />
          <circle cx="120" cy="45" r="52" stroke={card.accentColor} strokeWidth="0.5" fill="none" />
          <circle cx="48" cy="24" r="1.5" fill="#F2D08A" />
          <circle cx="195" cy="64" r="1.8" fill="#D8C8F8" />
        </svg>
        <div className="relative z-10 w-12 h-12 rounded-full bg-black/40 border border-white/15 flex items-center justify-center">
          {iconMap[card.motif]}
        </div>
      </div>
    );
  };

  return (
    <section
      aria-labelledby="personality-heading"
      className="relative min-h-screen w-full bg-gradient-to-b from-[#07050f] via-[#130d24] to-[#080512] px-4 sm:px-8 pt-24 pb-16"
    >
      <FloatingParticles mode="stars" intensity={0.6} />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-amber-200/85 mb-2">
              A Little About You · Afreen Qazi
            </p>
            <h1 id="personality-heading" className="font-display text-3xl sm:text-5xl text-slate-50">
              THAT&apos;S JUST SO YOU
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
              Tap any card below to open a short note on each side of your personality.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onCollectStar('star-personality')}
            disabled={starCollected}
            aria-label={starCollected ? 'First star already collected' : 'Collect first birthday star'}
            className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border text-xs font-medium self-start sm:self-auto transition-all whitespace-nowrap ${
              starCollected
                ? 'border-amber-200/40 bg-amber-200/15 text-amber-100 cursor-default'
                : 'border-purple-200/35 bg-white/[0.06] text-slate-100 hover:border-amber-200 cursor-pointer'
            }`}
          >
            <Star
              className={`w-4 h-4 ${starCollected ? 'text-amber-200 fill-amber-200' : 'text-amber-200 animate-pulse'}`}
              aria-hidden="true"
            />
            <span>{starCollected ? 'Star Collected (1 / 3)' : 'Collect Star 1'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PERSONALITY_CARDS.map((card) => {
            const isRevealed = revealedIds.includes(card.id);
            return (
              <article
                key={card.id}
                className="rounded-2xl border border-purple-200/15 bg-[#120d22]/85 p-5 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  {renderMotif(card)}
                  <p className="text-xs text-slate-400 mb-1">{card.number} · About You</p>
                  <h2 className="font-display text-2xl text-slate-50 mb-2.5">{card.title}</h2>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">{card.summary}</p>
                </div>

                <div>
                  {isRevealed ? (
                    <div className="rounded-xl border border-amber-200/25 bg-black/35 p-3.5 text-sm text-amber-100/95 leading-relaxed mb-3 animate-fade-in-up">
                      <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-amber-200 mb-1">
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        Side Note
                      </span>
                      <p>{card.hiddenNote}</p>
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => toggleReveal(card.id)}
                    aria-expanded={isRevealed}
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/[0.11] text-xs font-semibold tracking-wide text-slate-100 transition-colors cursor-pointer"
                  >
                    {isRevealed ? 'Hide Note' : 'Read Note'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('chime');
              onNext();
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-purple-200 to-amber-200 text-[#0c0818] text-sm font-semibold hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Continue to Little Surprises</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

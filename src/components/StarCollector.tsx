import React from 'react';
import { Sparkles, Star } from 'lucide-react';
import { STORY_CONFIG } from '../data/configuration';
import { STAR_COLLECTOR_REWARD } from '../data/birthdayMessages';
import { getStarProgress } from '../utils/storyLogic';

interface StarCollectorProps {
  collectedStars: string[];
  onCollectStar: (starId: string) => void;
}

const STAR_GUIDE = [
  { id: 'star-personality', location: 'Section 2 · That’s Just So You' },
  { id: 'star-surprises', location: 'Section 3 · Right Here!' },
  { id: 'star-christmas', location: 'Section 4 · 25 December' },
] as const;

export const StarCollector: React.FC<StarCollectorProps> = ({ collectedStars, onCollectStar }) => {
  const progress = getStarProgress(collectedStars, STORY_CONFIG.totalCollectibleStars);
  const localCollected = collectedStars.includes('star-surprises');

  return (
    <div className="rounded-2xl border border-purple-200/15 bg-[#120c22]/85 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-amber-200/80 mb-1">Star Collector</p>
          <h3 className="font-display text-2xl text-slate-50">Collect Three Birthday Stars</h3>
        </div>
        <div className="text-right">
          <span className="font-mono-num text-lg font-semibold text-amber-200">
            {progress.count} / {progress.total}
          </span>
          <p className="text-xs text-slate-400">Stars Found</p>
        </div>
      </div>

      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden mb-5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-300 via-pink-200 to-amber-200 transition-all duration-500"
          style={{ width: `${progress.percentage}%` }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        {STAR_GUIDE.map((item, idx) => {
          const isCollected = collectedStars.includes(item.id);
          const isLocal = item.id === 'star-surprises';
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3.5 text-xs transition-colors ${
                isCollected
                  ? 'border-amber-200/40 bg-amber-200/10 text-amber-100'
                  : 'border-white/10 bg-white/[0.03] text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono-num text-[11px] text-slate-400">Star 0{idx + 1}</span>
                <Star
                  className={`w-4 h-4 ${
                    isCollected ? 'text-amber-200 fill-amber-200' : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p className="leading-snug mb-2">{item.location}</p>
              {isLocal && !localCollected && (
                <button
                  type="button"
                  onClick={() => onCollectStar('star-surprises')}
                  className="w-full min-h-[38px] rounded-lg bg-amber-200 text-[#120c22] font-semibold text-xs hover:brightness-105 cursor-pointer"
                >
                  Collect Star
                </button>
              )}
            </div>
          );
        })}
      </div>

      {progress.isComplete ? (
        <div className="rounded-xl border border-amber-200/40 bg-gradient-to-r from-purple-500/15 via-amber-200/10 to-rose-400/15 p-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-amber-200 mb-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            All Stars Found
          </div>
          <p className="text-sm sm:text-base text-slate-100 leading-relaxed">{STAR_COLLECTOR_REWARD}</p>
        </div>
      ) : (
        <p className="text-xs sm:text-sm text-slate-300">
          Find all {progress.total} glowing stars to unlock a special birthday wish.
        </p>
      )}
    </div>
  );
};

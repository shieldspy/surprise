import React, { useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { MYSTERY_BOX_MESSAGES } from '../data/birthdayMessages';
import { pickNextDistinctIndex } from '../utils/storyLogic';
import { audioEngine } from '../utils/audioEngine';

export const MysteryBox: React.FC = () => {
  const [msgIdx, setMsgIdx] = useState<number>(-1);
  const [popKey, setPopKey] = useState(0);

  const handleOpen = () => {
    audioEngine.playSfx('chime');
    const nextIdx = msgIdx === -1 ? 0 : pickNextDistinctIndex(MYSTERY_BOX_MESSAGES.length, msgIdx);
    setMsgIdx(nextIdx);
    setPopKey((k) => k + 1);
  };

  return (
    <div className="rounded-2xl border border-purple-200/15 bg-[#120c22]/85 p-6 flex flex-col justify-between h-full">
      <div>
        <p className="text-xs tracking-[0.18em] uppercase text-amber-200/80 mb-1">Mystery Box</p>
        <h3 className="font-display text-2xl text-slate-50 mb-2">Open a Little Note</h3>
        <p className="text-sm text-slate-300 leading-relaxed mb-5">
          Tap the gift box to see a random birthday message.
        </p>
      </div>

      <div className="flex flex-col items-center my-3">
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open mystery box"
          className="group relative w-24 h-24 rounded-2xl border border-amber-200/40 bg-gradient-to-br from-purple-500/25 via-pink-400/15 to-amber-200/20 flex items-center justify-center shadow-[0_12px_36px_rgba(167,139,250,0.2)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <Gift
            className={`w-10 h-10 text-amber-200 transition-transform duration-300 ${
              msgIdx >= 0 ? '-translate-y-1 rotate-6' : 'group-hover:-translate-y-1'
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="mt-4">
        {msgIdx >= 0 ? (
          <div className="space-y-3">
            <div
              key={popKey}
              className="rounded-xl border border-amber-200/25 bg-black/35 p-4 text-sm text-amber-50/95 leading-relaxed animate-fade-in-up"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-amber-200 mb-1">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Inside the Box
              </span>
              <p>{MYSTERY_BOX_MESSAGES[msgIdx]}</p>
            </div>
            <button
              type="button"
              onClick={handleOpen}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-slate-100 transition-colors cursor-pointer"
            >
              Open Another Message
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleOpen}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-slate-100 transition-colors cursor-pointer"
          >
            Open Mystery Box
          </button>
        )}
      </div>
    </div>
  );
};

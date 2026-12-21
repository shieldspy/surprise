import React, { useState } from 'react';
import {
  ArrowRight,
  DoorClosed,
  DoorOpen,
  MessageCircleHeart,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  HIDDEN_NOTE_MESSAGE,
  RANDOM_MESSAGE_LIST,
  SURPRISE_DISCOVERY_MESSAGE,
} from '../data/birthdayMessages';
import { FORTUNES } from '../data/fortunes';
import { MysteryBox } from '../components/MysteryBox';
import { StarCollector } from '../components/StarCollector';
import { FloatingParticles } from '../components/FloatingParticles';
import { pickNextDistinctIndex } from '../utils/storyLogic';
import { audioEngine } from '../utils/audioEngine';

interface InteractiveDiscoveriesProps {
  collectedStars: string[];
  surpriseUnlocked: boolean;
  onCollectStar: (starId: string) => void;
  onUnlockSurprise: () => void;
  onNext: () => void;
}

export const InteractiveDiscoveries: React.FC<InteractiveDiscoveriesProps> = ({
  collectedStars,
  surpriseUnlocked,
  onCollectStar,
  onUnlockSurprise,
  onNext,
}) => {
  const [fortuneIdx, setFortuneIdx] = useState(0);
  const [msgIdx, setMsgIdx] = useState(-1);
  const [msgClicks, setMsgClicks] = useState(0);
  const [doorOpen, setDoorOpen] = useState(false);

  const currentFortune = FORTUNES[fortuneIdx];
  const currentMessage = msgIdx >= 0 ? RANDOM_MESSAGE_LIST[msgIdx] : null;

  const handleDrawFortune = () => {
    audioEngine.playSfx('chime');
    setFortuneIdx((curr) => pickNextDistinctIndex(FORTUNES.length, curr));
  };

  const handleRandomMessage = () => {
    audioEngine.playSfx('star', (msgClicks % 4) + 1);
    setMsgIdx((curr) => (curr === -1 ? 0 : pickNextDistinctIndex(RANDOM_MESSAGE_LIST.length, curr)));
    setMsgClicks((c) => c + 1);
  };

  const handleDoorToggle = () => {
    audioEngine.playSfx('chime');
    setDoorOpen((v) => !v);
  };

  return (
    <section
      aria-labelledby="discoveries-heading"
      className="relative min-h-screen w-full bg-gradient-to-b from-[#080512] via-[#140e28] to-[#080512] px-4 sm:px-8 pt-24 pb-16"
    >
      <FloatingParticles mode="fireflies" intensity={0.6} interactive />

      <div className="relative z-10 max-w-6xl mx-auto space-y-8">
        <div>
          <p className="text-xs tracking-[0.22em] uppercase text-amber-200/85 mb-2">
            Section Three · Fun Extras
          </p>
          <h1 id="discoveries-heading" className="font-display text-3xl sm:text-5xl text-slate-50 mb-2">
            LITTLE SURPRISES
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
            Click around and try everything here — each one gives you a different message or small surprise.
          </p>
        </div>

        {/* Simple 3-Star Collector */}
        <StarCollector collectedStars={collectedStars} onCollectStar={onCollectStar} />

        {/* Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Mystery Box */}
          <MysteryBox />

          {/* 2. Random Message Button */}
          <div className="rounded-2xl border border-purple-200/15 bg-[#120c22]/85 p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-amber-200/80 mb-1">Random Note</p>
              <h3 className="font-display text-2xl text-slate-50 mb-2">Pick a Message</h3>
              <p className="text-sm text-slate-300 mb-5">
                Every click gives you something funny or thoughtful.
              </p>

              {currentMessage ? (
                <div
                  key={msgClicks}
                  className={`rounded-xl border p-4 mb-5 animate-fade-in-up ${
                    currentMessage.theme === 'gold'
                      ? 'border-amber-200/40 bg-amber-200/10 text-amber-50'
                      : currentMessage.theme === 'rose'
                      ? 'border-pink-300/40 bg-pink-300/10 text-pink-50'
                      : 'border-purple-300/40 bg-purple-300/10 text-purple-50'
                  }`}
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] opacity-85 mb-1">{currentMessage.label}</p>
                  <p className="text-sm leading-relaxed">{currentMessage.text}</p>
                </div>
              ) : (
                <div className="rounded-xl border border-white/10 bg-black/25 p-4 mb-5 text-sm text-slate-400">
                  Press the button below to see the first message.
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleRandomMessage}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-300 via-pink-200 to-amber-200 text-[#0d0818] text-sm font-semibold hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Wand2 className="w-4 h-4" aria-hidden="true" />
              <span>{currentMessage ? 'Next Message' : 'Give Me a Message'}</span>
            </button>
          </div>

          {/* 3. Simple Fortune Generator */}
          <div className="rounded-2xl border border-purple-200/15 bg-[#120c22]/85 p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-amber-200/80 mb-1">Birthday Fortune</p>
              <h3 className="font-display text-2xl text-slate-50 mb-2">Today&apos;s Fortune</h3>
              <p className="text-sm text-slate-300 mb-5">
                Just a light-hearted prediction for your birthday.
              </p>

              <div
                key={currentFortune.id}
                className="rounded-xl border border-purple-200/20 bg-black/35 p-4 mb-5 animate-fade-in-up"
              >
                <p className="font-display text-xl text-amber-100 mb-1.5">&ldquo;{currentFortune.omen}&rdquo;</p>
                <p className="text-xs text-slate-300">{currentFortune.footnote}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDrawFortune}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-slate-100 transition-colors cursor-pointer"
            >
              Try Another Fortune
            </button>
          </div>

          {/* 4. Hidden Message */}
          <div className="rounded-2xl border border-purple-200/15 bg-[#120c22]/85 p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-amber-200/80 mb-1">Hidden Message</p>
              <h3 className="font-display text-2xl text-slate-50 mb-2">Behind the Door</h3>
              <p className="text-sm text-slate-300 mb-5">
                Tap the little door to see what is written behind it.
              </p>

              <div className="flex flex-col items-center mb-4">
                <button
                  type="button"
                  onClick={handleDoorToggle}
                  aria-expanded={doorOpen}
                  aria-label={doorOpen ? 'Close hidden message door' : 'Open hidden message door'}
                  className={`w-24 h-28 rounded-t-full border flex flex-col items-center justify-center transition-all duration-500 cursor-pointer ${
                    doorOpen
                      ? 'border-amber-200/60 bg-gradient-to-b from-amber-200/30 to-purple-500/15 shadow-[0_0_28px_rgba(242,208,138,0.25)]'
                      : 'border-white/20 bg-white/[0.04] hover:border-amber-200/45'
                  }`}
                >
                  {doorOpen ? (
                    <DoorOpen className="w-9 h-9 text-amber-200" aria-hidden="true" />
                  ) : (
                    <DoorClosed className="w-9 h-9 text-purple-200" aria-hidden="true" />
                  )}
                </button>
              </div>

              {doorOpen && (
                <div className="rounded-xl border border-amber-200/30 bg-black/40 p-4 text-sm text-slate-100 leading-relaxed mb-4 animate-fade-in-up">
                  {HIDDEN_NOTE_MESSAGE}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleDoorToggle}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-slate-100 transition-colors cursor-pointer"
            >
              {doorOpen ? 'Close Door' : 'Open Hidden Message'}
            </button>
          </div>

          {/* 5. Surprise Discovery */}
          <div className="rounded-2xl border border-purple-200/15 bg-[#120c22]/85 p-6 flex flex-col justify-between md:col-span-2">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-amber-200/80 mb-1">Bonus Surprise</p>
              <h3 className="font-display text-2xl text-slate-50 mb-2">One Extra Discovery</h3>
              <p className="text-sm text-slate-300 mb-5">
                Tap the sparkling button below to unlock a small bonus birthday message.
              </p>

              {surpriseUnlocked ? (
                <div className="rounded-xl border border-amber-200/45 bg-gradient-to-br from-amber-200/15 to-purple-400/15 p-5 mb-4 animate-fade-in-up">
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-amber-200 mb-2">
                    <MessageCircleHeart className="w-4 h-4" aria-hidden="true" />
                    Unlocked
                  </div>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">{SURPRISE_DISCOVERY_MESSAGE}</p>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-amber-200/25 bg-black/25 p-5 text-center mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('celebrate');
                      onUnlockSurprise();
                    }}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-amber-200/15 hover:bg-amber-200/25 border border-amber-200/40 text-xs sm:text-sm font-medium text-amber-100 cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Unlock Bonus Message</span>
                  </button>
                </div>
              )}
            </div>

            <div className="text-xs text-slate-400">
              {surpriseUnlocked ? 'Bonus message unlocked.' : 'Tip: Don’t forget to collect all three stars too.'}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('chime');
              onNext();
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-purple-200 to-amber-200 text-[#0c0818] text-sm font-semibold hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Continue to 25 December</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

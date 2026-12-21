import React, { useState } from 'react';
import { MailOpen } from 'lucide-react';
import { STORY_CONFIG } from '../data/configuration';
import { audioEngine } from '../utils/audioEngine';

interface EnvelopeProps {
  onContinue: () => void;
}

export const Envelope: React.FC<EnvelopeProps> = ({ onContinue }) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    audioEngine.playSfx('chime');
    setOpening(true);
    window.setTimeout(() => {
      onContinue();
    }, 550);
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center">
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Open birthday envelope"
        className={`group relative w-[256px] sm:w-[310px] h-[168px] sm:h-[195px] rounded-2xl border border-amber-200/35 bg-gradient-to-br from-[#23183d] via-[#18102b] to-[#110a1f] shadow-[0_20px_70px_rgba(167,139,250,0.22)] transition-all duration-500 cursor-pointer ${
          opening ? 'scale-105 opacity-0 -translate-y-4' : 'hover:border-amber-200/65 hover:scale-[1.02]'
        }`}
      >
        <svg
          viewBox="0 0 320 205"
          className="absolute inset-0 w-full h-full rounded-2xl pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0 0 L160 112 L320 0"
            fill="rgba(242, 208, 138, 0.08)"
            stroke="rgba(242, 208, 138, 0.35)"
            strokeWidth="1.2"
          />
          <path
            d="M0 205 L122 102 M320 205 L198 102"
            stroke="rgba(216, 200, 248, 0.2)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center justify-center h-full pt-4 animate-float-slow">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-200 via-amber-300 to-rose-300 flex items-center justify-center shadow-[0_0_24px_rgba(242,208,138,0.55)] group-hover:scale-105 transition-transform">
            <MailOpen className="w-5 h-5 text-[#140b24]" aria-hidden="true" />
          </div>
          <span className="mt-4 text-xs tracking-[0.22em] uppercase text-amber-100/90 font-medium">
            For {STORY_CONFIG.recipientFullName}
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={handleOpen}
        disabled={opening}
        className="mt-7 inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-purple-200 via-pink-100 to-amber-200 text-[#0d0818] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase shadow-[0_8px_32px_rgba(242,208,138,0.28)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap disabled:opacity-70"
      >
        OPEN YOUR SURPRISE
      </button>
    </div>
  );
};

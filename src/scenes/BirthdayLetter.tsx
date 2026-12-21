import React from 'react';
import { ArrowRight, Feather } from 'lucide-react';
import { PERSONAL_LETTER_PARAGRAPHS } from '../data/birthdayMessages';
import { STORY_CONFIG } from '../data/configuration';
import { FloatingParticles } from '../components/FloatingParticles';
import { audioEngine } from '../utils/audioEngine';

interface BirthdayLetterProps {
  onNext: () => void;
}

export const BirthdayLetter: React.FC<BirthdayLetterProps> = ({ onNext }) => {
  return (
    <section
      aria-labelledby="letter-heading"
      className="relative min-h-screen w-full bg-gradient-to-b from-[#080512] via-[#130c24] to-[#06040d] px-4 sm:px-8 pt-24 pb-16 flex items-center justify-center"
    >
      <FloatingParticles mode="dust" intensity={0.75} />

      <div className="relative z-10 max-w-2xl w-full">
        <article className="rounded-3xl border border-amber-200/25 bg-[#120c22]/94 p-6 sm:p-11 shadow-[0_24px_90px_rgba(0,0,0,0.65)] animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-amber-200/85 mb-3">
            <Feather className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Personal Note</span>
          </div>

          <h1 id="letter-heading" className="font-display text-3xl sm:text-4xl text-slate-50 mb-7">
            A LITTLE SOMETHING, JUST FOR YOU
          </h1>

          <div className="space-y-4 text-sm sm:text-base text-slate-200/95 leading-relaxed">
            {PERSONAL_LETTER_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0 || index === 1 || index === PERSONAL_LETTER_PARAGRAPHS.length - 1
                    ? 'font-display text-xl sm:text-2xl text-amber-100'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <footer className="mt-8 pt-6 border-t border-white/10">
            <p className="font-display italic text-xl sm:text-2xl text-amber-200">With best wishes,</p>
            <p className="mt-1 font-display text-xl sm:text-2xl text-slate-100 font-medium">
              {STORY_CONFIG.senderSignature}
            </p>
          </footer>

          <div className="mt-9 flex justify-end">
            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('chime');
                onNext();
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-purple-200 to-amber-200 text-[#0c0818] text-sm font-semibold hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>One Last Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};

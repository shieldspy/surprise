import React, { useEffect, useRef, useState } from 'react';
import { STORY_CONFIG } from '../data/configuration';
import { applyBackspace, applyDigitInput, validateAccessCode } from '../utils/storyLogic';
import { audioEngine } from '../utils/audioEngine';
import { FloatingParticles } from './FloatingParticles';

interface PasswordGateProps {
  onUnlock: () => void;
}

export const PasswordGate: React.FC<PasswordGateProps> = ({ onUnlock }) => {
  const [digits, setDigits] = useState<string[]>(() => Array(STORY_CONFIG.codeLength).fill(''));
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isShaking, setIsShaking] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!document.activeElement || document.activeElement === document.body) {
        inputRefs.current[0]?.focus();
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerError = () => {
    audioEngine.playSfx('error');
    setErrorMsg('Not quite. Try again.');
    setIsShaking(true);
    window.setTimeout(() => setIsShaking(false), 420);
  };

  const attemptSubmit = (currentDigits: string[] = digits) => {
    if (isUnlocking) return;

    if (validateAccessCode(currentDigits)) {
      setErrorMsg('');
      setIsUnlocking(true);
      audioEngine.playSfx('unlock');
      window.setTimeout(() => {
        onUnlock();
      }, 1150);
    } else {
      triggerError();
    }
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    if (isUnlocking) return;
    if (errorMsg) setErrorMsg('');

    const { digits: nextDigits, nextFocusIndex } = applyDigitInput(digits, index, rawValue);
    setDigits(nextDigits);

    if (rawValue.replace(/\D/g, '').length > 0) {
      audioEngine.playSfx('tap');
    }

    if (nextFocusIndex !== index) {
      inputRefs.current[nextFocusIndex]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isUnlocking) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (errorMsg) setErrorMsg('');
      const { digits: nextDigits, nextFocusIndex } = applyBackspace(digits, index);
      setDigits(nextDigits);
      inputRefs.current[nextFocusIndex]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < STORY_CONFIG.codeLength - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      attemptSubmit(digits);
    }
  };

  const handlePaste = (index: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (isUnlocking) return;
    if (errorMsg) setErrorMsg('');
    const pastedText = e.clipboardData.getData('text');
    const { digits: nextDigits, nextFocusIndex } = applyDigitInput(digits, index, pastedText);
    setDigits(nextDigits);
    audioEngine.playSfx('tap');
    inputRefs.current[nextFocusIndex]?.focus();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    attemptSubmit(digits);
  };

  const filledCount = digits.filter(Boolean).length;

  return (
    <main
      className={`relative min-h-screen w-full bg-black flex items-center justify-center px-4 py-10 overflow-hidden transition-opacity duration-1000 ${
        isUnlocking ? 'opacity-0' : 'opacity-100'
      }`}
      data-testid="password-gate"
    >
      {/* Extremely subtle atmospheric lighting */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-1000 ${
          isUnlocking
            ? 'bg-[radial-gradient(circle_at_center,rgba(242,208,138,0.34)_0%,rgba(167,139,250,0.16)_38%,rgba(0,0,0,1)_78%)] scale-110'
            : 'bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.06)_0%,rgba(0,0,0,0.98)_55%,rgba(0,0,0,1)_100%)]'
        }`}
      />

      {/* Barely visible drifting particles */}
      <FloatingParticles mode="dust" intensity={0.3} />

      <section
        aria-labelledby="gate-heading"
        className={`relative z-10 w-full max-w-md text-center transition-all duration-700 ${
          isUnlocking ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <p className="text-[11px] tracking-[0.34em] uppercase text-slate-400 mb-4 font-medium">
          Private Entrance
        </p>

        <h1
          id="gate-heading"
          className="font-display text-3xl sm:text-4xl tracking-[0.18em] uppercase text-slate-100 font-medium mb-4"
        >
          ACCESS RESTRICTED
        </h1>

        <p className="text-base sm:text-lg text-slate-200/90 font-normal mb-2">
          Something has been prepared for you.
        </p>

        <p className="text-xs sm:text-sm text-slate-400 mb-8">
          Enter the secret code to continue.
        </p>

        <form onSubmit={handleFormSubmit} className="space-y-6" noValidate>
          <fieldset
            className={`border-0 p-0 m-0 ${isShaking ? 'animate-shake-subtle' : ''}`}
            aria-label="Eight-digit secret code"
          >
            <div className="grid grid-cols-8 gap-1 sm:gap-2.5 max-w-[296px] sm:max-w-[390px] mx-auto">
              {digits.map((digit, index) => {
                const isFilled = digit.length > 0;
                return (
                  <div key={index} className="relative flex flex-col items-center">
                    <input
                      ref={(el) => {
                        inputRefs.current[index] = el;
                      }}
                      type="password"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      autoComplete="one-time-code"
                      aria-label={`Code digit ${index + 1} of ${STORY_CONFIG.codeLength}`}
                      value={digit}
                      onChange={(e) => handleDigitChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={(e) => handlePaste(index, e)}
                      onFocus={(e) => e.currentTarget.select()}
                      disabled={isUnlocking}
                      className={`w-full h-11 sm:h-14 rounded-lg sm:rounded-xl text-center text-base sm:text-xl font-mono-num bg-white/[0.03] border transition-colors duration-200 caret-amber-200 text-transparent selection:bg-transparent focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/60 ${
                        errorMsg
                          ? 'border-rose-400/50 focus:border-rose-300'
                          : isFilled
                          ? 'border-purple-300/45 bg-white/[0.05] focus:border-amber-200/80'
                          : 'border-white/15 focus:border-amber-200/70'
                      }`}
                    />
                    {/* Masked indicator dot so the code is never revealed visually */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-150 ${
                        isFilled
                          ? 'w-2.5 h-2.5 bg-amber-200 shadow-[0_0_10px_rgba(242,208,138,0.65)] scale-100'
                          : 'w-1.5 h-1.5 bg-white/15 scale-90'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </fieldset>

          <div className="min-h-[24px] flex items-center justify-center" role="status" aria-live="polite">
            {errorMsg ? (
              <p className="text-xs sm:text-sm text-rose-300/90 tracking-wide">{errorMsg}</p>
            ) : (
              <p className="text-xs text-slate-500 font-mono-num">
                {filledCount} / {STORY_CONFIG.codeLength}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isUnlocking}
            className="inline-flex items-center justify-center min-h-[46px] min-w-[168px] px-8 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase transition-all duration-200 bg-white/[0.08] text-slate-100 border border-white/20 hover:bg-white/[0.14] hover:border-amber-200/50 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
          >
            {isUnlocking ? 'UNLOCKING...' : 'ENTER'}
          </button>
        </form>
      </section>
    </main>
  );
};

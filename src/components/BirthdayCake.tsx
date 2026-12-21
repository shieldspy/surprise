import React, { useState } from 'react';
import { Wind } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface BirthdayCakeProps {
  onCandlesBlown: () => void;
  onCandlesRelit?: () => void;
}

const CANDLE_X = [98, 125, 152, 180, 208, 235, 262];

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({ onCandlesBlown, onCandlesRelit }) => {
  const [lit, setLit] = useState(true);
  const [blowing, setBlowing] = useState(false);

  const handleBlowOut = () => {
    if (!lit || blowing) return;
    setBlowing(true);
    audioEngine.playSfx('blow');
    window.setTimeout(() => {
      setLit(false);
      setBlowing(false);
      onCandlesBlown();
    }, 360);
  };

  const handleRelight = () => {
    audioEngine.playSfx('chime');
    setLit(true);
    onCandlesRelit?.();
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center">
      <button
        type="button"
        onClick={lit ? handleBlowOut : handleRelight}
        aria-label={
          lit
            ? 'Birthday cake with lit candles. Click to blow out the candles'
            : 'Birthday cake. Click to relight the candles'
        }
        className="group relative w-full max-w-[290px] sm:max-w-[350px] focus:outline-none cursor-pointer"
      >
        {/* Soft aura behind cake */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-8 top-6 bottom-6 rounded-full blur-2xl transition-opacity duration-700 ${
            lit ? 'bg-amber-300/25 opacity-100' : 'bg-purple-400/20 opacity-60'
          }`}
        />

        {blowing && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 flex justify-center items-center text-sky-100/80 animate-fade-in-up"
          >
            <Wind className="w-10 h-10" />
          </div>
        )}

        <svg
          viewBox="0 0 360 280"
          className="relative z-10 w-full h-auto drop-shadow-[0_18px_40px_rgba(0,0,0,0.6)]"
          role="img"
          aria-label="Tiered lavender and gold birthday cake"
        >
          <defs>
            <linearGradient id="cakePlate" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9d8ec2" />
              <stop offset="50%" stopColor="#f2d08a" />
              <stop offset="100%" stopColor="#9d8ec2" />
            </linearGradient>
            <linearGradient id="cakeTierBottom" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b235a" />
              <stop offset="100%" stopColor="#23143a" />
            </linearGradient>
            <linearGradient id="cakeTierTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#52317a" />
              <stop offset="100%" stopColor="#311c4d" />
            </linearGradient>
            <linearGradient id="icingDrip" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7d6e6" />
              <stop offset="100%" stopColor="#d8b4fe" />
            </linearGradient>
            <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7cc" />
              <stop offset="55%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="180" cy="246" rx="142" ry="18" fill="url(#cakePlate)" opacity="0.92" />
          <ellipse cx="180" cy="243" rx="132" ry="13" fill="#170f29" />
          <rect x="164" y="246" width="32" height="18" rx="4" fill="#c7b5e3" opacity="0.65" />
          <ellipse cx="180" cy="266" rx="54" ry="7" fill="url(#cakePlate)" opacity="0.75" />

          <rect
            x="64"
            y="170"
            width="232"
            height="72"
            rx="18"
            fill="url(#cakeTierBottom)"
            stroke="#f2d08a"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <path
            d="M64 182 Q82 198 100 182 Q118 202 136 184 Q154 196 172 184 Q190 202 208 184 Q226 198 244 184 Q262 200 280 184 L296 182 L296 176 Q296 170 280 170 L80 170 Q64 170 64 176 Z"
            fill="url(#icingDrip)"
            opacity="0.92"
          />
          {[92, 128, 162, 198, 232, 268].map((px) => (
            <circle key={px} cx={px} cy="224" r="3.4" fill="#f2d08a" opacity="0.88" />
          ))}

          <rect
            x="92"
            y="108"
            width="176"
            height="64"
            rx="16"
            fill="url(#cakeTierTop)"
            stroke="#f2d08a"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <path
            d="M92 120 Q108 134 124 120 Q140 136 156 120 Q172 134 188 120 Q204 138 220 120 Q236 134 252 120 L268 118 L268 114 Q268 108 252 108 L108 108 Q92 108 92 114 Z"
            fill="#fce7f3"
            opacity="0.95"
          />
          <text
            x="180"
            y="147"
            textAnchor="middle"
            fill="#fef08a"
            fontSize="20"
            fontWeight="600"
            fontFamily="Cormorant Garamond, Georgia, serif"
            letterSpacing="3"
          >
            15
          </text>
          <text
            x="180"
            y="163"
            textAnchor="middle"
            fill="#f2d08a"
            fontSize="9.5"
            fontFamily="Cormorant Garamond, Georgia, serif"
            letterSpacing="2.8"
            opacity="0.9"
          >
            25 DEC
          </text>

          {CANDLE_X.map((cx, i) => {
            const topY = i % 2 === 0 ? 74 : 78;
            return (
              <g key={cx}>
                <rect
                  x={cx - 3.5}
                  y={topY}
                  width="7"
                  height={108 - topY}
                  rx="3"
                  fill={i % 2 === 0 ? '#f5d0fe' : '#fde68a'}
                />
                <line x1={cx} y1={topY - 5} x2={cx} y2={topY} stroke="#cbd5e1" strokeWidth="1.3" />
                {lit ? (
                  <g className={blowing ? 'opacity-40 scale-x-150 transition-all duration-300' : 'animate-candle-flicker'}>
                    <circle cx={cx} cy={topY - 12} r="13" fill="url(#flameGlow)" opacity="0.7" />
                    <path
                      d={`M${cx} ${topY - 22} C${cx + 5} ${topY - 14}, ${cx + 4} ${topY - 7}, ${cx} ${topY - 6} C${cx - 4} ${topY - 7}, ${cx - 5} ${topY - 14}, ${cx} ${topY - 22} Z`}
                      fill="#fef08a"
                    />
                  </g>
                ) : (
                  <circle
                    cx={cx}
                    cy={topY - 12}
                    r="3.5"
                    fill="#e2e8f0"
                    opacity="0.55"
                    className="animate-smoke-wisp"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </button>

      <div className="mt-4 flex flex-col items-center gap-3 text-center">
        {lit ? (
          <button
            type="button"
            onClick={handleBlowOut}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full border border-amber-200/45 bg-amber-200/15 text-amber-100 text-xs sm:text-sm font-medium tracking-wide hover:bg-amber-200/25 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <Wind className="w-4 h-4" aria-hidden="true" />
            <span>Blow Out the Candles</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleRelight}
            className="min-h-[40px] px-4 py-1.5 rounded-full text-xs text-slate-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer animate-fade-in-up"
          >
            Relight Candles
          </button>
        )}
      </div>
    </div>
  );
};

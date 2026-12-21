import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Music,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SCENES, SceneId, STORY_CONFIG } from '../data/configuration';
import { AudioSettings } from '../utils/audioEngine';

interface MusicControllerProps {
  currentScene: SceneId;
  unlockedMaxIndex: number;
  collectedStarsCount: number;
  audioSettings: AudioSettings;
  onSelectScene: (sceneId: SceneId) => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onVolumeChange: (vol: number) => void;
  onReplay: () => void;
  onRestartLock: () => void;
}

export const MusicController: React.FC<MusicControllerProps> = ({
  currentScene,
  unlockedMaxIndex,
  collectedStarsCount,
  audioSettings,
  onSelectScene,
  onToggleMusic,
  onToggleSfx,
  onVolumeChange,
  onReplay,
  onRestartLock,
}) => {
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [audioPanelOpen, setAudioPanelOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setChaptersOpen(false);
    setAudioPanelOpen(false);
  }, [currentScene]);

  useEffect(() => {
    if (!chaptersOpen && !audioPanelOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setChaptersOpen(false);
        setAudioPanelOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChaptersOpen(false);
        setAudioPanelOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [chaptersOpen, audioPanelOpen]);

  const currentIdx = SCENES.findIndex((s) => s.id === currentScene);
  const currentMeta = SCENES[currentIdx] ?? SCENES[0];
  const progressPercent = ((currentIdx + 1) / SCENES.length) * 100;

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-40 bg-[#080512]/92 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-2.5 sm:px-6 h-14 flex items-center justify-between gap-1.5 sm:gap-6">
        {/* Zone 1: Section Switcher & Progress */}
        <div className="relative flex items-center min-w-0">
          <button
            type="button"
            onClick={() => {
              setChaptersOpen((v) => !v);
              setAudioPanelOpen(false);
            }}
            aria-expanded={chaptersOpen}
            aria-label={`Current section: ${currentMeta.label}. Open sections menu`}
            className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-2 sm:px-3 rounded-lg text-left hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="font-mono-num text-[11px] sm:text-xs text-amber-200/90 shrink-0">
              {String(currentMeta.chapter).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}
            </span>
            <span className="text-xs sm:text-sm font-medium text-slate-100 truncate max-w-[82px] sm:max-w-[180px]">
              {currentMeta.label}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${chaptersOpen ? 'rotate-180' : ''}`} />
          </button>

          {chaptersOpen && (
            <nav
              aria-label="Surprise sections"
              className="absolute top-full left-0 mt-2 w-64 rounded-2xl border border-purple-200/15 bg-[#120d22]/98 shadow-2xl p-2 z-50"
            >
              <div className="px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-slate-400 border-b border-white/10 mb-1">
                Sections
              </div>
              <div className="max-h-72 overflow-y-auto space-y-0.5">
                {SCENES.map((scene, idx) => {
                  const isAccessible = idx <= unlockedMaxIndex;
                  const isActive = scene.id === currentScene;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      disabled={!isAccessible}
                      onClick={() => {
                        setChaptersOpen(false);
                        onSelectScene(scene.id);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs transition-colors min-h-[40px] ${
                        isActive
                          ? 'bg-purple-400/20 text-amber-100 font-semibold'
                          : isAccessible
                          ? 'text-slate-200 hover:bg-white/[0.06] cursor-pointer'
                          : 'text-slate-500 cursor-not-allowed opacity-55'
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-mono-num mr-2 text-amber-200/75">
                          {String(scene.chapter).padStart(2, '0')}
                        </span>
                        {scene.label}
                      </span>
                      {isActive && <span className="text-[10px] text-amber-200">Here</span>}
                    </button>
                  );
                })}
              </div>
              <div className="mt-1 pt-1.5 border-t border-white/10 flex gap-1.5 px-1">
                <button
                  type="button"
                  onClick={() => {
                    setChaptersOpen(false);
                    onReplay();
                  }}
                  className="flex-1 min-h-[38px] px-2.5 rounded-lg text-xs text-slate-200 hover:bg-white/[0.08] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Replay
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChaptersOpen(false);
                    onRestartLock();
                  }}
                  className="flex-1 min-h-[38px] px-2.5 rounded-lg text-xs text-rose-200/90 hover:bg-rose-500/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Lock Screen
                </button>
              </div>
            </nav>
          )}
        </div>

        {/* Zone 2: Star Counter */}
        <div
          className="hidden sm:flex items-center gap-1.5 text-xs text-slate-300 whitespace-nowrap shrink-0"
          aria-label={`${collectedStarsCount} of ${STORY_CONFIG.totalCollectibleStars} stars collected`}
        >
          <Star className="w-3.5 h-3.5 text-amber-200 fill-amber-200/80" aria-hidden="true" />
          <span className="font-mono-num">
            {collectedStarsCount} / {STORY_CONFIG.totalCollectibleStars}
          </span>
          <span className="text-slate-500">·</span>
          <span className="text-slate-300">25 December</span>
        </div>

        {/* Zone 3: Audio & Replay Controls */}
        <div className="relative flex items-center gap-0.5 sm:gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={audioSettings.musicEnabled ? 'Pause background music' : 'Play background music'}
            aria-pressed={audioSettings.musicEnabled}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[38px] sm:min-w-[44px] px-2 sm:px-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              audioSettings.musicEnabled
                ? 'text-amber-200 bg-amber-200/10 hover:bg-amber-200/15'
                : 'text-slate-300 hover:bg-white/[0.06]'
            }`}
          >
            <Music className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{audioSettings.musicEnabled ? 'Music On' : 'Music'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={audioSettings.sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            aria-pressed={audioSettings.sfxEnabled}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[38px] sm:min-w-[44px] px-2 sm:px-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              audioSettings.sfxEnabled
                ? 'text-purple-200 bg-purple-300/10 hover:bg-purple-300/15'
                : 'text-slate-400 hover:bg-white/[0.06]'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{audioSettings.sfxEnabled ? 'SFX On' : 'SFX Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAudioPanelOpen((v) => !v);
              setChaptersOpen(false);
            }}
            aria-expanded={audioPanelOpen}
            aria-label="Adjust audio volume"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[38px] sm:min-w-[44px] rounded-lg text-slate-300 hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            {audioSettings.volume === 0 ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay from the beginning"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[38px] sm:min-w-[44px] rounded-lg text-slate-300 hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>

          {audioPanelOpen && (
            <div className="absolute top-full right-0 mt-2 w-56 rounded-2xl border border-purple-200/15 bg-[#120d22]/98 shadow-2xl p-4 z-50">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                <span>Volume</span>
                <span className="font-mono-num text-amber-200">{Math.round(audioSettings.volume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={audioSettings.volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Master volume"
                className="w-full accent-amber-200 cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>

      {/* Subtle scene progress hairline */}
      <div className="h-[2px] w-full bg-white/[0.06]" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-purple-300 via-pink-200 to-amber-200 transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
};

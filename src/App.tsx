import { useCallback, useEffect, useState } from 'react';
import { SCENES, SceneId } from './data/configuration';
import {
  AudioSettings,
  audioEngine,
  loadSessionAudioSettings,
  saveSessionAudioSettings,
} from './utils/audioEngine';
import { getNextScene } from './utils/storyLogic';
import { ErrorBoundary } from './components/ErrorFallback';
import { PasswordGate } from './components/PasswordGate';
import { MusicController } from './components/MusicController';
import { SceneTransition } from './components/SceneTransition';
import { OpeningScene } from './scenes/OpeningScene';
import { PersonalityScene } from './scenes/PersonalityScene';
import { InteractiveDiscoveries } from './scenes/InteractiveDiscoveries';
import { ChristmasScene } from './scenes/ChristmasScene';
import { CountdownScene } from './scenes/CountdownScene';
import { BirthdayReveal } from './scenes/BirthdayReveal';
import { BirthdayLetter } from './scenes/BirthdayLetter';
import { FinalScene } from './scenes/FinalScene';

function AppContent() {
  // Always require the password gate when a new browser session starts
  const [unlocked, setUnlocked] = useState(false);
  const [currentScene, setCurrentScene] = useState<SceneId>('arrival');
  const [unlockedMaxIndex, setUnlockedMaxIndex] = useState(0);
  const [collectedStars, setCollectedStars] = useState<string[]>([]);
  const [surpriseUnlocked, setSurpriseUnlocked] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState<string | undefined>(undefined);

  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() => loadSessionAudioSettings());

  useEffect(() => {
    saveSessionAudioSettings(audioSettings);
    audioEngine.syncPreferences(audioSettings, unlocked);
  }, [audioSettings, unlocked]);

  const navigateToScene = useCallback(
    (target: SceneId) => {
      if (!unlocked) return;
      const targetIdx = SCENES.findIndex((s) => s.id === target);
      const meta = SCENES[targetIdx];
      setTransitionLabel(meta ? meta.label : undefined);
      setTransitioning(true);

      window.setTimeout(() => {
        setCurrentScene(target);
        if (targetIdx >= 0) {
          setUnlockedMaxIndex((prev) => Math.max(prev, targetIdx));
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        window.setTimeout(() => {
          setTransitioning(false);
        }, 200);
      }, 320);
    },
    [unlocked]
  );

  const handleAdvance = useCallback(() => {
    const next = getNextScene(currentScene);
    if (next) {
      navigateToScene(next);
    }
  }, [currentScene, navigateToScene]);

  const handleCollectStar = useCallback((starId: string) => {
    setCollectedStars((prev) => {
      if (prev.includes(starId)) return prev;
      const updated = [...prev, starId];
      audioEngine.playSfx('star', updated.length);
      return updated;
    });
  }, []);

  const handleUnlock = useCallback(() => {
    setUnlocked(true);
    setCurrentScene('arrival');
    setUnlockedMaxIndex(0);
    setAudioSettings((prev) => ({ ...prev, musicEnabled: true }));
  }, []);

  const handleReplay = useCallback(() => {
    if (!unlocked) return;
    navigateToScene('arrival');
  }, [unlocked, navigateToScene]);

  const handleRestartLock = useCallback(() => {
    audioEngine.stopMusic();
    setUnlocked(false);
    setCurrentScene('arrival');
    setUnlockedMaxIndex(0);
    setCollectedStars([]);
    setSurpriseUnlocked(false);
  }, []);

  const toggleMusic = useCallback(() => {
    setAudioSettings((prev) => ({ ...prev, musicEnabled: !prev.musicEnabled }));
  }, []);

  const toggleSfx = useCallback(() => {
    setAudioSettings((prev) => ({ ...prev, sfxEnabled: !prev.sfxEnabled }));
  }, []);

  const handleVolumeChange = useCallback((vol: number) => {
    audioEngine.setVolume(vol);
    setAudioSettings((prev) => ({ ...prev, volume: vol }));
  }, []);

  if (!unlocked) {
    return <PasswordGate onUnlock={handleUnlock} />;
  }

  return (
    <div className="min-h-screen w-full bg-[#06040d] text-slate-100" data-scene={currentScene}>
      <MusicController
        currentScene={currentScene}
        unlockedMaxIndex={unlockedMaxIndex}
        collectedStarsCount={collectedStars.length}
        audioSettings={audioSettings}
        onSelectScene={navigateToScene}
        onToggleMusic={toggleMusic}
        onToggleSfx={toggleSfx}
        onVolumeChange={handleVolumeChange}
        onReplay={handleReplay}
        onRestartLock={handleRestartLock}
      />

      <SceneTransition transitioning={transitioning} label={transitionLabel} />

      <main>
        {currentScene === 'arrival' && <OpeningScene onNext={handleAdvance} />}
        {currentScene === 'personality' && (
          <PersonalityScene
            collectedStars={collectedStars}
            onCollectStar={handleCollectStar}
            onNext={handleAdvance}
          />
        )}
        {currentScene === 'discoveries' && (
          <InteractiveDiscoveries
            collectedStars={collectedStars}
            surpriseUnlocked={surpriseUnlocked}
            onCollectStar={handleCollectStar}
            onUnlockSurprise={() => setSurpriseUnlocked(true)}
            onNext={handleAdvance}
          />
        )}
        {currentScene === 'christmas' && (
          <ChristmasScene
            collectedStars={collectedStars}
            onCollectStar={handleCollectStar}
            onNext={handleAdvance}
          />
        )}
        {currentScene === 'countdown' && <CountdownScene onComplete={handleAdvance} />}
        {currentScene === 'reveal' && <BirthdayReveal onNext={handleAdvance} />}
        {currentScene === 'letter' && <BirthdayLetter onNext={handleAdvance} />}
        {currentScene === 'final' && (
          <FinalScene
            musicEnabled={audioSettings.musicEnabled}
            onToggleMusic={toggleMusic}
            onReplay={handleReplay}
            onRestartLock={handleRestartLock}
          />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

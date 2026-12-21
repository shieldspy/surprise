/**
 * Web Audio API synthesizer for gentle anime-inspired music box ambience and UI sound effects.
 * Never autoplays before explicit user interaction and fails gracefully if Web Audio is blocked.
 */

export interface AudioSettings {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  volume: number; // 0 to 1
}

const SESSION_AUDIO_KEY = 'afreen_story_audio_prefs_v1';

export function loadSessionAudioSettings(): AudioSettings {
  try {
    const raw = sessionStorage.getItem(SESSION_AUDIO_KEY);
    if (!raw) return { musicEnabled: false, sfxEnabled: true, volume: 0.45 };
    const parsed = JSON.parse(raw) as Partial<AudioSettings>;
    return {
      musicEnabled: Boolean(parsed.musicEnabled),
      sfxEnabled: parsed.sfxEnabled !== undefined ? Boolean(parsed.sfxEnabled) : true,
      volume: typeof parsed.volume === 'number' ? Math.min(1, Math.max(0, parsed.volume)) : 0.45,
    };
  } catch {
    return { musicEnabled: false, sfxEnabled: true, volume: 0.45 };
  }
}

export function saveSessionAudioSettings(settings: AudioSettings): void {
  try {
    sessionStorage.setItem(SESSION_AUDIO_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

class StoryAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private noteStep = 0;
  private isPlayingMusic = false;
  private volume = 0.45;
  private sfxEnabled = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume;
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.28;
        this.musicGain.connect(this.masterGain);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public syncPreferences(settings: AudioSettings, allowStartMusic: boolean): void {
    this.volume = settings.volume;
    this.sfxEnabled = settings.sfxEnabled;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    if (settings.musicEnabled && allowStartMusic && !this.isPlayingMusic) {
      this.startMusic();
    } else if (!settings.musicEnabled && this.isPlayingMusic) {
      this.stopMusic();
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.min(1, Math.max(0, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public startMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlayingMusic) return;
    this.isPlayingMusic = true;

    // Gentle celesta & pad progression in F major / D minor (warm anime winter feel)
    const melody = [
      523.25, 659.25, 698.46, 880.0, 783.99, 659.25, 587.33, 698.46,
      587.33, 698.46, 880.0, 1046.5, 880.0, 783.99, 698.46, 659.25,
    ];
    const bass = [174.61, 146.83, 116.54, 130.81];

    const scheduleStep = () => {
      if (!this.isPlayingMusic || !this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      const freq = melody[this.noteStep % melody.length];

      // Music-box bell voice
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.18, now + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

      osc.connect(env);
      env.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + 1.7);

      // Soft warm harmonic pad every 4 notes
      if (this.noteStep % 4 === 0) {
        const bassFreq = bass[Math.floor(this.noteStep / 4) % bass.length];
        const pad = this.ctx.createOscillator();
        const padFilter = this.ctx.createBiquadFilter();
        const padEnv = this.ctx.createGain();

        pad.type = 'triangle';
        pad.frequency.setValueAtTime(bassFreq, now);
        padFilter.type = 'lowpass';
        padFilter.frequency.setValueAtTime(480, now);

        padEnv.gain.setValueAtTime(0.0001, now);
        padEnv.gain.linearRampToValueAtTime(0.14, now + 0.6);
        padEnv.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

        pad.connect(padFilter);
        padFilter.connect(padEnv);
        padEnv.connect(this.musicGain);
        pad.start(now);
        pad.stop(now + 3.2);
      }

      this.noteStep += 1;
      this.musicTimer = window.setTimeout(scheduleStep, 760);
    };

    scheduleStep();
  }

  public stopMusic(): void {
    this.isPlayingMusic = false;
    if (this.musicTimer !== null) {
      window.clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playSfx(
    type: 'tap' | 'error' | 'unlock' | 'chime' | 'star' | 'countdown' | 'blow' | 'celebrate',
    intensity = 1
  ): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;

    const playTone = (freq: number, startOffset: number, duration: number, oscType: OscillatorType, gainPeak: number) => {
      if (!this.masterGain) return;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = oscType;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      env.gain.setValueAtTime(0.0001, now + startOffset);
      env.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.05);
    };

    switch (type) {
      case 'tap':
        playTone(580, 0, 0.08, 'sine', 0.08);
        break;
      case 'error':
        playTone(210, 0, 0.16, 'triangle', 0.12);
        playTone(175, 0.1, 0.22, 'triangle', 0.1);
        break;
      case 'unlock':
        playTone(523.25, 0, 0.35, 'sine', 0.16);
        playTone(659.25, 0.1, 0.4, 'sine', 0.16);
        playTone(783.99, 0.2, 0.45, 'sine', 0.18);
        playTone(1046.5, 0.32, 0.9, 'sine', 0.2);
        break;
      case 'chime':
        playTone(659.25, 0, 0.3, 'sine', 0.13);
        playTone(987.77, 0.09, 0.55, 'sine', 0.14);
        break;
      case 'star':
        playTone(783.99 + intensity * 60, 0, 0.28, 'sine', 0.15);
        playTone(1174.66 + intensity * 80, 0.08, 0.55, 'sine', 0.16);
        break;
      case 'countdown': {
        const base = 392 * (1 + (3 - intensity) * 0.18);
        playTone(base, 0, 0.45, 'triangle', 0.18);
        playTone(base * 1.5, 0.05, 0.5, 'sine', 0.14);
        break;
      }
      case 'blow':
        playTone(340, 0, 0.25, 'sine', 0.08);
        playTone(880, 0.12, 0.4, 'sine', 0.13);
        playTone(1318.5, 0.22, 0.7, 'sine', 0.15);
        break;
      case 'celebrate':
        playTone(523.25, 0, 0.3, 'triangle', 0.16);
        playTone(659.25, 0.08, 0.3, 'triangle', 0.16);
        playTone(783.99, 0.16, 0.35, 'triangle', 0.17);
        playTone(1046.5, 0.25, 0.85, 'sine', 0.2);
        playTone(1318.5, 0.35, 0.9, 'sine', 0.16);
        break;
    }
  }
}

export const audioEngine = new StoryAudioEngine();

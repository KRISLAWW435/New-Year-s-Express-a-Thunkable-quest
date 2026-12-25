// Procedural Web Audio API sound effects + looping festive background melody

const BGM_URL = './assets/aistudio/wham-last-christmas_b7ecd1ee.mp3';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private volume = 0.4; // Default 40% volume
  private bgm: HTMLAudioElement | null = null;
  private bgmSuspended = false;
  private gestureAttached = false;

  public setEnabled(val: boolean): void {
    this.enabled = val;
    this.syncBgm();
  }

  public setVolume(vol: number): void {
    const clamped = Math.max(0, Math.min(1, vol));
    this.volume = clamped;
    this.syncBgm();
  }

  public setBgmSuspended(suspended: boolean): void {
    this.bgmSuspended = suspended;
    this.syncBgm();
  }

  public getVolume(): number {
    return this.volume;
  }

  /** Attach one-time user-gesture unlock so browsers allow background music playback */
  public initBackgroundMusic(): void {
    if (typeof window === 'undefined') return;
    this.ensureBgmElement();
    this.syncBgm();

    if (!this.gestureAttached) {
      this.gestureAttached = true;
      const unlock = () => {
        this.syncBgm();
        if (this.bgm && !this.bgm.paused) {
          window.removeEventListener('pointerdown', unlock);
          window.removeEventListener('keydown', unlock);
        }
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  private ensureBgmElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!this.bgm) {
      const audio = new Audio(BGM_URL);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = this.volume;
      this.bgm = audio;
    }
    return this.bgm;
  }

  private syncBgm(): void {
    const bgm = this.ensureBgmElement();
    if (!bgm) return;
    bgm.volume = this.enabled && !this.bgmSuspended ? this.volume : 0;

    if (!this.enabled || this.volume <= 0 || this.bgmSuspended) {
      if (!bgm.paused) bgm.pause();
      return;
    }

    if (bgm.paused) {
      void bgm.play().catch(() => {
        // Browser autoplay policy waiting for first user interaction
      });
    }
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || this.volume <= 0 || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => undefined);
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    baseVolume = 0.08,
    delay = 0,
    freqEnd?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const scaledVolume = baseVolume * (0.4 + this.volume * 0.9);
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(scaledVolume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Soft sled whoosh on moving between houses */
  public playSled(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const length = Math.floor(ctx.sampleRate * 0.28);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length);
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(520, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.22);
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.055 * (0.4 + this.volume), ctx.currentTime + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();
    } catch {
      this.playTone(300, 0.22, 'triangle', 0.04, 0, 520);
    }
  }

  /** Gentle bell chime on gift delivery */
  public playDelivery(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.38, 'triangle', 0.075, i * 0.075);
    });
  }

  /** Crisp pop when collecting coins/stars/gifts */
  public playPop(): void {
    this.playTone(420, 0.12, 'sine', 0.09, 0, 880);
    this.playTone(1046.5, 0.16, 'triangle', 0.045, 0.06);
  }

  /** Twinkle when window lights up or hint appears */
  public playTwinkle(): void {
    this.playTone(880, 0.2, 'sine', 0.05, 0);
    this.playTone(1318.5, 0.24, 'sine', 0.04, 0.06);
  }

  /** Soft monitor power-on hum */
  public playMonitorHum(): void {
    this.playTone(220, 0.18, 'sine', 0.03, 0, 330);
    this.playTone(440, 0.14, 'triangle', 0.02, 0.08);
  }

  /** Gentle cheerful arpeggio on completing all 7 houses */
  public playFinale(): void {
    const chord = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    chord.forEach((freq, i) => {
      this.playTone(freq, 0.55, 'triangle', 0.075, i * 0.09);
    });
  }

  /** Kind soft tap for gentle wrong answer */
  public playGentleNudge(): void {
    this.playTone(280, 0.14, 'sine', 0.05, 0, 230);
  }

  /** Quick click for copy confirmation or UI toggle */
  public playCopy(): void {
    this.playTone(680, 0.09, 'sine', 0.055, 0, 920);
  }
}

export const soundEngine = new SoundEngine();

import { HERITAGE_THEMES, type HeritageThemeId } from '../data/heritageThemes';

class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private motifTimer: number | null = null;
  private enabled = false;
  private themeId: HeritageThemeId = 'japanese';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean, themeId: HeritageThemeId): void {
    this.themeId = themeId;
    this.enabled = next;

    if (next) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.32, now, 0.35);
      this.startAmbientDrone();
      this.playThemeShift(themeId);
    } else {
      this.stopAmbientDrone();
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.15);
      }
    }
  }

  public setTheme(themeId: HeritageThemeId): void {
    this.themeId = themeId;
    if (!this.enabled) return;
    this.updateDronePitch();
    this.playThemeShift(themeId);
  }

  private startAmbientDrone(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.stopAmbientDrone();

    const theme = HERITAGE_THEMES[this.themeId];
    const now = ctx.currentTime;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 1.4);

    // Warm root + fifth harmonic drone (Tanpura / Koto / Chamber resonance)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(theme.droneRoot, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(theme.droneRoot * 1.5, now);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);

    this.droneOsc1 = osc1;
    this.droneOsc2 = osc2;
    this.droneGain = gain;

    // Gentle generative cultural plucks every ~3.4s
    const scheduleMotif = () => {
      if (!this.enabled) return;
      this.playSoftNote();
      this.motifTimer = window.setTimeout(scheduleMotif, 2800 + Math.random() * 2400);
    };
    this.motifTimer = window.setTimeout(scheduleMotif, 1600);
  }

  private updateDronePitch(): void {
    if (!this.ctx || !this.droneOsc1 || !this.droneOsc2) return;
    const theme = HERITAGE_THEMES[this.themeId];
    const now = this.ctx.currentTime;
    this.droneOsc1.frequency.setTargetAtTime(theme.droneRoot, now, 0.4);
    this.droneOsc2.frequency.setTargetAtTime(theme.droneRoot * 1.5, now, 0.4);
  }

  private stopAmbientDrone(): void {
    if (this.motifTimer !== null) {
      window.clearTimeout(this.motifTimer);
      this.motifTimer = null;
    }
    if (this.droneGain && this.ctx) {
      const now = this.ctx.currentTime;
      try {
        this.droneGain.gain.cancelScheduledValues(now);
        this.droneGain.gain.setTargetAtTime(0.0001, now, 0.15);
      } catch {
        // Ignore teardown race
      }
    }
    const o1 = this.droneOsc1;
    const o2 = this.droneOsc2;
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.droneGain = null;

    if (o1 || o2) {
      window.setTimeout(() => {
        try {
          o1?.stop();
          o1?.disconnect();
          o2?.stop();
          o2?.disconnect();
        } catch {
          // Already stopped
        }
      }, 260);
    }
  }

  private playSoftNote(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const theme = HERITAGE_THEMES[this.themeId];
    const freq = theme.audioScale[Math.floor(Math.random() * theme.audioScale.length)];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = this.themeId === 'european' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(380, now + 1.9);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.07, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 2.2);
  }

  /** Realistic procedural ancient parchment unfurl rustle + gilded bell chime */
  public playParchmentUnfurl(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;

    // 1. Filtered paper rustle sweep (0.65s)
    const bufferSize = Math.floor(ctx.sampleRate * 0.65);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink-ish paper texture
      lastOut = (lastOut + 0.08 * white) / 1.08;
      data[i] = lastOut * 2.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(680, now);
    bandpass.frequency.exponentialRampToValueAtTime(1950, now + 0.35);
    bandpass.frequency.exponentialRampToValueAtTime(920, now + 0.65);
    bandpass.Q.value = 1.6;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.linearRampToValueAtTime(0.16, now + 0.14);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.64);

    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start(now);

    // 2. Magical gilded ink chime shimmer
    const theme = HERITAGE_THEMES[this.themeId];
    const chimeNotes = [theme.audioScale[2], theme.audioScale[4], theme.audioScale[6] || theme.audioScale[0] * 2];
    chimeNotes.forEach((freq, idx) => {
      const t = now + 0.12 + idx * 0.09;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.5, t);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.065, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
      osc.connect(env);
      env.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 1.2);
    });
  }

  /** Subtle cultural 3-note chime when switching art themes */
  public playThemeShift(themeId: HeritageThemeId): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const theme = HERITAGE_THEMES[themeId];
    const now = ctx.currentTime;
    const notes = [theme.audioScale[0], theme.audioScale[2], theme.audioScale[4]];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.08, t + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
      osc.connect(env);
      env.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  }

  /** Delicate quill/click micro-sound */
  public playTap(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const theme = HERITAGE_THEMES[this.themeId];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(theme.audioScale[4] * 1.5, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.045, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public dispose(): void {
    this.stopAmbientDrone();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const soundEngine = new ProceduralSoundEngine();

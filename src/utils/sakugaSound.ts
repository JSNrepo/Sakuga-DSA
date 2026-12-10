/**
 * Zero-dependency Web Audio API synthesizer crafted for Sakuga VFX anime UI interactions.
 * All sounds are synthesized live with instant zero-latency response and gentle master gain.
 */

class SakugaSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): { ctx: AudioContext; out: GainNode } | null {
    if (!this.enabled || typeof window === 'undefined') return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.36;
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      return this.masterGain ? { ctx: this.ctx, out: this.masterGain } : null;
    } catch {
      return null;
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.6);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private playTone(
    ctx: AudioContext,
    out: AudioNode,
    opts: {
      type: OscillatorType;
      startFreq: number;
      endFreq?: number;
      startTime: number;
      duration: number;
      peakGain: number;
      attack?: number;
    }
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type;
    osc.frequency.setValueAtTime(opts.startFreq, opts.startTime);
    if (opts.endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, opts.endFreq),
        opts.startTime + opts.duration
      );
    }

    const attack = opts.attack ?? 0.008;
    gain.gain.setValueAtTime(0.0001, opts.startTime);
    gain.gain.linearRampToValueAtTime(opts.peakGain, opts.startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, opts.startTime + opts.duration);

    osc.connect(gain);
    gain.connect(out);
    osc.start(opts.startTime);
    osc.stop(opts.startTime + opts.duration + 0.02);
  }

  private playFilteredNoise(
    ctx: AudioContext,
    out: AudioNode,
    opts: {
      startTime: number;
      duration: number;
      startFreq: number;
      endFreq: number;
      q?: number;
      peakGain: number;
    }
  ): void {
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = opts.q ?? 2.2;
    filter.frequency.setValueAtTime(opts.startFreq, opts.startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(80, opts.endFreq),
      opts.startTime + opts.duration
    );

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, opts.startTime);
    gain.gain.linearRampToValueAtTime(opts.peakGain, opts.startTime + opts.duration * 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, opts.startTime + opts.duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(opts.startTime);
    src.stop(opts.startTime + opts.duration + 0.02);
  }

  /** Crisp Sakuga "ドン!" impact thump + bright anime sparkle chime when completing a node */
  public playNodeComplete(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    // Punchy anime impact thump
    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: 165,
      endFreq: 52,
      startTime: now,
      duration: 0.13,
      peakGain: 0.52,
      attack: 0.004,
    });

    // Crisp transient pop
    this.playFilteredNoise(ctx, out, {
      startTime: now,
      duration: 0.055,
      startFreq: 1800,
      endFreq: 680,
      q: 1.8,
      peakGain: 0.22,
    });

    // Ascending anime pentatonic sparkle chime (G5 -> D6)
    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 783.99,
      startTime: now + 0.035,
      duration: 0.16,
      peakGain: 0.26,
      attack: 0.006,
    });
    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: 1174.66,
      startTime: now + 0.095,
      duration: 0.26,
      peakGain: 0.24,
      attack: 0.006,
    });
  }

  /** Soft anime rewind whoosh when marking a node unsolved */
  public playNodeUncomplete(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 520,
      endFreq: 280,
      startTime: now,
      duration: 0.11,
      peakGain: 0.2,
    });
    this.playFilteredNoise(ctx, out, {
      startTime: now,
      duration: 0.09,
      startFreq: 1100,
      endFreq: 420,
      q: 2.0,
      peakGain: 0.14,
    });
  }

  /** Celebratory Sakuga "ドドン!" taiko hit + luminous pentatonic chime fanfare on 100% stage clear */
  public playStageClear(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    // Double taiko "Do-Don!" impact
    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: 130,
      endFreq: 48,
      startTime: now,
      duration: 0.14,
      peakGain: 0.45,
      attack: 0.004,
    });
    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: 175,
      endFreq: 44,
      startTime: now + 0.12,
      duration: 0.24,
      peakGain: 0.62,
      attack: 0.004,
    });

    // Shockwave burst air
    this.playFilteredNoise(ctx, out, {
      startTime: now + 0.12,
      duration: 0.22,
      startFreq: 2400,
      endFreq: 520,
      q: 1.2,
      peakGain: 0.26,
    });

    // Bright Japanese major pentatonic flourish (C5 -> D5 -> E5 -> G5 -> C6 -> E6)
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, i) => {
      const t = now + 0.14 + i * 0.062;
      const isFinal = i === notes.length - 1;
      this.playTone(ctx, out, {
        type: 'triangle',
        startFreq: freq,
        startTime: t,
        duration: isFinal ? 0.55 : 0.22,
        peakGain: isFinal ? 0.3 : 0.22,
        attack: 0.006,
      });
      if (isFinal) {
        this.playTone(ctx, out, {
          type: 'sine',
          startFreq: freq * 2,
          startTime: t + 0.015,
          duration: 0.48,
          peakGain: 0.12,
          attack: 0.01,
        });
      }
    });
  }

  /** Painted anime splash-pop for the Free-Skip <sakuga-toggle> */
  public playToggle(enabled: boolean): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: enabled ? 310 : 640,
      endFreq: enabled ? 780 : 290,
      startTime: now,
      duration: 0.11,
      peakGain: 0.28,
      attack: 0.005,
    });

    // Tiny liquid splash burst
    this.playFilteredNoise(ctx, out, {
      startTime: now + 0.015,
      duration: 0.075,
      startFreq: enabled ? 1400 : 950,
      endFreq: enabled ? 2800 : 520,
      q: 2.6,
      peakGain: 0.18,
    });
  }

  /** Crisp manga-panel "カチッ" snap when opening the node inspector */
  public playInspectorOpen(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playFilteredNoise(ctx, out, {
      startTime: now,
      duration: 0.032,
      startFreq: 2100,
      endFreq: 1100,
      q: 3.0,
      peakGain: 0.18,
    });
    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 420,
      endFreq: 690,
      startTime: now + 0.01,
      duration: 0.075,
      peakGain: 0.18,
      attack: 0.004,
    });
  }

  /** Light panel tuck sound when closing the inspector */
  public playInspectorClose(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 540,
      endFreq: 310,
      startTime: now,
      duration: 0.065,
      peakGain: 0.15,
      attack: 0.004,
    });
  }

  /** Gentle double wooden knock when tapping a locked sequential node */
  public playLockedTap(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 370,
      endFreq: 250,
      startTime: now,
      duration: 0.055,
      peakGain: 0.22,
      attack: 0.003,
    });
    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 310,
      endFreq: 210,
      startTime: now + 0.065,
      duration: 0.06,
      peakGain: 0.18,
      attack: 0.003,
    });
  }

  /** Breezy horizontal anime glide whoosh when jumping between stages */
  public playStageJump(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playFilteredNoise(ctx, out, {
      startTime: now,
      duration: 0.22,
      startFreq: 420,
      endFreq: 1380,
      q: 1.9,
      peakGain: 0.2,
    });
    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: 587.33,
      endFreq: 880,
      startTime: now + 0.03,
      duration: 0.12,
      peakGain: 0.13,
      attack: 0.008,
    });
  }

  /** Crisp bright portal bell chime when opening a LeetCode problem link */
  public playExternalLink(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: 880,
      startTime: now,
      duration: 0.14,
      peakGain: 0.18,
      attack: 0.005,
    });
    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: 1318.51,
      startTime: now + 0.045,
      duration: 0.18,
      peakGain: 0.16,
      attack: 0.005,
    });
  }

  /** Subtle crisp chime when re-enabling sound */
  public playSoundEnabledCue(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 659.25,
      startTime: now,
      duration: 0.09,
      peakGain: 0.18,
    });
    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 987.77,
      startTime: now + 0.06,
      duration: 0.14,
      peakGain: 0.2,
    });
  }

  /** Snappy stopwatch click + focus ping when starting a problem think timer */
  public playTimerStart(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    this.playFilteredNoise(ctx, out, {
      startTime: now,
      duration: 0.025,
      startFreq: 2600,
      endFreq: 1400,
      q: 3.2,
      peakGain: 0.2,
    });
    this.playTone(ctx, out, {
      type: 'sine',
      startFreq: 587.33,
      startTime: now + 0.015,
      duration: 0.11,
      peakGain: 0.2,
      attack: 0.005,
    });
    this.playTone(ctx, out, {
      type: 'triangle',
      startFreq: 880,
      startTime: now + 0.075,
      duration: 0.18,
      peakGain: 0.22,
      attack: 0.005,
    });
  }

  /** Distinct warm anime chime when the 20/30-minute think timer finishes */
  public playTimerExpired(): void {
    const audio = this.ensureContext();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    // Classic 4-note school-bell / shrine-chime cadence (Westminster-inspired anime cue)
    const chimeNotes = [
      { freq: 880, t: 0.0, dur: 0.34 },
      { freq: 698.46, t: 0.22, dur: 0.34 },
      { freq: 783.99, t: 0.44, dur: 0.34 },
      { freq: 523.25, t: 0.68, dur: 0.55 },
    ];
    chimeNotes.forEach(({ freq, t, dur }) => {
      this.playTone(ctx, out, {
        type: 'triangle',
        startFreq: freq,
        startTime: now + t,
        duration: dur,
        peakGain: 0.28,
        attack: 0.008,
      });
      this.playTone(ctx, out, {
        type: 'sine',
        startFreq: freq * 2,
        startTime: now + t + 0.01,
        duration: dur * 0.7,
        peakGain: 0.1,
        attack: 0.01,
      });
    });
  }
}

export const sakugaSound = new SakugaSoundEngine();

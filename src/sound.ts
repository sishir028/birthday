import { clamp, randomSequence } from "./motion";
import { notice } from "./stage";

type Effect = keyof typeof birthday.audio.effects;
const settings = birthday.audio;
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

// Eight bars of an original music-box waltz. The last three notes in each bar
// are the melody; the low voices ring across bar lines.
const score = [
  [41, 48, 57, 60, 64, 69, 72, 76],
  [40, 48, 55, 60, 64, 74, 72, 67],
  [38, 45, 53, 57, 60, 65, 69, 72],
  [34, 41, 53, 57, 62, 69, 65, 60],
  [43, 50, 53, 58, 62, 62, 65, 69],
  [45, 52, 55, 60, 64, 72, 76, 79],
  [34, 41, 53, 57, 62, 77, 76, 72],
  [36, 43, 52, 55, 62, 67, 64, 62]
];

class Soundtrack {
  private context?: AudioContext;
  private music!: GainNode;
  private effects!: GainNode;
  private noise!: AudioBuffer;
  private track?: HTMLAudioElement;
  private custom = new Map<Effect, HTMLAudioElement>();
  private nextBar = 0;
  private bar = 0;
  private muted = false;

  listen() {
    const start = (event: Event) => {
      // Touch and pen gestures grant media playback permission on release.
      if (event instanceof PointerEvent && event.type === "pointerdown" && event.pointerType !== "mouse") return;
      removeEventListener("pointerdown", start, true);
      removeEventListener("pointerup", start, true);
      removeEventListener("keydown", start, true);
      this.start();
    };
    addEventListener("pointerdown", start, true);
    addEventListener("pointerup", start, true);
    addEventListener("keydown", start, true);
    addEventListener("keydown", event => {
      if (event.key.toLowerCase() !== "m" || event.repeat) return;
      this.muted = !this.muted;
      const ctx = this.context;
      if (!ctx) return;
      this.music.gain.cancelScheduledValues(ctx.currentTime);
      this.music.gain.setTargetAtTime(this.muted ? 0 : settings.musicVolume, ctx.currentTime, 0.08);
      this.effects.gain.setTargetAtTime(this.muted ? 0 : settings.effectsVolume, ctx.currentTime, 0.08);
      if (this.track) this.track.muted = this.muted;
      this.custom.forEach(clip => clip.muted = this.muted);
    });
    document.addEventListener("visibilitychange", () => {
      if (!this.context) return;
      if (document.hidden) {
        void this.context.suspend();
        this.track?.pause();
      } else {
        void this.context.resume();
        if (this.track) this.playFile(this.track);
      }
    });
  }

  private playFile(audio: HTMLAudioElement) {
    audio.play().catch(error => {
      if (error.name === "AbortError") return;
      const source = audio.getAttribute("src");
      notice(source?.startsWith("data:") ? "Cannot play the embedded audio. Check the format in birthday.config.js." : `Audio could not play: ${source}`);
    });
  }

  private start() {
    if (!window.AudioContext) {
      notice("This browser cannot play the film's spatial audio.");
      return;
    }
    const ctx = this.context = new AudioContext();
    void ctx.resume();
    const output = ctx.createDynamicsCompressor();
    output.threshold.value = -16;
    output.connect(ctx.destination);
    const reverb = ctx.createConvolver();
    const random = randomSequence(490);
    const impulse = ctx.createBuffer(2, ctx.sampleRate * 3, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const samples = impulse.getChannelData(channel);
      for (let i = 0; i < samples.length; i++) samples[i] = (random() * 2 - 1) * (1 - i / samples.length) ** 3;
    }
    reverb.buffer = impulse;
    const wet = ctx.createGain();
    wet.gain.value = 0.53;
    reverb.connect(wet).connect(output);
    this.music = ctx.createGain();
    this.effects = ctx.createGain();
    for (const bus of [this.music, this.effects]) {
      bus.connect(output);
      bus.connect(reverb);
    }
    this.music.gain.setValueAtTime(0, ctx.currentTime);
    this.music.gain.linearRampToValueAtTime(settings.musicVolume, ctx.currentTime + 2.6);
    this.effects.gain.value = settings.effectsVolume;
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const noise = this.noise.getChannelData(0);
    for (let i = 0; i < noise.length; i++) noise[i] = random() * 2 - 1;
    if (settings.music) {
      this.track = new Audio(settings.music);
      this.track.loop = true;
      this.track.volume = clamp(settings.musicVolume);
      this.playFile(this.track);
    } else {
      this.nextBar = ctx.currentTime + 0.1;
      this.scheduleBar();
      window.setInterval(() => this.scheduleBar(), 650);
    }
  }

  private tone(frequency: number, start: number, sustain: number, amplitude: number,
               attack: number, bus: GainNode, glide = 1) {
    const ctx = this.context!;
    const node = ctx.createOscillator();
    const envelope = ctx.createGain();
    node.frequency.setValueAtTime(frequency, start);
    node.frequency.exponentialRampToValueAtTime(frequency * glide, start + sustain);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(amplitude, start + attack);
    envelope.gain.exponentialRampToValueAtTime(0.00001, start + sustain);
    node.connect(envelope).connect(bus);
    node.start(start);
    node.stop(start + sustain);
  }

  private scheduleBar() {
    const now = this.context!.currentTime;
    if (this.nextBar > now + 1.2) return;
    const start = Math.max(this.nextBar, now);
    const notes = score[this.bar++ % score.length];
    const beat = 0.88;
    this.nextBar = start + 6 * beat;
    for (const n of [0, 2, 3, 4]) {
      this.tone(hz(notes[n]), start, 10, n === 0 ? 0.17 : 0.052, 1.35, this.music, 1.002);
    }
    [0, 1, 2, 3, 4, 3, 2, 1, 3, 4].forEach((index, i) => {
      const f = hz(notes[index]);
      const at = start + beat * (i * 0.5 + (i % 2 ? 0.032 : 0));
      this.tone(f, at, 4.1, 0.122, 0.018, this.music);
      this.tone(f * 2.003, at, 2.1, 0.035, 0.008, this.music);
    });
    [0.07, 2.52, 4.04].forEach((t, i) => {
      const f = hz(notes[i + 5]);
      this.tone(f, start + beat * t, 5.9, 0.095, 0.023, this.music);
      this.tone(f * 3.005, start + beat * t, 1.6, 0.012, 0.009, this.music);
    });
  }

  private rustle(at: number, length: number, from: number, to: number, level: number) {
    const ctx = this.context!;
    const node = ctx.createBufferSource();
    node.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + length);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(level, at + length * 0.23);
    env.gain.exponentialRampToValueAtTime(0.0001, at + length);
    node.connect(filter).connect(env).connect(this.effects);
    node.start(at, Math.random() * 0.4, length);
  }

  play(effect: Effect) {
    if (!this.context) return;
    const file = settings.effects[effect];
    if (file) {
      const clip = this.custom.get(effect) ?? new Audio(file);
      this.custom.set(effect, clip);
      clip.currentTime = 0;
      clip.muted = this.muted;
      clip.volume = clamp(settings.effectsVolume);
      this.playFile(clip);
      return;
    }
    const now = this.context.currentTime;
    const chimes = (notes: number[], spacing: number, volume = 0.082) => {
      notes.forEach((note, i) => this.tone(hz(note), now + i * spacing, 2.45, volume, 0.009, this.effects));
    };
    switch (effect) {
      case "flight": this.rustle(now, 1.5, 300, 1800, 0.11); chimes([72, 76, 81], 0.24); break;
      case "ignite": this.rustle(now, 0.34, 2000, 300, 0.26); chimes([84, 91], 0.1); break;
      case "blow": this.rustle(now, 1.04, 1120, 290, 0.72); this.rustle(now, 0.44, 3400, 800, 0.16); break;
      case "knife": this.rustle(now, 0.88, 240, 2700, 0.2); chimes([88, 96], 0.035, 0.045); break;
      case "cut": this.rustle(now, 0.51, 1900, 240, 0.45); this.tone(330, now + 0.12, 0.33, 0.16, 0.012, this.effects, 0.3); break;
      case "plate": chimes([81, 88, 100], 0.025); break;
      case "bite":
        this.tone(460, now, 0.19, 0.24, 0.015, this.effects, 0.29);
        for (let i = 0; i < 6; i++) this.rustle(now + Math.random() * 0.11, 0.065, 3400, 730, 0.16);
        break;
      case "cloth": this.rustle(now, 1.3, 370, 1350, 0.22); break;
      case "seal": this.tone(250, now, 0.28, 0.35, 0.009, this.effects, 0.28); chimes([76, 81, 88], 0.09); break;
      case "paper":
        for (let i = 0; i < 7; i++) this.rustle(now + i * 0.09, 0.43, 2300, 620 + i * 100, 0.106);
        break;
      case "bloom": chimes([65, 69, 72, 76, 81, 84, 88, 91], 0.25); break;
      case "reveal": chimes([91, 88, 84, 81, 76, 72, 65], 0.24); break;
    }
  }
}

export const sound = new Soundtrack();

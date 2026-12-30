export const PI = Math.PI;
export const TAU = PI * 2;
export const clamp = (x: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const linear = (t: number) => t;
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const ease = (t: number) => t * t * t * (10 - 15 * t + 6 * t * t);
export const out = (t: number) => 1 - (1 - t) ** 3;
export const segment = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const step = (t: number, a: number, b: number) => smooth(segment(t, a, b));
export const damp = (x: number, target: number, dt: number, rate = 7) =>
  mix(x, target, 1 - Math.exp(-dt * rate));

export function randomSequence(seed: number) {
  return () => {
    seed = Math.imul(1664525, seed) + 1013904223 | 0;
    return (seed >>> 0) / 4294967296;
  };
}

export type Frame = (time: number, delta: number) => void;
type Tween = { start: number; duration: number; update: (t: number) => void; complete: () => void };

// One clock keeps the 3D camera, DOM, particles and both sides of a transition in sync.
class FilmClock {
  time = 0;
  private last = 0;
  private frames = new Set<Frame>();
  private tweens = new Set<Tween>();
  private raf = 0;

  start() {
    document.addEventListener("visibilitychange", this.resetTime);
    this.raf = requestAnimationFrame(this.tick);
  }
  stop() {
    cancelAnimationFrame(this.raf);
    document.removeEventListener("visibilitychange", this.resetTime);
    this.frames.clear();
  }
  private resetTime = () => { this.last = 0; };
  private tick = (now: number) => {
    const dt = this.last ? Math.min(0.085, (now - this.last) / 1000) * birthday.speed : 0;
    this.last = now;
    if (!document.hidden) {
      this.time += dt;
      for (const tween of this.tweens) {
        const t = clamp((this.time - tween.start) / tween.duration);
        tween.update(t);
        if (t === 1) {
          this.tweens.delete(tween);
          tween.complete();
        }
      }
      for (const draw of this.frames) draw(this.time, dt);
    }
    this.raf = requestAnimationFrame(this.tick);
  };
  onFrame(draw: Frame) {
    this.frames.add(draw);
    return () => this.frames.delete(draw);
  }
  animate(seconds: number, update: (t: number) => void, curve = ease) {
    update(0);
    return new Promise<void>(complete => {
      this.tweens.add({
        start: this.time, duration: Math.max(seconds, 0.001),
        update: t => update(curve(t)), complete
      });
    });
  }
  wait(seconds: number) { return this.animate(seconds, () => {}); }
}

export const clock = new FilmClock();

import { clamp, clock, mix, PI, randomSequence, step, TAU } from "./motion";
import { canvas2d, Layer, type Point, view } from "./stage";

type Brush = CanvasRenderingContext2D;
type Stops = [number, string][];

function glow(ctx: Brush, x: number, y: number, radius: number, colors: Stops) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  for (const [t, color] of colors) g.addColorStop(t, color);
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
}

function light(colors: Stops) {
  const ctx = canvas2d(192);
  glow(ctx, 96, 96, 96, colors);
  return ctx.canvas;
}

const spark = light([[0, "#ffffe6"], [0.095, "#fff7b6"], [0.23, "#ffc65cb0"],
  [0.46, "#ff923641"], [1, "#ff731000"]]);
const bulb = light([[0, "#ffeebf"], [0.12, "#ffdf9f"], [0.21, "#ffc067c9"],
  [0.34, "#ff883886"], [0.58, "#ff652238"], [1, "#fd432000"]]);
const blur = [
  ["#ffe6af", "#ffb352", "#ff792e"], ["#ffadae", "#ff798a", "#fe5662"],
  ["#ffe1c9", "#ffd488", "#ff955c"], ["#d998ff", "#e68dd6", "#bf6cab"]
].map(([a, b, c]) => light([[0, a + "ae"], [0.39, b + "ae"], [0.52, b + "c6"],
  [0.61, c + "85"], [0.73, c + "21"], [1, c + "00"]]));

export function star(ctx: Brush, x: number, y: number, r: number, color: string, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.065, -r * 0.08, r * 0.74, 0);
  ctx.quadraticCurveTo(r * 0.065, r * 0.08, 0, r);
  ctx.quadraticCurveTo(-r * 0.065, r * 0.08, -r * 0.74, 0);
  ctx.quadraticCurveTo(-r * 0.065, -r * 0.08, 0, -r);
  ctx.fill();
  ctx.restore();
}

function backdrop(w: number, h: number) {
  const scale = 1200 / Math.max(w, h);
  const ctx = canvas2d(Math.ceil(w * scale), Math.ceil(h * scale));
  const { width, height } = ctx.canvas;
  ctx.scale(width, height);
  const g = ctx.createLinearGradient(0, 0, 0, 1);
  g.addColorStop(0, "#0c0716");
  g.addColorStop(0.46, "#24112a");
  g.addColorStop(0.82, "#502038");
  g.addColorStop(1, "#260f27");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1, 1);
  glow(ctx, 0.53, 0.76, 0.62, [[0, "#e36c708f"], [0.61, "#ac42472c"], [1, "#ad414100"]]);
  glow(ctx, 0.02, 0.33, 0.34, [[0, "#ae485d51"], [1, "#9a3c5e00"]]);
  glow(ctx, 0.94, 0.57, 0.33, [[0, "#b74b4b47"], [1, "#c14c6000"]]);
  glow(ctx, 0.28, 0.53, 0.43, [[0, "#7546a338"], [1, "#50248000"]]);
  const vignette = ctx.createRadialGradient(0.52, 0.38, 0, 0.52, 0.38, 0.63);
  vignette.addColorStop(0, "#16072200");
  vignette.addColorStop(0.63, "#1705260e");
  vignette.addColorStop(1, "#0c041267");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 1, 1);
  const random = randomSequence(610);
  const pixels = ctx.getImageData(0, 0, width, height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const n = (random() + random() - 1) * 5;
    for (let j = 0; j < 3; j++) pixels.data[i + j] += n;
  }
  ctx.putImageData(pixels, 0, 0);
  return ctx.canvas;
}

function flecks(count: number, seed: number) {
  const rnd = randomSequence(seed);
  return Array.from({ length: count }, () => ({
    x: rnd(), y: rnd(), phase: rnd() * TAU, speed: 0.3 + rnd() * 0.68, depth: rnd(),
    color: Math.floor(rnd() * blur.length)
  }));
}

export class Sky {
  readonly layer = new Layer("sky");
  night = 0;
  dust = 0;
  private background?: HTMLCanvasElement;
  private ratio = 0;
  private lights = flecks(104, 2453);
  private motes = flecks(225, 53472);

  draw = (time: number) => {
    if (!this.dust && !this.night) return;
    const { w, h, x: mx, y: my } = view;
    const size = Math.min(w, h);
    const ctx = this.layer.begin(1.25);
    if (this.ratio !== w / h) {
      this.ratio = w / h;
      this.background = backdrop(w, h);
    }
    if (this.night) {
      ctx.globalAlpha = this.night;
      ctx.drawImage(this.background!, 0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of this.lights) {
        const offset = p.depth * p.depth;
        const x = p.x * w + size * (Math.sin(time * 0.13 + p.phase) * 0.013 - mx * 0.026) * offset;
        const y = p.y * h + size * (Math.cos(time * 0.24 + p.phase) * 0.018 - my * 0.024) * offset;
        const edge = step(Math.abs(p.x - 0.5), 0.105, 0.39);
        const a = (0.13 + 0.17 * Math.cos(time * 0.51 + p.phase) + 0.31 * p.speed) * (0.18 + 0.82 * edge);
        ctx.globalAlpha = clamp(this.night * a * (0.28 + 0.81 * p.y));
        const r = (0.008 + 0.082 * offset) * size;
        ctx.drawImage(blur[p.color], x - r, y - r, r * 2, r * 2);
      }
      this.garland(ctx, time, false);
      this.garland(ctx, time, true);
    }
    ctx.globalCompositeOperation = "lighter";
    const count = Math.min(this.motes.length, 74 + Math.floor(w * h / 6900));
    for (let i = 0; i < count; i++) {
      const p = this.motes[i];
      const tick = time * p.speed + p.phase;
      const x = p.x * w + size * 0.034 * (Math.cos(tick * 0.37) - mx) * p.depth;
      const y = ((p.y + 1 - (time * p.speed * 0.027) % 1) % 1) * h - my * 18 * p.depth;
      const edge = step(Math.abs(p.x - 0.5), 0.02, 0.38);
      const shine = (0.5 + 0.5 * Math.cos(tick * 1.8)) ** 3;
      const alpha = (0.14 + 0.86 * shine) * (0.52 + 0.48 * edge);
      ctx.globalAlpha = this.dust * alpha;
      const r = Math.max(3, (2 + p.depth ** 2 * 12) * size / 880);
      ctx.drawImage(spark, x - r, y - r, r * 2, r * 2);
      if (i % 7 === 0 && shine > 0.2) {
        star(ctx, x, y, r * shine * 1.35, "#fff2c2", Math.cos(tick) * 0.32);
      }
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
  };

  private garland(ctx: Brush, time: number, right: boolean) {
    const { w, h } = view;
    const unit = Math.min(w, h);
    const span = Math.min(w * 0.37, h * 0.75);
    const drop = Math.min(h * (right ? 0.305 : 0.335), w * 0.29);
    ctx.save();
    ctx.translate((right ? w : 0) - view.x * 5, -view.y * 5);
    if (right) ctx.scale(-1, 1);
    for (let pass = 0; pass < 2; pass++) {
      const yAt = (x: number) => drop * ((pass ? 0.6 : 1) - (pass ? 1.9 : 1.13) * (x + 0.02) ** 2);
      ctx.lineWidth = unit * 0.0015;
      ctx.strokeStyle = "#d6935252";
      ctx.globalAlpha = 0.53 * this.night;
      ctx.beginPath();
      for (let i = -1; i <= 60; i++) ctx.lineTo(i / 60 * span, yAt(i / 60));
      ctx.stroke();
      const number = Math.round((pass ? 0.85 : 1.1) * span / unit * 15);
      for (let i = 0; i < number; i++) {
        const t = (i + (right ? 0.77 : 0.31) + pass * 0.33) / number;
        const phase = i * 7.63 + pass * 5.5 + (right ? 2 : 0);
        const x = t * span;
        const y = yAt(t) + unit * 0.004 * Math.cos(phase + time * 0.8);
        const r = unit * (pass ? 0.041 : 0.059) * (0.89 + 0.23 * Math.sin(phase));
        ctx.globalAlpha = this.night * (pass ? 0.43 : 0.71) * (0.87 + 0.13 * Math.sin(time + phase));
        ctx.drawImage(bulb, x - r, y - r, r * 2, r * 2);
      }
    }
    ctx.restore();
  }
}

export interface Flame {
  wick: Point;
  size: number;
  life: number;
  wind: number;
  phase: number;
}

function fire(ctx: Brush, f: Flame, time: number) {
  const t = time * 3.8 + f.phase;
  const sway = Math.sin(t * 2.4) * 0.042 + Math.cos(t * 1.61) * 0.06;
  const size = f.size * f.life * (1 + 0.05 * Math.sin(t * 3.2) + 0.027 * Math.sin(t * 4.86));
  const wind = f.wind * 1.35;
  ctx.save();
  ctx.translate(f.wick.x, f.wick.y);
  ctx.scale(size, size);
  ctx.rotate(wind + sway * 0.32);
  glow(ctx, 0, -0.41, 2.48, [[0, "#fff1a4b0"], [0.19, "#ffae437c"],
    [0.37, "#ff82253a"], [0.64, "#ff76101b"], [1, "#ff5a0400"]]);
  glow(ctx, 0, -0.31, 0.79, [[0, "#fff2b5"], [0.28, "#ffa322b0"], [1, "#ff780000"]]);
  ctx.scale(1 - Math.abs(wind) * 0.28, 1 + Math.abs(wind) * 0.6);
  const flame = ctx.createLinearGradient(0, 0.05, 0, -1.01);
  flame.addColorStop(0, "#a690e0a0");
  flame.addColorStop(0.14, "#ff942b");
  flame.addColorStop(0.45, "#fffbb8");
  flame.addColorStop(0.78, "#fff4a3");
  flame.addColorStop(1, "#ff9d29");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(0, 0.04);
  ctx.bezierCurveTo(-0.32, 0.03, -0.224, -0.47, sway, -1.04);
  ctx.bezierCurveTo(sway + 0.015, -0.79, 0.48, -0.07, 0, 0.04);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -0.03);
  ctx.bezierCurveTo(-0.23, -0.07, -0.13, -0.43, sway * 0.8, -0.83);
  ctx.bezierCurveTo(sway * 0.6, -0.56, 0.29, -0.14, 0, -0.03);
  ctx.fillStyle = "#fffff4";
  ctx.fill();
  glow(ctx, 0, -0.014, 0.117, [[0, "#fff"], [1, "#6a84ff00"]]);
  for (let i = 0; i < 5; i++) {
    const p = (time * (0.41 + i * 0.056) + i * 0.315) % 1;
    const x = Math.sin(i * 1.71 + time * 2.3) * (0.24 + p * 0.54);
    ctx.globalAlpha = 0.72 * Math.sin(p * PI);
    ctx.drawImage(spark, x - 0.095, -p * 1.36 - 0.38, 0.19, 0.19);
  }
  ctx.restore();
}

type Particle = Point & {
  vx: number; vy: number; r: number; spin: number; color: string;
  age: number; life: number; kind: "ember" | "crumb" | "magic";
};

export class Air {
  readonly layer = new Layer("air");
  flames: Flame[] = [];
  private particles: Particle[] = [];
  private wisps: { f: Flame; start: number; side: number }[] = [];
  private dirty = false;

  burst(at: Point, kind: Particle["kind"], n = 18, radius = 1) {
    const unit = Math.min(view.w, view.h) / 800 * radius;
    for (let i = 0; i < n; i++) {
      const angle = TAU * Math.random();
      const force = (35 + Math.random() * 145) * unit;
      const colors = kind === "crumb" ? ["#ffc580", "#ae583d", "#ffe3b4", "#ff8794", "#fff9dd"] : ["#fff7c3", "#ffbe56", "#ffe6ac"];
      this.particles.push({
        ...at, kind, age: 0, spin: (Math.random() - 0.5) * 14,
        vx: Math.cos(angle) * force, vy: Math.sin(angle) * force - (kind === "magic" ? 12 : 104) * unit,
        r: (kind === "magic" ? 4 : 1.3) * (0.55 + Math.random() * 2) * unit,
        life: 0.46 + 0.69 * Math.random(), color: colors[i % colors.length]
      });
    }
  }

  smoke(f: Flame) {
    this.wisps.push({ f, start: clock.time, side: Math.sign(f.wind) || 1 });
    this.burst(f.wick, "ember", 14, 0.57);
  }

  private ribbon(ctx: Brush, flame: Flame, progress: number, side: number, burning: boolean) {
    const r = flame.size;
    const x0 = flame.wick.x;
    const y0 = flame.wick.y;
    const time = clock.time * 3 + flame.phase;
    const length = burning ? 1.2 : 2.7;
    const n = 38;
    ctx.beginPath();
    for (let j = 0; j <= n * 2; j++) {
      const p = j <= n ? j / n : 2 - j / n;
      const d = mix(Math.max(0, progress - 0.35), 1.55 * progress, p);
      const wave = Math.sin(d * 6 - time * 0.85) * 0.31 + Math.cos(d * 12 - time) * 0.13;
      const x = (wave + side * (burning ? 0.14 : 0.5)) * Math.sqrt(d);
      const width = (j <= n ? 1 : -1) * (0.012 + d * 0.083) * Math.sin(p * PI);
      ctx.lineTo(x0 + (x + width) * r, y0 - r * (length * d + (burning ? 0.84 : 0)));
    }
    ctx.fillStyle = `rgba(250,233,226,${burning ? 0.045 : Math.sin(progress * PI) ** 0.6 * 0.44})`;
    ctx.fill();
  }

  draw = (time: number, dt: number) => {
    const active = this.particles.length + this.wisps.length > 0 || this.flames.some(f => f.life > 0);
    if (!active && !this.dirty) return;
    this.dirty = active;
    const ctx = this.layer.begin();
    for (const f of this.flames) {
      if (f.life <= 0) continue;
      if (f.life > 0.9) this.ribbon(ctx, f, 0.54, 1, true);
      fire(ctx, f, time);
    }
    this.wisps = this.wisps.filter(wisp => {
      const p = (time - wisp.start) / (birthday.timing.smoke * 1.29);
      if (p >= 1) return false;
      this.ribbon(ctx, wisp.f, p, wisp.side, false);
      this.ribbon(ctx, wisp.f, p * 0.94, wisp.side * 0.66, false);
      return true;
    });
    this.particles = this.particles.filter(p => {
      p.age += dt;
      if (p.age >= p.life) return false;
      const t = p.age / p.life;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += (p.kind === "crumb" ? 680 : p.kind === "magic" ? 34 : -44) * dt;
      ctx.globalAlpha = 1 - step(t, 0.25, 1);
      if (p.kind === "crumb") {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r * 1.35, p.r, p.spin * t, 0, TAU);
        ctx.fill();
      } else {
        ctx.drawImage(spark, p.x - 4 * p.r, p.y - 4 * p.r, p.r * 8, p.r * 8);
        if (p.kind === "magic") star(ctx, p.x, p.y, p.r * 1.64, p.color, p.spin * t);
      }
      return true;
    });
    ctx.globalAlpha = 1;
  };
}

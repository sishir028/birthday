import { star } from "./atmosphere";
import { clamp, clock, linear, mix, PI, randomSequence, smooth, step, TAU } from "./motion";
import { sound } from "./sound";
import { canvas2d, get, Layer, scene, view } from "./stage";

type Context = CanvasRenderingContext2D;
type Ring = [count: number, radius: number, width: number, twist: number];
type Variety = { whorls: Ring[]; eye: number; silhouette: string };

const varieties: Record<string, Variety> = {
  peony: {
    whorls: [[11, 1, 0.91, 0.04], [10, 0.83, 0.91, -0.04], [9, 0.67, 0.96, 0.1],
      [8, 0.52, 1, 0.1], [8, 0.38, 0.8, 0.16], [6, 0.235, 0.91, 0.06]],
    eye: 0.12,
    silhouette: "M122 222 C81 186 11 151 19 74 Q17 48 35 51 Q40 27 61 37 Q74 4 96 23 Q118 5 142 26 C164 8 181 29 185 38 C221 26 232 83 210 128 Q192 182 122 222Z"
  },
  rose: {
    whorls: [[7, 1, 1.25, 0.12], [7, 0.84, 1.29, 0.16], [6, 0.69, 1.26, 0.27],
      [5, 0.54, 1.31, 0.32], [5, 0.398, 1.29, 0.34], [4, 0.262, 1.32, 0.37], [4, 0.15, 1.38, 0.29]],
    eye: 0.04,
    silhouette: "M123 220 Q32 194 18 109 C1 42 54 12 104 23 C158 18 221 18 225 76 Q230 145 123 220Z"
  },
  cosmos: {
    whorls: [[9, 1, 0.89, 0.04], [8, 0.8, 0.84, -0.03]],
    eye: 0.268,
    silhouette: "M122 224 C103 188 36 168 26 90 C13 37 42 31 61 28 Q74 5 99 25 Q124 3 144 26 Q161 13 186 33 C244 35 208 123 170 167Z"
  },
  daisy: {
    whorls: [[18, 1, 0.56, 0.025], [16, 0.86, 0.51, -0.046], [15, 0.66, 0.52, 0.04]],
    eye: 0.278,
    silhouette: "M119 222 C105 183 33 116 43 56 Q54 10 119 22 Q172 7 191 46 C223 102 140 201 119 222Z"
  }
};

function petal(color: string, variety: Variety) {
  const ctx = canvas2d(240, 232);
  const rand = randomSequence(316);
  const outline = new Path2D(variety.silhouette);
  const radiance = ctx.createRadialGradient(111, 192, 11, 121, 167, 164);
  radiance.addColorStop(0, "#842345");
  radiance.addColorStop(0.42, color);
  radiance.addColorStop(1, color);
  ctx.fillStyle = radiance;
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;
  ctx.shadowOffsetX = 4;
  ctx.shadowColor = "#6921358e";
  ctx.fill(outline);
  ctx.shadowColor = "transparent";
  ctx.clip(outline);
  const folds = ctx.createLinearGradient(2, 175, 236, 118);
  ["#6c193e89", "#af38552e", "#fff0d94b", "#fff8f741", "#9828470a", "#72183632",
    "#fff1ddb2", "#fffced39", "#8a214059"].forEach((c, i) => folds.addColorStop(i / 8, c));
  ctx.fillStyle = folds;
  ctx.fillRect(0, 0, 240, 232);
  const light = ctx.createLinearGradient(0, 18, 0, 216);
  light.addColorStop(0, "#fffde6bf");
  light.addColorStop(0.14, "#fff4de44");
  light.addColorStop(0.35, "#fff4ed12");
  light.addColorStop(0.72, "#6517326b");
  light.addColorStop(1, "#731832bc");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 240, 232);
  for (let i = 0; i < 107; i++) {
    const u = rand() * 2 - 1;
    ctx.strokeStyle = i % 3 ? "#fffdea28" : "#80082a19";
    ctx.lineWidth = 0.35 + rand() * 1.02;
    ctx.beginPath();
    ctx.moveTo(124 + u * 9, 212);
    ctx.bezierCurveTo(129 + u * 66, 115 + rand() * 40, 121 + u * 99, 110, 120 + u * 136, rand() * 79 - 6);
    ctx.stroke();
  }
  ctx.lineWidth = 4.7;
  ctx.strokeStyle = "#fff6e970";
  ctx.stroke(outline);
  ctx.beginPath();
  ctx.moveTo(22, 104);
  ctx.bezierCurveTo(16, -44, 175, 58, 222, 31);
  ctx.strokeStyle = "#fffad984";
  ctx.lineWidth = 4;
  ctx.stroke();
  return ctx.canvas;
}

function pollen() {
  const ctx = canvas2d(192);
  ctx.translate(96, 96);
  const rand = randomSequence(8);
  const eye = ctx.createRadialGradient(-13, -14, 0, 0, 0, 89);
  eye.addColorStop(0, "#c87823");
  eye.addColorStop(0.65, "#e49a28");
  eye.addColorStop(0.82, "#88411e");
  eye.addColorStop(1, "#65202c00");
  ctx.fillStyle = eye;
  ctx.fillRect(-96, -96, 192, 192);
  for (let i = 0; i < 270; i++) {
    const angle = i * 2.39996;
    const r = Math.sqrt(i) * 4.84 + rand() * 5;
    const x = r * Math.sin(angle), y = r * Math.cos(angle);
    const s = rand() * 2 + 2.7;
    ctx.fillStyle = "#7d3616b5";
    ctx.beginPath();
    ctx.arc(x + 1.3, y + 2.3, s + 1.2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = ["#ffde65", "#f6b13e", "#ffc931", "#ffefae"][i % 4];
    ctx.beginPath();
    ctx.arc(x, y, s, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "#fffaf3c7";
    ctx.fillRect(x - 1, y - 2, 2, 2);
  }
  return ctx.canvas;
}

function calyx(color: string) {
  const ctx = canvas2d(288);
  ctx.translate(144, 144);
  const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 135);
  shade.addColorStop(0, "#6e1939");
  shade.addColorStop(0.73, color);
  shade.addColorStop(1, "#a1484a");
  ctx.fillStyle = shade;
  ctx.shadowColor = "#480e26bb";
  ctx.shadowBlur = 17;
  ctx.shadowOffsetY = 7;
  ctx.beginPath();
  for (let i = 0; i <= 132; i++) {
    const angle = i / 132 * TAU, radius = 110 + 3 * Math.cos(angle * 11);
    ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  ctx.fill();
  return ctx.canvas;
}

type Blossom = {
  variety: Variety; base: HTMLCanvasElement; silk: HTMLCanvasElement;
  phase: number; open?: HTMLCanvasElement;
};

type Bloom = {
  x: number; y: number; delay: number; size: number; rotation: number; art: Blossom;
};

function unfold(ctx: Context, art: Blossom, r: number, progress: number) {
  const { silk, variety, phase } = art;
  for (const [j, ring] of variety.whorls.entries()) {
    const [count, length, width, bend] = ring;
    const offset = j / variety.whorls.length;
    for (let i = 0; i < count; i++) {
      const seed = i * 8.23 + j * 7.1 + phase;
      const onset = 0.035 + 0.11 * Math.cos(seed) + 0.184 * offset;
      const open = step(progress, Math.max(0, onset), 0.82 + offset * 0.17);
      if (open <= 0) continue;
      const radial = r * length * (0.98 + 0.057 * Math.cos(seed)) * open;
      const across = radial * width * mix(0.31, 1, open);
      ctx.save();
      ctx.rotate(TAU * i / count + j * 1.29 + Math.sin(seed) * 0.059 + (1 - open) * 0.75);
      ctx.transform(1, 0, bend * (1.7 - 0.7 * open), 1, 0, 0);
      ctx.drawImage(silk, -across * 0.6, -radial * 1.086, across * 1.2, radial * 1.16);
      ctx.restore();
    }
  }
}

class Bouquet {
  private field: Bloom[] = [];
  private center = pollen();
  private layer = new Layer("garden");
  private columns: number;
  private rows: number;
  private growth = 0;
  private closing = false;

  constructor() {
    const rand = randomSequence(15440);
    const colors = birthday.colors.flowers, types = birthday.flowerTypes;
    if (!colors.length || !types.length || types.some(name => !Object.hasOwn(varieties, name))) {
      throw new Error("Choose at least one flower color and a variety: peony, cosmos, rose or daisy.");
    }
    const gap = Math.sqrt(view.w * view.h / (view.w < 630 ? 41 : 64));
    this.columns = Math.max(1, Math.round(view.w / (2 * gap)));
    this.rows = Math.max(1, Math.round(view.h / (Math.sqrt(3) * gap)));
    const bases = new Map<string, HTMLCanvasElement>(), patterns = new Map<string, Blossom>();
    const plant = (x: number, y: number, small = false) => {
      const d = Math.hypot(x, y * 0.866);
      const type = types[d ? Math.floor(rand() * types.length) : 0];
      const color = colors[d ? Math.floor(rand() * colors.length) : 0];
      const key = `${type}:${color}`;
      if (!bases.has(color)) bases.set(color, calyx(color));
      if (!patterns.has(key)) patterns.set(key, {
        variety: varieties[type], base: bases.get(color)!, silk: petal(color, varieties[type]), phase: patterns.size * 1.74
      });
      const size = !d ? 1.174 : small ? 0.275 + rand() * 0.23 : 0.777 + rand() * (d < 1.21 ? 0.096 : 0.281);
      this.field.push({
        x, y, size, rotation: rand() * TAU, art: patterns.get(key)!,
        delay: !d ? 0 : d + 0.21 * Math.sin(Math.atan2(y, x) * 3 + d) + rand() * 0.17
      });
    };
    // A jittered triangular planting pattern gives every pixel a flower within
    // its opaque lower whorl. Keep the same normalized centers through resizes.
    for (let y = -this.rows; y <= this.rows; y++) {
      for (let x = -this.columns + (y % 2 ? 0.5 : 0); x <= this.columns; x++) {
        const j = () => (x || y) ? (rand() - 0.5) * 0.134 : 0;
        plant(clamp(x + j(), -this.columns, this.columns), clamp(y + j(), -this.rows, this.rows));
        if (rand() < 0.37 && Math.hypot(x, y) > 1.55 && x < this.columns - 0.49 && y < this.rows) {
          plant(x + 0.45, y + rand() * 0.6, true);
        }
      }
    }
    // Delays are computed once. Both passes use the identical increasing order,
    // not a reversed timeline. The very first bud is always at (0, 0).
    this.field.sort((a, b) => a.delay - b.delay);
    const last = this.field[this.field.length - 1].delay;
    this.field.forEach(f => { f.delay /= last; });
  }

  private drawFlower(ctx: Context, plant: Bloom, p: number, unit: number, time: number) {
    const { art, rotation, size } = plant;
    const { w, h } = view;
    const x = w / 2 * (1 + plant.x / this.columns);
    const y = h / 2 * (1 + plant.y / this.rows);
    const phase = rotation + time * 0.9;
    const r = unit * size * (1 + Math.sin(phase) * 0.016);
    const root = (size < 0.6 ? size * 0.76 : 0.733) * unit * smooth(p) * 1.321;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation + (1 - p) * 0.73 + Math.sin(phase) * 0.033);
    ctx.drawImage(art.base, -root, -root, root * 2, root * 2);
    if (p < 1) {
      unfold(ctx, art, r, p);
    } else {
      // Once the petals lock in place they sway together. Batch just those
      // petals, shared per variety and tint, until their next individual fold.
      if (!art.open) {
        const whorls = canvas2d(432);
        whorls.translate(216, 216);
        unfold(whorls, art, 180, 1);
        art.open = whorls.canvas;
      }
      ctx.drawImage(art.open, -1.2 * r, -1.2 * r, r * 2.4, r * 2.4);
    }
    const eye = r * art.variety.eye * step(p, 0.34, 0.96);
    if (eye > 0) ctx.drawImage(this.center, -eye, -eye, eye * 2, eye * 2);
    if (p > 0.21 && p < 0.92) {
      const gleam = Math.sin((p - 0.21) * PI / 0.71);
      star(ctx, 0.38 * r * p, -r * p, r * 0.154 * gleam, "#fff9d5", p);
    }
    ctx.restore();
  }

  private draw = (time: number) => {
    const ctx = this.layer.begin(1.55);
    const { flowerSpread, bloom, flowerRetreat, closeBloom } = birthday.timing;
    const spread = this.closing ? flowerRetreat : flowerSpread;
    const duration = Math.max(0.001, this.closing ? closeBloom : bloom);
    const unit = Math.max(view.w / (this.columns * 2), view.h / (this.rows * Math.sqrt(3)));
    for (let i = this.field.length - 1; i >= 0; i--) {
      const plant = this.field[i];
      const t = clamp((this.growth * (duration + spread) - plant.delay * spread) / duration);
      const p = this.closing ? 1 - t : t;
      if (p > 0) this.drawFlower(ctx, plant, p, unit, time);
    }
  };

  async reveal(film: HTMLVideoElement, cover: () => void) {
    const { flowerSpread, bloom, flowerRetreat, closeBloom, fullBloom } = birthday.timing;
    scene("flowers");
    sound.play("bloom");
    const stop = clock.onFrame(this.draw);
    await clock.animate(flowerSpread + bloom, t => { this.growth = t; }, linear);
    scene("full-bloom");
    await Promise.all([firstFrame(film), clock.wait(fullBloom)]);
    // Swap the scenery only under the opaque canopy. The movie is still paused
    // on its first decoded frame throughout the entire outward reveal.
    cover();
    film.style.visibility = "visible";
    scene("reveal");
    this.closing = true;
    sound.play("reveal");
    await clock.animate(flowerRetreat + closeBloom, t => { this.growth = t; }, linear);
    stop();
    this.layer.remove();
    scene("video");
    await playVideo(film);
  }
}

export function prepareVideo() {
  const film = get<HTMLVideoElement>("memories");
  film.loop = birthday.video.loop;
  film.muted = true;
  film.style.objectPosition = birthday.video.position;
  film.src = birthday.video.src;
  film.load();
  return film;
}

async function firstFrame(film: HTMLVideoElement) {
  if (film.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) return;
  const error = new Error("The final video could not load. Check video.src and use a local video supported by this browser.");
  if (film.error) throw error;
  await new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => done(false), 15000);
    const ready = () => done(true);
    const fail = () => done(false);
    function done(ok: boolean) {
      clearTimeout(timer);
      film.removeEventListener("loadeddata", ready);
      film.removeEventListener("error", fail);
      if (ok) resolve(); else reject(error);
    }
    film.addEventListener("loadeddata", ready);
    film.addEventListener("error", fail);
  });
}

async function playVideo(film: HTMLVideoElement) {
  film.muted = birthday.video.muted;
  try {
    await film.play();
  } catch (error) {
    if (!(error instanceof DOMException) || error.name !== "NotAllowedError") throw error;
    film.muted = true;
    await film.play();
    if (!birthday.video.muted) document.addEventListener("pointerdown", () => { film.muted = false; }, { once: true });
  }
}

export async function finale(film: HTMLVideoElement, cover: () => void) {
  await new Bouquet().reveal(film, cover);
}

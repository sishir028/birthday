import { canvas2d, get } from "../stage";
import { PI, randomSequence, TAU } from "../motion";

type Context = CanvasRenderingContext2D;
type Random = () => number;

function coffee(ctx: Context, rand: Random, x: number, y: number, radius: number, opacity: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, 0.91);
  ctx.rotate(rand() * TAU);
  const wash = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  wash.addColorStop(0, "#88401506");
  wash.addColorStop(0.74, "#99400413");
  wash.addColorStop(0.91, "#a4471230");
  wash.addColorStop(0.99, "#79380726");
  wash.addColorStop(1, "#87370705");
  ctx.globalAlpha = opacity;
  ctx.fillStyle = wash;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
  for (let pass = 0; pass < 6; pass++) {
    const r = radius * (0.968 + rand() * 0.065);
    for (let i = 0; i < 390; i++) {
      const a = TAU * i / 390;
      const w = 0.42 + 0.24 * Math.cos(3 * a) + 0.17 * Math.sin(a * 6) + 0.17 * Math.sin(8 * a);
      if (w < 0.16 || rand() < 0.08) continue;
      ctx.globalAlpha = Math.min(1, opacity * w * (rand() * 0.56 + 0.08));
      ctx.strokeStyle = "#763408";
      ctx.lineWidth = 0.6 + w * rand() * 9;
      ctx.beginPath();
      ctx.arc(0, 0, r + Math.sin(a * 21) * 0.94 + rand() * 1.2, a, a + 0.026);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 55; i++) {
    const a = rand() * TAU, r = radius * (0.69 + rand() * 0.72);
    ctx.globalAlpha = rand() * 0.57 * opacity;
    ctx.fillStyle = "#71380d";
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r, Math.sin(a) * r, rand() ** 5 * 7 + 0.8, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function parchment(letter: boolean) {
  const w = letter ? 800 : 1040, h = letter ? 960 : 640;
  const ctx = canvas2d(w, h);
  const rand = randomSequence(letter ? 99 : 824);
  const tone = ctx.createLinearGradient(0, 0, w, h);
  tone.addColorStop(0, letter ? "#f3d3a0" : "#d3965e");
  tone.addColorStop(0.36, letter ? "#fff1d2" : "#f5cb90");
  tone.addColorStop(0.79, letter ? "#ffeaca" : "#e4ae72");
  tone.addColorStop(1, letter ? "#f6d7a2" : "#d29353");
  ctx.fillStyle = tone;
  ctx.fillRect(0, 0, w, h);
  for (const resolution of [6, 18, 41, 118, 280, 720]) {
    const noise = canvas2d(resolution);
    const pixels = noise.createImageData(resolution, resolution);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const value = rand() * 255;
      pixels.data.set([value, value * 0.95, value * 0.87, 255], i);
    }
    noise.putImageData(pixels, 0, 0);
    ctx.globalAlpha = resolution === 720 ? 0.32 : 0.115;
    ctx.globalCompositeOperation = "soft-light";
    ctx.drawImage(noise.canvas, 0, 0, w, h);
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  for (let i = 0; i < 32800; i++) {
    const x = rand() * w, y = rand() * h;
    const r = rand() ** 4 * 8;
    ctx.strokeStyle = i % 2 ? "#53290525" : "#fffbdf3d";
    ctx.lineWidth = rand() * (i % 11 === 0 ? 2.4 : 1.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 1 + r * Math.cos(i), y + 0.9 + r * Math.sin(i));
    ctx.stroke();
  }
  for (let side = 0; side < 4; side++) {
    ctx.save();
    ctx.translate([0, w, w, 0][side], [0, 0, h, h][side]);
    ctx.rotate(side * PI / 2);
    const wear = ctx.createLinearGradient(0, 0, 0, 60);
    wear.addColorStop(0, "#6d341075");
    wear.addColorStop(0.11, "#9249162c");
    wear.addColorStop(1, "#af551000");
    ctx.fillStyle = wear;
    ctx.fillRect(0, 0, side % 2 ? h : w, 60);
    for (let i = 0; i < 1400; i++) {
      ctx.fillStyle = "#77380110";
      ctx.beginPath();
      ctx.arc(rand() * Math.max(w, h), rand() ** 5 * 40, 0.4 + rand() * 4, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
  if (letter) {
    coffee(ctx, rand, 764, 69, 119, 0.32);
    coffee(ctx, rand, -29, 873, 138, 0.29);
  } else {
    coffee(ctx, rand, 23, 172, 156, 0.71);
    coffee(ctx, rand, 952, 562, 157, 0.39);
    coffee(ctx, rand, 791, -41, 137, 0.39);
  }
  return `url(${ctx.canvas.toDataURL("image/jpeg", 0.94)})`;
}

function blossom(ctx: Context, rand: Random, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rand() * TAU);
  for (let i = 0; i < 6; i++) {
    ctx.rotate(TAU / 6);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
    gradient.addColorStop(0, "#995535");
    gradient.addColorStop(0.5, rand() < 0.5 ? "#f0b69d" : "#ffe6cc");
    gradient.addColorStop(1, "#fffdf6");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.5, size * 0.38, size * (0.43 + rand() * 0.19), 0.35, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = "#d29239";
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.22, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function bouquet() {
  const ctx = canvas2d(620, 720);
  const rand = randomSequence(922);
  for (let i = 0; i < 8; i++) {
    const w = 110 + i * 62;
    const h = (680 - i * 52) * (0.79 + 0.18 * rand());
    const start = 45 * rand();
    ctx.strokeStyle = i % 2 ? "#9e7944" : "#898052";
    ctx.lineWidth = 1.7 + 2 * rand();
    ctx.beginPath();
    ctx.moveTo(start, 720);
    ctx.quadraticCurveTo(start + w * 0.42, 720 - h * 0.62, w, 720 - h);
    ctx.stroke();
    for (let j = 2; j <= 15; j++) {
      const p = j / 15;
      const x = start * (1 - p * p) + w * p * (0.84 + 0.16 * p);
      const y = 720 - h * p * (1.24 - 0.24 * p);
      const a = Math.atan2(-h, w) + (j % 2 ? 1 : -1) * rand();
      const r = rand() * 95 + 27;
      const tx = x + r * Math.cos(a), ty = y + r * Math.sin(a);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo((tx + x) / 2, ty + 0.19 * (y - ty), tx, ty);
      ctx.stroke();
      if (j < 6) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a);
        const leaf = ctx.createLinearGradient(0, -12, 0, 12);
        leaf.addColorStop(0, "#8c885c");
        leaf.addColorStop(0.46, "#b3b585");
        leaf.addColorStop(0.5, "#737548");
        leaf.addColorStop(1, "#96935e");
        ctx.fillStyle = leaf;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(r * 0.4, -29, r + 7, 0);
        ctx.quadraticCurveTo(r * 0.52, 23, 0, 0);
        ctx.fill();
        ctx.restore();
      } else {
        for (let k = 0; k < 4; k++) blossom(ctx, rand, tx + rand() * 28, ty + rand() * 32, 6 + rand() * 10);
      }
    }
  }
  return `url(${ctx.canvas.toDataURL()})`;
}

export function preparePaper() {
  const post = get("post");
  post.style.setProperty("--kraft", parchment(false));
  post.style.setProperty("--parchment", parchment(true));
  post.style.setProperty("--spray", bouquet());
  const rand = randomSequence(193);
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement("i");
    const x = (i % 2 ? 0.73 : 0.01) + rand() * 0.25;
    const y = rand();
    petal.style.left = `${x * 100}%`;
    petal.style.top = `${y * 100}%`;
    petal.style.setProperty("--petal-size", `${1.1 + rand() ** 1.4 * 3.8}vmin`);
    petal.style.setProperty("--angle", `${rand() * 360}deg`);
    get("sprays").append(petal);
  }
}

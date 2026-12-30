import { canvas2d } from "../stage";
import { randomSequence, TAU } from "../motion";
import { texture } from "./model";

export function buttercream() {
  const ctx = canvas2d(768, 512);
  const rand = randomSequence(8934);
  ctx.fillStyle = "#fffafa";
  ctx.fillRect(0, 0, 768, 512);
  for (let i = 0; i < 5900; i++) {
    const x = rand() * 840 - 70;
    const y = rand() * 512;
    ctx.strokeStyle = rand() > 0.5 ? "#fff9f765" : "#b2676a16";
    ctx.lineWidth = 0.2 + rand() * 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 38, y + rand() * 2, x + rand() * 124, y - 0.46);
    ctx.stroke();
  }
  for (let i = 0; i < 12500; i++) {
    const x = rand() * 768, y = rand() * 512, r = 0.45 + rand() ** 4 * 1.4;
    ctx.fillStyle = "#a3534c1b";
    ctx.fillRect(x, y, r, r);
    ctx.fillStyle = "#ffffff6d";
    ctx.fillRect(x, y + 1.1, r, r);
  }
  return texture(ctx);
}

export function sponge() {
  const ctx = canvas2d(1024, 640);
  const rand = randomSequence(33134);
  ctx.fillStyle = birthday.colors.icing;
  ctx.fillRect(0, 0, 1024, 640);
  for (let layer = 0; layer < 3; layer++) {
    const top = 38 + layer * 219;
    const blend = ctx.createLinearGradient(0, top, 0, top + 150);
    blend.addColorStop(0, "#b0562e");
    blend.addColorStop(0.075, "#e8964b");
    blend.addColorStop(0.23, "#ffd895");
    blend.addColorStop(0.78, "#ffce86");
    blend.addColorStop(0.96, "#e49450");
    blend.addColorStop(1, "#a95427");
    ctx.fillStyle = blend;
    ctx.beginPath();
    const ripple = (x: number) => 2.9 * Math.sin(x / 72 + layer * 3) + Math.cos(x / 21) * 1.7 + rand() * 3;
    for (let i = 0; i <= 1024; i += 4) ctx.lineTo(i, top + ripple(i));
    for (let i = 1024; i >= 0; i -= 4) ctx.lineTo(i, top + 150 + ripple(i));
    ctx.fill();
    for (let i = 0; i < 17600; i++) {
      const x = rand() * 1024, y = top + 1 + rand() * 148;
      const r = 0.37 + rand() ** 4 * 3.65;
      ctx.fillStyle = "#af542e53";
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * (0.6 + rand() * 0.6), rand() * 3, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#fff9b997";
      ctx.fillRect(x - r * 0.48, y + r, r * 1.5, r * 0.6);
    }
    if (layer === 2) break;
    const y = top + 156;
    const jam = ctx.createLinearGradient(0, y, 0, y + 20);
    jam.addColorStop(0, "#9a1832");
    jam.addColorStop(0.6, "#e52b47");
    jam.addColorStop(1, "#f98c92");
    ctx.fillStyle = jam;
    ctx.beginPath();
    for (let i = 0; i <= 1024; i += 4) ctx.lineTo(i, y - 3 + ripple(i));
    for (let i = 1024; i >= 0; i -= 4) ctx.lineTo(i, y + 12 + ripple(i) + 5 * Math.sin(i / 8));
    ctx.fill();
    for (let x = rand() * 83; x < 1024; x += 85 + rand() * 90) {
      const width = 28 + rand() * 29;
      const fruit = ctx.createRadialGradient(x, y + 23, 4, x, y + 25, width);
      fruit.addColorStop(0, "#ffe9d1");
      fruit.addColorStop(0.7, "#f05555");
      fruit.addColorStop(1, "#c31438");
      ctx.fillStyle = fruit;
      ctx.beginPath();
      ctx.roundRect(x - width, y + 3, width * 2, 44 + rand() * 10, [10, 17, 28, 24]);
      ctx.fill();
    }
  }
  ctx.fillStyle = birthday.colors.cake;
  ctx.fillRect(1000, 0, 24, 640);
  return texture(ctx);
}

export function wax() {
  const ctx = canvas2d(768);
  const rand = randomSequence(2104);
  ctx.fillStyle = birthday.colors.wax;
  ctx.fillRect(0, 0, 768, 768);
  ctx.save();
  ctx.rotate(-0.53);
  for (let y = -180; y < 1340; y += 128) {
    ctx.fillStyle = "#fff4e761";
    ctx.fillRect(-800, y, 1850, 36);
    ctx.fillStyle = "#fff5f2a1";
    ctx.fillRect(-800, y + 42, 1850, 6);
  }
  ctx.restore();
  for (let i = 0; i < 3400; i++) {
    const r = rand() ** 5 * 1.84 + 0.36;
    ctx.fillStyle = i % 2 ? "#fffac597" : "#9b451833";
    ctx.fillRect(rand() * 768, rand() * 768, r, r);
  }
  return texture(ctx);
}

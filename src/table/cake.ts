import * as T from "three";
import { mix, PI, randomSequence, step, TAU } from "../motion";
import { around, batch, bead, ceramic, grid, heartMold, mesh, scallop, tube } from "./model";
import { buttercream, sponge } from "./textures";

export const height = 1.46;
export const radius = 1.985;
export const portions = 6;
export const sector = TAU / portions;
const half = sector / 2;

function drip(u: number) {
  const p = u * 5 - 2.5;
  const length = 0.235 + 0.101 * Math.cos(p * PI) + 0.052 * Math.sin(p * TAU / 5);
  const wave = 0.5 + 0.5 * Math.cos(TAU * p + 0.56 * Math.sin(TAU * u));
  return height - 0.155 - length * wave ** 2.65 - 0.022 * Math.cos(TAU * u);
}

function coat(group: T.Group, filling: T.Material) {
  const streaks = buttercream();
  const frosting = ceramic(birthday.colors.cake, {
    map: streaks, bumpMap: streaks, bumpScale: 0.006, vertexColors: true, roughness: 0.63
  });
  mesh(group, grid(94, 60, (u, v) => {
    const a = mix(-half, half, u);
    const y = (height - 0.041) * v - 0.006;
    const r = radius + 0.0038 * Math.cos(v * 98 + Math.sin(u * TAU) * 0.62) - 0.013 * (1 - step(v, 0, 0.055));
    const shade = (0.8 + 0.2 * step(v, 0, 0.25)) * (1 - 0.34 * step(y, drip(u) - 0.102, drip(u) + 0.02));
    return [r * Math.sin(a), y, r * Math.cos(a), shade];
  }), frosting);

  const cream = ceramic(birthday.colors.icing, { vertexColors: true, roughness: 0.39, side: T.DoubleSide });
  const profile = (u: number) => {
    const y = drip(u);
    const rim = [
      [1.97, y + 0.03, 0.6], [1.99, y + 0.006, 0.76], [2.009, y, 0.89],
      [2.031, y + 0.01, 0.96], [2.043, y + 0.029, 1], [2.045, y + 0.056, 1],
      [2.042, height - 0.102, 1], [2.033, height - 0.065, 1], [2.021, height - 0.038, 1],
      [2, height - 0.017, 1], [1.97, height - 0.005, 1], [1.93, height, 1]
    ];
    return rim;
  };
  const profiles = Array.from({ length: 121 }, (_, i) => profile(i / 120));
  mesh(group, grid(120, 41, (u, v) => {
    const a = mix(-half, half, u), i = Math.round(v * 41);
    const [r, y, light] = i < 12 ? profiles[Math.round(u * 120)][i] : [1.93 * (41 - i) / 30, height, 1];
    const shade = 1 - 0.37 * Math.exp(-((r - 1.638) ** 2) * 20);
    return [r * Math.sin(a), y, r * Math.cos(a), light * shade];
  }), cream);
  for (const side of [-1, 1]) {
    mesh(group, grid(50, 32, (u, v) => {
      const r = (side > 0 ? 1 - u : u) * radius;
      const y = v * height;
      return [side * r * Math.sin(half), y, r * Math.cos(half), 0.94 + v * 0.06, r / radius, v];
    }), filling);
  }
}

function creamSwirl(small = false) {
  return grid(small ? 35 : 63, small ? 13 : 25, (u, v) => {
    const a = u * TAU;
    const phase = 7 * a - v * 9.35 - 0.88 * Math.sin(v * PI);
    const flute = 0.19 * Math.cos(phase) + 0.046 * Math.sin(phase * 2 + 0.4);
    const profile = (1 - v) ** 0.71 * (0.71 + 0.5 * Math.sin(Math.min(1, v * 3.4) * PI / 2));
    const r = profile * (0.26 + 0.26 * flute);
    const y = 0.44 * v - 0.017;
    return [r * Math.sin(a) + 0.097 * v ** 4, y, r * Math.cos(a) - 0.045 * v ** 5,
      0.73 + 0.16 * step(v, 0, 0.26) + flute * 0.52 + v * 0.08];
  });
}

function fruit(group: T.Group) {
  const berry = new T.Group();
  group.add(berry);
  berry.position.set(0, height - 0.01, 1.61);
  berry.rotation.set(0.1, -0.14, -0.078);
  const red = ceramic("#ed1b32", { vertexColors: true, roughness: 0.27 });
  const seed = ceramic("#ffb257", { roughness: 0.31 });
  const mint = ceramic("#68892d", { vertexColors: true, side: T.DoubleSide });
  const rings = 8;
  const size = (v: number) => 0.284 * Math.max(0, Math.cos((v - 0.257) * PI / 1.486)) ** 0.64 * (1 - v * 0.29);
  const count = (row: number) => Math.round(size((row + 0.48) / rings) * 62);
  const dimples = grid(88, 53, (u, v) => {
    const row = Math.min(rings - 1, Math.floor(v * rings));
    const a = TAU * u, y = 0.552 * v;
    const d = u * count(row) - row * 0.48;
    const dist = (d - Math.round(d)) ** 2 + (v * rings - row - 0.48) ** 2;
    const pit = Math.exp(-dist * 23);
    const r = size(v) - 0.014 * pit + 0.002 * Math.sin(16 * a) * Math.sin(v * PI);
    return [r * Math.sin(a), y, r * Math.cos(a), (0.51 + 0.59 * step(v, 0, 0.73)) * (1 - 0.32 * pit)];
  });
  mesh(berry, dimples, red);
  for (let j = 0; j < rings; j++) {
    const v = (j + 0.48) / rings;
    for (let i = 0; i < count(j); i++) {
      const a = (i + j * 0.48) * TAU / count(j);
      const pos = around(size(v) - 0.004, a, v * 0.552);
      const pip = bead(berry, seed, 0.0083, pos.x, pos.y, pos.z);
      pip.scale.y *= 1.84;
      pip.rotation.set((size(v + 0.01) - size(v)) / 0.006, a, Math.sin(i * 4) * 0.2, "YXZ");
    }
  }
  for (const dir of [-1, 1]) {
    const leaf = mesh(group, grid(10, 19, (u, v) => {
      const arch = Math.sin(v * PI) ** 0.72;
      const across = 2 * u - 1;
      const r = 0.138 * arch * (1 + 0.055 * Math.sin(16 * PI * v));
      return [across * r, 0.16 * arch + 0.14 * v + 0.028 * Math.abs(across) - 0.013 * Math.cos(across * PI),
        -0.54 * v, (0.56 + 0.52 * v) * (1 + 0.18 * Math.cos(49 * v - Math.abs(across) * 5))
          + (u === 0.5 ? 0.37 : 0)];
    }), mint);
    leaf.position.set(0, height, 1.62);
    leaf.rotation.y = dir * 0.84;
  }
}

function decorate(group: T.Group, coat: T.Group, gold: T.Material) {
  const cream = ceramic(birthday.colors.icing, { vertexColors: true, roughness: 0.41, side: T.DoubleSide });
  const thread = ceramic("#fff1df", { roughness: 0.43 });
  const pearl = ceramic("#fff5dd", { roughness: 0.22, metalness: 0.12 });
  const fondant = ceramic("#df315c", { roughness: 0.31 });
  const swirl = creamSwirl(), smallSwirl = creamSwirl(true);
  const heart = heartMold();
  const random = randomSequence(7832);
  for (const side of [-1, 1]) {
    const peak = mesh(group, swirl, cream);
    peak.position.copy(around(1.67, side * 0.332, height));
    peak.rotation.y = side * 2.1;
    const dot = around(1.53, side * 0.331, height + 0.28);
    bead(group, gold, 0.056, dot.x, dot.y, dot.z);
  }
  for (let i = 0; i < 9; i++) {
    const a = (i - 4) * sector / 9;
    const shell = mesh(group, smallSwirl, cream);
    shell.position.copy(around(1.986, a - 0.045, 0.111));
    shell.rotation.set(0.051, a, -1.15, "YXZ");
    shell.scale.set(0.457, 0.74, 0.52);
    if (i % 2 === 0) {
      const p = around(2.041, a, 0.236);
      bead(group, pearl, 0.032, p.x, p.y, p.z);
    }
  }

  // Swags of piped vanilla and strings of edible pearls.
  const swags = 2;
  for (let j = 0; j < swags; j++) {
    const left = sector * (j / swags - 0.5);
    const point = (t: number, level: number) => {
      const wave = (1 - (2 * t - 1) ** 2) ** 0.68;
      return around(1.997, left + t * sector / swags, 0.747 - wave * level);
    };
    tube(coat, thread, 0.024, Array.from({ length: 27 }, (_, i) => point(i / 26, 0.242)));
    for (let i = 1; i <= 15; i++) {
      const p = point(i / 16, 0.355);
      const big = i === 8;
      bead(group, big ? gold : pearl, big ? 0.039 : 0.021, p.x, p.y, p.z);
    }
    const charm = mesh(group, heart, fondant);
    charm.position.copy(around(2.002, left, 0.748));
    charm.rotation.y = left;
    charm.scale.setScalar(j === 1 ? 0.109 : 0.084);
    const stud = around(1.997, left + sector / 4, 0.712);
    bead(group, gold, 0.046, stud.x, stud.y, stud.z);
    for (let i = 0; i < 7; i++) {
      const u = (j + random()) / swags;
      const position = around(1.99, (u - 0.5) * sector, mix(0.846, drip(u) - 0.045, random()));
      bead(group, random() > 0.35 ? gold : pearl, 0.012 + random() * 0.021,
        position.x, position.y, position.z);
    }
  }
  for (let i = 0; i < 28; i++) {
    const a = (random() - 0.5) * sector;
    const r = i < 10 ? 1.877 + random() * 0.088 : 0.95 + random() * 0.46;
    const s = 0.014 + random() ** 2 * 0.052;
    const position = around(r, a, height + s * 0.67);
    bead(group, i % 3 ? gold : pearl, s, position.x, position.y, position.z);
  }
  for (let i = 0; i < 18; i++) {
    const a = (i / 18 - 0.5) * sector;
    const pos = around(1.158, a, height + 0.008 * scallop(i / 18, 6));
    bead(group, pearl, 0.025, pos.x, pos.y, pos.z);
  }
  fruit(group);
}

export class Cake {
  readonly group = new T.Group();
  readonly pieces: T.Group[] = [];
  readonly filling = ceramic("#ffffff", { map: sponge(), vertexColors: true, side: T.DoubleSide });

  constructor(gold: T.Material) {
    const raw = new T.Group();
    const toppings = new T.Group();
    coat(raw, this.filling);
    decorate(toppings, raw, gold);
    const wedge = batch(raw);
    wedge.add(...batch(toppings, true).children);
    for (let i = 0; i < portions; i++) {
      const piece = i ? wedge.clone() : wedge;
      this.group.add(piece);
      piece.rotation.y = i * sector;
      this.pieces.push(piece);
    }
  }

  separate(amount: number) {
    this.pieces.forEach((piece, i) => {
      const offset = (i === 0 ? 0.43 : 0.103) * amount;
      piece.position.copy(around(offset, i * sector, i === 0 ? 0.09 * amount : 0));
    });
  }
}

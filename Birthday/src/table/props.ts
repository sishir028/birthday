import * as T from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import molds from "../../assets/fonts/wax-numerals.json";
import { PI, TAU } from "../motion";
import { canvas2d } from "../stage";
import { batch, bead, ceramic, contact, mesh, texture, tube } from "./model";
import { wax } from "./textures";

function numeral(digit: string) {
  const path = new T.ShapePath();
  for (const command of molds[Number(digit)]) {
    if (command.length === 3) path.moveTo(command[1], command[2]);
    else if (command.length === 2) path.lineTo(command[0], command[1]);
    else path.quadraticCurveTo(command[0], command[1], command[2], command[3]);
  }
  return path.toShapes(false);
}

export class Candle {
  readonly body = new T.Group();
  readonly wick = new T.Object3D();
  readonly glow = new T.PointLight("#ffab38", 0, 4, 1.75);
  readonly ember = new T.MeshStandardMaterial({ color: "#38181b", emissive: "#ff5712", emissiveIntensity: 0 });
  constructor(readonly digit: string, gold: T.Material) {
    const shapes = numeral(digit);
    const pink = ceramic(birthday.colors.wax, { roughness: 0.36 });
    const map = wax();
    map.offset.x = 0.5;
    const face = ceramic("#fffaf4", { map, bumpMap: map, bumpScale: 0.0023, roughness: 0.38 });
    const ivory = ceramic("#ffebce", { roughness: 0.35 });
    const cast = (size: number, edge: number, depth: number, z: number, material: T.Material) => {
      const geo = new T.ExtrudeGeometry(shapes, {
        depth, bevelSize: size, bevelThickness: edge, bevelSegments: 5, curveSegments: 9
      });
      const smooth = toCreasedNormals(geo, 0.78);
      const normal = smooth.getAttribute("normal");
      const vertices = smooth.getAttribute("position");
      const plane = depth + edge;
      for (let i = 0; i < normal.count; i++) {
        if (vertices.getZ(i) > plane - 0.0001) normal.setXYZ(i, 0, 0, 1);
      }
      const shell = mesh(this.body, smooth, material);
      shell.position.z = z;
    };
    cast(0.052, 0.043, 0.126, -0.09, pink);
    cast(0.043, 0.018, 0.015, 0.066, gold);
    cast(0.009, 0.013, 0.01, 0.094, face);
    const peg = mesh(this.body, new T.CylinderGeometry(0.038, 0.03, 0.33, 20), ivory);
    peg.position.y = -0.167;
    const foot = mesh(this.body, new T.CylinderGeometry(0.058, 0.05, 0.039, 24), gold);
    foot.position.y = -0.058;
    const x = [0, 0.035, -0.034, -0.035, 0.139, -0.034, 0.063, 0.078, 0, 0][Number(digit)];
    const melt = bead(this.body, pink, 0.055, x, 1.037, 0);
    melt.scale.set(0.087, 0.036, 0.066);
    const tip = new T.Vector3(x + 0.018, 1.163, 0.014);
    tube(this.body, ceramic("#4a2822"), 0.013, [
      new T.Vector3(x, 1.046, 0), new T.Vector3(x, 1.108, 0.008), tip
    ]);
    bead(this.body, this.ember, 0.016, tip.x, tip.y, tip.z);
    this.wick.position.copy(tip);
    this.body.add(this.wick);
    this.glow.position.set(x, 1.27, 0.19);
    this.body.add(this.glow);
  }
}

export class Knife {
  readonly body = new T.Group();
  readonly point = new T.Object3D();
  readonly reflection: T.CanvasTexture;
  constructor(gold: T.Material) {
    const ctx = canvas2d(512);
    const gradient = ctx.createLinearGradient(0, 0, 458, 158);
    ["#8994ae", "#eef6ff", "#738099", "#e5ebfd", "#ffffff", "#c3cce0", "#8690a1", "#f0faff", "#8994ae"]
      .forEach((tone, i) => gradient.addColorStop(i / 8, tone));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    this.reflection = texture(ctx);
    this.reflection.repeat.set(0.32, 0.65);
    const steel = ceramic("#e0e7ff", { roughness: 0.24, metalness: 0.56, map: this.reflection,
      envMapIntensity: 0.42, emissiveMap: this.reflection, emissive: "#bbcff5", emissiveIntensity: 0.49 });
    const ivory = ceramic("#fff3db", { roughness: 0.24 });
    const profile = new T.Shape();
    profile.moveTo(0, 0.12);
    profile.bezierCurveTo(0.049, 0.033, 0.22, 0, 0.43, 0);
    profile.lineTo(2.055, 0);
    profile.bezierCurveTo(2.098, 0, 2.118, 0.074, 2.14, 0.13);
    profile.lineTo(2.276, 0.13);
    profile.lineTo(2.276, 0.305);
    profile.lineTo(0.36, 0.269);
    profile.bezierCurveTo(0.048, 0.26, -0.04, 0.213, 0, 0.12);
    const blade = mesh(this.body, new T.ExtrudeGeometry(profile, {
      depth: 0.024, bevelSize: 0.017, bevelThickness: 0.012, bevelSegments: 4
    }), steel);
    blade.position.z = -0.012;
    const edge = mesh(this.body, new T.BoxGeometry(1.72, 0.021, 0.051), ceramic("#e7e5ef", { metalness: 0.38, roughness: 0.17 }));
    edge.position.set(1.224, 0.021, 0);
    this.body.add(this.point);
    this.point.position.set(0.1, 0.24, 0.028);
    const handle = new T.LatheGeometry([
      [0, 2.24], [0.102, 2.24], [0.103, 2.34], [0.084, 2.5], [0.098, 2.94],
      [0.136, 3.32], [0.13, 3.41], [0.085, 3.48], [0, 3.5]
    ].map(([r, y]) => new T.Vector2(r, y)), 32);
    const grip = mesh(this.body, handle, ivory);
    grip.rotation.z = -PI / 2;
    grip.position.y = 0.227;
    for (const [x, width, r] of [[2.254, 0.107, 0.144], [2.335, 0.029, 0.117],
      [2.399, 0.016, 0.105], [3.321, 0.018, 0.139], [3.38, 0.039, 0.141]]) {
      const band = mesh(this.body, new T.CylinderGeometry(r, r, width, 32), gold);
      band.rotation.z = -PI / 2;
      band.position.set(x, 0.227, 0);
    }
    bead(this.body, gold, 0.079, 3.474, 0.227, 0);
    for (const side of [1, -1]) {
      for (const x of [2.583, 2.944, 3.203]) {
        bead(this.body, gold, 0.03, x, 0.225, (0.082 + (x - 2.583) * 0.044) * side);
      }
    }
    this.body.visible = false;
  }
}

export function plate(gold: T.Material) {
  const porcelain = new T.Group();
  const glaze = ceramic("#fff5e8", { roughness: 0.23 });
  const profile = [
    [0, 0], [0.85, 0], [0.9, 0.014], [0.94, 0.065], [1.31, 0.091], [1.57, 0.155],
    [1.76, 0.206], [1.86, 0.238], [1.895, 0.27], [1.89, 0.294], [1.865, 0.312],
    [1.804, 0.305], [1.66, 0.266], [1.44, 0.205], [1.28, 0.178], [1.07, 0.169], [0, 0.169]
  ].map(([r, y]) => new T.Vector2(r, y));
  mesh(porcelain, new T.LatheGeometry(profile, 144), glaze);
  const blush = ceramic("#e98095", { roughness: 0.29 });
  for (const [r, height, width] of [[1.876, 0.309, 0.016], [1.827, 0.31, 0.006],
    [1.737, 0.292, 0.022], [1.675, 0.275, 0.006], [1.405, 0.203, 0.008]]) {
    const trim = mesh(porcelain, new T.TorusGeometry(r, width, 8, 142), r === 1.737 ? blush : gold);
    trim.rotation.x = PI / 2;
    trim.position.y = height;
  }
  const stipple = new T.Group();
  for (let i = 0; i < 74; i++) {
    const a = i / 74 * TAU;
    bead(stipple, gold, 0.0135, 1.586 * Math.sin(a), 0.251, 1.586 * Math.cos(a));
  }
  porcelain.add(batch(stipple));
  contact(porcelain, 3.9, 2.62, 0.5).position.y = -0.015;
  return porcelain;
}

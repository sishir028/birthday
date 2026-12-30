import * as T from "three";
import { clamp, clock, ease, linear, mix, PI, randomSequence, segment, step, TAU } from "../motion";
import { canvas2d, scene, view } from "../stage";
import { sound } from "../sound";
import { disposeTree, texture } from "./model";

function linen() {
  const ctx = canvas2d(1024);
  ctx.fillStyle = "#fffefa";
  ctx.fillRect(0, 0, 1024, 1024);
  const random = randomSequence(14);
  for (let i = 0; i < 1024; i += 2) {
    ctx.fillStyle = `rgba(154,123,115,${0.03 + random() * 0.052})`;
    ctx.fillRect(0, i, 1024, 0.8);
    ctx.fillRect(i, 0, 0.7, 1024);
  }
  for (const [inset, color, weight] of [[10, "#ddd1bf", 3], [16, "#f4e5d1", 2],
    [38, "#dcc097", 3], [47, "#c8b690", 1.8], [64, "#e4d3b0", 1.3]] as const) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.strokeRect(inset, inset, 1024 - inset * 2, 1024 - inset * 2);
  }
  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = "#b7aea5";
  ctx.lineWidth = 1.7;
  ctx.strokeRect(23, 23, 978, 978);
  ctx.setLineDash([]);
  for (let k = 0; k < 4; k++) {
    ctx.translate(1024, 0);
    ctx.rotate(PI / 2);
    for (let j = 0; j < 15; j++) {
      const x = 110 + j * 57;
      ctx.beginPath();
      ctx.ellipse(x, 55, 4, 2.2, 0, 0, TAU);
      ctx.fillStyle = "#d3b984";
      ctx.fill();
    }
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(3 * PI / 4);
    ctx.fillStyle = "#d7959b";
    ctx.beginPath();
    ctx.moveTo(0, 23);
    ctx.bezierCurveTo(-38, 3, -18, -26, 0, -9);
    ctx.bezierCurveTo(18, -26, 38, 3, 0, 23);
    ctx.fill();
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, 42);
      ctx.quadraticCurveTo(dir * 50, 14, dir * 86, -46);
      ctx.strokeStyle = "#bb9c60";
      ctx.stroke();
      ctx.fillStyle = "#ceae70";
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.ellipse(dir * (24 + i * 12), 22 - i * 12, 4, 10, dir * (i % 2 ? 1.46 : 0.21), 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }
  return texture(ctx);
}

export class Handkerchief {
  private readonly scene = new T.Scene();
  private readonly camera = new T.PerspectiveCamera(2 * Math.atan(1 / 6) * 180 / PI, 1, 0.1, 50);
  private readonly cloth = new T.PlaneGeometry(1, 1, 84, 84);
  private readonly fabric = new T.Mesh(this.cloth, new T.MeshPhongMaterial({
    color: "#fffefa", map: linen(), side: T.DoubleSide, vertexColors: true, toneMapped: false,
    specular: "#544d48", shininess: 11
  }));
  private readonly fill = new T.AmbientLight("#fffaff", 1.62);
  private arrival = 0;
  private wipe = 0;
  private spread = 0;

  constructor() {
    const light = new T.DirectionalLight("#fff5df", 2.08);
    light.position.set(-2.8, 3.1, 5.4);
    this.scene.add(this.fabric, light, this.fill);
    this.camera.position.z = 3;
    this.fabric.frustumCulled = false;
    this.cloth.setAttribute("color", new T.BufferAttribute(new Float32Array(this.cloth.attributes.position.count * 3), 3));
  }

  draw(renderer: T.WebGLRenderer, time: number) {
    const ratio = view.w / view.h;
    this.camera.aspect = ratio;
    this.camera.updateProjectionMatrix();
    const p = this.wipe, q = this.spread;
    const unwind = step(q, 0.03, 0.79);
    const broad = step(p, 0, 0.33) - step(p, 0.38, 0.78);
    const dab = Math.sin(PI * segment(p, 0.2, 0.95)) ** 2;
    const tilt = Math.sin(PI * 3.1 * p);
    const fold = (2.96 - 1.76 * broad - 0.23 * dab) * (1 - unwind);
    const flap = (2.72 - 1.8 * step(p, 0.15, 0.54) + 1.67 * step(p, 0.63, 0.97)) * (1 - step(q, 0, 0.66));
    const { position, uv, color } = this.cloth.attributes;
    const strength = 1 - step(q, 0.57, 0.98);
    const freq = time * 2.1;
    for (let i = 0; i < position.count; i++) {
      const a = uv.getX(i) - 0.5, b = uv.getY(i) - 0.5;
      // Rounded moving creases. The second fold rotates the already folded
      // first layer, keeping all four embroidered corners on the same sheet.
      const d = a + 0.062 * b;
      const right = (d + Math.sqrt(d * d + 0.00075)) * 0.5;
      const f = fold + 0.092 * Math.cos(9 * b + freq) * strength;
      const x = a - right * (1 - Math.cos(f)) + 0.227 * (1 - Math.cos(fold)) * 0.5;
      const deep = right * Math.sin(f);
      const edge = b + 0.113 * x + 0.104;
      const upper = (edge + Math.sqrt(edge * edge + 0.0013)) * 0.5;
      const k = flap * (0.96 + 0.04 * Math.sin(7 * x - freq));
      const y = b - upper * (1 - Math.cos(k)) - deep * Math.sin(k) + 0.159 * (1 - Math.cos(flap));
      const ripple = 0.026 * Math.sin(19 * a + 2 * b - freq) + 0.014 * Math.cos(21 * b + freq)
        + 0.032 * Math.cos(8 * a - 10 * b + 0.6 * freq) + dab * 0.056 * Math.sin(b * 14 + tilt);
      const z = upper * Math.sin(k) + deep * Math.cos(k) + ripple * strength;
      const shade = 1 - strength * (0.14 * Math.exp(-Math.abs(d) * 17) + 0.13 * Math.exp(-Math.abs(edge) * 29)
        + 0.064 * Math.cos(x * 41 + 0.4 * freq) + clamp(-ripple, 0, 0.2));
      position.setXYZ(i, x, y, z);
      color.setXYZ(i, shade, shade, shade);
    }
    position.needsUpdate = color.needsUpdate = true;
    this.cloth.computeVertexNormals();
    const travel = 1 - this.arrival;
    const size = Math.min(0.84, ratio * 0.95) * (0.9 + 0.18 * dab);
    this.fabric.scale.setScalar(mix(size, Math.max(ratio, 1) * 1.54, ease(segment(q, 0.18, 1))));
    this.fabric.position.set(
      (ratio * 0.68 + 0.48) * travel + dab * Math.min(0.254, ratio * 0.265) * Math.sin(3.41 * PI * p),
      -0.29 * travel + (0.048 + 0.079 * dab * Math.cos(PI * p * 5)) * (1 - q),
      0.23 * dab + q * 0.18);
    this.fabric.rotation.set((0.06 + 0.28 * tilt) * (1 - q), -0.42 * travel + dab * tilt * 0.3,
      (-0.31 + travel * 1.44 - 0.24 * tilt + dab * 0.52) * (1 - q));
    this.fill.intensity = 1.62 + step(q, 0.8, 1) * 2.16;
    renderer.clearDepth();
    renderer.render(this.scene, this.camera);
  }

  async play(movePlate: (t: number) => void) {
    const { clothEntry, wipe, fabricFill } = birthday.timing;
    scene("handkerchief");
    sound.play("cloth");
    await clock.animate(clothEntry, t => {
      this.arrival = ease(t);
      movePlate(step(t, 0.08, 1));
    }, linear);
    await clock.animate(wipe, t => {
      if (this.wipe < 0.31 && t >= 0.31 || this.wipe < 0.65 && t >= 0.65) sound.play("cloth");
      this.wipe = t;
    }, linear);
    scene("fabric");
    sound.play("cloth");
    await clock.animate(fabricFill, t => { this.spread = t; }, linear);
  }
  dispose() { disposeTree(this.scene); }
}

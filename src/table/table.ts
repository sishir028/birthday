import * as T from "three";
import { Air, type Flame, Sky } from "../atmosphere";
import { clamp, clock, damp, ease, linear, mix, out, PI, segment, smooth, step } from "../motion";
import { sound } from "../sound";
import { Cue, get, hitArea, type Point, scene, view } from "../stage";
import { Cake, height, sector } from "./cake";
import { ceramic, contact, disposeTree, softboxes } from "./model";
import { Candle, Knife, plate } from "./props";
import { Dessert } from "./bites";
import { Handkerchief } from "./cloth";

const times = birthday.timing;
const distance = 14.5;
const focusY = 1.82;
const project = new T.Vector3();

class Wick {
  readonly target;
  readonly candle;
  readonly flame: Flame;
  hover = 0;
  over = false;
  constructor(digit: string, readonly side: number, gold: T.Material) {
    this.candle = new Candle(digit, gold);
    this.flame = { wick: { x: 0, y: 0 }, life: 0, wind: 0, phase: side * 1.7, size: 1 };
    this.target = hitArea(`Blow out candle ${digit}`);
    this.target.el.onpointerenter = () => { this.over = true; };
    this.target.el.onpointerleave = () => { this.over = false; };
  }
}

type Pose = [x: number, y: number, z: number, angle: number, tilt: number, roll: number];
const resting: Pose = [-1.41, 0.82, 0.36, 1.13, 0.37, 0.06];

function interpolate(a: Pose, b: Pose, t: number): Pose {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t),
    mix(a[3], b[3], t), mix(a[4], b[4], t), mix(a[5], b[5], t)];
}

export class Table {
  private readonly renderer: T.WebGLRenderer;
  private readonly world = new T.Scene();
  private readonly camera = new T.PerspectiveCamera(30, 1, 0.2, 30000);
  private readonly pivot = new T.Group();
  private readonly gold = ceramic(birthday.colors.gold, { metalness: 0.72, roughness: 0.243 });
  private readonly cake = new Cake(this.gold);
  private readonly knife = new Knife(this.gold);
  private readonly dish = plate(this.gold);
  private readonly shadow = contact(this.dish, 3.13, 2.5, 0.61);
  private readonly cutArea = hitArea(birthday.instructions.cut);
  private readonly biteArea = hitArea(birthday.instructions.bite);
  private readonly wicks: Wick[];
  private cloth?: Handkerchief;
  private w = 0;
  private h = 0;
  private scale = 1;
  private frostingY = height;
  private waxScale = 1;
  private rise = 0;
  private flying = 0;
  private leaving = 0;
  private split = 0;
  private serving = -1;
  private eating = 0;
  private dismiss = 0;
  private knifePose = resting;
  private bladeHover = 0;
  private bladeOver = false;
  private dragging = false;
  private drag = { x: 0, y: 0 };
  private plateOver = false;
  private plateHover = 0;
  private press = 0;
  private motion = 1;

  constructor(private sky: Sky, private air: Air, private cue: Cue) {
    const canvas = get<HTMLCanvasElement>("table");
    this.renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    this.renderer.setClearColor(0, 0);
    this.renderer.autoClear = false;
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFSoftShadowMap;
    this.world.environment = softboxes();
    this.world.environmentIntensity = 0.48;
    const fill = new T.HemisphereLight("#ffefe7", "#f09ab1", 1.06);
    const key = new T.DirectionalLight("#fff1df", 2.46);
    key.position.set(-3.5, 7.4, 4.2);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -3.35, right: 3.35, bottom: -2.6, top: 4.14, near: 0.5, far: 15 });
    key.shadow.normalBias = 0.012;
    key.shadow.bias = -0.00026;
    const rim = new T.DirectionalLight("#ffc585", 3.23);
    rim.position.set(2.4, 3.9, -5);
    const soft = new T.DirectionalLight("#ffc5db", 0.92);
    soft.position.set(4.7, 1.2, 2.45);
    this.world.add(fill, key, rim, soft, this.pivot, this.dish);
    this.pivot.add(this.cake.group, this.knife.body);
    this.shadow.position.y = 0.187;
    this.dish.visible = false;
    const age = String(birthday.age);
    if (!/^\d{1,3}$/.test(age)) throw new Error("Set age to one, two, or three digits in birthday.config.js.");
    this.wicks = [...age].map((digit, i) => {
      const wick = new Wick(digit, 2 * i - age.length + 1, this.gold);
      this.pivot.add(wick.candle.body);
      return wick;
    });
    air.flames = this.wicks.map(wick => wick.flame);
    this.frameCamera(0);
  }

  async warmUp() {
    this.knife.body.visible = this.dish.visible = true;
    await this.renderer.compileAsync(this.world, this.camera);
    this.renderer.clear();
    this.renderer.render(this.world, this.camera);
    this.knife.body.visible = this.dish.visible = false;
  }

  // Fit from the projected base and flame tip, not the 3D bounding box. The
  // base stays on the bottom pixel at rest, including after a phone rotates.
  private frameCamera(time: number) {
    const { w, h, dpr } = view;
    if (w !== this.w || h !== this.h) {
      this.w = w;
      this.h = h;
      this.renderer.setPixelRatio(Math.min(1.8, dpr));
      this.renderer.setSize(w, h, false);
    }
    const portrait = step(1.03 - w / h, 0, 0.57);
    const stretch = 1 + portrait * 0.34;
    const serve = step(this.serving, 0.07, 0.94);
    this.waxScale = (1.087 + portrait * 0.276) * (this.wicks.length === 3 ? 0.82 : 1);
    const pitch = mix(0.211 + portrait * 0.041, 0.368, serve) + this.motion * 0.004 * Math.sin(time * 0.57);
    this.frostingY = height * (stretch + this.motion * Math.sin(time * 1.6) * 0.004);
    this.cake.group.scale.y = this.frostingY / height;
    const c = Math.cos(pitch), s = Math.sin(pitch);
    const py = (y: number, z: number) => distance * (c * (y - focusY) - s * z) / (distance - c * z - s * (y - focusY));
    const bottom = py(-0.006, 1.974);
    const top = py(this.frostingY + 0.225 + this.waxScale * 1.538, -0.1);
    const cakePixels = Math.min(w * 0.222, h * 0.715 / (top - bottom));
    const platePixels = Math.min(w * 0.231, h * 0.202);
    const center = mix(h + bottom * cakePixels, h * 0.6 - platePixels * 0.95, serve);
    this.scale = mix(cakePixels, platePixels, serve);
    const cam = this.camera;
    cam.position.set(0, focusY + distance * s, distance * c);
    cam.lookAt(0, focusY, 0);
    cam.aspect = w / h;
    cam.fov = 2 * Math.atan(h / (2 * distance * this.scale)) * 180 / PI;
    cam.updateProjectionMatrix();
    cam.projectionMatrix.elements[9] = 2 * (center / h + 0.92 * (1 - this.rise)) - 1;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    cam.updateMatrixWorld();
    this.cue.y = mix(clamp((1 - (top - bottom) * cakePixels / h) * 0.498, 0.133, 0.34), 0.16 + 0.063 * portrait, serve);
    this.pivot.rotation.y = this.motion * (view.x * 0.056 + Math.sin(time * 0.73) * 0.018);
    this.pivot.rotation.x = this.motion * view.y * 0.004;
    if (this.serving >= 0) {
      const t = smooth(segment(this.serving, 0.052, 0.96));
      const travel = distance * (1 / Math.max(0.00067, (1 - t) ** 1.84) - 1);
      const lift = (center - h * 0.25) / (this.scale * distance);
      this.cake.group.position.set(0, travel * (c * lift - s), -travel * (c + s * lift));
      this.cake.group.rotation.y = -1.03 * t;
      this.cake.group.visible = t < 0.998;
    }
  }

  private screen(p: T.Vector3): Point {
    p.project(this.camera);
    return { x: (p.x + 1) * view.w / 2, y: (1 - p.y) * view.h / 2 };
  }

  private candles(time: number, dt: number) {
    for (const item of this.wicks) {
      const { candle, flame, side, target } = item;
      const sign = Math.sign(side) || -1;
      const t = segment(this.flying, side > 0 ? 0.074 : 0, side > 0 ? 1 : 0.934);
      const landing = ease(t);
      const exit = this.leaving;
      const arc = Math.sin(landing * PI);
      const lock = Math.sin(step(t, 0.73, 1) * PI);
      const span = view.w / (2 * this.scale) + 1.64;
      item.hover = damp(item.hover, item.over ? 1 : 0, dt, 10);
      const bob = Math.sin(time * 1.65 + side) * 0.004 * this.motion;
      candle.body.position.set(
        side * this.waxScale * 0.525 + sign * span * ((1 - landing) + exit * exit),
        this.frostingY + 0.218 + bob + 0.84 * (1 - landing) + arc * 0.91 - lock * 0.051 + 2.47 * exit,
        -0.14 + arc * 0.7 + exit * 0.97
      );
      candle.body.rotation.set(-arc * 0.17, sign * ((1 - landing) * 2.8 + exit * 2.36),
        -sign * (0.027 + (1 - landing) * 0.88 + exit * 0.72 + item.hover * 0.043) + bob);
      candle.body.scale.setScalar(this.waxScale * (1 + 0.031 * item.hover));
      candle.body.visible = t > 0 && exit < 1;
      candle.glow.intensity = flame.life * (1.14 + 0.09 * Math.cos(time * 9 + side) + 0.075 * Math.sin(time * 14.3));
      candle.ember.emissiveIntensity = 1.4 * flame.life;
      flame.wick = this.screen(candle.wick.getWorldPosition(project));
      flame.size = this.scale * this.waxScale * 0.357 * (1 + item.hover * 0.12);
      const base = this.screen(candle.body.getWorldPosition(project));
      const top = flame.wick.y - flame.size * 1.34;
      target.place(base.x, (top + base.y) / 2, this.waxScale * this.scale * 0.99, base.y - top + 12);
    }
  }

  private blade(time: number, dt: number) {
    const body = this.knife.body;
    const [x, y, z, angle, tilt, roll] = this.knifePose;
    this.bladeHover = damp(this.bladeHover, this.bladeOver ? 1 : 0, dt, 9);
    this.knife.reflection.offset.x = 0.132 * Math.cos(time * 1.8) + this.bladeHover * 0.19;
    const swing = 0.011 * Math.sin(time * 2.3);
    body.position.set(x + this.drag.x, y + this.frostingY + this.drag.y + 0.047 * Math.sin(time * 2), z);
    body.rotation.set(roll + this.bladeHover * 0.33 + swing * 3, angle - PI / 2,
      tilt + swing + 0.039 * this.bladeHover, "YXZ");
    const top = this.screen(project.set(0, this.frostingY + 2.53, 0)).y;
    this.cutArea.place(view.w / 2, (top + view.h) / 2, this.scale * 4.72, view.h - top);
  }

  private serve(time: number, dt: number) {
    const slice = this.cake.pieces[0];
    const t = this.serving;
    const pull = ease(segment(t, 0, 0.84));
    const land = ease(segment(t, 0.71, 0.97));
    const slide = ease(segment(t, 0.12, 0.78));
    const bob = 0.019 * Math.sin(1.48 * time) * land;
    const exit = this.dismiss;
    const rotation = 1.61 + 0.055 * Math.sin(0.9 * time) + view.x * 0.129;
    this.plateHover = damp(this.plateHover, this.plateOver ? 1 : 0, dt, 7);
    const sway = -view.x * 0.024 * land + 0.039 * this.press;
    const y = bob - 0.074 * this.press + 0.055 * this.plateHover;
    this.dish.position.set(1.4 * (1 - slide) - 3.5 * exit, y - (1 - slide + exit) * view.h / this.scale, -3.4 * exit);
    this.dish.rotation.set(0.012 * Math.cos(time * 1.65) + exit * 0.14, 0, sway);
    this.shadow.material.opacity = land * (1 - this.eating);
    const destX = -Math.sin(rotation) * 1.03;
    slice.position.set(destX * pull, y + 0.09 + pull * 0.101 + 0.8 * Math.sin(pull * PI)
      + 0.23 * (pull - land) + sway * destX, mix(0.43, -Math.cos(rotation), pull) + 0.81 * Math.sin(pull * PI));
    slice.rotation.set(-0.13 * Math.sin(pull * PI), pull * rotation, sway - 0.09 * Math.sin(pull * PI), "ZXY");
    slice.scale.y = mix(this.frostingY / height, 1, pull) * (1 - 0.057 * this.press);
    const center = this.screen(project.set(0.21 * this.eating, 1.054, 0));
    this.biteArea.place(center.x, center.y, this.scale * 2.87, this.scale * 2.62);
  }

  private draw = (time: number, dt: number) => {
    this.frameCamera(time);
    if (this.leaving < 1) this.candles(time, dt);
    if (this.knife.body.visible) this.blade(time, dt);
    if (this.serving >= 0) this.serve(time, dt);
    this.renderer.clear();
    if (this.dismiss < 1) this.renderer.render(this.world, this.camera);
    this.cloth?.draw(this.renderer, time);
  };

  private async blow(item: Wick) {
    const { target, flame, side } = item;
    target.el.hidden = false;
    await new Promise<void>(resolve => { target.el.onclick = () => resolve(); });
    target.el.remove();
    item.over = false;
    sound.play("blow");
    await clock.animate(times.blow, t => {
      flame.wind = (Math.sign(side) || 1) * step(t, 0, 0.88);
      flame.life = (1 - step(t, 0.23, 1)) * (1 + 0.19 * Math.sin(t * PI * 2));
    }, linear);
    this.air.smoke(flame);
  }

  private async makeWish() {
    scene("candles");
    sound.play("flight");
    await clock.animate(times.candleFlight, t => { this.flying = t; }, linear);
    sound.play("ignite");
    await clock.animate(times.ignite, t => {
      this.wicks.forEach(({ flame, side }) => {
        const p = segment(t, side > 0 ? 0.21 : 0, 1);
        flame.life = out(p) + 0.26 * Math.sin(p * PI) ** 2;
      });
    }, linear);
    scene("blow");
    const prompt = this.cue.show("blow");
    await Promise.all(this.wicks.map(item => this.blow(item)));
    await prompt;
    await Promise.all([this.cue.hide(), clock.wait(times.smoke)]);
    await clock.animate(times.candleExit, t => { this.leaving = t; });
    this.wicks.forEach(w => { w.candle.body.visible = false; });
    this.air.flames = [];
  }

  private waitForCut() {
    return new Promise<void>(resolve => {
      const button = this.cutArea.el;
      button.hidden = false;
      button.style.cursor = "grab";
      let origin: Point;
      button.onpointerenter = () => { this.bladeOver = true; };
      button.onpointerleave = () => { this.bladeOver = false; };
      button.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0) return;
        button.setPointerCapture(e.pointerId);
        this.dragging = true;
        button.style.cursor = "grabbing";
        origin = { x: e.clientX, y: e.clientY };
      };
      button.onpointermove = e => {
        if (!this.dragging || !e.isPrimary) return;
        this.drag.x = clamp((e.clientX - origin.x) / this.scale, -0.64, 1.26);
        this.drag.y = clamp((origin.y - e.clientY) / this.scale, -0.72, 0.78);
      };
      button.onpointercancel = () => {
        this.dragging = false;
        button.style.cursor = "grab";
        this.drag.x = this.drag.y = 0;
      };
      const cut = () => {
        this.bladeOver = false;
        this.dragging = false;
        button.remove();
        resolve();
      };
      button.onpointerup = e => { if (e.isPrimary && this.dragging) cut(); };
      button.onclick = cut;
    });
  }

  private async sliceCake() {
    scene("knife");
    this.knife.body.visible = true;
    const off: Pose = [view.w / (2 * this.scale) + 1, 2.3, 1.3, 1.42, 0.12, -1.1];
    sound.play("knife");
    await clock.animate(times.knifeEntry, t => {
      this.knifePose = interpolate(off, resting, t);
      this.knifePose[1] += 0.21 * Math.sin(PI * t);
    });
    this.air.burst(this.screen(this.knife.point.getWorldPosition(project)), "magic", 6, 0.47);
    scene("cut");
    const prompt = this.cue.show("cut");
    await this.waitForCut();
    await prompt;
    scene("slicing");
    const hide = this.cue.hide();
    const from: Pose = [...resting];
    from[0] += this.drag.x;
    from[1] += this.drag.y;
    this.drag.x = this.drag.y = 0;
    const aim = (side: number): Pose => [0, 0.19, 0, side * sector / 2, 0.1, side * 0.21];
    await clock.animate(times.cut * 0.12, t => {
      this.knifePose = interpolate(from, aim(1), t);
      this.motion = 1 - t;
    });
    for (const side of [1, -1]) {
      const end: Pose = [0, -this.frostingY + 0.048, 0, side * sector / 2, 0.008, 0.01];
      sound.play("cut");
      await clock.animate(times.cut * 0.16, t => {
        this.knifePose = interpolate(aim(side), end, t);
        this.knifePose[2] += Math.sin(t * 3.8 * PI) * 0.084;
        this.split = side === 1 ? 0.12 * t : 0.12 + 0.39 * t;
        this.cake.separate(this.split);
      }, smooth);
      const corner = this.screen(project.set(side * 0.98, 0.44, 1.74));
      this.air.burst(corner, "crumb", 9, 0.56);
      await clock.animate(times.cut * 0.10, t => {
        this.knifePose = interpolate(end, aim(side), t);
      });
      if (side === 1) {
        await clock.animate(times.cut * 0.14, t => {
          this.knifePose = interpolate(aim(1), aim(-1), t);
          this.knifePose[1] += 0.69 * Math.sin(t * PI);
          this.knifePose[4] += 0.31 * Math.sin(t * PI);
        });
      }
    }
    await hide;
    const retreat: Pose = [-view.w / this.scale - 2, 1.61, 0.07, -1.23, 0.7, 1];
    await clock.animate(times.cut * 0.22, t => {
      this.knifePose = interpolate(aim(-1), retreat, t);
      this.cake.separate(mix(this.split, 1, t));
    });
    this.knife.body.visible = false;
  }

  private async takeBites() {
    scene("serve");
    const piece = this.cake.pieces[0];
    this.world.attach(piece);
    this.dish.visible = true;
    this.serving = 0;
    const landing = clock.wait(times.serve * 0.836).then(() => sound.play("plate"));
    await clock.animate(times.serve, t => { this.serving = t; }, linear);
    await landing;
    const dessert = new Dessert(piece, this.cake.filling);
    const button = this.biteArea.el;
    button.onpointerenter = () => { this.plateOver = true; };
    button.onpointerleave = () => { this.plateOver = false; };
    button.hidden = false;
    scene("bite");
    const prompt = this.cue.show("bite");
    let queued = 0;
    let resume: (() => void) | undefined;
    button.onclick = () => { queued++; resume?.(); };
    while (dessert.eaten < 1) {
      if (!queued) await new Promise<void>(resolve => { resume = resolve; });
      resume = undefined;
      queued--;
      await clock.animate(times.bite * 0.24, t => { this.press = t; }, out);
      const point = piece.localToWorld(dessert.nibble());
      this.air.burst(this.screen(point), "crumb", 27, 1.12);
      this.eating = dessert.eaten;
      sound.play("bite");
      await clock.animate(times.bite * 0.76, t => {
        this.press = Math.cos(t * PI * 2) * (1 - t) ** 2;
      }, linear);
    }
    button.remove();
    await prompt;
    await this.cue.hide();
  }

  async play() {
    const stop = clock.onFrame(this.draw);
    get("table").style.visibility = "visible";
    scene("cake");
    await clock.animate(times.cakeRise, t => {
      this.rise = ease(t);
      this.sky.night = step(t, 0, 0.83);
      this.sky.dust = mix(0.48, 1, smooth(t));
    }, linear);
    await this.makeWish();
    await this.sliceCake();
    await this.takeBites();
    this.cloth = new Handkerchief();
    await this.cloth.play(t => { this.dismiss = t; });
    stop();
    this.world.environment?.dispose();
    disposeTree(this.world);
    this.cloth.dispose();
    this.renderer.dispose();
  }
}

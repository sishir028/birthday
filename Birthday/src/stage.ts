import { clamp, clock, damp, mix, step, linear } from "./motion";

export const get = <T extends HTMLElement = HTMLElement>(id: string) => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing film element: ${id}`);
  return element as T;
};
export const view = { w: 0, h: 0, dpr: 1, x: 0, y: 0 };
export type Point = { x: number; y: number };
export const scene = (chapter: string) => { get("film").dataset.scene = chapter; };

export function notice(message: string) {
  const box = get("notice");
  box.hidden = false;
  box.textContent = message;
}

export function words(line: string) {
  const { name, from, to } = birthday;
  return line.replaceAll("{to}", to).replaceAll("{from}", from).replaceAll("{name}", name);
}

export async function loadFonts() {
  await Promise.all(Object.entries(birthday.fonts).map(async ([key, source]) => {
    const weight = key === "script" ? "400" : "500";
    let family = source;
    if (source.startsWith("assets/") || source.startsWith("data:font/")) {
      family = `Birthday-${key}`;
      const face = new FontFace(family, `url("${source}")`, { weight });
      document.fonts.add(await face.load());
    } else {
      await document.fonts.load(`${weight} 48px ${family}`);
      if (key === "title") await document.fonts.load(`italic ${weight} 48px ${family}`);
    }
    document.documentElement.style.setProperty(`--${key}`, family);
  }));
}

export function setupStage() {
  const stage = get("film");
  document.title = words(`${birthday.title}, ${birthday.name}`);
  const measure = () => {
    view.w = stage.clientWidth;
    view.h = stage.clientHeight;
    view.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(4100000 / (view.w * view.h)));
  };
  measure();
  addEventListener("resize", measure);
  const pointer = { x: 0, y: 0 };
  addEventListener("pointermove", e => {
    pointer.x = clamp(e.clientX / view.w * 2 - 1, -1, 1);
    pointer.y = clamp(e.clientY / view.h * 2 - 1, -1, 1);
  }, { passive: true });
  const reset = () => { pointer.x = pointer.y = 0; };
  document.addEventListener("pointerleave", reset);
  addEventListener("pointerup", e => { if (e.pointerType !== "mouse") reset(); });
  clock.onFrame((_time, dt) => {
    view.x = damp(view.x, pointer.x, dt, 4);
    view.y = damp(view.y, pointer.y, dt, 4);
  });
}

export function canvas2d(w: number, h = w) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This film needs a browser with Canvas support.");
  return ctx;
}

export class Layer {
  readonly ctx: CanvasRenderingContext2D;
  readonly canvas: HTMLCanvasElement;
  constructor(id: string) {
    this.canvas = get<HTMLCanvasElement>(id);
    const ctx = this.canvas.getContext("2d");
    if (!ctx) throw new Error(`Cannot draw ${id} in this browser.`);
    this.ctx = ctx;
  }
  begin(maxScale = 2) {
    const { w, h } = view;
    const dpr = Math.min(view.dpr, maxScale);
    const width = Math.round(w * dpr);
    const height = Math.round(h * dpr);
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
      this.ctx.setTransform(width / w, 0, 0, height / h, 0, 0);
    }
    this.ctx.clearRect(0, 0, w, h);
    return this.ctx;
  }
  remove() { this.canvas.remove(); this.canvas.width = this.canvas.height = 1; }
}

export class Cue {
  private el = get("cue");
  private progress = 0;
  y = 0.15;

  constructor() {
    clock.onFrame(() => {
      if (!this.progress) return;
      this.el.style.transform = `translate(-50%, -50%) translateY(${this.y * view.h + 10 * (1 - this.progress)}px)`;
    });
  }
  private paint = (amount: number) => {
    this.el.style.opacity = String(this.progress = amount);
  };
  show(label: keyof typeof birthday.instructions, ink = false) {
    this.el.classList.toggle("ink", ink);
    this.el.querySelector("span")!.textContent = birthday.instructions[label];
    return clock.animate(birthday.timing.instruction, this.paint);
  }
  async hide() {
    const start = this.progress;
    await clock.animate(birthday.timing.instruction * 0.6, t => this.paint(start * (1 - t)));
    this.el.querySelector("span")!.textContent = "";
  }
}

export function hitArea(label: string) {
  const el = document.createElement("button");
  el.setAttribute("aria-label", label);
  el.hidden = true;
  get("targets").append(el);
  return {
    el,
    place(x: number, y: number, w: number, h: number) {
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.width = `${Math.max(44, w)}px`;
      el.style.height = `${Math.max(44, h)}px`;
    }
  };
}

export async function credits(dust: (value: number) => void) {
  scene("credits");
  const { black, creditTravel, creditSpacing } = birthday.timing;
  await clock.wait(black);
  const reel = get("opening");
  const lines = [birthday.title, ...birthday.credits].map((text, i) => {
    const line = document.createElement("div");
    line.textContent = words(text);
    if (i === 0) {
      line.className = "title";
      const name = document.createElement("span");
      name.textContent = birthday.name;
      line.append(name);
    }
    reel.append(line);
    return line;
  });
  const length = creditTravel + creditSpacing * (lines.length - 1);
  let margin = 0, width = 0, height = 0;
  await clock.animate(length, t => {
    if (view.w !== width || view.h !== height) {
      width = view.w;
      height = view.h;
      margin = Math.max(...lines.map(el => el.offsetHeight)) / 2 + 8;
    }
    dust(step(t, 0, 0.4) * 0.48);
    lines.forEach((line, i) => {
      const p = clamp((t * length - i * creditSpacing) / creditTravel);
      const y = mix(height + margin, -margin, p);
      line.style.transform = `translate(-50%, -50%) translateY(${y}px)`;
      line.style.opacity = String(step(p, 0.025, 0.25) * step(1 - p, 0.04, 0.24));
    });
  }, linear);
  reel.remove();
}

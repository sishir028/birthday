import "./stationery.css";
import { Air } from "../atmosphere";
import { clamp, clock, damp, ease, linear, mix, out, PI, segment, smooth, step } from "../motion";
import { sound } from "../sound";
import { Cue, get, type Point, scene, view, words } from "../stage";

const times = birthday.timing;
const centerOf = (element: HTMLElement) => {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

function writeText() {
  get("sender").textContent = `From:\n${words(birthday.from)}`;
  get("recipient").textContent = `To:\n${words(birthday.to)}`;
  const { greeting, paragraphs, closing, signature } = birthday.letter;
  const writing = get("writing");
  const add = (tag: string, text: string, parent = writing) => {
    const element = document.createElement(tag);
    element.textContent = words(text);
    parent.append(element);
    return element;
  };
  add("h1", greeting);
  for (const paragraph of paragraphs) add("p", paragraph);
  add("strong", signature, add("footer", closing));
  get("finished").textContent = birthday.instructions.finish;
}

export class Letter {
  private post = get("post");
  private packet = get("packet");
  private hinge = get("hinge");
  private flap = get("flap");
  private stamp = get("stamp");
  private seal = get<HTMLButtonElement>("seal");
  private sheet = get("letter");
  private writing = get("writing");
  private finish = get<HTMLButtonElement>("finished");
  private daylight = get("daylight");
  private sprays = get("sprays");
  private w = 0;
  private h = 0;
  private ew = 0;
  private eh = 0;
  private letterW = 0;
  private letterH = 0;
  private diameter = 0;
  private tall = false;
  private entered = 0;
  private attached = false;
  private holding = false;
  private snapping = false;
  private hovering = false;
  private pressure = 0;
  private settle = 0;
  private hover = 0;
  private returning = false;
  private fold = 0;
  private pull = 0;
  private home: Point = { x: 0, y: 0 };
  private pos: Point = { x: 0, y: 0 };
  private dragOffset: Point = { x: 0, y: 0 };

  constructor(private cue: Cue, private air: Air) {
    writeText();
  }

  private layout() {
    this.w = view.w;
    this.h = view.h;
    this.tall = this.w <= this.h;
    this.ew = Math.min(770, this.w * (this.tall ? 0.865 : 0.557), this.h * (this.tall ? 0.694 : 0.795));
    this.eh = this.ew * 0.61;
    this.diameter = Math.max(54, this.ew * (this.tall ? 0.224 : 0.188));
    this.post.style.setProperty("--ew", `${this.ew}px`);
    this.post.style.setProperty("--eh", `${this.eh}px`);
    this.post.style.setProperty("--diameter", `${this.diameter}px`);
    this.letterW = Math.min(this.w * 0.89, Math.max(460, this.h * 0.78), 680);
    this.letterH = Math.min(this.h * (this.h < 470 ? 0.716 : 0.75), 785);
    this.sheet.style.width = `${this.letterW}px`;
    this.sheet.style.height = `${this.letterH}px`;
    let size = clamp(Math.min(this.h * 0.034, this.letterW * 0.063), 19, 33);
    this.sheet.style.setProperty("--hand-size", `${size}px`);
    // Fit the short greeting without shrinking a longer personal letter to
    // illegible type. Longer letters get a touch-scrollable writing surface.
    while (size > 19 && this.writing.scrollHeight > this.writing.clientHeight + 1) {
      size = Math.max(19, size - 0.5);
      this.sheet.style.setProperty("--hand-size", `${size}px`);
    }
  }

  private positionSeal(time: number, dt: number, cy: number) {
    const intro = step(this.entered, 0.38, 1);
    const d = this.diameter;
    const float = Math.sin(2.15 * time) * d * 0.029;
    this.home = {
      x: this.w / 2 + (this.tall ? 0 : 0.714 * this.ew) + (1 - intro) * d * 1.74,
      y: cy + (this.tall ? this.eh / 2 + d * 1.13 : d * 0.19) + float + d * (1 - intro)
    };
    if (!this.holding && !this.snapping) this.pos = this.home;
    this.hover = damp(this.hover, this.holding ? 1.7 : this.hovering ? 1 : 0, dt, 11);
    const scale = intro * (1 + this.hover * 0.058 + this.pressure);
    const angle = mix((1 - intro) * 56 - 11 + Math.sin(time * 1.83) * 3 + this.hover * 6, -2.6, this.settle);
    this.seal.style.transform = `translate(-50%,-50%) translate(${this.pos.x}px,${this.pos.y}px) rotate(${angle}deg) scale(${scale})`;
  }

  private draw = (time: number, dt: number) => {
    if (view.w !== this.w || view.h !== this.h) this.layout();
    const { w, h, eh, ew, pull, fold, entered, tall } = this;
    const light = step(entered, 0, 0.82);
    this.daylight.style.opacity = String(light);
    this.daylight.style.setProperty("--sun", `${Math.sin(time * 0.31) * 1.6 + view.x * 0.7}%`);
    this.sprays.style.opacity = String(step(entered, 0.13, 1));
    this.sprays.style.transform = `translate(${-view.x * 9}px,${Math.cos(time * 0.5) * 4 - view.y * 9}px) scale(${1 + 0.39 * (1 - light)})`;
    const arrival = ease(segment(entered, 0, 0.93));
    const calm = (1 - fold) * arrival;
    const rest = h * (tall ? 0.483 : 0.56);
    const cy = mix(h / 2, rest, arrival) + Math.sin(time * 1.32) * 3.1 * calm;
    this.cue.y = clamp((rest - eh / 2) / h * 0.53, 0.142, 0.234);
    const lift = mix(cy, h * 0.64, fold);
    const envY = mix(lift, h + eh * 1.29, ease(segment(pull, 0.16, 1)));
    const rot = (1 - arrival) * -11 + calm * (-2.6 + 0.42 * Math.sin(time * 0.86) + view.x * 1.21);
    const size = 0.023 + 0.977 * arrival + 0.016 * Math.sin(PI * arrival);
    this.packet.style.opacity = String(step(entered, 0, 0.21));
    this.packet.style.transform = `translate(${(w - ew) / 2}px,${envY - eh / 2}px) perspective(${ew * 3}px)
      rotateZ(${rot}deg) rotateY(${view.x * 3.8 * calm}deg) rotateX(${view.y * -3.6 * calm + (1 - arrival) * 42}deg) scale(${size})`;
    this.hinge.style.zIndex = fold >= 0.5 ? "1" : "4";
    this.hinge.style.filter = `drop-shadow(0 ${2 + 9 * Math.sin(fold * PI)}px ${3 + 4 * Math.sin(fold * PI)}px #5b291754)`;
    this.flap.style.transform = `rotateX(${fold * 180}deg)`;
    if (!this.attached) this.positionSeal(time, dt, cy);
    this.sheet.style.visibility = fold ? "visible" : "hidden";
    if (!fold) return;
    const progress = ease(segment(pull, 0, 0.93));
    const paperScale = mix(ew * 0.94 / this.letterW, 1, step(pull, 0.25, 1));
    const endY = h * 0.445 - this.letterH / 2;
    const curl = Math.sin(progress * PI);
    const start = lift - eh * 0.436;
    const y = mix(start, endY, progress) - h * 0.057 * curl + Math.sin(time * 1.14) * progress * 1.6;
    const bottom = Math.max(0, this.letterH - (envY + eh * 0.466 - y) / paperScale);
    const rotate = 0.46 * Math.sin(time * 0.66) * progress + 2.74 * curl * (this.returning ? -1 : 1);
    this.sheet.style.clipPath = bottom ? `inset(-12px -12px ${bottom}px)` : "none";
    this.sheet.style.transform = `translate(-50%,${y - envY + eh / 2}px) perspective(1500px)
      rotateX(${-11 * curl + view.y * 1.41 * progress}deg) rotateY(${view.x * 2.5 * progress}deg)
      rotateZ(${rotate}deg) scale(${paperScale})`;
    this.sheet.style.setProperty("--crease", `${122 * (1 - progress) - 15}%`);
  };

  private get near() {
    return distance(this.pos, centerOf(this.stamp)) < this.diameter * 0.456;
  }

  private async drop(cancelled = false) {
    if (this.snapping || !this.holding) return false;
    const accepted = !cancelled && this.near;
    this.snapping = true;
    this.holding = false;
    this.seal.classList.remove("dragging");
    const from = this.pos;
    await clock.animate(times.snap, t => {
      const to = accepted ? centerOf(this.stamp) : this.home;
      const k = accepted ? out(segment(t, 0, 0.78)) : smooth(t);
      this.pos = { x: mix(from.x, to.x, k), y: mix(from.y, to.y, k) };
      if (accepted) {
        this.settle = k;
        this.pressure = -0.112 * Math.sin(PI * segment(t, 0.32, 1));
      }
    }, linear);
    this.stamp.classList.remove("near");
    this.snapping = false;
    if (!accepted) return false;
    this.attached = true;
    this.stamp.hidden = true;
    this.seal.className = "attached";
    this.seal.removeAttribute("style");
    this.seal.disabled = true;
    this.flap.append(this.seal);
    sound.play("seal");
    this.air.burst(this.pos, "magic", 38, 1.28);
    return true;
  }

  private waitForSeal() {
    const button = this.seal;
    button.disabled = false;
    return new Promise<void>(resolve => {
      const release = async (cancelled = false) => {
        if (await this.drop(cancelled)) resolve();
      };
      const move = (x: number, y: number) => {
        this.pos = { x: clamp(x, 0, this.w), y: clamp(y, 0, this.h) };
        this.stamp.classList.toggle("near", this.near);
      };
      button.onpointerenter = () => { this.hovering = true; };
      button.onpointerleave = () => { this.hovering = false; };
      button.onpointerdown = e => {
        if (!e.isPrimary || e.button !== 0 || this.snapping || this.attached) return;
        button.setPointerCapture(e.pointerId);
        this.holding = true;
        this.dragOffset = { x: this.pos.x - e.clientX, y: this.pos.y - e.clientY };
        button.classList.add("dragging");
      };
      button.onpointermove = e => {
        if (button.hasPointerCapture(e.pointerId)) move(e.clientX + this.dragOffset.x, e.clientY + this.dragOffset.y);
      };
      button.onpointerup = e => {
        if (!button.hasPointerCapture(e.pointerId)) return;
        move(e.clientX + this.dragOffset.x, e.clientY + this.dragOffset.y);
        void release();
      };
      button.onlostpointercapture = () => { if (this.holding) void release(true); };
      button.onkeydown = e => {
        if (this.attached || this.snapping) return;
        const arrow: Record<string, Point> = {
          ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 },
          ArrowDown: { x: 0, y: 1 }, ArrowUp: { x: 0, y: -1 }
        };
        if (arrow[e.key]) {
          e.preventDefault();
          this.holding = true;
          const by = this.diameter * 0.36;
          move(this.pos.x + arrow[e.key].x * by, this.pos.y + arrow[e.key].y * by);
          button.setAttribute("aria-label", this.near ? "Heart in position. Press Enter to seal." : "Move the heart toward the dotted seal with the arrow keys.");
        } else if (["Enter", " ", "Escape"].includes(e.key)) {
          e.preventDefault();
          void release(e.key === "Escape");
        }
      };
    });
  }

  private async read() {
    scene("reading");
    this.sheet.inert = false;
    await clock.wait(times.readingDelay);
    this.finish.hidden = false;
    const show = (t: number) => {
      this.finish.style.transform = `translate(-50%, -50%) translateY(${(1 - t) * 14}px)`;
      this.finish.style.opacity = String(t);
    };
    const clicked = new Promise<void>(resolve => { this.finish.onclick = () => resolve(); });
    await clock.animate(times.button, show);
    await clicked;
    this.sheet.inert = true;
    this.finish.disabled = true;
    await clock.animate(times.button * 0.55, t => show(1 - t));
    this.finish.hidden = true;
  }

  async play() {
    scene("envelope");
    this.post.hidden = false;
    this.seal.disabled = true;
    this.daylight.style.opacity = this.sprays.style.opacity = this.packet.style.opacity = "0";
    this.seal.style.transform = "scale(0)";
    const stop = clock.onFrame(this.draw);
    sound.play("paper");
    await clock.animate(times.envelopeEntry, t => { this.entered = t; }, linear);
    scene("seal");
    const prompt = this.cue.show("seal", true);
    await this.waitForSeal();
    await prompt;
    await this.cue.hide();
    scene("opening");
    sound.play("paper");
    await clock.animate(times.flap, t => { this.fold = t; });
    sound.play("paper");
    await clock.animate(times.letterSlide, t => { this.pull = t; }, linear);
    await this.read();
    scene("return");
    this.returning = true;
    sound.play("paper");
    await clock.animate(times.letterSlide, t => { this.pull = 1 - t; }, linear);
    sound.play("paper");
    await clock.animate(times.flap, t => { this.fold = 1 - t; });
    await clock.wait(times.snap);
    return stop;
  }
}

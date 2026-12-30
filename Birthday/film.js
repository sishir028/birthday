"use strict"; (() => {
	var ju = Object.defineProperty; var td = (i, t, e) => t in i ? ju(i, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : i[t] = e; var O = (i, t, e) => td(i, typeof t != "symbol" ? t + "" : t, e); var Ut = Math.PI, Yt = Ut * 2, oe = (i, t = 0, e = 1) => Math.max(t, Math.min(e, i)), Jt = (i, t, e) => i + (t - i) * e, Ce = i => i, Pn = i => i * i * (3 - 2 * i), Qe = i => i * i * i * (10 - 15 * i + 6 * i * i), Rs = i => 1 - (1 - i) ** 3, ze = (i, t, e) => oe((i - t) / (e - t)), Xt = (i, t, e) => Pn(ze(i, t, e)), Ln = (i, t, e, n = 7) => Jt(i, t, 1 - Math.exp(-e * n)); function Re(i) { return () => (i = Math.imul(1664525, i) + 1013904223 | 0, (i >>> 0) / 4294967296) } var Xa = class { constructor() { O(this, "time", 0); O(this, "last", 0); O(this, "frames", new Set); O(this, "tweens", new Set); O(this, "raf", 0); O(this, "resetTime", () => { this.last = 0 }); O(this, "tick", t => { let e = this.last ? Math.min(.085, (t - this.last) / 1e3) * birthday.speed : 0; if (this.last = t, !document.hidden) { this.time += e; for (let n of this.tweens) { let s = oe((this.time - n.start) / n.duration); n.update(s), s === 1 && (this.tweens.delete(n), n.complete()) } for (let n of this.frames) n(this.time, e) } this.raf = requestAnimationFrame(this.tick) }) } start() { document.addEventListener("visibilitychange", this.resetTime), this.raf = requestAnimationFrame(this.tick) } stop() { cancelAnimationFrame(this.raf), document.removeEventListener("visibilitychange", this.resetTime), this.frames.clear() } onFrame(t) { return this.frames.add(t), () => this.frames.delete(t) } animate(t, e, n = Qe) { return e(0), new Promise(s => { this.tweens.add({ start: this.time, duration: Math.max(t, .001), update: r => e(n(r)), complete: s }) }) } wait(t) { return this.animate(t, () => { }) } }, Lt = new Xa; var te = i => { let t = document.getElementById(i); if (!t) throw new Error(`Missing film element: ${i}`); return t }, vt = { w: 0, h: 0, dpr: 1, x: 0, y: 0 }, _e = i => { te("film").dataset.scene = i }; function Is(i) { let t = te("notice"); t.hidden = !1, t.textContent = i } function Vi(i) { let { name: t, from: e, to: n } = birthday; return i.replaceAll("{to}", n).replaceAll("{from}", e).replaceAll("{name}", t) } async function Cc() { await Promise.all(Object.entries(birthday.fonts).map(async ([i, t]) => { let e = i === "script" ? "400" : "500", n = t; if (t.startsWith("assets/") || t.startsWith("data:font/")) { n = `Birthday-${i}`; let s = new FontFace(n, `url("${t}")`, { weight: e }); document.fonts.add(await s.load()) } else await document.fonts.load(`${e} 48px ${n}`), i === "title" && await document.fonts.load(`italic ${e} 48px ${n}`); document.documentElement.style.setProperty(`--${i}`, n) })) } function Rc() { let i = te("film"); document.title = Vi(`${birthday.title}, ${birthday.name}`); let t = () => { vt.w = i.clientWidth, vt.h = i.clientHeight, vt.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(41e5 / (vt.w * vt.h))) }; t(), addEventListener("resize", t); let e = { x: 0, y: 0 }; addEventListener("pointermove", s => { e.x = oe(s.clientX / vt.w * 2 - 1, -1, 1), e.y = oe(s.clientY / vt.h * 2 - 1, -1, 1) }, { passive: !0 }); let n = () => { e.x = e.y = 0 }; document.addEventListener("pointerleave", n), addEventListener("pointerup", s => { s.pointerType !== "mouse" && n() }), Lt.onFrame((s, r) => { vt.x = Ln(vt.x, e.x, r, 4), vt.y = Ln(vt.y, e.y, r, 4) }) } function Me(i, t = i) { let e = document.createElement("canvas"); e.width = i, e.height = t; let n = e.getContext("2d"); if (!n) throw new Error("This film needs a browser with Canvas support."); return n } var _i = class { constructor(t) { O(this, "ctx"); O(this, "canvas"); this.canvas = te(t); let e = this.canvas.getContext("2d"); if (!e) throw new Error(`Cannot draw ${t} in this browser.`); this.ctx = e } begin(t = 2) { let { w: e, h: n } = vt, s = Math.min(vt.dpr, t), r = Math.round(e * s), o = Math.round(n * s); return (this.canvas.width !== r || this.canvas.height !== o) && (this.canvas.width = r, this.canvas.height = o, this.ctx.setTransform(r / e, 0, 0, o / n, 0, 0)), this.ctx.clearRect(0, 0, e, n), this.ctx } remove() { this.canvas.remove(), this.canvas.width = this.canvas.height = 1 } }, Cr = class { constructor() { O(this, "el", te("cue")); O(this, "progress", 0); O(this, "y", .15); O(this, "paint", t => { this.el.style.opacity = String(this.progress = t) }); Lt.onFrame(() => { this.progress && (this.el.style.transform = `translate(-50%, -50%) translateY(${this.y * vt.h + 10 * (1 - this.progress)}px)`) }) } show(t, e = !1) { return this.el.classList.toggle("ink", e), this.el.querySelector("span").textContent = birthday.instructions[t], Lt.animate(birthday.timing.instruction, this.paint) } async hide() { let t = this.progress; await Lt.animate(birthday.timing.instruction * .6, e => this.paint(t * (1 - e))), this.el.querySelector("span").textContent = "" } }; function Rr(i) { let t = document.createElement("button"); return t.setAttribute("aria-label", i), t.hidden = !0, te("targets").append(t), { el: t, place(e, n, s, r) { t.style.left = `${e}px`, t.style.top = `${n}px`, t.style.width = `${Math.max(44, s)}px`, t.style.height = `${Math.max(44, r)}px` } } } async function Ic(i) { _e("credits"); let { black: t, creditTravel: e, creditSpacing: n } = birthday.timing; await Lt.wait(t); let s = te("opening"), r = [birthday.title, ...birthday.credits].map((h, u) => { let d = document.createElement("div"); if (d.textContent = Vi(h), u === 0) { d.className = "title"; let f = document.createElement("span"); f.textContent = birthday.name, d.append(f) } return s.append(d), d }), o = e + n * (r.length - 1), a = 0, l = 0, c = 0; await Lt.animate(o, h => { (vt.w !== l || vt.h !== c) && (l = vt.w, c = vt.h, a = Math.max(...r.map(u => u.offsetHeight)) / 2 + 8), i(Xt(h, 0, .4) * .48), r.forEach((u, d) => { let f = oe((h * o - d * n) / e), m = Jt(c + a, -a, f); u.style.transform = `translate(-50%, -50%) translateY(${m}px)`, u.style.opacity = String(Xt(f, .025, .25) * Xt(1 - f, .04, .24)) }) }, Ce), s.remove() } function Kn(i, t, e, n, s) { let r = i.createRadialGradient(t, e, 0, t, e, n); for (let [o, a] of s) r.addColorStop(o, a); i.fillStyle = r, i.fillRect(t - n, e - n, 2 * n, 2 * n) } function qa(i) { let t = Me(192); return Kn(t, 96, 96, 96, i), t.canvas } var Ya = qa([[0, "#ffffe6"], [.095, "#fff7b6"], [.23, "#ffc65cb0"], [.46, "#ff923641"], [1, "#ff731000"]]), ed = qa([[0, "#ffeebf"], [.12, "#ffdf9f"], [.21, "#ffc067c9"], [.34, "#ff883886"], [.58, "#ff652238"], [1, "#fd432000"]]), Lc = [["#ffe6af", "#ffb352", "#ff792e"], ["#ffadae", "#ff798a", "#fe5662"], ["#ffe1c9", "#ffd488", "#ff955c"], ["#d998ff", "#e68dd6", "#bf6cab"]].map(([i, t, e]) => qa([[0, i + "ae"], [.39, t + "ae"], [.52, t + "c6"], [.61, e + "85"], [.73, e + "21"], [1, e + "00"]])); function Lr(i, t, e, n, s, r = 0) { i.save(), i.translate(t, e), i.rotate(r), i.fillStyle = s, i.beginPath(), i.moveTo(0, -n), i.quadraticCurveTo(n * .065, -n * .08, n * .74, 0), i.quadraticCurveTo(n * .065, n * .08, 0, n), i.quadraticCurveTo(-n * .065, n * .08, -n * .74, 0), i.quadraticCurveTo(-n * .065, -n * .08, 0, -n), i.fill(), i.restore() } function nd(i, t) { let e = 1200 / Math.max(i, t), n = Me(Math.ceil(i * e), Math.ceil(t * e)), { width: s, height: r } = n.canvas; n.scale(s, r); let o = n.createLinearGradient(0, 0, 0, 1); o.addColorStop(0, "#0c0716"), o.addColorStop(.46, "#24112a"), o.addColorStop(.82, "#502038"), o.addColorStop(1, "#260f27"), n.fillStyle = o, n.fillRect(0, 0, 1, 1), Kn(n, .53, .76, .62, [[0, "#e36c708f"], [.61, "#ac42472c"], [1, "#ad414100"]]), Kn(n, .02, .33, .34, [[0, "#ae485d51"], [1, "#9a3c5e00"]]), Kn(n, .94, .57, .33, [[0, "#b74b4b47"], [1, "#c14c6000"]]), Kn(n, .28, .53, .43, [[0, "#7546a338"], [1, "#50248000"]]); let a = n.createRadialGradient(.52, .38, 0, .52, .38, .63); a.addColorStop(0, "#16072200"), a.addColorStop(.63, "#1705260e"), a.addColorStop(1, "#0c041267"), n.fillStyle = a, n.fillRect(0, 0, 1, 1); let l = Re(610), c = n.getImageData(0, 0, s, r); for (let h = 0; h < c.data.length; h += 4) { let u = (l() + l() - 1) * 5; for (let d = 0; d < 3; d++)c.data[h + d] += u } return n.putImageData(c, 0, 0), n.canvas } function Pc(i, t) { let e = Re(t); return Array.from({ length: i }, () => ({ x: e(), y: e(), phase: e() * Yt, speed: .3 + e() * .68, depth: e(), color: Math.floor(e() * Lc.length) })) } var Ir = class { constructor() { O(this, "layer", new _i("sky")); O(this, "night", 0); O(this, "dust", 0); O(this, "background"); O(this, "ratio", 0); O(this, "lights", Pc(104, 2453)); O(this, "motes", Pc(225, 53472)); O(this, "draw", t => { if (!this.dust && !this.night) return; let { w: e, h: n, x: s, y: r } = vt, o = Math.min(e, n), a = this.layer.begin(1.25); if (this.ratio !== e / n && (this.ratio = e / n, this.background = nd(e, n)), this.night) { a.globalAlpha = this.night, a.drawImage(this.background, 0, 0, e, n), a.globalCompositeOperation = "lighter"; for (let c of this.lights) { let h = c.depth * c.depth, u = c.x * e + o * (Math.sin(t * .13 + c.phase) * .013 - s * .026) * h, d = c.y * n + o * (Math.cos(t * .24 + c.phase) * .018 - r * .024) * h, f = Xt(Math.abs(c.x - .5), .105, .39), m = (.13 + .17 * Math.cos(t * .51 + c.phase) + .31 * c.speed) * (.18 + .82 * f); a.globalAlpha = oe(this.night * m * (.28 + .81 * c.y)); let _ = (.008 + .082 * h) * o; a.drawImage(Lc[c.color], u - _, d - _, _ * 2, _ * 2) } this.garland(a, t, !1), this.garland(a, t, !0) } a.globalCompositeOperation = "lighter"; let l = Math.min(this.motes.length, 74 + Math.floor(e * n / 6900)); for (let c = 0; c < l; c++) { let h = this.motes[c], u = t * h.speed + h.phase, d = h.x * e + o * .034 * (Math.cos(u * .37) - s) * h.depth, f = (h.y + 1 - t * h.speed * .027 % 1) % 1 * n - r * 18 * h.depth, m = Xt(Math.abs(h.x - .5), .02, .38), _ = (.5 + .5 * Math.cos(u * 1.8)) ** 3, g = (.14 + .86 * _) * (.52 + .48 * m); a.globalAlpha = this.dust * g; let p = Math.max(3, (2 + h.depth ** 2 * 12) * o / 880); a.drawImage(Ya, d - p, f - p, p * 2, p * 2), c % 7 === 0 && _ > .2 && Lr(a, d, f, p * _ * 1.35, "#fff2c2", Math.cos(u) * .32) } a.globalCompositeOperation = "source-over", a.globalAlpha = 1 }) } garland(t, e, n) { let { w: s, h: r } = vt, o = Math.min(s, r), a = Math.min(s * .37, r * .75), l = Math.min(r * (n ? .305 : .335), s * .29); t.save(), t.translate((n ? s : 0) - vt.x * 5, -vt.y * 5), n && t.scale(-1, 1); for (let c = 0; c < 2; c++) { let h = d => l * ((c ? .6 : 1) - (c ? 1.9 : 1.13) * (d + .02) ** 2); t.lineWidth = o * .0015, t.strokeStyle = "#d6935252", t.globalAlpha = .53 * this.night, t.beginPath(); for (let d = -1; d <= 60; d++)t.lineTo(d / 60 * a, h(d / 60)); t.stroke(); let u = Math.round((c ? .85 : 1.1) * a / o * 15); for (let d = 0; d < u; d++) { let f = (d + (n ? .77 : .31) + c * .33) / u, m = d * 7.63 + c * 5.5 + (n ? 2 : 0), _ = f * a, g = h(f) + o * .004 * Math.cos(m + e * .8), p = o * (c ? .041 : .059) * (.89 + .23 * Math.sin(m)); t.globalAlpha = this.night * (c ? .43 : .71) * (.87 + .13 * Math.sin(e + m)), t.drawImage(ed, _ - p, g - p, p * 2, p * 2) } } t.restore() } }; function id(i, t, e) { let n = e * 3.8 + t.phase, s = Math.sin(n * 2.4) * .042 + Math.cos(n * 1.61) * .06, r = t.size * t.life * (1 + .05 * Math.sin(n * 3.2) + .027 * Math.sin(n * 4.86)), o = t.wind * 1.35; i.save(), i.translate(t.wick.x, t.wick.y), i.scale(r, r), i.rotate(o + s * .32), Kn(i, 0, -.41, 2.48, [[0, "#fff1a4b0"], [.19, "#ffae437c"], [.37, "#ff82253a"], [.64, "#ff76101b"], [1, "#ff5a0400"]]), Kn(i, 0, -.31, .79, [[0, "#fff2b5"], [.28, "#ffa322b0"], [1, "#ff780000"]]), i.scale(1 - Math.abs(o) * .28, 1 + Math.abs(o) * .6); let a = i.createLinearGradient(0, .05, 0, -1.01); a.addColorStop(0, "#a690e0a0"), a.addColorStop(.14, "#ff942b"), a.addColorStop(.45, "#fffbb8"), a.addColorStop(.78, "#fff4a3"), a.addColorStop(1, "#ff9d29"), i.fillStyle = a, i.beginPath(), i.moveTo(0, .04), i.bezierCurveTo(-.32, .03, -.224, -.47, s, -1.04), i.bezierCurveTo(s + .015, -.79, .48, -.07, 0, .04), i.fill(), i.beginPath(), i.moveTo(0, -.03), i.bezierCurveTo(-.23, -.07, -.13, -.43, s * .8, -.83), i.bezierCurveTo(s * .6, -.56, .29, -.14, 0, -.03), i.fillStyle = "#fffff4", i.fill(), Kn(i, 0, -.014, .117, [[0, "#fff"], [1, "#6a84ff00"]]); for (let l = 0; l < 5; l++) { let c = (e * (.41 + l * .056) + l * .315) % 1, h = Math.sin(l * 1.71 + e * 2.3) * (.24 + c * .54); i.globalAlpha = .72 * Math.sin(c * Ut), i.drawImage(Ya, h - .095, -c * 1.36 - .38, .19, .19) } i.restore() } var Pr = class { constructor() { O(this, "layer", new _i("air")); O(this, "flames", []); O(this, "particles", []); O(this, "wisps", []); O(this, "dirty", !1); O(this, "draw", (t, e) => { let n = this.particles.length + this.wisps.length > 0 || this.flames.some(r => r.life > 0); if (!n && !this.dirty) return; this.dirty = n; let s = this.layer.begin(); for (let r of this.flames) r.life <= 0 || (r.life > .9 && this.ribbon(s, r, .54, 1, !0), id(s, r, t)); this.wisps = this.wisps.filter(r => { let o = (t - r.start) / (birthday.timing.smoke * 1.29); return o >= 1 ? !1 : (this.ribbon(s, r.f, o, r.side, !1), this.ribbon(s, r.f, o * .94, r.side * .66, !1), !0) }), this.particles = this.particles.filter(r => { if (r.age += e, r.age >= r.life) return !1; let o = r.age / r.life; return r.x += r.vx * e, r.y += r.vy * e, r.vy += (r.kind === "crumb" ? 680 : r.kind === "magic" ? 34 : -44) * e, s.globalAlpha = 1 - Xt(o, .25, 1), r.kind === "crumb" ? (s.fillStyle = r.color, s.beginPath(), s.ellipse(r.x, r.y, r.r * 1.35, r.r, r.spin * o, 0, Yt), s.fill()) : (s.drawImage(Ya, r.x - 4 * r.r, r.y - 4 * r.r, r.r * 8, r.r * 8), r.kind === "magic" && Lr(s, r.x, r.y, r.r * 1.64, r.color, r.spin * o)), !0 }), s.globalAlpha = 1 }) } burst(t, e, n = 18, s = 1) { let r = Math.min(vt.w, vt.h) / 800 * s; for (let o = 0; o < n; o++) { let a = Yt * Math.random(), l = (35 + Math.random() * 145) * r, c = e === "crumb" ? ["#ffc580", "#ae583d", "#ffe3b4", "#ff8794", "#fff9dd"] : ["#fff7c3", "#ffbe56", "#ffe6ac"]; this.particles.push({ ...t, kind: e, age: 0, spin: (Math.random() - .5) * 14, vx: Math.cos(a) * l, vy: Math.sin(a) * l - (e === "magic" ? 12 : 104) * r, r: (e === "magic" ? 4 : 1.3) * (.55 + Math.random() * 2) * r, life: .46 + .69 * Math.random(), color: c[o % c.length] }) } } smoke(t) { this.wisps.push({ f: t, start: Lt.time, side: Math.sign(t.wind) || 1 }), this.burst(t.wick, "ember", 14, .57) } ribbon(t, e, n, s, r) { let o = e.size, a = e.wick.x, l = e.wick.y, c = Lt.time * 3 + e.phase, h = r ? 1.2 : 2.7, u = 38; t.beginPath(); for (let d = 0; d <= u * 2; d++) { let f = d <= u ? d / u : 2 - d / u, m = Jt(Math.max(0, n - .35), 1.55 * n, f), g = (Math.sin(m * 6 - c * .85) * .31 + Math.cos(m * 12 - c) * .13 + s * (r ? .14 : .5)) * Math.sqrt(m), p = (d <= u ? 1 : -1) * (.012 + m * .083) * Math.sin(f * Ut); t.lineTo(a + (g + p) * o, l - o * (h * m + (r ? .84 : 0))) } t.fillStyle = `rgba(250,233,226,${r ? .045 : Math.sin(n * Ut) ** .6 * .44})`, t.fill() } }; var Dn = birthday.audio, Dr = i => 440 * 2 ** ((i - 69) / 12), Dc = [[41, 48, 57, 60, 64, 69, 72, 76], [40, 48, 55, 60, 64, 74, 72, 67], [38, 45, 53, 57, 60, 65, 69, 72], [34, 41, 53, 57, 62, 69, 65, 60], [43, 50, 53, 58, 62, 62, 65, 69], [45, 52, 55, 60, 64, 72, 76, 79], [34, 41, 53, 57, 62, 77, 76, 72], [36, 43, 52, 55, 62, 67, 64, 62]], Za = class { constructor() { O(this, "context"); O(this, "music"); O(this, "effects"); O(this, "noise"); O(this, "track"); O(this, "custom", new Map); O(this, "nextBar", 0); O(this, "bar", 0); O(this, "muted", !1) } listen() { let t = e => { e instanceof PointerEvent && e.type === "pointerdown" && e.pointerType !== "mouse" || (removeEventListener("pointerdown", t, !0), removeEventListener("pointerup", t, !0), removeEventListener("keydown", t, !0), this.start()) }; addEventListener("pointerdown", t, !0), addEventListener("pointerup", t, !0), addEventListener("keydown", t, !0), addEventListener("keydown", e => { if (e.key.toLowerCase() !== "m" || e.repeat) return; this.muted = !this.muted; let n = this.context; n && (this.music.gain.cancelScheduledValues(n.currentTime), this.music.gain.setTargetAtTime(this.muted ? 0 : Dn.musicVolume, n.currentTime, .08), this.effects.gain.setTargetAtTime(this.muted ? 0 : Dn.effectsVolume, n.currentTime, .08), this.track && (this.track.muted = this.muted), this.custom.forEach(s => s.muted = this.muted)) }), document.addEventListener("visibilitychange", () => { this.context && (document.hidden ? (this.context.suspend(), this.track?.pause()) : (this.context.resume(), this.track && this.playFile(this.track))) }) } playFile(t) { t.play().catch(e => { if (e.name === "AbortError") return; let n = t.getAttribute("src"); Is(n?.startsWith("data:") ? "Cannot play the embedded audio. Check the format in birthday.config.js." : `Audio could not play: ${n}`) }) } start() { if (!window.AudioContext) { Is("This browser cannot play the film's spatial audio."); return } let t = this.context = new AudioContext; t.resume(); let e = t.createDynamicsCompressor(); e.threshold.value = -16, e.connect(t.destination); let n = t.createConvolver(), s = Re(490), r = t.createBuffer(2, t.sampleRate * 3, t.sampleRate); for (let l = 0; l < 2; l++) { let c = r.getChannelData(l); for (let h = 0; h < c.length; h++)c[h] = (s() * 2 - 1) * (1 - h / c.length) ** 3 } n.buffer = r; let o = t.createGain(); o.gain.value = .53, n.connect(o).connect(e), this.music = t.createGain(), this.effects = t.createGain(); for (let l of [this.music, this.effects]) l.connect(e), l.connect(n); this.music.gain.setValueAtTime(0, t.currentTime), this.music.gain.linearRampToValueAtTime(Dn.musicVolume, t.currentTime + 2.6), this.effects.gain.value = Dn.effectsVolume, this.noise = t.createBuffer(1, t.sampleRate * 2, t.sampleRate); let a = this.noise.getChannelData(0); for (let l = 0; l < a.length; l++)a[l] = s() * 2 - 1; Dn.music ? (this.track = new Audio(Dn.music), this.track.loop = !0, this.track.volume = oe(Dn.musicVolume), this.playFile(this.track)) : (this.nextBar = t.currentTime + .1, this.scheduleBar(), window.setInterval(() => this.scheduleBar(), 650)) } tone(t, e, n, s, r, o, a = 1) { let l = this.context, c = l.createOscillator(), h = l.createGain(); c.frequency.setValueAtTime(t, e), c.frequency.exponentialRampToValueAtTime(t * a, e + n), h.gain.setValueAtTime(0, e), h.gain.linearRampToValueAtTime(s, e + r), h.gain.exponentialRampToValueAtTime(1e-5, e + n), c.connect(h).connect(o), c.start(e), c.stop(e + n) } scheduleBar() { let t = this.context.currentTime; if (this.nextBar > t + 1.2) return; let e = Math.max(this.nextBar, t), n = Dc[this.bar++ % Dc.length], s = .88; this.nextBar = e + 6 * s; for (let r of [0, 2, 3, 4]) this.tone(Dr(n[r]), e, 10, r === 0 ? .17 : .052, 1.35, this.music, 1.002);[0, 1, 2, 3, 4, 3, 2, 1, 3, 4].forEach((r, o) => { let a = Dr(n[r]), l = e + s * (o * .5 + (o % 2 ? .032 : 0)); this.tone(a, l, 4.1, .122, .018, this.music), this.tone(a * 2.003, l, 2.1, .035, .008, this.music) }), [.07, 2.52, 4.04].forEach((r, o) => { let a = Dr(n[o + 5]); this.tone(a, e + s * r, 5.9, .095, .023, this.music), this.tone(a * 3.005, e + s * r, 1.6, .012, .009, this.music) }) } rustle(t, e, n, s, r) { let o = this.context, a = o.createBufferSource(); a.buffer = this.noise; let l = o.createBiquadFilter(); l.type = "bandpass", l.Q.value = .7, l.frequency.setValueAtTime(n, t), l.frequency.exponentialRampToValueAtTime(s, t + e); let c = o.createGain(); c.gain.setValueAtTime(0, t), c.gain.linearRampToValueAtTime(r, t + e * .23), c.gain.exponentialRampToValueAtTime(1e-4, t + e), a.connect(l).connect(c).connect(this.effects), a.start(t, Math.random() * .4, e) } play(t) { if (!this.context) return; let e = Dn.effects[t]; if (e) { let r = this.custom.get(t) ?? new Audio(e); this.custom.set(t, r), r.currentTime = 0, r.muted = this.muted, r.volume = oe(Dn.effectsVolume), this.playFile(r); return } let n = this.context.currentTime, s = (r, o, a = .082) => { r.forEach((l, c) => this.tone(Dr(l), n + c * o, 2.45, a, .009, this.effects)) }; switch (t) { case "flight": this.rustle(n, 1.5, 300, 1800, .11), s([72, 76, 81], .24); break; case "ignite": this.rustle(n, .34, 2e3, 300, .26), s([84, 91], .1); break; case "blow": this.rustle(n, 1.04, 1120, 290, .72), this.rustle(n, .44, 3400, 800, .16); break; case "knife": this.rustle(n, .88, 240, 2700, .2), s([88, 96], .035, .045); break; case "cut": this.rustle(n, .51, 1900, 240, .45), this.tone(330, n + .12, .33, .16, .012, this.effects, .3); break; case "plate": s([81, 88, 100], .025); break; case "bite": this.tone(460, n, .19, .24, .015, this.effects, .29); for (let r = 0; r < 6; r++)this.rustle(n + Math.random() * .11, .065, 3400, 730, .16); break; case "cloth": this.rustle(n, 1.3, 370, 1350, .22); break; case "seal": this.tone(250, n, .28, .35, .009, this.effects, .28), s([76, 81, 88], .09); break; case "paper": for (let r = 0; r < 7; r++)this.rustle(n + r * .09, .43, 2300, 620 + r * 100, .106); break; case "bloom": s([65, 69, 72, 76, 81, 84, 88, 91], .25); break; case "reveal": s([91, 88, 84, 81, 76, 72, 65], .24); break } } }, xe = new Za;/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sh = 0, Ul = 1, rh = 2; var Nl = 1, Lo = 2, Tn = 3, kn = 0, Ze = 1, ke = 2, Yn = 0, Si = 1, Fl = 2, Ol = 3, Bl = 4, oh = 5, ai = 100, ah = 101, lh = 102, ch = 103, hh = 104, uh = 200, dh = 201, fh = 202, ph = 203, no = 204, io = 205, mh = 206, gh = 207, _h = 208, xh = 209, yh = 210, vh = 211, bh = 212, Mh = 213, Sh = 214, Do = 0, Uo = 1, No = 2, wi = 3, Fo = 4, Oo = 5, Bo = 6, zo = 7, ko = 0, wh = 1, Th = 2, Zn = 0, Eh = 1, Ah = 2, Ch = 3, Vo = 4, Rh = 5, Ih = 6, Ph = 7; var zl = 300, Li = 301, Di = 302, ps = 303, Ho = 304, gr = 306, es = 1e3, ri = 1001, so = 1002, un = 1003, Lh = 1004; var _r = 1005; var yn = 1006, Go = 1007; var fi = 1008; var bn = 1009, kl = 1010, Vl = 1011, ms = 1012, Wo = 1013, pi = 1014, En = 1015, gs = 1016, Xo = 1017, qo = 1018, _s = 1020, Hl = 35902, Gl = 35899, Wl = 1021, Xl = 1022, fn = 1023, ns = 1026, xs = 1027, ql = 1028, Yo = 1029, Yl = 1030, Zo = 1031; var $o = 1033, xr = 33776, yr = 33777, vr = 33778, br = 33779, Jo = 35840, Ko = 35841, Qo = 35842, jo = 35843, ta = 36196, ea = 37492, na = 37496, ia = 37808, sa = 37809, ra = 37810, oa = 37811, aa = 37812, la = 37813, ca = 37814, ha = 37815, ua = 37816, da = 37817, fa = 37818, pa = 37819, ma = 37820, ga = 37821, _a = 36492, xa = 36494, ya = 36495, va = 36283, ba = 36284, Ma = 36285, Sa = 36286; var ks = 2300, ro = 2301, eo = 2302, Sl = 2400, wl = 2401, Tl = 2402; var Dh = 3200, Uh = 3201; var wa = 0, Nh = 1, $n = "", Ye = "srgb", Ti = "srgb-linear", Vs = "linear", ce = "srgb"; var Mi = 7680; var El = 519, Fh = 512, Oh = 513, Bh = 514, Zl = 515, zh = 516, kh = 517, Vh = 518, Hh = 519, Al = 35044; var $l = "300 es", _n = 2e3, Hs = 2001; var Vn = class { addEventListener(t, e) { this._listeners === void 0 && (this._listeners = {}); let n = this._listeners; n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e) } hasEventListener(t, e) { let n = this._listeners; return n === void 0 ? !1 : n[t] !== void 0 && n[t].indexOf(e) !== -1 } removeEventListener(t, e) { let n = this._listeners; if (n === void 0) return; let s = n[t]; if (s !== void 0) { let r = s.indexOf(e); r !== -1 && s.splice(r, 1) } } dispatchEvent(t) { let e = this._listeners; if (e === void 0) return; let n = e[t.type]; if (n !== void 0) { t.target = this; let s = n.slice(0); for (let r = 0, o = s.length; r < o; r++)s[r].call(this, t); t.target = null } } }, Ve = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"]; var $a = Math.PI / 180, oo = 180 / Math.PI; function ys() { let i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0; return (Ve[i & 255] + Ve[i >> 8 & 255] + Ve[i >> 16 & 255] + Ve[i >> 24 & 255] + "-" + Ve[t & 255] + Ve[t >> 8 & 255] + "-" + Ve[t >> 16 & 15 | 64] + Ve[t >> 24 & 255] + "-" + Ve[e & 63 | 128] + Ve[e >> 8 & 255] + "-" + Ve[e >> 16 & 255] + Ve[e >> 24 & 255] + Ve[n & 255] + Ve[n >> 8 & 255] + Ve[n >> 16 & 255] + Ve[n >> 24 & 255]).toLowerCase() } function $t(i, t, e) { return Math.max(t, Math.min(e, i)) } function sd(i, t) { return (i % t + t) % t } function Ja(i, t, e) { return (1 - e) * i + e * t } function Ps(i, t) { switch (t.constructor) { case Float32Array: return i; case Uint32Array: return i / 4294967295; case Uint16Array: return i / 65535; case Uint8Array: return i / 255; case Int32Array: return Math.max(i / 2147483647, -1); case Int16Array: return Math.max(i / 32767, -1); case Int8Array: return Math.max(i / 127, -1); default: throw new Error("Invalid component type.") } } function je(i, t) { switch (t.constructor) { case Float32Array: return i; case Uint32Array: return Math.round(i * 4294967295); case Uint16Array: return Math.round(i * 65535); case Uint8Array: return Math.round(i * 255); case Int32Array: return Math.round(i * 2147483647); case Int16Array: return Math.round(i * 32767); case Int8Array: return Math.round(i * 127); default: throw new Error("Invalid component type.") } } var ct = class i { constructor(t = 0, e = 0) { i.prototype.isVector2 = !0, this.x = t, this.y = e } get width() { return this.x } set width(t) { this.x = t } get height() { return this.y } set height(t) { this.y = t } set(t, e) { return this.x = t, this.y = e, this } setScalar(t) { return this.x = t, this.y = t, this } setX(t) { return this.x = t, this } setY(t) { return this.y = t, this } setComponent(t, e) { switch (t) { case 0: this.x = e; break; case 1: this.y = e; break; default: throw new Error("index is out of range: " + t) }return this } getComponent(t) { switch (t) { case 0: return this.x; case 1: return this.y; default: throw new Error("index is out of range: " + t) } } clone() { return new this.constructor(this.x, this.y) } copy(t) { return this.x = t.x, this.y = t.y, this } add(t) { return this.x += t.x, this.y += t.y, this } addScalar(t) { return this.x += t, this.y += t, this } addVectors(t, e) { return this.x = t.x + e.x, this.y = t.y + e.y, this } addScaledVector(t, e) { return this.x += t.x * e, this.y += t.y * e, this } sub(t) { return this.x -= t.x, this.y -= t.y, this } subScalar(t) { return this.x -= t, this.y -= t, this } subVectors(t, e) { return this.x = t.x - e.x, this.y = t.y - e.y, this } multiply(t) { return this.x *= t.x, this.y *= t.y, this } multiplyScalar(t) { return this.x *= t, this.y *= t, this } divide(t) { return this.x /= t.x, this.y /= t.y, this } divideScalar(t) { return this.multiplyScalar(1 / t) } applyMatrix3(t) { let e = this.x, n = this.y, s = t.elements; return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this } min(t) { return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this } max(t) { return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this } clamp(t, e) { return this.x = $t(this.x, t.x, e.x), this.y = $t(this.y, t.y, e.y), this } clampScalar(t, e) { return this.x = $t(this.x, t, e), this.y = $t(this.y, t, e), this } clampLength(t, e) { let n = this.length(); return this.divideScalar(n || 1).multiplyScalar($t(n, t, e)) } floor() { return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this } ceil() { return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this } round() { return this.x = Math.round(this.x), this.y = Math.round(this.y), this } roundToZero() { return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this } negate() { return this.x = -this.x, this.y = -this.y, this } dot(t) { return this.x * t.x + this.y * t.y } cross(t) { return this.x * t.y - this.y * t.x } lengthSq() { return this.x * this.x + this.y * this.y } length() { return Math.sqrt(this.x * this.x + this.y * this.y) } manhattanLength() { return Math.abs(this.x) + Math.abs(this.y) } normalize() { return this.divideScalar(this.length() || 1) } angle() { return Math.atan2(-this.y, -this.x) + Math.PI } angleTo(t) { let e = Math.sqrt(this.lengthSq() * t.lengthSq()); if (e === 0) return Math.PI / 2; let n = this.dot(t) / e; return Math.acos($t(n, -1, 1)) } distanceTo(t) { return Math.sqrt(this.distanceToSquared(t)) } distanceToSquared(t) { let e = this.x - t.x, n = this.y - t.y; return e * e + n * n } manhattanDistanceTo(t) { return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) } setLength(t) { return this.normalize().multiplyScalar(t) } lerp(t, e) { return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this } lerpVectors(t, e, n) { return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this } equals(t) { return t.x === this.x && t.y === this.y } fromArray(t, e = 0) { return this.x = t[e], this.y = t[e + 1], this } toArray(t = [], e = 0) { return t[e] = this.x, t[e + 1] = this.y, t } fromBufferAttribute(t, e) { return this.x = t.getX(e), this.y = t.getY(e), this } rotateAround(t, e) { let n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, o = this.y - t.y; return this.x = r * n - o * s + t.x, this.y = r * s + o * n + t.y, this } random() { return this.x = Math.random(), this.y = Math.random(), this } *[Symbol.iterator]() { yield this.x, yield this.y } }, Hn = class { constructor(t = 0, e = 0, n = 0, s = 1) { this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s } static slerpFlat(t, e, n, s, r, o, a) { let l = n[s + 0], c = n[s + 1], h = n[s + 2], u = n[s + 3], d = r[o + 0], f = r[o + 1], m = r[o + 2], _ = r[o + 3]; if (a === 0) { t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u; return } if (a === 1) { t[e + 0] = d, t[e + 1] = f, t[e + 2] = m, t[e + 3] = _; return } if (u !== _ || l !== d || c !== f || h !== m) { let g = 1 - a, p = l * d + c * f + h * m + u * _, w = p >= 0 ? 1 : -1, v = 1 - p * p; if (v > Number.EPSILON) { let A = Math.sqrt(v), E = Math.atan2(A, p * w); g = Math.sin(g * E) / A, a = Math.sin(a * E) / A } let y = a * w; if (l = l * g + d * y, c = c * g + f * y, h = h * g + m * y, u = u * g + _ * y, g === 1 - a) { let A = 1 / Math.sqrt(l * l + c * c + h * h + u * u); l *= A, c *= A, h *= A, u *= A } } t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u } static multiplyQuaternionsFlat(t, e, n, s, r, o) { let a = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], u = r[o], d = r[o + 1], f = r[o + 2], m = r[o + 3]; return t[e] = a * m + h * u + l * f - c * d, t[e + 1] = l * m + h * d + c * u - a * f, t[e + 2] = c * m + h * f + a * d - l * u, t[e + 3] = h * m - a * u - l * d - c * f, t } get x() { return this._x } set x(t) { this._x = t, this._onChangeCallback() } get y() { return this._y } set y(t) { this._y = t, this._onChangeCallback() } get z() { return this._z } set z(t) { this._z = t, this._onChangeCallback() } get w() { return this._w } set w(t) { this._w = t, this._onChangeCallback() } set(t, e, n, s) { return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this } clone() { return new this.constructor(this._x, this._y, this._z, this._w) } copy(t) { return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this } setFromEuler(t, e = !0) { let n = t._x, s = t._y, r = t._z, o = t._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(s / 2), u = a(r / 2), d = l(n / 2), f = l(s / 2), m = l(r / 2); switch (o) { case "XYZ": this._x = d * h * u + c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u - d * f * m; break; case "YXZ": this._x = d * h * u + c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u + d * f * m; break; case "ZXY": this._x = d * h * u - c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u - d * f * m; break; case "ZYX": this._x = d * h * u - c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u + d * f * m; break; case "YZX": this._x = d * h * u + c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u - d * f * m; break; case "XZY": this._x = d * h * u - c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u + d * f * m; break; default: console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o) }return e === !0 && this._onChangeCallback(), this } setFromAxisAngle(t, e) { let n = e / 2, s = Math.sin(n); return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this } setFromRotationMatrix(t) { let e = t.elements, n = e[0], s = e[4], r = e[8], o = e[1], a = e[5], l = e[9], c = e[2], h = e[6], u = e[10], d = n + a + u; if (d > 0) { let f = .5 / Math.sqrt(d + 1); this._w = .25 / f, this._x = (h - l) * f, this._y = (r - c) * f, this._z = (o - s) * f } else if (n > a && n > u) { let f = 2 * Math.sqrt(1 + n - a - u); this._w = (h - l) / f, this._x = .25 * f, this._y = (s + o) / f, this._z = (r + c) / f } else if (a > u) { let f = 2 * Math.sqrt(1 + a - n - u); this._w = (r - c) / f, this._x = (s + o) / f, this._y = .25 * f, this._z = (l + h) / f } else { let f = 2 * Math.sqrt(1 + u - n - a); this._w = (o - s) / f, this._x = (r + c) / f, this._y = (l + h) / f, this._z = .25 * f } return this._onChangeCallback(), this } setFromUnitVectors(t, e) { let n = t.dot(e) + 1; return n < 1e-8 ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize() } angleTo(t) { return 2 * Math.acos(Math.abs($t(this.dot(t), -1, 1))) } rotateTowards(t, e) { let n = this.angleTo(t); if (n === 0) return this; let s = Math.min(1, e / n); return this.slerp(t, s), this } identity() { return this.set(0, 0, 0, 1) } invert() { return this.conjugate() } conjugate() { return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this } dot(t) { return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w } lengthSq() { return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w } length() { return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w) } normalize() { let t = this.length(); return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this } multiply(t) { return this.multiplyQuaternions(this, t) } premultiply(t) { return this.multiplyQuaternions(t, this) } multiplyQuaternions(t, e) { let n = t._x, s = t._y, r = t._z, o = t._w, a = e._x, l = e._y, c = e._z, h = e._w; return this._x = n * h + o * a + s * c - r * l, this._y = s * h + o * l + r * a - n * c, this._z = r * h + o * c + n * l - s * a, this._w = o * h - n * a - s * l - r * c, this._onChangeCallback(), this } slerp(t, e) { if (e === 0) return this; if (e === 1) return this.copy(t); let n = this._x, s = this._y, r = this._z, o = this._w, a = o * t._w + n * t._x + s * t._y + r * t._z; if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1) return this._w = o, this._x = n, this._y = s, this._z = r, this; let l = 1 - a * a; if (l <= Number.EPSILON) { let f = 1 - e; return this._w = f * o + e * this._w, this._x = f * n + e * this._x, this._y = f * s + e * this._y, this._z = f * r + e * this._z, this.normalize(), this } let c = Math.sqrt(l), h = Math.atan2(c, a), u = Math.sin((1 - e) * h) / c, d = Math.sin(e * h) / c; return this._w = o * u + this._w * d, this._x = n * u + this._x * d, this._y = s * u + this._y * d, this._z = r * u + this._z * d, this._onChangeCallback(), this } slerpQuaternions(t, e, n) { return this.copy(t).slerp(e, n) } random() { let t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n); return this.set(s * Math.sin(t), s * Math.cos(t), r * Math.sin(e), r * Math.cos(e)) } equals(t) { return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w } fromArray(t, e = 0) { return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this } toArray(t = [], e = 0) { return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t } fromBufferAttribute(t, e) { return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this } toJSON() { return this.toArray() } _onChange(t) { return this._onChangeCallback = t, this } _onChangeCallback() { } *[Symbol.iterator]() { yield this._x, yield this._y, yield this._z, yield this._w } }, I = class i { constructor(t = 0, e = 0, n = 0) { i.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n } set(t, e, n) { return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this } setScalar(t) { return this.x = t, this.y = t, this.z = t, this } setX(t) { return this.x = t, this } setY(t) { return this.y = t, this } setZ(t) { return this.z = t, this } setComponent(t, e) { switch (t) { case 0: this.x = e; break; case 1: this.y = e; break; case 2: this.z = e; break; default: throw new Error("index is out of range: " + t) }return this } getComponent(t) { switch (t) { case 0: return this.x; case 1: return this.y; case 2: return this.z; default: throw new Error("index is out of range: " + t) } } clone() { return new this.constructor(this.x, this.y, this.z) } copy(t) { return this.x = t.x, this.y = t.y, this.z = t.z, this } add(t) { return this.x += t.x, this.y += t.y, this.z += t.z, this } addScalar(t) { return this.x += t, this.y += t, this.z += t, this } addVectors(t, e) { return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this } addScaledVector(t, e) { return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this } sub(t) { return this.x -= t.x, this.y -= t.y, this.z -= t.z, this } subScalar(t) { return this.x -= t, this.y -= t, this.z -= t, this } subVectors(t, e) { return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this } multiply(t) { return this.x *= t.x, this.y *= t.y, this.z *= t.z, this } multiplyScalar(t) { return this.x *= t, this.y *= t, this.z *= t, this } multiplyVectors(t, e) { return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this } applyEuler(t) { return this.applyQuaternion(Uc.setFromEuler(t)) } applyAxisAngle(t, e) { return this.applyQuaternion(Uc.setFromAxisAngle(t, e)) } applyMatrix3(t) { let e = this.x, n = this.y, s = this.z, r = t.elements; return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this } applyNormalMatrix(t) { return this.applyMatrix3(t).normalize() } applyMatrix4(t) { let e = this.x, n = this.y, s = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]); return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o, this } applyQuaternion(t) { let e = this.x, n = this.y, s = this.z, r = t.x, o = t.y, a = t.z, l = t.w, c = 2 * (o * s - a * n), h = 2 * (a * e - r * s), u = 2 * (r * n - o * e); return this.x = e + l * c + o * u - a * h, this.y = n + l * h + a * c - r * u, this.z = s + l * u + r * h - o * c, this } project(t) { return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix) } unproject(t) { return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld) } transformDirection(t) { let e = this.x, n = this.y, s = this.z, r = t.elements; return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize() } divide(t) { return this.x /= t.x, this.y /= t.y, this.z /= t.z, this } divideScalar(t) { return this.multiplyScalar(1 / t) } min(t) { return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this } max(t) { return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this } clamp(t, e) { return this.x = $t(this.x, t.x, e.x), this.y = $t(this.y, t.y, e.y), this.z = $t(this.z, t.z, e.z), this } clampScalar(t, e) { return this.x = $t(this.x, t, e), this.y = $t(this.y, t, e), this.z = $t(this.z, t, e), this } clampLength(t, e) { let n = this.length(); return this.divideScalar(n || 1).multiplyScalar($t(n, t, e)) } floor() { return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this } ceil() { return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this } round() { return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this } roundToZero() { return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this } negate() { return this.x = -this.x, this.y = -this.y, this.z = -this.z, this } dot(t) { return this.x * t.x + this.y * t.y + this.z * t.z } lengthSq() { return this.x * this.x + this.y * this.y + this.z * this.z } length() { return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z) } manhattanLength() { return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) } normalize() { return this.divideScalar(this.length() || 1) } setLength(t) { return this.normalize().multiplyScalar(t) } lerp(t, e) { return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this } lerpVectors(t, e, n) { return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this } cross(t) { return this.crossVectors(this, t) } crossVectors(t, e) { let n = t.x, s = t.y, r = t.z, o = e.x, a = e.y, l = e.z; return this.x = s * l - r * a, this.y = r * o - n * l, this.z = n * a - s * o, this } projectOnVector(t) { let e = t.lengthSq(); if (e === 0) return this.set(0, 0, 0); let n = t.dot(this) / e; return this.copy(t).multiplyScalar(n) } projectOnPlane(t) { return Ka.copy(this).projectOnVector(t), this.sub(Ka) } reflect(t) { return this.sub(Ka.copy(t).multiplyScalar(2 * this.dot(t))) } angleTo(t) { let e = Math.sqrt(this.lengthSq() * t.lengthSq()); if (e === 0) return Math.PI / 2; let n = this.dot(t) / e; return Math.acos($t(n, -1, 1)) } distanceTo(t) { return Math.sqrt(this.distanceToSquared(t)) } distanceToSquared(t) { let e = this.x - t.x, n = this.y - t.y, s = this.z - t.z; return e * e + n * n + s * s } manhattanDistanceTo(t) { return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z) } setFromSpherical(t) { return this.setFromSphericalCoords(t.radius, t.phi, t.theta) } setFromSphericalCoords(t, e, n) { let s = Math.sin(e) * t; return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this } setFromCylindrical(t) { return this.setFromCylindricalCoords(t.radius, t.theta, t.y) } setFromCylindricalCoords(t, e, n) { return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this } setFromMatrixPosition(t) { let e = t.elements; return this.x = e[12], this.y = e[13], this.z = e[14], this } setFromMatrixScale(t) { let e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length(); return this.x = e, this.y = n, this.z = s, this } setFromMatrixColumn(t, e) { return this.fromArray(t.elements, e * 4) } setFromMatrix3Column(t, e) { return this.fromArray(t.elements, e * 3) } setFromEuler(t) { return this.x = t._x, this.y = t._y, this.z = t._z, this } setFromColor(t) { return this.x = t.r, this.y = t.g, this.z = t.b, this } equals(t) { return t.x === this.x && t.y === this.y && t.z === this.z } fromArray(t, e = 0) { return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this } toArray(t = [], e = 0) { return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t } fromBufferAttribute(t, e) { return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this } random() { return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this } randomDirection() { let t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e); return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this } *[Symbol.iterator]() { yield this.x, yield this.y, yield this.z } }, Ka = new I, Uc = new Hn, Gt = class i { constructor(t, e, n, s, r, o, a, l, c) { i.prototype.isMatrix3 = !0, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, s, r, o, a, l, c) } set(t, e, n, s, r, o, a, l, c) { let h = this.elements; return h[0] = t, h[1] = s, h[2] = a, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this } identity() { return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this } copy(t) { let e = this.elements, n = t.elements; return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this } extractBasis(t, e, n) { return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this } setFromMatrix4(t) { let e = t.elements; return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this } multiply(t) { return this.multiplyMatrices(this, t) } premultiply(t) { return this.multiplyMatrices(t, this) } multiplyMatrices(t, e) { let n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], m = n[8], _ = s[0], g = s[3], p = s[6], w = s[1], v = s[4], y = s[7], A = s[2], E = s[5], C = s[8]; return r[0] = o * _ + a * w + l * A, r[3] = o * g + a * v + l * E, r[6] = o * p + a * y + l * C, r[1] = c * _ + h * w + u * A, r[4] = c * g + h * v + u * E, r[7] = c * p + h * y + u * C, r[2] = d * _ + f * w + m * A, r[5] = d * g + f * v + m * E, r[8] = d * p + f * y + m * C, this } multiplyScalar(t) { let e = this.elements; return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this } determinant() { let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8]; return e * o * h - e * a * c - n * r * h + n * a * l + s * r * c - s * o * l } invert() { let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = h * o - a * c, d = a * l - h * r, f = c * r - o * l, m = e * u + n * d + s * f; if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0); let _ = 1 / m; return t[0] = u * _, t[1] = (s * c - h * n) * _, t[2] = (a * n - s * o) * _, t[3] = d * _, t[4] = (h * e - s * l) * _, t[5] = (s * r - a * e) * _, t[6] = f * _, t[7] = (n * l - c * e) * _, t[8] = (o * e - n * r) * _, this } transpose() { let t, e = this.elements; return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this } getNormalMatrix(t) { return this.setFromMatrix4(t).invert().transpose() } transposeIntoArray(t) { let e = this.elements; return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this } setUvTransform(t, e, n, s, r, o, a) { let l = Math.cos(r), c = Math.sin(r); return this.set(n * l, n * c, -n * (l * o + c * a) + o + t, -s * c, s * l, -s * (-c * o + l * a) + a + e, 0, 0, 1), this } scale(t, e) { return this.premultiply(Qa.makeScale(t, e)), this } rotate(t) { return this.premultiply(Qa.makeRotation(-t)), this } translate(t, e) { return this.premultiply(Qa.makeTranslation(t, e)), this } makeTranslation(t, e) { return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this } makeRotation(t) { let e = Math.cos(t), n = Math.sin(t); return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this } makeScale(t, e) { return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this } equals(t) { let e = this.elements, n = t.elements; for (let s = 0; s < 9; s++)if (e[s] !== n[s]) return !1; return !0 } fromArray(t, e = 0) { for (let n = 0; n < 9; n++)this.elements[n] = t[n + e]; return this } toArray(t = [], e = 0) { let n = this.elements; return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t } clone() { return new this.constructor().fromArray(this.elements) } }, Qa = new Gt; function Jl(i) { for (let t = i.length - 1; t >= 0; --t)if (i[t] >= 65535) return !0; return !1 } function Gs(i) { return document.createElementNS("http://www.w3.org/1999/xhtml", i) } function Gh() { let i = Gs("canvas"); return i.style.display = "block", i } var Nc = {}; function is(i) { i in Nc || (Nc[i] = !0, console.warn(i)) } function Wh(i, t, e) { return new Promise(function (n, s) { function r() { switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) { case i.WAIT_FAILED: s(); break; case i.TIMEOUT_EXPIRED: setTimeout(r, e); break; default: n() } } setTimeout(r, e) }) } var Fc = new Gt().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322), Oc = new Gt().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715); function rd() { let i = { enabled: !0, workingColorSpace: Ti, spaces: {}, convert: function (s, r, o) { return this.enabled === !1 || r === o || !r || !o || (this.spaces[r].transfer === ce && (s.r = zn(s.r), s.g = zn(s.g), s.b = zn(s.b)), this.spaces[r].primaries !== this.spaces[o].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === ce && (s.r = ts(s.r), s.g = ts(s.g), s.b = ts(s.b))), s }, workingToColorSpace: function (s, r) { return this.convert(s, this.workingColorSpace, r) }, colorSpaceToWorking: function (s, r) { return this.convert(s, r, this.workingColorSpace) }, getPrimaries: function (s) { return this.spaces[s].primaries }, getTransfer: function (s) { return s === $n ? Vs : this.spaces[s].transfer }, getToneMappingMode: function (s) { return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard" }, getLuminanceCoefficients: function (s, r = this.workingColorSpace) { return s.fromArray(this.spaces[r].luminanceCoefficients) }, define: function (s) { Object.assign(this.spaces, s) }, _getMatrix: function (s, r, o) { return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ) }, _getDrawingBufferColorSpace: function (s) { return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace }, _getUnpackColorSpace: function (s = this.workingColorSpace) { return this.spaces[s].workingColorSpaceConfig.unpackColorSpace }, fromWorkingColorSpace: function (s, r) { return is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i.workingToColorSpace(s, r) }, toWorkingColorSpace: function (s, r) { return is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i.colorSpaceToWorking(s, r) } }, t = [.64, .33, .3, .6, .15, .06], e = [.2126, .7152, .0722], n = [.3127, .329]; return i.define({ [Ti]: { primaries: t, whitePoint: n, transfer: Vs, toXYZ: Fc, fromXYZ: Oc, luminanceCoefficients: e, workingColorSpaceConfig: { unpackColorSpace: Ye }, outputColorSpaceConfig: { drawingBufferColorSpace: Ye } }, [Ye]: { primaries: t, whitePoint: n, transfer: ce, toXYZ: Fc, fromXYZ: Oc, luminanceCoefficients: e, outputColorSpaceConfig: { drawingBufferColorSpace: Ye } } }), i } var ne = rd(); function zn(i) { return i < .04045 ? i * .0773993808 : Math.pow(i * .9478672986 + .0521327014, 2.4) } function ts(i) { return i < .0031308 ? i * 12.92 : 1.055 * Math.pow(i, .41666) - .055 } var Hi, ao = class { static getDataURL(t, e = "image/png") { if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src; let n; if (t instanceof HTMLCanvasElement) n = t; else { Hi === void 0 && (Hi = Gs("canvas")), Hi.width = t.width, Hi.height = t.height; let s = Hi.getContext("2d"); t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), n = Hi } return n.toDataURL(e) } static sRGBToLinear(t) { if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) { let e = Gs("canvas"); e.width = t.width, e.height = t.height; let n = e.getContext("2d"); n.drawImage(t, 0, 0, t.width, t.height); let s = n.getImageData(0, 0, t.width, t.height), r = s.data; for (let o = 0; o < r.length; o++)r[o] = zn(r[o] / 255) * 255; return n.putImageData(s, 0, 0), e } else if (t.data) { let e = t.data.slice(0); for (let n = 0; n < e.length; n++)e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(zn(e[n] / 255) * 255) : e[n] = zn(e[n]); return { data: e, width: t.width, height: t.height } } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t } }, od = 0, ss = class { constructor(t = null) { this.isSource = !0, Object.defineProperty(this, "id", { value: od++ }), this.uuid = ys(), this.data = t, this.dataReady = !0, this.version = 0 } getSize(t) { let e = this.data; return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : e instanceof VideoFrame ? t.set(e.displayHeight, e.displayWidth, 0) : e !== null ? t.set(e.width, e.height, e.depth || 0) : t.set(0, 0, 0), t } set needsUpdate(t) { t === !0 && this.version++ } toJSON(t) { let e = t === void 0 || typeof t == "string"; if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid]; let n = { uuid: this.uuid, url: "" }, s = this.data; if (s !== null) { let r; if (Array.isArray(s)) { r = []; for (let o = 0, a = s.length; o < a; o++)s[o].isDataTexture ? r.push(ja(s[o].image)) : r.push(ja(s[o])) } else r = ja(s); n.url = r } return e || (t.images[this.uuid] = n), n } }; function ja(i) { return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? ao.getDataURL(i) : i.data ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {}) } var ad = 0, tl = new I, Ge = class i extends Vn { constructor(t = i.DEFAULT_IMAGE, e = i.DEFAULT_MAPPING, n = ri, s = ri, r = yn, o = fi, a = fn, l = bn, c = i.DEFAULT_ANISOTROPY, h = $n) { super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: ad++ }), this.uuid = ys(), this.name = "", this.source = new ss(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new ct(0, 0), this.repeat = new ct(1, 1), this.center = new ct(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Gt, this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0 } get width() { return this.source.getSize(tl).x } get height() { return this.source.getSize(tl).y } get depth() { return this.source.getSize(tl).z } get image() { return this.source.data } set image(t = null) { this.source.data = t } updateMatrix() { this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y) } addUpdateRange(t, e) { this.updateRanges.push({ start: t, count: e }) } clearUpdateRanges() { this.updateRanges.length = 0 } clone() { return new this.constructor().copy(this) } copy(t) { return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this } setValues(t) { for (let e in t) { let n = t[e]; if (n === void 0) { console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`); continue } let s = this[e]; if (s === void 0) { console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`); continue } s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[e] = n } } toJSON(t) { let e = t === void 0 || typeof t == "string"; if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid]; let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment }; return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n } dispose() { this.dispatchEvent({ type: "dispose" }) } transformUv(t) { if (this.mapping !== zl) return t; if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) { case es: t.x = t.x - Math.floor(t.x); break; case ri: t.x = t.x < 0 ? 0 : 1; break; case so: Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x); break }if (t.y < 0 || t.y > 1) switch (this.wrapT) { case es: t.y = t.y - Math.floor(t.y); break; case ri: t.y = t.y < 0 ? 0 : 1; break; case so: Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y); break }return this.flipY && (t.y = 1 - t.y), t } set needsUpdate(t) { t === !0 && (this.version++, this.source.needsUpdate = !0) } set needsPMREMUpdate(t) { t === !0 && this.pmremVersion++ } }; Ge.DEFAULT_IMAGE = null; Ge.DEFAULT_MAPPING = zl; Ge.DEFAULT_ANISOTROPY = 1; var le = class i { constructor(t = 0, e = 0, n = 0, s = 1) { i.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s } get width() { return this.z } set width(t) { this.z = t } get height() { return this.w } set height(t) { this.w = t } set(t, e, n, s) { return this.x = t, this.y = e, this.z = n, this.w = s, this } setScalar(t) { return this.x = t, this.y = t, this.z = t, this.w = t, this } setX(t) { return this.x = t, this } setY(t) { return this.y = t, this } setZ(t) { return this.z = t, this } setW(t) { return this.w = t, this } setComponent(t, e) { switch (t) { case 0: this.x = e; break; case 1: this.y = e; break; case 2: this.z = e; break; case 3: this.w = e; break; default: throw new Error("index is out of range: " + t) }return this } getComponent(t) { switch (t) { case 0: return this.x; case 1: return this.y; case 2: return this.z; case 3: return this.w; default: throw new Error("index is out of range: " + t) } } clone() { return new this.constructor(this.x, this.y, this.z, this.w) } copy(t) { return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this } add(t) { return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this } addScalar(t) { return this.x += t, this.y += t, this.z += t, this.w += t, this } addVectors(t, e) { return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this } addScaledVector(t, e) { return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this } sub(t) { return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this } subScalar(t) { return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this } subVectors(t, e) { return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this } multiply(t) { return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this } multiplyScalar(t) { return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this } applyMatrix4(t) { let e = this.x, n = this.y, s = this.z, r = this.w, o = t.elements; return this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r, this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r, this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r, this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r, this } divide(t) { return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this } divideScalar(t) { return this.multiplyScalar(1 / t) } setAxisAngleFromQuaternion(t) { this.w = 2 * Math.acos(t.w); let e = Math.sqrt(1 - t.w * t.w); return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this } setAxisAngleFromRotationMatrix(t) { let e, n, s, r, l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], m = l[9], _ = l[2], g = l[6], p = l[10]; if (Math.abs(h - d) < .01 && Math.abs(u - _) < .01 && Math.abs(m - g) < .01) { if (Math.abs(h + d) < .1 && Math.abs(u + _) < .1 && Math.abs(m + g) < .1 && Math.abs(c + f + p - 3) < .1) return this.set(1, 0, 0, 0), this; e = Math.PI; let v = (c + 1) / 2, y = (f + 1) / 2, A = (p + 1) / 2, E = (h + d) / 4, C = (u + _) / 4, L = (m + g) / 4; return v > y && v > A ? v < .01 ? (n = 0, s = .707106781, r = .707106781) : (n = Math.sqrt(v), s = E / n, r = C / n) : y > A ? y < .01 ? (n = .707106781, s = 0, r = .707106781) : (s = Math.sqrt(y), n = E / s, r = L / s) : A < .01 ? (n = .707106781, s = .707106781, r = 0) : (r = Math.sqrt(A), n = C / r, s = L / r), this.set(n, s, r, e), this } let w = Math.sqrt((g - m) * (g - m) + (u - _) * (u - _) + (d - h) * (d - h)); return Math.abs(w) < .001 && (w = 1), this.x = (g - m) / w, this.y = (u - _) / w, this.z = (d - h) / w, this.w = Math.acos((c + f + p - 1) / 2), this } setFromMatrixPosition(t) { let e = t.elements; return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this } min(t) { return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this } max(t) { return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this } clamp(t, e) { return this.x = $t(this.x, t.x, e.x), this.y = $t(this.y, t.y, e.y), this.z = $t(this.z, t.z, e.z), this.w = $t(this.w, t.w, e.w), this } clampScalar(t, e) { return this.x = $t(this.x, t, e), this.y = $t(this.y, t, e), this.z = $t(this.z, t, e), this.w = $t(this.w, t, e), this } clampLength(t, e) { let n = this.length(); return this.divideScalar(n || 1).multiplyScalar($t(n, t, e)) } floor() { return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this } ceil() { return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this } round() { return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this } roundToZero() { return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this } negate() { return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this } dot(t) { return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w } lengthSq() { return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w } length() { return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w) } manhattanLength() { return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w) } normalize() { return this.divideScalar(this.length() || 1) } setLength(t) { return this.normalize().multiplyScalar(t) } lerp(t, e) { return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this } lerpVectors(t, e, n) { return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this } equals(t) { return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w } fromArray(t, e = 0) { return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this } toArray(t = [], e = 0) { return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t } fromBufferAttribute(t, e) { return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this } random() { return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this } *[Symbol.iterator]() { yield this.x, yield this.y, yield this.z, yield this.w } }, lo = class extends Vn { constructor(t = 1, e = 1, n = {}) { super(), n = Object.assign({ generateMipmaps: !1, internalFormat: null, minFilter: yn, depthBuffer: !0, stencilBuffer: !1, resolveDepthBuffer: !0, resolveStencilBuffer: !0, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: !1 }, n), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = n.depth, this.scissor = new le(0, 0, t, e), this.scissorTest = !1, this.viewport = new le(0, 0, t, e); let s = { width: t, height: e, depth: n.depth }, r = new Ge(s); this.textures = []; let o = n.count; for (let a = 0; a < o; a++)this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = !0, this.textures[a].renderTarget = this; this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview } _setTextureOptions(t = {}) { let e = { minFilter: yn, generateMipmaps: !1, flipY: !1, internalFormat: null }; t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR), t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format), t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace), t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat); for (let n = 0; n < this.textures.length; n++)this.textures[n].setValues(e) } get texture() { return this.textures[0] } set texture(t) { this.textures[0] = t } set depthTexture(t) { this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t } get depthTexture() { return this._depthTexture } setSize(t, e, n = 1) { if (this.width !== t || this.height !== e || this.depth !== n) { this.width = t, this.height = e, this.depth = n; for (let s = 0, r = this.textures.length; s < r; s++)this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = n, this.textures[s].isArrayTexture = this.textures[s].image.depth > 1; this.dispose() } this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e) } clone() { return new this.constructor().copy(this) } copy(t) { this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0; for (let e = 0, n = t.textures.length; e < n; e++) { this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = !0, this.textures[e].renderTarget = this; let s = Object.assign({}, t.textures[e].image); this.textures[e].source = new ss(s) } return this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this } dispose() { this.dispatchEvent({ type: "dispose" }) } }, wn = class extends lo { constructor(t = 1, e = 1, n = {}) { super(t, e, n), this.isWebGLRenderTarget = !0 } }, Ws = class extends Ge { constructor(t = null, e = 1, n = 1, s = 1) { super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = un, this.minFilter = un, this.wrapR = ri, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = new Set } addLayerUpdate(t) { this.layerUpdates.add(t) } clearLayerUpdates() { this.layerUpdates.clear() } }; var co = class extends Ge { constructor(t = null, e = 1, n = 1, s = 1) { super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = un, this.minFilter = un, this.wrapR = ri, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1 } }; var li = class { constructor(t = new I(1 / 0, 1 / 0, 1 / 0), e = new I(-1 / 0, -1 / 0, -1 / 0)) { this.isBox3 = !0, this.min = t, this.max = e } set(t, e) { return this.min.copy(t), this.max.copy(e), this } setFromArray(t) { this.makeEmpty(); for (let e = 0, n = t.length; e < n; e += 3)this.expandByPoint(pn.fromArray(t, e)); return this } setFromBufferAttribute(t) { this.makeEmpty(); for (let e = 0, n = t.count; e < n; e++)this.expandByPoint(pn.fromBufferAttribute(t, e)); return this } setFromPoints(t) { this.makeEmpty(); for (let e = 0, n = t.length; e < n; e++)this.expandByPoint(t[e]); return this } setFromCenterAndSize(t, e) { let n = pn.copy(e).multiplyScalar(.5); return this.min.copy(t).sub(n), this.max.copy(t).add(n), this } setFromObject(t, e = !1) { return this.makeEmpty(), this.expandByObject(t, e) } clone() { return new this.constructor().copy(this) } copy(t) { return this.min.copy(t.min), this.max.copy(t.max), this } makeEmpty() { return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this } isEmpty() { return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z } getCenter(t) { return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(.5) } getSize(t) { return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min) } expandByPoint(t) { return this.min.min(t), this.max.max(t), this } expandByVector(t) { return this.min.sub(t), this.max.add(t), this } expandByScalar(t) { return this.min.addScalar(-t), this.max.addScalar(t), this } expandByObject(t, e = !1) { t.updateWorldMatrix(!1, !1); let n = t.geometry; if (n !== void 0) { let r = n.getAttribute("position"); if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0) for (let o = 0, a = r.count; o < a; o++)t.isMesh === !0 ? t.getVertexPosition(o, pn) : pn.fromBufferAttribute(r, o), pn.applyMatrix4(t.matrixWorld), this.expandByPoint(pn); else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Ur.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Ur.copy(n.boundingBox)), Ur.applyMatrix4(t.matrixWorld), this.union(Ur) } let s = t.children; for (let r = 0, o = s.length; r < o; r++)this.expandByObject(s[r], e); return this } containsPoint(t) { return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z } containsBox(t) { return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z } getParameter(t, e) { return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z)) } intersectsBox(t) { return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z } intersectsSphere(t) { return this.clampPoint(t.center, pn), pn.distanceToSquared(t.center) <= t.radius * t.radius } intersectsPlane(t) { let e, n; return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant } intersectsTriangle(t) { if (this.isEmpty()) return !1; this.getCenter(Ls), Nr.subVectors(this.max, Ls), Gi.subVectors(t.a, Ls), Wi.subVectors(t.b, Ls), Xi.subVectors(t.c, Ls), Qn.subVectors(Wi, Gi), jn.subVectors(Xi, Wi), xi.subVectors(Gi, Xi); let e = [0, -Qn.z, Qn.y, 0, -jn.z, jn.y, 0, -xi.z, xi.y, Qn.z, 0, -Qn.x, jn.z, 0, -jn.x, xi.z, 0, -xi.x, -Qn.y, Qn.x, 0, -jn.y, jn.x, 0, -xi.y, xi.x, 0]; return !el(e, Gi, Wi, Xi, Nr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !el(e, Gi, Wi, Xi, Nr)) ? !1 : (Fr.crossVectors(Qn, jn), e = [Fr.x, Fr.y, Fr.z], el(e, Gi, Wi, Xi, Nr)) } clampPoint(t, e) { return e.copy(t).clamp(this.min, this.max) } distanceToPoint(t) { return this.clampPoint(t, pn).distanceTo(t) } getBoundingSphere(t) { return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(pn).length() * .5), t } intersect(t) { return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this } union(t) { return this.min.min(t.min), this.max.max(t.max), this } applyMatrix4(t) { return this.isEmpty() ? this : (Un[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Un[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Un[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Un[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Un[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Un[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Un[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Un[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Un), this) } translate(t) { return this.min.add(t), this.max.add(t), this } equals(t) { return t.min.equals(this.min) && t.max.equals(this.max) } toJSON() { return { min: this.min.toArray(), max: this.max.toArray() } } fromJSON(t) { return this.min.fromArray(t.min), this.max.fromArray(t.max), this } }, Un = [new I, new I, new I, new I, new I, new I, new I, new I], pn = new I, Ur = new li, Gi = new I, Wi = new I, Xi = new I, Qn = new I, jn = new I, xi = new I, Ls = new I, Nr = new I, Fr = new I, yi = new I; function el(i, t, e, n, s) { for (let r = 0, o = i.length - 3; r <= o; r += 3) { yi.fromArray(i, r); let a = s.x * Math.abs(yi.x) + s.y * Math.abs(yi.y) + s.z * Math.abs(yi.z), l = t.dot(yi), c = e.dot(yi), h = n.dot(yi); if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a) return !1 } return !0 } var ld = new li, Ds = new I, nl = new I, rs = class { constructor(t = new I, e = -1) { this.isSphere = !0, this.center = t, this.radius = e } set(t, e) { return this.center.copy(t), this.radius = e, this } setFromPoints(t, e) { let n = this.center; e !== void 0 ? n.copy(e) : ld.setFromPoints(t).getCenter(n); let s = 0; for (let r = 0, o = t.length; r < o; r++)s = Math.max(s, n.distanceToSquared(t[r])); return this.radius = Math.sqrt(s), this } copy(t) { return this.center.copy(t.center), this.radius = t.radius, this } isEmpty() { return this.radius < 0 } makeEmpty() { return this.center.set(0, 0, 0), this.radius = -1, this } containsPoint(t) { return t.distanceToSquared(this.center) <= this.radius * this.radius } distanceToPoint(t) { return t.distanceTo(this.center) - this.radius } intersectsSphere(t) { let e = this.radius + t.radius; return t.center.distanceToSquared(this.center) <= e * e } intersectsBox(t) { return t.intersectsSphere(this) } intersectsPlane(t) { return Math.abs(t.distanceToPoint(this.center)) <= this.radius } clampPoint(t, e) { let n = this.center.distanceToSquared(t); return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e } getBoundingBox(t) { return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t) } applyMatrix4(t) { return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this } translate(t) { return this.center.add(t), this } expandByPoint(t) { if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this; Ds.subVectors(t, this.center); let e = Ds.lengthSq(); if (e > this.radius * this.radius) { let n = Math.sqrt(e), s = (n - this.radius) * .5; this.center.addScaledVector(Ds, s / n), this.radius += s } return this } union(t) { return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (nl.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Ds.copy(t.center).add(nl)), this.expandByPoint(Ds.copy(t.center).sub(nl))), this) } equals(t) { return t.center.equals(this.center) && t.radius === this.radius } clone() { return new this.constructor().copy(this) } toJSON() { return { radius: this.radius, center: this.center.toArray() } } fromJSON(t) { return this.radius = t.radius, this.center.fromArray(t.center), this } }, Nn = new I, il = new I, Or = new I, ti = new I, sl = new I, Br = new I, rl = new I, ho = class { constructor(t = new I, e = new I(0, 0, -1)) { this.origin = t, this.direction = e } set(t, e) { return this.origin.copy(t), this.direction.copy(e), this } copy(t) { return this.origin.copy(t.origin), this.direction.copy(t.direction), this } at(t, e) { return e.copy(this.origin).addScaledVector(this.direction, t) } lookAt(t) { return this.direction.copy(t).sub(this.origin).normalize(), this } recast(t) { return this.origin.copy(this.at(t, Nn)), this } closestPointToPoint(t, e) { e.subVectors(t, this.origin); let n = e.dot(this.direction); return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n) } distanceToPoint(t) { return Math.sqrt(this.distanceSqToPoint(t)) } distanceSqToPoint(t) { let e = Nn.subVectors(t, this.origin).dot(this.direction); return e < 0 ? this.origin.distanceToSquared(t) : (Nn.copy(this.origin).addScaledVector(this.direction, e), Nn.distanceToSquared(t)) } distanceSqToSegment(t, e, n, s) { il.copy(t).add(e).multiplyScalar(.5), Or.copy(e).sub(t).normalize(), ti.copy(this.origin).sub(il); let r = t.distanceTo(e) * .5, o = -this.direction.dot(Or), a = ti.dot(this.direction), l = -ti.dot(Or), c = ti.lengthSq(), h = Math.abs(1 - o * o), u, d, f, m; if (h > 0) if (u = o * l - a, d = o * a - l, m = r * h, u >= 0) if (d >= -m) if (d <= m) { let _ = 1 / h; u *= _, d *= _, f = u * (u + o * d + 2 * a) + d * (o * u + d + 2 * l) + c } else d = r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c; else d = -r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c; else d <= -m ? (u = Math.max(0, -(-o * r + a)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c) : d <= m ? (u = 0, d = Math.min(Math.max(-r, -l), r), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(o * r + a)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c); else d = o > 0 ? -r : r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c; return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(il).addScaledVector(Or, d), f } intersectSphere(t, e) { Nn.subVectors(t.center, this.origin); let n = Nn.dot(this.direction), s = Nn.dot(Nn) - n * n, r = t.radius * t.radius; if (s > r) return null; let o = Math.sqrt(r - s), a = n - o, l = n + o; return l < 0 ? null : a < 0 ? this.at(l, e) : this.at(a, e) } intersectsSphere(t) { return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius } distanceToPlane(t) { let e = t.normal.dot(this.direction); if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null; let n = -(this.origin.dot(t.normal) + t.constant) / e; return n >= 0 ? n : null } intersectPlane(t, e) { let n = this.distanceToPlane(t); return n === null ? null : this.at(n, e) } intersectsPlane(t) { let e = t.distanceToPoint(this.origin); return e === 0 || t.normal.dot(this.direction) * e < 0 } intersectBox(t, e) { let n, s, r, o, a, l, c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin; return c >= 0 ? (n = (t.min.x - d.x) * c, s = (t.max.x - d.x) * c) : (n = (t.max.x - d.x) * c, s = (t.min.x - d.x) * c), h >= 0 ? (r = (t.min.y - d.y) * h, o = (t.max.y - d.y) * h) : (r = (t.max.y - d.y) * h, o = (t.min.y - d.y) * h), n > o || r > s || ((r > n || isNaN(n)) && (n = r), (o < s || isNaN(s)) && (s = o), u >= 0 ? (a = (t.min.z - d.z) * u, l = (t.max.z - d.z) * u) : (a = (t.max.z - d.z) * u, l = (t.min.z - d.z) * u), n > l || a > s) || ((a > n || n !== n) && (n = a), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, e) } intersectsBox(t) { return this.intersectBox(t, Nn) !== null } intersectTriangle(t, e, n, s, r) { sl.subVectors(e, t), Br.subVectors(n, t), rl.crossVectors(sl, Br); let o = this.direction.dot(rl), a; if (o > 0) { if (s) return null; a = 1 } else if (o < 0) a = -1, o = -o; else return null; ti.subVectors(this.origin, t); let l = a * this.direction.dot(Br.crossVectors(ti, Br)); if (l < 0) return null; let c = a * this.direction.dot(sl.cross(ti)); if (c < 0 || l + c > o) return null; let h = -a * ti.dot(rl); return h < 0 ? null : this.at(h / o, r) } applyMatrix4(t) { return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this } equals(t) { return t.origin.equals(this.origin) && t.direction.equals(this.direction) } clone() { return new this.constructor().copy(this) } }, we = class i { constructor(t, e, n, s, r, o, a, l, c, h, u, d, f, m, _, g) { i.prototype.isMatrix4 = !0, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, s, r, o, a, l, c, h, u, d, f, m, _, g) } set(t, e, n, s, r, o, a, l, c, h, u, d, f, m, _, g) { let p = this.elements; return p[0] = t, p[4] = e, p[8] = n, p[12] = s, p[1] = r, p[5] = o, p[9] = a, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = d, p[3] = f, p[7] = m, p[11] = _, p[15] = g, this } identity() { return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this } clone() { return new i().fromArray(this.elements) } copy(t) { let e = this.elements, n = t.elements; return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this } copyPosition(t) { let e = this.elements, n = t.elements; return e[12] = n[12], e[13] = n[13], e[14] = n[14], this } setFromMatrix3(t) { let e = t.elements; return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this } extractBasis(t, e, n) { return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this } makeBasis(t, e, n) { return this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this } extractRotation(t) { let e = this.elements, n = t.elements, s = 1 / qi.setFromMatrixColumn(t, 0).length(), r = 1 / qi.setFromMatrixColumn(t, 1).length(), o = 1 / qi.setFromMatrixColumn(t, 2).length(); return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this } makeRotationFromEuler(t) { let e = this.elements, n = t.x, s = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), u = Math.sin(r); if (t.order === "XYZ") { let d = o * h, f = o * u, m = a * h, _ = a * u; e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = f + m * c, e[5] = d - _ * c, e[9] = -a * l, e[2] = _ - d * c, e[6] = m + f * c, e[10] = o * l } else if (t.order === "YXZ") { let d = l * h, f = l * u, m = c * h, _ = c * u; e[0] = d + _ * a, e[4] = m * a - f, e[8] = o * c, e[1] = o * u, e[5] = o * h, e[9] = -a, e[2] = f * a - m, e[6] = _ + d * a, e[10] = o * l } else if (t.order === "ZXY") { let d = l * h, f = l * u, m = c * h, _ = c * u; e[0] = d - _ * a, e[4] = -o * u, e[8] = m + f * a, e[1] = f + m * a, e[5] = o * h, e[9] = _ - d * a, e[2] = -o * c, e[6] = a, e[10] = o * l } else if (t.order === "ZYX") { let d = o * h, f = o * u, m = a * h, _ = a * u; e[0] = l * h, e[4] = m * c - f, e[8] = d * c + _, e[1] = l * u, e[5] = _ * c + d, e[9] = f * c - m, e[2] = -c, e[6] = a * l, e[10] = o * l } else if (t.order === "YZX") { let d = o * l, f = o * c, m = a * l, _ = a * c; e[0] = l * h, e[4] = _ - d * u, e[8] = m * u + f, e[1] = u, e[5] = o * h, e[9] = -a * h, e[2] = -c * h, e[6] = f * u + m, e[10] = d - _ * u } else if (t.order === "XZY") { let d = o * l, f = o * c, m = a * l, _ = a * c; e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + _, e[5] = o * h, e[9] = f * u - m, e[2] = m * u - f, e[6] = a * h, e[10] = _ * u + d } return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this } makeRotationFromQuaternion(t) { return this.compose(cd, t, hd) } lookAt(t, e, n) { let s = this.elements; return nn.subVectors(t, e), nn.lengthSq() === 0 && (nn.z = 1), nn.normalize(), ei.crossVectors(n, nn), ei.lengthSq() === 0 && (Math.abs(n.z) === 1 ? nn.x += 1e-4 : nn.z += 1e-4, nn.normalize(), ei.crossVectors(n, nn)), ei.normalize(), zr.crossVectors(nn, ei), s[0] = ei.x, s[4] = zr.x, s[8] = nn.x, s[1] = ei.y, s[5] = zr.y, s[9] = nn.y, s[2] = ei.z, s[6] = zr.z, s[10] = nn.z, this } multiply(t) { return this.multiplyMatrices(this, t) } premultiply(t) { return this.multiplyMatrices(t, this) } multiplyMatrices(t, e) { let n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], m = n[2], _ = n[6], g = n[10], p = n[14], w = n[3], v = n[7], y = n[11], A = n[15], E = s[0], C = s[4], L = s[8], M = s[12], S = s[1], P = s[5], B = s[9], k = s[13], X = s[2], q = s[6], G = s[10], nt = s[14], W = s[3], dt = s[7], xt = s[11], Mt = s[15]; return r[0] = o * E + a * S + l * X + c * W, r[4] = o * C + a * P + l * q + c * dt, r[8] = o * L + a * B + l * G + c * xt, r[12] = o * M + a * k + l * nt + c * Mt, r[1] = h * E + u * S + d * X + f * W, r[5] = h * C + u * P + d * q + f * dt, r[9] = h * L + u * B + d * G + f * xt, r[13] = h * M + u * k + d * nt + f * Mt, r[2] = m * E + _ * S + g * X + p * W, r[6] = m * C + _ * P + g * q + p * dt, r[10] = m * L + _ * B + g * G + p * xt, r[14] = m * M + _ * k + g * nt + p * Mt, r[3] = w * E + v * S + y * X + A * W, r[7] = w * C + v * P + y * q + A * dt, r[11] = w * L + v * B + y * G + A * xt, r[15] = w * M + v * k + y * nt + A * Mt, this } multiplyScalar(t) { let e = this.elements; return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this } determinant() { let t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], o = t[1], a = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], f = t[14], m = t[3], _ = t[7], g = t[11], p = t[15]; return m * (+r * l * u - s * c * u - r * a * d + n * c * d + s * a * f - n * l * f) + _ * (+e * l * f - e * c * d + r * o * d - s * o * f + s * c * h - r * l * h) + g * (+e * c * u - e * a * f - r * o * u + n * o * f + r * a * h - n * c * h) + p * (-s * a * h - e * l * u + e * a * d + s * o * u - n * o * d + n * l * h) } transpose() { let t = this.elements, e; return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this } setPosition(t, e, n) { let s = this.elements; return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this } invert() { let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], f = t[11], m = t[12], _ = t[13], g = t[14], p = t[15], w = u * g * c - _ * d * c + _ * l * f - a * g * f - u * l * p + a * d * p, v = m * d * c - h * g * c - m * l * f + o * g * f + h * l * p - o * d * p, y = h * _ * c - m * u * c + m * a * f - o * _ * f - h * a * p + o * u * p, A = m * u * l - h * _ * l - m * a * d + o * _ * d + h * a * g - o * u * g, E = e * w + n * v + s * y + r * A; if (E === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0); let C = 1 / E; return t[0] = w * C, t[1] = (_ * d * r - u * g * r - _ * s * f + n * g * f + u * s * p - n * d * p) * C, t[2] = (a * g * r - _ * l * r + _ * s * c - n * g * c - a * s * p + n * l * p) * C, t[3] = (u * l * r - a * d * r - u * s * c + n * d * c + a * s * f - n * l * f) * C, t[4] = v * C, t[5] = (h * g * r - m * d * r + m * s * f - e * g * f - h * s * p + e * d * p) * C, t[6] = (m * l * r - o * g * r - m * s * c + e * g * c + o * s * p - e * l * p) * C, t[7] = (o * d * r - h * l * r + h * s * c - e * d * c - o * s * f + e * l * f) * C, t[8] = y * C, t[9] = (m * u * r - h * _ * r - m * n * f + e * _ * f + h * n * p - e * u * p) * C, t[10] = (o * _ * r - m * a * r + m * n * c - e * _ * c - o * n * p + e * a * p) * C, t[11] = (h * a * r - o * u * r - h * n * c + e * u * c + o * n * f - e * a * f) * C, t[12] = A * C, t[13] = (h * _ * s - m * u * s + m * n * d - e * _ * d - h * n * g + e * u * g) * C, t[14] = (m * a * s - o * _ * s - m * n * l + e * _ * l + o * n * g - e * a * g) * C, t[15] = (o * u * s - h * a * s + h * n * l - e * u * l - o * n * d + e * a * d) * C, this } scale(t) { let e = this.elements, n = t.x, s = t.y, r = t.z; return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r, this } getMaxScaleOnAxis() { let t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10]; return Math.sqrt(Math.max(e, n, s)) } makeTranslation(t, e, n) { return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1), this } makeRotationX(t) { let e = Math.cos(t), n = Math.sin(t); return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this } makeRotationY(t) { let e = Math.cos(t), n = Math.sin(t); return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this } makeRotationZ(t) { let e = Math.cos(t), n = Math.sin(t); return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this } makeRotationAxis(t, e) { let n = Math.cos(e), s = Math.sin(e), r = 1 - n, o = t.x, a = t.y, l = t.z, c = r * o, h = r * a; return this.set(c * o + n, c * a - s * l, c * l + s * a, 0, c * a + s * l, h * a + n, h * l - s * o, 0, c * l - s * a, h * l + s * o, r * l * l + n, 0, 0, 0, 0, 1), this } makeScale(t, e, n) { return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this } makeShear(t, e, n, s, r, o) { return this.set(1, n, r, 0, t, 1, o, 0, e, s, 1, 0, 0, 0, 0, 1), this } compose(t, e, n) { let s = this.elements, r = e._x, o = e._y, a = e._z, l = e._w, c = r + r, h = o + o, u = a + a, d = r * c, f = r * h, m = r * u, _ = o * h, g = o * u, p = a * u, w = l * c, v = l * h, y = l * u, A = n.x, E = n.y, C = n.z; return s[0] = (1 - (_ + p)) * A, s[1] = (f + y) * A, s[2] = (m - v) * A, s[3] = 0, s[4] = (f - y) * E, s[5] = (1 - (d + p)) * E, s[6] = (g + w) * E, s[7] = 0, s[8] = (m + v) * C, s[9] = (g - w) * C, s[10] = (1 - (d + _)) * C, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this } decompose(t, e, n) { let s = this.elements, r = qi.set(s[0], s[1], s[2]).length(), o = qi.set(s[4], s[5], s[6]).length(), a = qi.set(s[8], s[9], s[10]).length(); this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], mn.copy(this); let c = 1 / r, h = 1 / o, u = 1 / a; return mn.elements[0] *= c, mn.elements[1] *= c, mn.elements[2] *= c, mn.elements[4] *= h, mn.elements[5] *= h, mn.elements[6] *= h, mn.elements[8] *= u, mn.elements[9] *= u, mn.elements[10] *= u, e.setFromRotationMatrix(mn), n.x = r, n.y = o, n.z = a, this } makePerspective(t, e, n, s, r, o, a = _n, l = !1) { let c = this.elements, h = 2 * r / (e - t), u = 2 * r / (n - s), d = (e + t) / (e - t), f = (n + s) / (n - s), m, _; if (l) m = r / (o - r), _ = o * r / (o - r); else if (a === _n) m = -(o + r) / (o - r), _ = -2 * o * r / (o - r); else if (a === Hs) m = -o / (o - r), _ = -o * r / (o - r); else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a); return c[0] = h, c[4] = 0, c[8] = d, c[12] = 0, c[1] = 0, c[5] = u, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = m, c[14] = _, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this } makeOrthographic(t, e, n, s, r, o, a = _n, l = !1) { let c = this.elements, h = 2 / (e - t), u = 2 / (n - s), d = -(e + t) / (e - t), f = -(n + s) / (n - s), m, _; if (l) m = 1 / (o - r), _ = o / (o - r); else if (a === _n) m = -2 / (o - r), _ = -(o + r) / (o - r); else if (a === Hs) m = -1 / (o - r), _ = -r / (o - r); else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a); return c[0] = h, c[4] = 0, c[8] = 0, c[12] = d, c[1] = 0, c[5] = u, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = m, c[14] = _, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this } equals(t) { let e = this.elements, n = t.elements; for (let s = 0; s < 16; s++)if (e[s] !== n[s]) return !1; return !0 } fromArray(t, e = 0) { for (let n = 0; n < 16; n++)this.elements[n] = t[n + e]; return this } toArray(t = [], e = 0) { let n = this.elements; return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t } }, qi = new I, mn = new we, cd = new I(0, 0, 0), hd = new I(1, 1, 1), ei = new I, zr = new I, nn = new I, Bc = new we, zc = new Hn, dn = class i { constructor(t = 0, e = 0, n = 0, s = i.DEFAULT_ORDER) { this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = s } get x() { return this._x } set x(t) { this._x = t, this._onChangeCallback() } get y() { return this._y } set y(t) { this._y = t, this._onChangeCallback() } get z() { return this._z } set z(t) { this._z = t, this._onChangeCallback() } get order() { return this._order } set order(t) { this._order = t, this._onChangeCallback() } set(t, e, n, s = this._order) { return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this } clone() { return new this.constructor(this._x, this._y, this._z, this._order) } copy(t) { return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this } setFromRotationMatrix(t, e = this._order, n = !0) { let s = t.elements, r = s[0], o = s[4], a = s[8], l = s[1], c = s[5], h = s[9], u = s[2], d = s[6], f = s[10]; switch (e) { case "XYZ": this._y = Math.asin($t(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(d, c), this._z = 0); break; case "YXZ": this._x = Math.asin(-$t(h, -1, 1)), Math.abs(h) < .9999999 ? (this._y = Math.atan2(a, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0); break; case "ZXY": this._x = Math.asin($t(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, r)); break; case "ZYX": this._y = Math.asin(-$t(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-o, c)); break; case "YZX": this._z = Math.asin($t(l, -1, 1)), Math.abs(l) < .9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(a, f)); break; case "XZY": this._z = Math.asin(-$t(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, f), this._y = 0); break; default: console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e) }return this._order = e, n === !0 && this._onChangeCallback(), this } setFromQuaternion(t, e, n) { return Bc.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Bc, e, n) } setFromVector3(t, e = this._order) { return this.set(t.x, t.y, t.z, e) } reorder(t) { return zc.setFromEuler(this), this.setFromQuaternion(zc, t) } equals(t) { return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order } fromArray(t) { return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this } toArray(t = [], e = 0) { return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t } _onChange(t) { return this._onChangeCallback = t, this } _onChangeCallback() { } *[Symbol.iterator]() { yield this._x, yield this._y, yield this._z, yield this._order } }; dn.DEFAULT_ORDER = "XYZ"; var Xs = class { constructor() { this.mask = 1 } set(t) { this.mask = (1 << t | 0) >>> 0 } enable(t) { this.mask |= 1 << t | 0 } enableAll() { this.mask = -1 } toggle(t) { this.mask ^= 1 << t | 0 } disable(t) { this.mask &= ~(1 << t | 0) } disableAll() { this.mask = 0 } test(t) { return (this.mask & t.mask) !== 0 } isEnabled(t) { return (this.mask & (1 << t | 0)) !== 0 } }, ud = 0, kc = new I, Yi = new Hn, Fn = new we, kr = new I, Us = new I, dd = new I, fd = new Hn, Vc = new I(1, 0, 0), Hc = new I(0, 1, 0), Gc = new I(0, 0, 1), Wc = { type: "added" }, pd = { type: "removed" }, Zi = { type: "childadded", child: null }, ol = { type: "childremoved", child: null }, Ne = class i extends Vn { constructor() { super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: ud++ }), this.uuid = ys(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = i.DEFAULT_UP.clone(); let t = new I, e = new dn, n = new Hn, s = new I(1, 1, 1); function r() { n.setFromEuler(e, !1) } function o() { e.setFromQuaternion(n, void 0, !1) } e._onChange(r), n._onChange(o), Object.defineProperties(this, { position: { configurable: !0, enumerable: !0, value: t }, rotation: { configurable: !0, enumerable: !0, value: e }, quaternion: { configurable: !0, enumerable: !0, value: n }, scale: { configurable: !0, enumerable: !0, value: s }, modelViewMatrix: { value: new we }, normalMatrix: { value: new Gt } }), this.matrix = new we, this.matrixWorld = new we, this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Xs, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {} } onBeforeShadow() { } onAfterShadow() { } onBeforeRender() { } onAfterRender() { } applyMatrix4(t) { this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale) } applyQuaternion(t) { return this.quaternion.premultiply(t), this } setRotationFromAxisAngle(t, e) { this.quaternion.setFromAxisAngle(t, e) } setRotationFromEuler(t) { this.quaternion.setFromEuler(t, !0) } setRotationFromMatrix(t) { this.quaternion.setFromRotationMatrix(t) } setRotationFromQuaternion(t) { this.quaternion.copy(t) } rotateOnAxis(t, e) { return Yi.setFromAxisAngle(t, e), this.quaternion.multiply(Yi), this } rotateOnWorldAxis(t, e) { return Yi.setFromAxisAngle(t, e), this.quaternion.premultiply(Yi), this } rotateX(t) { return this.rotateOnAxis(Vc, t) } rotateY(t) { return this.rotateOnAxis(Hc, t) } rotateZ(t) { return this.rotateOnAxis(Gc, t) } translateOnAxis(t, e) { return kc.copy(t).applyQuaternion(this.quaternion), this.position.add(kc.multiplyScalar(e)), this } translateX(t) { return this.translateOnAxis(Vc, t) } translateY(t) { return this.translateOnAxis(Hc, t) } translateZ(t) { return this.translateOnAxis(Gc, t) } localToWorld(t) { return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld) } worldToLocal(t) { return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Fn.copy(this.matrixWorld).invert()) } lookAt(t, e, n) { t.isVector3 ? kr.copy(t) : kr.set(t, e, n); let s = this.parent; this.updateWorldMatrix(!0, !1), Us.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Fn.lookAt(Us, kr, this.up) : Fn.lookAt(kr, Us, this.up), this.quaternion.setFromRotationMatrix(Fn), s && (Fn.extractRotation(s.matrixWorld), Yi.setFromRotationMatrix(Fn), this.quaternion.premultiply(Yi.invert())) } add(t) { if (arguments.length > 1) { for (let e = 0; e < arguments.length; e++)this.add(arguments[e]); return this } return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Wc), Zi.child = t, this.dispatchEvent(Zi), Zi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this) } remove(t) { if (arguments.length > 1) { for (let n = 0; n < arguments.length; n++)this.remove(arguments[n]); return this } let e = this.children.indexOf(t); return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(pd), ol.child = t, this.dispatchEvent(ol), ol.child = null), this } removeFromParent() { let t = this.parent; return t !== null && t.remove(this), this } clear() { return this.remove(...this.children) } attach(t) { return this.updateWorldMatrix(!0, !1), Fn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Fn.multiply(t.parent.matrixWorld)), t.applyMatrix4(Fn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Wc), Zi.child = t, this.dispatchEvent(Zi), Zi.child = null, this } getObjectById(t) { return this.getObjectByProperty("id", t) } getObjectByName(t) { return this.getObjectByProperty("name", t) } getObjectByProperty(t, e) { if (this[t] === e) return this; for (let n = 0, s = this.children.length; n < s; n++) { let o = this.children[n].getObjectByProperty(t, e); if (o !== void 0) return o } } getObjectsByProperty(t, e, n = []) { this[t] === e && n.push(this); let s = this.children; for (let r = 0, o = s.length; r < o; r++)s[r].getObjectsByProperty(t, e, n); return n } getWorldPosition(t) { return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld) } getWorldQuaternion(t) { return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Us, t, dd), t } getWorldScale(t) { return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Us, fd, t), t } getWorldDirection(t) { this.updateWorldMatrix(!0, !1); let e = this.matrixWorld.elements; return t.set(e[8], e[9], e[10]).normalize() } raycast() { } traverse(t) { t(this); let e = this.children; for (let n = 0, s = e.length; n < s; n++)e[n].traverse(t) } traverseVisible(t) { if (this.visible === !1) return; t(this); let e = this.children; for (let n = 0, s = e.length; n < s; n++)e[n].traverseVisible(t) } traverseAncestors(t) { let e = this.parent; e !== null && (t(e), e.traverseAncestors(t)) } updateMatrix() { this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0 } updateMatrixWorld(t) { this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0); let e = this.children; for (let n = 0, s = e.length; n < s; n++)e[n].updateMatrixWorld(t) } updateWorldMatrix(t, e) { let n = this.parent; if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) { let s = this.children; for (let r = 0, o = s.length; r < o; r++)s[r].updateWorldMatrix(!1, !0) } } toJSON(t) { let e = t === void 0 || typeof t == "string", n = {}; e && (t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" }); let s = {}; s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map(a => ({ ...a, boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0, boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0 })), s.instanceInfo = this._instanceInfo.map(a => ({ ...a })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(), s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(t), s.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON())); function r(a, l) { return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid } if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid); else if (this.isMesh || this.isLine || this.isPoints) { s.geometry = r(t.geometries, this.geometry); let a = this.geometry.parameters; if (a !== void 0 && a.shapes !== void 0) { let l = a.shapes; if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) { let u = l[c]; r(t.shapes, u) } else r(t.shapes, l) } } if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) { let a = []; for (let l = 0, c = this.material.length; l < c; l++)a.push(r(t.materials, this.material[l])); s.material = a } else s.material = r(t.materials, this.material); if (this.children.length > 0) { s.children = []; for (let a = 0; a < this.children.length; a++)s.children.push(this.children[a].toJSON(t).object) } if (this.animations.length > 0) { s.animations = []; for (let a = 0; a < this.animations.length; a++) { let l = this.animations[a]; s.animations.push(r(t.animations, l)) } } if (e) { let a = o(t.geometries), l = o(t.materials), c = o(t.textures), h = o(t.images), u = o(t.shapes), d = o(t.skeletons), f = o(t.animations), m = o(t.nodes); a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), m.length > 0 && (n.nodes = m) } return n.object = s, n; function o(a) { let l = []; for (let c in a) { let h = a[c]; delete h.metadata, l.push(h) } return l } } clone(t) { return new this.constructor().copy(this, t) } copy(t, e = !0) { if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0) for (let n = 0; n < t.children.length; n++) { let s = t.children[n]; this.add(s.clone()) } return this } }; Ne.DEFAULT_UP = new I(0, 1, 0); Ne.DEFAULT_MATRIX_AUTO_UPDATE = !0; Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0; var gn = new I, On = new I, al = new I, Bn = new I, $i = new I, Ji = new I, Xc = new I, ll = new I, cl = new I, hl = new I, ul = new le, dl = new le, fl = new le, si = class i { constructor(t = new I, e = new I, n = new I) { this.a = t, this.b = e, this.c = n } static getNormal(t, e, n, s) { s.subVectors(n, e), gn.subVectors(t, e), s.cross(gn); let r = s.lengthSq(); return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0) } static getBarycoord(t, e, n, s, r) { gn.subVectors(s, e), On.subVectors(n, e), al.subVectors(t, e); let o = gn.dot(gn), a = gn.dot(On), l = gn.dot(al), c = On.dot(On), h = On.dot(al), u = o * c - a * a; if (u === 0) return r.set(0, 0, 0), null; let d = 1 / u, f = (c * l - a * h) * d, m = (o * h - a * l) * d; return r.set(1 - f - m, m, f) } static containsPoint(t, e, n, s) { return this.getBarycoord(t, e, n, s, Bn) === null ? !1 : Bn.x >= 0 && Bn.y >= 0 && Bn.x + Bn.y <= 1 } static getInterpolation(t, e, n, s, r, o, a, l) { return this.getBarycoord(t, e, n, s, Bn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Bn.x), l.addScaledVector(o, Bn.y), l.addScaledVector(a, Bn.z), l) } static getInterpolatedAttribute(t, e, n, s, r, o) { return ul.setScalar(0), dl.setScalar(0), fl.setScalar(0), ul.fromBufferAttribute(t, e), dl.fromBufferAttribute(t, n), fl.fromBufferAttribute(t, s), o.setScalar(0), o.addScaledVector(ul, r.x), o.addScaledVector(dl, r.y), o.addScaledVector(fl, r.z), o } static isFrontFacing(t, e, n, s) { return gn.subVectors(n, e), On.subVectors(t, e), gn.cross(On).dot(s) < 0 } set(t, e, n) { return this.a.copy(t), this.b.copy(e), this.c.copy(n), this } setFromPointsAndIndices(t, e, n, s) { return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this } setFromAttributeAndIndices(t, e, n, s) { return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this } clone() { return new this.constructor().copy(this) } copy(t) { return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this } getArea() { return gn.subVectors(this.c, this.b), On.subVectors(this.a, this.b), gn.cross(On).length() * .5 } getMidpoint(t) { return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3) } getNormal(t) { return i.getNormal(this.a, this.b, this.c, t) } getPlane(t) { return t.setFromCoplanarPoints(this.a, this.b, this.c) } getBarycoord(t, e) { return i.getBarycoord(t, this.a, this.b, this.c, e) } getInterpolation(t, e, n, s, r) { return i.getInterpolation(t, this.a, this.b, this.c, e, n, s, r) } containsPoint(t) { return i.containsPoint(t, this.a, this.b, this.c) } isFrontFacing(t) { return i.isFrontFacing(this.a, this.b, this.c, t) } intersectsBox(t) { return t.intersectsTriangle(this) } closestPointToPoint(t, e) { let n = this.a, s = this.b, r = this.c, o, a; $i.subVectors(s, n), Ji.subVectors(r, n), ll.subVectors(t, n); let l = $i.dot(ll), c = Ji.dot(ll); if (l <= 0 && c <= 0) return e.copy(n); cl.subVectors(t, s); let h = $i.dot(cl), u = Ji.dot(cl); if (h >= 0 && u <= h) return e.copy(s); let d = l * u - h * c; if (d <= 0 && l >= 0 && h <= 0) return o = l / (l - h), e.copy(n).addScaledVector($i, o); hl.subVectors(t, r); let f = $i.dot(hl), m = Ji.dot(hl); if (m >= 0 && f <= m) return e.copy(r); let _ = f * c - l * m; if (_ <= 0 && c >= 0 && m <= 0) return a = c / (c - m), e.copy(n).addScaledVector(Ji, a); let g = h * m - f * u; if (g <= 0 && u - h >= 0 && f - m >= 0) return Xc.subVectors(r, s), a = (u - h) / (u - h + (f - m)), e.copy(s).addScaledVector(Xc, a); let p = 1 / (g + _ + d); return o = _ * p, a = d * p, e.copy(n).addScaledVector($i, o).addScaledVector(Ji, a) } equals(t) { return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c) } }, Xh = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, ni = { h: 0, s: 0, l: 0 }, Vr = { h: 0, s: 0, l: 0 }; function pl(i, t, e) { return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i } var Zt = class { constructor(t, e, n) { return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n) } set(t, e, n) { if (e === void 0 && n === void 0) { let s = t; s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s) } else this.setRGB(t, e, n); return this } setScalar(t) { return this.r = t, this.g = t, this.b = t, this } setHex(t, e = Ye) { return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, ne.colorSpaceToWorking(this, e), this } setRGB(t, e, n, s = ne.workingColorSpace) { return this.r = t, this.g = e, this.b = n, ne.colorSpaceToWorking(this, s), this } setHSL(t, e, n, s = ne.workingColorSpace) { if (t = sd(t, 1), e = $t(e, 0, 1), n = $t(n, 0, 1), e === 0) this.r = this.g = this.b = n; else { let r = n <= .5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r; this.r = pl(o, r, t + 1 / 3), this.g = pl(o, r, t), this.b = pl(o, r, t - 1 / 3) } return ne.colorSpaceToWorking(this, s), this } setStyle(t, e = Ye) { function n(r) { r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.") } let s; if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) { let r, o = s[1], a = s[2]; switch (o) { case "rgb": case "rgba": if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e); if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1], 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e); break; case "hsl": case "hsla": if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e); break; default: console.warn("THREE.Color: Unknown color model " + t) } } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) { let r = s[1], o = r.length; if (o === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e); if (o === 6) return this.setHex(parseInt(r, 16), e); console.warn("THREE.Color: Invalid hex color " + t) } else if (t && t.length > 0) return this.setColorName(t, e); return this } setColorName(t, e = Ye) { let n = Xh[t.toLowerCase()]; return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this } clone() { return new this.constructor(this.r, this.g, this.b) } copy(t) { return this.r = t.r, this.g = t.g, this.b = t.b, this } copySRGBToLinear(t) { return this.r = zn(t.r), this.g = zn(t.g), this.b = zn(t.b), this } copyLinearToSRGB(t) { return this.r = ts(t.r), this.g = ts(t.g), this.b = ts(t.b), this } convertSRGBToLinear() { return this.copySRGBToLinear(this), this } convertLinearToSRGB() { return this.copyLinearToSRGB(this), this } getHex(t = Ye) { return ne.workingToColorSpace(He.copy(this), t), Math.round($t(He.r * 255, 0, 255)) * 65536 + Math.round($t(He.g * 255, 0, 255)) * 256 + Math.round($t(He.b * 255, 0, 255)) } getHexString(t = Ye) { return ("000000" + this.getHex(t).toString(16)).slice(-6) } getHSL(t, e = ne.workingColorSpace) { ne.workingToColorSpace(He.copy(this), e); let n = He.r, s = He.g, r = He.b, o = Math.max(n, s, r), a = Math.min(n, s, r), l, c, h = (a + o) / 2; if (a === o) l = 0, c = 0; else { let u = o - a; switch (c = h <= .5 ? u / (o + a) : u / (2 - o - a), o) { case n: l = (s - r) / u + (s < r ? 6 : 0); break; case s: l = (r - n) / u + 2; break; case r: l = (n - s) / u + 4; break }l /= 6 } return t.h = l, t.s = c, t.l = h, t } getRGB(t, e = ne.workingColorSpace) { return ne.workingToColorSpace(He.copy(this), e), t.r = He.r, t.g = He.g, t.b = He.b, t } getStyle(t = Ye) { ne.workingToColorSpace(He.copy(this), t); let e = He.r, n = He.g, s = He.b; return t !== Ye ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})` } offsetHSL(t, e, n) { return this.getHSL(ni), this.setHSL(ni.h + t, ni.s + e, ni.l + n) } add(t) { return this.r += t.r, this.g += t.g, this.b += t.b, this } addColors(t, e) { return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this } addScalar(t) { return this.r += t, this.g += t, this.b += t, this } sub(t) { return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this } multiply(t) { return this.r *= t.r, this.g *= t.g, this.b *= t.b, this } multiplyScalar(t) { return this.r *= t, this.g *= t, this.b *= t, this } lerp(t, e) { return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this } lerpColors(t, e, n) { return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this } lerpHSL(t, e) { this.getHSL(ni), t.getHSL(Vr); let n = Ja(ni.h, Vr.h, e), s = Ja(ni.s, Vr.s, e), r = Ja(ni.l, Vr.l, e); return this.setHSL(n, s, r), this } setFromVector3(t) { return this.r = t.x, this.g = t.y, this.b = t.z, this } applyMatrix3(t) { let e = this.r, n = this.g, s = this.b, r = t.elements; return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this } equals(t) { return t.r === this.r && t.g === this.g && t.b === this.b } fromArray(t, e = 0) { return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this } toArray(t = [], e = 0) { return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t } fromBufferAttribute(t, e) { return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this } toJSON() { return this.getHex() } *[Symbol.iterator]() { yield this.r, yield this.g, yield this.b } }, He = new Zt; Zt.NAMES = Xh; var md = 0, Gn = class extends Vn { constructor() { super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: md++ }), this.uuid = ys(), this.name = "", this.type = "Material", this.blending = Si, this.side = kn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = no, this.blendDst = io, this.blendEquation = ai, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Zt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = wi, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = El, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Mi, this.stencilZFail = Mi, this.stencilZPass = Mi, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0 } get alphaTest() { return this._alphaTest } set alphaTest(t) { this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t } onBeforeRender() { } onBeforeCompile() { } customProgramCacheKey() { return this.onBeforeCompile.toString() } setValues(t) { if (t !== void 0) for (let e in t) { let n = t[e]; if (n === void 0) { console.warn(`THREE.Material: parameter '${e}' has value of undefined.`); continue } let s = this[e]; if (s === void 0) { console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`); continue } s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n } } toJSON(t) { let e = t === void 0 || typeof t == "string"; e && (t = { textures: {}, images: {} }); let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } }; n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== Si && (n.blending = this.blending), this.side !== kn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== no && (n.blendSrc = this.blendSrc), this.blendDst !== io && (n.blendDst = this.blendDst), this.blendEquation !== ai && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== wi && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== El && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== Mi && (n.stencilFail = this.stencilFail), this.stencilZFail !== Mi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== Mi && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData); function s(r) { let o = []; for (let a in r) { let l = r[a]; delete l.metadata, o.push(l) } return o } if (e) { let r = s(t.textures), o = s(t.images); r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o) } return n } clone() { return new this.constructor().copy(this) } copy(t) { this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite; let e = t.clippingPlanes, n = null; if (e !== null) { let s = e.length; n = new Array(s); for (let r = 0; r !== s; ++r)n[r] = e[r].clone() } return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this } dispose() { this.dispatchEvent({ type: "dispose" }) } set needsUpdate(t) { t === !0 && this.version++ } }, Ei = class extends Gn { constructor(t) { super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Zt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new dn, this.combine = ko, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t) } copy(t) { return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this } }; var Pe = new I, Hr = new ct, gd = 0, Ae = class { constructor(t, e, n = !1) { if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array."); this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: gd++ }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = Al, this.updateRanges = [], this.gpuType = En, this.version = 0 } onUploadCallback() { } set needsUpdate(t) { t === !0 && this.version++ } setUsage(t) { return this.usage = t, this } addUpdateRange(t, e) { this.updateRanges.push({ start: t, count: e }) } clearUpdateRanges() { this.updateRanges.length = 0 } copy(t) { return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this } copyAt(t, e, n) { t *= this.itemSize, n *= e.itemSize; for (let s = 0, r = this.itemSize; s < r; s++)this.array[t + s] = e.array[n + s]; return this } copyArray(t) { return this.array.set(t), this } applyMatrix3(t) { if (this.itemSize === 2) for (let e = 0, n = this.count; e < n; e++)Hr.fromBufferAttribute(this, e), Hr.applyMatrix3(t), this.setXY(e, Hr.x, Hr.y); else if (this.itemSize === 3) for (let e = 0, n = this.count; e < n; e++)Pe.fromBufferAttribute(this, e), Pe.applyMatrix3(t), this.setXYZ(e, Pe.x, Pe.y, Pe.z); return this } applyMatrix4(t) { for (let e = 0, n = this.count; e < n; e++)Pe.fromBufferAttribute(this, e), Pe.applyMatrix4(t), this.setXYZ(e, Pe.x, Pe.y, Pe.z); return this } applyNormalMatrix(t) { for (let e = 0, n = this.count; e < n; e++)Pe.fromBufferAttribute(this, e), Pe.applyNormalMatrix(t), this.setXYZ(e, Pe.x, Pe.y, Pe.z); return this } transformDirection(t) { for (let e = 0, n = this.count; e < n; e++)Pe.fromBufferAttribute(this, e), Pe.transformDirection(t), this.setXYZ(e, Pe.x, Pe.y, Pe.z); return this } set(t, e = 0) { return this.array.set(t, e), this } getComponent(t, e) { let n = this.array[t * this.itemSize + e]; return this.normalized && (n = Ps(n, this.array)), n } setComponent(t, e, n) { return this.normalized && (n = je(n, this.array)), this.array[t * this.itemSize + e] = n, this } getX(t) { let e = this.array[t * this.itemSize]; return this.normalized && (e = Ps(e, this.array)), e } setX(t, e) { return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize] = e, this } getY(t) { let e = this.array[t * this.itemSize + 1]; return this.normalized && (e = Ps(e, this.array)), e } setY(t, e) { return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 1] = e, this } getZ(t) { let e = this.array[t * this.itemSize + 2]; return this.normalized && (e = Ps(e, this.array)), e } setZ(t, e) { return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 2] = e, this } getW(t) { let e = this.array[t * this.itemSize + 3]; return this.normalized && (e = Ps(e, this.array)), e } setW(t, e) { return this.normalized && (e = je(e, this.array)), this.array[t * this.itemSize + 3] = e, this } setXY(t, e, n) { return t *= this.itemSize, this.normalized && (e = je(e, this.array), n = je(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this } setXYZ(t, e, n, s) { return t *= this.itemSize, this.normalized && (e = je(e, this.array), n = je(n, this.array), s = je(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this } setXYZW(t, e, n, s, r) { return t *= this.itemSize, this.normalized && (e = je(e, this.array), n = je(n, this.array), s = je(s, this.array), r = je(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this } onUpload(t) { return this.onUploadCallback = t, this } clone() { return new this.constructor(this.array, this.itemSize).copy(this) } toJSON() { let t = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized }; return this.name !== "" && (t.name = this.name), this.usage !== Al && (t.usage = this.usage), t } }; var qs = class extends Ae { constructor(t, e, n) { super(new Uint16Array(t), e, n) } }; var Ys = class extends Ae { constructor(t, e, n) { super(new Uint32Array(t), e, n) } }; var se = class extends Ae { constructor(t, e, n) { super(new Float32Array(t), e, n) } }, _d = 0, hn = new we, ml = new Ne, Ki = new I, sn = new li, Ns = new li, Be = new I, Le = class i extends Vn { constructor() { super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: _d++ }), this.uuid = ys(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {} } getIndex() { return this.index } setIndex(t) { return Array.isArray(t) ? this.index = new (Jl(t) ? Ys : qs)(t, 1) : this.index = t, this } setIndirect(t) { return this.indirect = t, this } getIndirect() { return this.indirect } getAttribute(t) { return this.attributes[t] } setAttribute(t, e) { return this.attributes[t] = e, this } deleteAttribute(t) { return delete this.attributes[t], this } hasAttribute(t) { return this.attributes[t] !== void 0 } addGroup(t, e, n = 0) { this.groups.push({ start: t, count: e, materialIndex: n }) } clearGroups() { this.groups = [] } setDrawRange(t, e) { this.drawRange.start = t, this.drawRange.count = e } applyMatrix4(t) { let e = this.attributes.position; e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0); let n = this.attributes.normal; if (n !== void 0) { let r = new Gt().getNormalMatrix(t); n.applyNormalMatrix(r), n.needsUpdate = !0 } let s = this.attributes.tangent; return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this } applyQuaternion(t) { return hn.makeRotationFromQuaternion(t), this.applyMatrix4(hn), this } rotateX(t) { return hn.makeRotationX(t), this.applyMatrix4(hn), this } rotateY(t) { return hn.makeRotationY(t), this.applyMatrix4(hn), this } rotateZ(t) { return hn.makeRotationZ(t), this.applyMatrix4(hn), this } translate(t, e, n) { return hn.makeTranslation(t, e, n), this.applyMatrix4(hn), this } scale(t, e, n) { return hn.makeScale(t, e, n), this.applyMatrix4(hn), this } lookAt(t) { return ml.lookAt(t), ml.updateMatrix(), this.applyMatrix4(ml.matrix), this } center() { return this.computeBoundingBox(), this.boundingBox.getCenter(Ki).negate(), this.translate(Ki.x, Ki.y, Ki.z), this } setFromPoints(t) { let e = this.getAttribute("position"); if (e === void 0) { let n = []; for (let s = 0, r = t.length; s < r; s++) { let o = t[s]; n.push(o.x, o.y, o.z || 0) } this.setAttribute("position", new se(n, 3)) } else { let n = Math.min(t.length, e.count); for (let s = 0; s < n; s++) { let r = t[s]; e.setXYZ(s, r.x, r.y, r.z || 0) } t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0 } return this } computeBoundingBox() { this.boundingBox === null && (this.boundingBox = new li); let t = this.attributes.position, e = this.morphAttributes.position; if (t && t.isGLBufferAttribute) { console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new I(-1 / 0, -1 / 0, -1 / 0), new I(1 / 0, 1 / 0, 1 / 0)); return } if (t !== void 0) { if (this.boundingBox.setFromBufferAttribute(t), e) for (let n = 0, s = e.length; n < s; n++) { let r = e[n]; sn.setFromBufferAttribute(r), this.morphTargetsRelative ? (Be.addVectors(this.boundingBox.min, sn.min), this.boundingBox.expandByPoint(Be), Be.addVectors(this.boundingBox.max, sn.max), this.boundingBox.expandByPoint(Be)) : (this.boundingBox.expandByPoint(sn.min), this.boundingBox.expandByPoint(sn.max)) } } else this.boundingBox.makeEmpty(); (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this) } computeBoundingSphere() { this.boundingSphere === null && (this.boundingSphere = new rs); let t = this.attributes.position, e = this.morphAttributes.position; if (t && t.isGLBufferAttribute) { console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new I, 1 / 0); return } if (t) { let n = this.boundingSphere.center; if (sn.setFromBufferAttribute(t), e) for (let r = 0, o = e.length; r < o; r++) { let a = e[r]; Ns.setFromBufferAttribute(a), this.morphTargetsRelative ? (Be.addVectors(sn.min, Ns.min), sn.expandByPoint(Be), Be.addVectors(sn.max, Ns.max), sn.expandByPoint(Be)) : (sn.expandByPoint(Ns.min), sn.expandByPoint(Ns.max)) } sn.getCenter(n); let s = 0; for (let r = 0, o = t.count; r < o; r++)Be.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(Be)); if (e) for (let r = 0, o = e.length; r < o; r++) { let a = e[r], l = this.morphTargetsRelative; for (let c = 0, h = a.count; c < h; c++)Be.fromBufferAttribute(a, c), l && (Ki.fromBufferAttribute(t, c), Be.add(Ki)), s = Math.max(s, n.distanceToSquared(Be)) } this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this) } } computeTangents() { let t = this.index, e = this.attributes; if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) { console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)"); return } let n = e.position, s = e.normal, r = e.uv; this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Ae(new Float32Array(4 * n.count), 4)); let o = this.getAttribute("tangent"), a = [], l = []; for (let L = 0; L < n.count; L++)a[L] = new I, l[L] = new I; let c = new I, h = new I, u = new I, d = new ct, f = new ct, m = new ct, _ = new I, g = new I; function p(L, M, S) { c.fromBufferAttribute(n, L), h.fromBufferAttribute(n, M), u.fromBufferAttribute(n, S), d.fromBufferAttribute(r, L), f.fromBufferAttribute(r, M), m.fromBufferAttribute(r, S), h.sub(c), u.sub(c), f.sub(d), m.sub(d); let P = 1 / (f.x * m.y - m.x * f.y); isFinite(P) && (_.copy(h).multiplyScalar(m.y).addScaledVector(u, -f.y).multiplyScalar(P), g.copy(u).multiplyScalar(f.x).addScaledVector(h, -m.x).multiplyScalar(P), a[L].add(_), a[M].add(_), a[S].add(_), l[L].add(g), l[M].add(g), l[S].add(g)) } let w = this.groups; w.length === 0 && (w = [{ start: 0, count: t.count }]); for (let L = 0, M = w.length; L < M; ++L) { let S = w[L], P = S.start, B = S.count; for (let k = P, X = P + B; k < X; k += 3)p(t.getX(k + 0), t.getX(k + 1), t.getX(k + 2)) } let v = new I, y = new I, A = new I, E = new I; function C(L) { A.fromBufferAttribute(s, L), E.copy(A); let M = a[L]; v.copy(M), v.sub(A.multiplyScalar(A.dot(M))).normalize(), y.crossVectors(E, M); let P = y.dot(l[L]) < 0 ? -1 : 1; o.setXYZW(L, v.x, v.y, v.z, P) } for (let L = 0, M = w.length; L < M; ++L) { let S = w[L], P = S.start, B = S.count; for (let k = P, X = P + B; k < X; k += 3)C(t.getX(k + 0)), C(t.getX(k + 1)), C(t.getX(k + 2)) } } computeVertexNormals() { let t = this.index, e = this.getAttribute("position"); if (e !== void 0) { let n = this.getAttribute("normal"); if (n === void 0) n = new Ae(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n); else for (let d = 0, f = n.count; d < f; d++)n.setXYZ(d, 0, 0, 0); let s = new I, r = new I, o = new I, a = new I, l = new I, c = new I, h = new I, u = new I; if (t) for (let d = 0, f = t.count; d < f; d += 3) { let m = t.getX(d + 0), _ = t.getX(d + 1), g = t.getX(d + 2); s.fromBufferAttribute(e, m), r.fromBufferAttribute(e, _), o.fromBufferAttribute(e, g), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), a.fromBufferAttribute(n, m), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, g), a.add(h), l.add(h), c.add(h), n.setXYZ(m, a.x, a.y, a.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(g, c.x, c.y, c.z) } else for (let d = 0, f = e.count; d < f; d += 3)s.fromBufferAttribute(e, d + 0), r.fromBufferAttribute(e, d + 1), o.fromBufferAttribute(e, d + 2), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z); this.normalizeNormals(), n.needsUpdate = !0 } } normalizeNormals() { let t = this.attributes.normal; for (let e = 0, n = t.count; e < n; e++)Be.fromBufferAttribute(t, e), Be.normalize(), t.setXYZ(e, Be.x, Be.y, Be.z) } toNonIndexed() { function t(a, l) { let c = a.array, h = a.itemSize, u = a.normalized, d = new c.constructor(l.length * h), f = 0, m = 0; for (let _ = 0, g = l.length; _ < g; _++) { a.isInterleavedBufferAttribute ? f = l[_] * a.data.stride + a.offset : f = l[_] * h; for (let p = 0; p < h; p++)d[m++] = c[f++] } return new Ae(d, h, u) } if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this; let e = new i, n = this.index.array, s = this.attributes; for (let a in s) { let l = s[a], c = t(l, n); e.setAttribute(a, c) } let r = this.morphAttributes; for (let a in r) { let l = [], c = r[a]; for (let h = 0, u = c.length; h < u; h++) { let d = c[h], f = t(d, n); l.push(f) } e.morphAttributes[a] = l } e.morphTargetsRelative = this.morphTargetsRelative; let o = this.groups; for (let a = 0, l = o.length; a < l; a++) { let c = o[a]; e.addGroup(c.start, c.count, c.materialIndex) } return e } toJSON() { let t = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } }; if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) { let l = this.parameters; for (let c in l) l[c] !== void 0 && (t[c] = l[c]); return t } t.data = { attributes: {} }; let e = this.index; e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) }); let n = this.attributes; for (let l in n) { let c = n[l]; t.data.attributes[l] = c.toJSON(t.data) } let s = {}, r = !1; for (let l in this.morphAttributes) { let c = this.morphAttributes[l], h = []; for (let u = 0, d = c.length; u < d; u++) { let f = c[u]; h.push(f.toJSON(t.data)) } h.length > 0 && (s[l] = h, r = !0) } r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative); let o = this.groups; o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o))); let a = this.boundingSphere; return a !== null && (t.data.boundingSphere = a.toJSON()), t } clone() { return new this.constructor().copy(this) } copy(t) { this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null; let e = {}; this.name = t.name; let n = t.index; n !== null && this.setIndex(n.clone()); let s = t.attributes; for (let c in s) { let h = s[c]; this.setAttribute(c, h.clone(e)) } let r = t.morphAttributes; for (let c in r) { let h = [], u = r[c]; for (let d = 0, f = u.length; d < f; d++)h.push(u[d].clone(e)); this.morphAttributes[c] = h } this.morphTargetsRelative = t.morphTargetsRelative; let o = t.groups; for (let c = 0, h = o.length; c < h; c++) { let u = o[c]; this.addGroup(u.start, u.count, u.materialIndex) } let a = t.boundingBox; a !== null && (this.boundingBox = a.clone()); let l = t.boundingSphere; return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this } dispose() { this.dispatchEvent({ type: "dispose" }) } }, qc = new we, vi = new ho, Gr = new rs, Yc = new I, Wr = new I, Xr = new I, qr = new I, gl = new I, Yr = new I, Zc = new I, Zr = new I, De = class extends Ne { constructor(t = new Le, e = new Ei) { super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets() } copy(t, e) { return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this } updateMorphTargets() { let e = this.geometry.morphAttributes, n = Object.keys(e); if (n.length > 0) { let s = e[n[0]]; if (s !== void 0) { this.morphTargetInfluences = [], this.morphTargetDictionary = {}; for (let r = 0, o = s.length; r < o; r++) { let a = s[r].name || String(r); this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r } } } } getVertexPosition(t, e) { let n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative; e.fromBufferAttribute(s, t); let a = this.morphTargetInfluences; if (r && a) { Yr.set(0, 0, 0); for (let l = 0, c = r.length; l < c; l++) { let h = a[l], u = r[l]; h !== 0 && (gl.fromBufferAttribute(u, t), o ? Yr.addScaledVector(gl, h) : Yr.addScaledVector(gl.sub(e), h)) } e.add(Yr) } return e } raycast(t, e) { let n = this.geometry, s = this.material, r = this.matrixWorld; s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Gr.copy(n.boundingSphere), Gr.applyMatrix4(r), vi.copy(t.ray).recast(t.near), !(Gr.containsPoint(vi.origin) === !1 && (vi.intersectSphere(Gr, Yc) === null || vi.origin.distanceToSquared(Yc) > (t.far - t.near) ** 2)) && (qc.copy(r).invert(), vi.copy(t.ray).applyMatrix4(qc), !(n.boundingBox !== null && vi.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, vi))) } _computeIntersections(t, e, n) { let s, r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, f = r.drawRange; if (a !== null) if (Array.isArray(o)) for (let m = 0, _ = d.length; m < _; m++) { let g = d[m], p = o[g.materialIndex], w = Math.max(g.start, f.start), v = Math.min(a.count, Math.min(g.start + g.count, f.start + f.count)); for (let y = w, A = v; y < A; y += 3) { let E = a.getX(y), C = a.getX(y + 1), L = a.getX(y + 2); s = $r(this, p, t, n, c, h, u, E, C, L), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = g.materialIndex, e.push(s)) } } else { let m = Math.max(0, f.start), _ = Math.min(a.count, f.start + f.count); for (let g = m, p = _; g < p; g += 3) { let w = a.getX(g), v = a.getX(g + 1), y = a.getX(g + 2); s = $r(this, o, t, n, c, h, u, w, v, y), s && (s.faceIndex = Math.floor(g / 3), e.push(s)) } } else if (l !== void 0) if (Array.isArray(o)) for (let m = 0, _ = d.length; m < _; m++) { let g = d[m], p = o[g.materialIndex], w = Math.max(g.start, f.start), v = Math.min(l.count, Math.min(g.start + g.count, f.start + f.count)); for (let y = w, A = v; y < A; y += 3) { let E = y, C = y + 1, L = y + 2; s = $r(this, p, t, n, c, h, u, E, C, L), s && (s.faceIndex = Math.floor(y / 3), s.face.materialIndex = g.materialIndex, e.push(s)) } } else { let m = Math.max(0, f.start), _ = Math.min(l.count, f.start + f.count); for (let g = m, p = _; g < p; g += 3) { let w = g, v = g + 1, y = g + 2; s = $r(this, o, t, n, c, h, u, w, v, y), s && (s.faceIndex = Math.floor(g / 3), e.push(s)) } } } }; function xd(i, t, e, n, s, r, o, a) { let l; if (t.side === Ze ? l = n.intersectTriangle(o, r, s, !0, a) : l = n.intersectTriangle(s, r, o, t.side === kn, a), l === null) return null; Zr.copy(a), Zr.applyMatrix4(i.matrixWorld); let c = e.ray.origin.distanceTo(Zr); return c < e.near || c > e.far ? null : { distance: c, point: Zr.clone(), object: i } } function $r(i, t, e, n, s, r, o, a, l, c) { i.getVertexPosition(a, Wr), i.getVertexPosition(l, Xr), i.getVertexPosition(c, qr); let h = xd(i, t, e, n, Wr, Xr, qr, Zc); if (h) { let u = new I; si.getBarycoord(Zc, Wr, Xr, qr, u), s && (h.uv = si.getInterpolatedAttribute(s, a, l, c, u, new ct)), r && (h.uv1 = si.getInterpolatedAttribute(r, a, l, c, u, new ct)), o && (h.normal = si.getInterpolatedAttribute(o, a, l, c, u, new I), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1)); let d = { a, b: l, c, normal: new I, materialIndex: 0 }; si.getNormal(Wr, Xr, qr, d.normal), h.face = d, h.barycoord = u } return h } var ci = class i extends Le { constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) { super(), this.type = "BoxGeometry", this.parameters = { width: t, height: e, depth: n, widthSegments: s, heightSegments: r, depthSegments: o }; let a = this; s = Math.floor(s), r = Math.floor(r), o = Math.floor(o); let l = [], c = [], h = [], u = [], d = 0, f = 0; m("z", "y", "x", -1, -1, n, e, t, o, r, 0), m("z", "y", "x", 1, -1, n, e, -t, o, r, 1), m("x", "z", "y", 1, 1, t, n, e, s, o, 2), m("x", "z", "y", 1, -1, t, n, -e, s, o, 3), m("x", "y", "z", 1, -1, t, e, n, s, r, 4), m("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new se(c, 3)), this.setAttribute("normal", new se(h, 3)), this.setAttribute("uv", new se(u, 2)); function m(_, g, p, w, v, y, A, E, C, L, M) { let S = y / C, P = A / L, B = y / 2, k = A / 2, X = E / 2, q = C + 1, G = L + 1, nt = 0, W = 0, dt = new I; for (let xt = 0; xt < G; xt++) { let Mt = xt * P - k; for (let Ht = 0; Ht < q; Ht++) { let jt = Ht * S - B; dt[_] = jt * w, dt[g] = Mt * v, dt[p] = X, c.push(dt.x, dt.y, dt.z), dt[_] = 0, dt[g] = 0, dt[p] = E > 0 ? 1 : -1, h.push(dt.x, dt.y, dt.z), u.push(Ht / C), u.push(1 - xt / L), nt += 1 } } for (let xt = 0; xt < L; xt++)for (let Mt = 0; Mt < C; Mt++) { let Ht = d + Mt + q * xt, jt = d + Mt + q * (xt + 1), ae = d + (Mt + 1) + q * (xt + 1), ee = d + (Mt + 1) + q * xt; l.push(Ht, jt, ee), l.push(jt, ae, ee), W += 6 } a.addGroup(f, W, M), f += W, d += nt } } copy(t) { return super.copy(t), this.parameters = Object.assign({}, t.parameters), this } static fromJSON(t) { return new i(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments) } }; function Ui(i) { let t = {}; for (let e in i) { t[e] = {}; for (let n in i[e]) { let s = i[e][n]; s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s } } return t } function We(i) { let t = {}; for (let e = 0; e < i.length; e++) { let n = Ui(i[e]); for (let s in n) t[s] = n[s] } return t } function yd(i) { let t = []; for (let e = 0; e < i.length; e++)t.push(i[e].clone()); return t } function Kl(i) { let t = i.getRenderTarget(); return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : ne.workingColorSpace } var qh = { clone: Ui, merge: We }, vd = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, bd = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, vn = class extends Gn { constructor(t) { super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = vd, this.fragmentShader = bd, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = { clipCullDistance: !1, multiDraw: !1 }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t) } copy(t) { return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Ui(t.uniforms), this.uniformsGroups = yd(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this } toJSON(t) { let e = super.toJSON(t); e.glslVersion = this.glslVersion, e.uniforms = {}; for (let s in this.uniforms) { let o = this.uniforms[s].value; o && o.isTexture ? e.uniforms[s] = { type: "t", value: o.toJSON(t).uuid } : o && o.isColor ? e.uniforms[s] = { type: "c", value: o.getHex() } : o && o.isVector2 ? e.uniforms[s] = { type: "v2", value: o.toArray() } : o && o.isVector3 ? e.uniforms[s] = { type: "v3", value: o.toArray() } : o && o.isVector4 ? e.uniforms[s] = { type: "v4", value: o.toArray() } : o && o.isMatrix3 ? e.uniforms[s] = { type: "m3", value: o.toArray() } : o && o.isMatrix4 ? e.uniforms[s] = { type: "m4", value: o.toArray() } : e.uniforms[s] = { value: o } } Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping; let n = {}; for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0); return Object.keys(n).length > 0 && (e.extensions = n), e } }, Zs = class extends Ne { constructor() { super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new we, this.projectionMatrix = new we, this.projectionMatrixInverse = new we, this.coordinateSystem = _n, this._reversedDepth = !1 } get reversedDepth() { return this._reversedDepth } copy(t, e) { return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this } getWorldDirection(t) { return super.getWorldDirection(t).negate() } updateMatrixWorld(t) { super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert() } updateWorldMatrix(t, e) { super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert() } clone() { return new this.constructor().copy(this) } }, ii = new I, $c = new ct, Jc = new ct, Ue = class extends Zs { constructor(t = 50, e = 1, n = .1, s = 2e3) { super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix() } copy(t, e) { return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this } setFocalLength(t) { let e = .5 * this.getFilmHeight() / t; this.fov = oo * 2 * Math.atan(e), this.updateProjectionMatrix() } getFocalLength() { let t = Math.tan($a * .5 * this.fov); return .5 * this.getFilmHeight() / t } getEffectiveFOV() { return oo * 2 * Math.atan(Math.tan($a * .5 * this.fov) / this.zoom) } getFilmWidth() { return this.filmGauge * Math.min(this.aspect, 1) } getFilmHeight() { return this.filmGauge / Math.max(this.aspect, 1) } getViewBounds(t, e, n) { ii.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), e.set(ii.x, ii.y).multiplyScalar(-t / ii.z), ii.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), n.set(ii.x, ii.y).multiplyScalar(-t / ii.z) } getViewSize(t, e) { return this.getViewBounds(t, $c, Jc), e.subVectors(Jc, $c) } setViewOffset(t, e, n, s, r, o) { this.aspect = t / e, this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix() } clearViewOffset() { this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix() } updateProjectionMatrix() { let t = this.near, e = t * Math.tan($a * .5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -.5 * s, o = this.view; if (this.view !== null && this.view.enabled) { let l = o.fullWidth, c = o.fullHeight; r += o.offsetX * s / l, e -= o.offsetY * n / c, s *= o.width / l, n *= o.height / c } let a = this.filmOffset; a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert() } toJSON(t) { let e = super.toJSON(t); return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e } }, Qi = -90, ji = 1, uo = class extends Ne { constructor(t, e, n) { super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0; let s = new Ue(Qi, ji, t, e); s.layers = this.layers, this.add(s); let r = new Ue(Qi, ji, t, e); r.layers = this.layers, this.add(r); let o = new Ue(Qi, ji, t, e); o.layers = this.layers, this.add(o); let a = new Ue(Qi, ji, t, e); a.layers = this.layers, this.add(a); let l = new Ue(Qi, ji, t, e); l.layers = this.layers, this.add(l); let c = new Ue(Qi, ji, t, e); c.layers = this.layers, this.add(c) } updateCoordinateSystem() { let t = this.coordinateSystem, e = this.children.concat(), [n, s, r, o, a, l] = e; for (let c of e) this.remove(c); if (t === _n) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1); else if (t === Hs) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1); else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t); for (let c of e) this.add(c), c.updateMatrixWorld() } update(t, e) { this.parent === null && this.updateMatrixWorld(); let { renderTarget: n, activeMipmapLevel: s } = this; this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem()); let [r, o, a, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), m = t.xr.enabled; t.xr.enabled = !1; let _ = n.texture.generateMipmaps; n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, o), t.setRenderTarget(n, 2, s), t.render(e, a), t.setRenderTarget(n, 3, s), t.render(e, l), t.setRenderTarget(n, 4, s), t.render(e, c), n.texture.generateMipmaps = _, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, d, f), t.xr.enabled = m, n.texture.needsPMREMUpdate = !0 } }, $s = class extends Ge { constructor(t = [], e = Li, n, s, r, o, a, l, c, h) { super(t, e, n, s, r, o, a, l, c, h), this.isCubeTexture = !0, this.flipY = !1 } get images() { return this.image } set images(t) { this.image = t } }, fo = class extends wn {
			constructor(t = 1, e = {}) { super(t, t, e), this.isWebGLCubeRenderTarget = !0; let n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n]; this.texture = new $s(s), this._setTextureOptions(e), this.texture.isRenderTargetTexture = !0 } fromEquirectangularTexture(t, e) {
				this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter; let n = {
					uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`}, s = new ci(5, 5, 5), r = new vn({ name: "CubemapFromEquirect", uniforms: Ui(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader, side: Ze, blending: Yn }); r.uniforms.tEquirect.value = e; let o = new De(s, r), a = e.minFilter; return e.minFilter === fi && (e.minFilter = yn), new uo(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this
			} clear(t, e = !0, n = !0, s = !0) { let r = t.getRenderTarget(); for (let o = 0; o < 6; o++)t.setRenderTarget(this, o), t.clear(e, n, s); t.setRenderTarget(r) }
		}, Ie = class extends Ne { constructor() { super(), this.isGroup = !0, this.type = "Group" } }, Md = { type: "move" }, os = class { constructor() { this._targetRay = null, this._grip = null, this._hand = null } getHandSpace() { return this._hand === null && (this._hand = new Ie, this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand } getTargetRaySpace() { return this._targetRay === null && (this._targetRay = new Ie, this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new I, this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new I), this._targetRay } getGripSpace() { return this._grip === null && (this._grip = new Ie, this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new I, this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new I), this._grip } dispatchEvent(t) { return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this } connect(t) { if (t && t.hand) { let e = this._hand; if (e) for (let n of t.hand.values()) this._getHandJoint(e, n) } return this.dispatchEvent({ type: "connected", data: t }), this } disconnect(t) { return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this } update(t, e, n) { let s = null, r = null, o = null, a = this._targetRay, l = this._grip, c = this._hand; if (t && e.session.visibilityState !== "visible-blurred") { if (c && t.hand) { o = !0; for (let _ of t.hand.values()) { let g = e.getJointPose(_, n), p = this._getHandJoint(c, _); g !== null && (p.matrix.fromArray(g.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = !0, p.jointRadius = g.radius), p.visible = g !== null } let h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = .02, m = .005; c.inputState.pinching && d > f + m ? (c.inputState.pinching = !1, this.dispatchEvent({ type: "pinchend", handedness: t.handedness, target: this })) : !c.inputState.pinching && d <= f - m && (c.inputState.pinching = !0, this.dispatchEvent({ type: "pinchstart", handedness: t.handedness, target: this })) } else l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1)); a !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = !1, s.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Md))) } return a !== null && (a.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = o !== null), this } _getHandJoint(t, e) { if (t.joints[e.jointName] === void 0) { let n = new Ie; n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n) } return t.joints[e.jointName] } }; var Ai = class extends Ne { constructor() { super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new dn, this.environmentIntensity = 1, this.environmentRotation = new dn, this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })) } copy(t, e) { return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this } toJSON(t) { let e = super.toJSON(t); return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e } }; var _l = new I, Sd = new I, wd = new Gt, Sn = class { constructor(t = new I(1, 0, 0), e = 0) { this.isPlane = !0, this.normal = t, this.constant = e } set(t, e) { return this.normal.copy(t), this.constant = e, this } setComponents(t, e, n, s) { return this.normal.set(t, e, n), this.constant = s, this } setFromNormalAndCoplanarPoint(t, e) { return this.normal.copy(t), this.constant = -e.dot(this.normal), this } setFromCoplanarPoints(t, e, n) { let s = _l.subVectors(n, e).cross(Sd.subVectors(t, e)).normalize(); return this.setFromNormalAndCoplanarPoint(s, t), this } copy(t) { return this.normal.copy(t.normal), this.constant = t.constant, this } normalize() { let t = 1 / this.normal.length(); return this.normal.multiplyScalar(t), this.constant *= t, this } negate() { return this.constant *= -1, this.normal.negate(), this } distanceToPoint(t) { return this.normal.dot(t) + this.constant } distanceToSphere(t) { return this.distanceToPoint(t.center) - t.radius } projectPoint(t, e) { return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t)) } intersectLine(t, e) { let n = t.delta(_l), s = this.normal.dot(n); if (s === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null; let r = -(t.start.dot(this.normal) + this.constant) / s; return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r) } intersectsLine(t) { let e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end); return e < 0 && n > 0 || n < 0 && e > 0 } intersectsBox(t) { return t.intersectsPlane(this) } intersectsSphere(t) { return t.intersectsPlane(this) } coplanarPoint(t) { return t.copy(this.normal).multiplyScalar(-this.constant) } applyMatrix4(t, e) { let n = e || wd.getNormalMatrix(t), s = this.coplanarPoint(_l).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize(); return this.constant = -s.dot(r), this } translate(t) { return this.constant -= t.dot(this.normal), this } equals(t) { return t.normal.equals(this.normal) && t.constant === this.constant } clone() { return new this.constructor().copy(this) } }, bi = new rs, Td = new ct(.5, .5), Jr = new I, as = class { constructor(t = new Sn, e = new Sn, n = new Sn, s = new Sn, r = new Sn, o = new Sn) { this.planes = [t, e, n, s, r, o] } set(t, e, n, s, r, o) { let a = this.planes; return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(s), a[4].copy(r), a[5].copy(o), this } copy(t) { let e = this.planes; for (let n = 0; n < 6; n++)e[n].copy(t.planes[n]); return this } setFromProjectionMatrix(t, e = _n, n = !1) { let s = this.planes, r = t.elements, o = r[0], a = r[1], l = r[2], c = r[3], h = r[4], u = r[5], d = r[6], f = r[7], m = r[8], _ = r[9], g = r[10], p = r[11], w = r[12], v = r[13], y = r[14], A = r[15]; if (s[0].setComponents(c - o, f - h, p - m, A - w).normalize(), s[1].setComponents(c + o, f + h, p + m, A + w).normalize(), s[2].setComponents(c + a, f + u, p + _, A + v).normalize(), s[3].setComponents(c - a, f - u, p - _, A - v).normalize(), n) s[4].setComponents(l, d, g, y).normalize(), s[5].setComponents(c - l, f - d, p - g, A - y).normalize(); else if (s[4].setComponents(c - l, f - d, p - g, A - y).normalize(), e === _n) s[5].setComponents(c + l, f + d, p + g, A + y).normalize(); else if (e === Hs) s[5].setComponents(l, d, g, y).normalize(); else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e); return this } intersectsObject(t) { if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld); else { let e = t.geometry; e.boundingSphere === null && e.computeBoundingSphere(), bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld) } return this.intersectsSphere(bi) } intersectsSprite(t) { bi.center.set(0, 0, 0); let e = Td.distanceTo(t.center); return bi.radius = .7071067811865476 + e, bi.applyMatrix4(t.matrixWorld), this.intersectsSphere(bi) } intersectsSphere(t) { let e = this.planes, n = t.center, s = -t.radius; for (let r = 0; r < 6; r++)if (e[r].distanceToPoint(n) < s) return !1; return !0 } intersectsBox(t) { let e = this.planes; for (let n = 0; n < 6; n++) { let s = e[n]; if (Jr.x = s.normal.x > 0 ? t.max.x : t.min.x, Jr.y = s.normal.y > 0 ? t.max.y : t.min.y, Jr.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(Jr) < 0) return !1 } return !0 } containsPoint(t) { let e = this.planes; for (let n = 0; n < 6; n++)if (e[n].distanceToPoint(t) < 0) return !1; return !0 } clone() { return new this.constructor().copy(this) } }; var Js = class extends Ge { constructor(t, e, n, s, r, o, a, l, c) { super(t, e, n, s, r, o, a, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0 } }, Ks = class extends Ge { constructor(t, e, n = pi, s, r, o, a = un, l = un, c, h = ns, u = 1) { if (h !== ns && h !== xs) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat"); let d = { width: t, height: e, depth: u }; super(d, s, r, o, a, l, h, n, c), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null } copy(t) { return super.copy(t), this.source = new ss(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this } toJSON(t) { let e = super.toJSON(t); return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e } }, Qs = class extends Ge { constructor(t = null) { super(), this.sourceTexture = t, this.isExternalTexture = !0 } copy(t) { return super.copy(t), this.sourceTexture = t.sourceTexture, this } }; var Ci = class i extends Le { constructor(t = 1, e = 1, n = 1, s = 32, r = 1, o = !1, a = 0, l = Math.PI * 2) { super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t, radiusBottom: e, height: n, radialSegments: s, heightSegments: r, openEnded: o, thetaStart: a, thetaLength: l }; let c = this; s = Math.floor(s), r = Math.floor(r); let h = [], u = [], d = [], f = [], m = 0, _ = [], g = n / 2, p = 0; w(), o === !1 && (t > 0 && v(!0), e > 0 && v(!1)), this.setIndex(h), this.setAttribute("position", new se(u, 3)), this.setAttribute("normal", new se(d, 3)), this.setAttribute("uv", new se(f, 2)); function w() { let y = new I, A = new I, E = 0, C = (e - t) / n; for (let L = 0; L <= r; L++) { let M = [], S = L / r, P = S * (e - t) + t; for (let B = 0; B <= s; B++) { let k = B / s, X = k * l + a, q = Math.sin(X), G = Math.cos(X); A.x = P * q, A.y = -S * n + g, A.z = P * G, u.push(A.x, A.y, A.z), y.set(q, C, G).normalize(), d.push(y.x, y.y, y.z), f.push(k, 1 - S), M.push(m++) } _.push(M) } for (let L = 0; L < s; L++)for (let M = 0; M < r; M++) { let S = _[M][L], P = _[M + 1][L], B = _[M + 1][L + 1], k = _[M][L + 1]; (t > 0 || M !== 0) && (h.push(S, P, k), E += 3), (e > 0 || M !== r - 1) && (h.push(P, B, k), E += 3) } c.addGroup(p, E, 0), p += E } function v(y) { let A = m, E = new ct, C = new I, L = 0, M = y === !0 ? t : e, S = y === !0 ? 1 : -1; for (let B = 1; B <= s; B++)u.push(0, g * S, 0), d.push(0, S, 0), f.push(.5, .5), m++; let P = m; for (let B = 0; B <= s; B++) { let X = B / s * l + a, q = Math.cos(X), G = Math.sin(X); C.x = M * G, C.y = g * S, C.z = M * q, u.push(C.x, C.y, C.z), d.push(0, S, 0), E.x = q * .5 + .5, E.y = G * .5 * S + .5, f.push(E.x, E.y), m++ } for (let B = 0; B < s; B++) { let k = A + B, X = P + B; y === !0 ? h.push(X, X + 1, k) : h.push(X + 1, X, k), L += 3 } c.addGroup(p, L, y === !0 ? 1 : 2), p += L } } copy(t) { return super.copy(t), this.parameters = Object.assign({}, t.parameters), this } static fromJSON(t) { return new i(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength) } }; var rn = class { constructor() { this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null } getPoint() { console.warn("THREE.Curve: .getPoint() not implemented.") } getPointAt(t, e) { let n = this.getUtoTmapping(t); return this.getPoint(n, e) } getPoints(t = 5) { let e = []; for (let n = 0; n <= t; n++)e.push(this.getPoint(n / t)); return e } getSpacedPoints(t = 5) { let e = []; for (let n = 0; n <= t; n++)e.push(this.getPointAt(n / t)); return e } getLength() { let t = this.getLengths(); return t[t.length - 1] } getLengths(t = this.arcLengthDivisions) { if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths; this.needsUpdate = !1; let e = [], n, s = this.getPoint(0), r = 0; e.push(0); for (let o = 1; o <= t; o++)n = this.getPoint(o / t), r += n.distanceTo(s), e.push(r), s = n; return this.cacheArcLengths = e, e } updateArcLengths() { this.needsUpdate = !0, this.getLengths() } getUtoTmapping(t, e = null) { let n = this.getLengths(), s = 0, r = n.length, o; e ? o = e : o = t * n[r - 1]; let a = 0, l = r - 1, c; for (; a <= l;)if (s = Math.floor(a + (l - a) / 2), c = n[s] - o, c < 0) a = s + 1; else if (c > 0) l = s - 1; else { l = s; break } if (s = l, n[s] === o) return s / (r - 1); let h = n[s], d = n[s + 1] - h, f = (o - h) / d; return (s + f) / (r - 1) } getTangent(t, e) { let s = t - 1e-4, r = t + 1e-4; s < 0 && (s = 0), r > 1 && (r = 1); let o = this.getPoint(s), a = this.getPoint(r), l = e || (o.isVector2 ? new ct : new I); return l.copy(a).sub(o).normalize(), l } getTangentAt(t, e) { let n = this.getUtoTmapping(t); return this.getTangent(n, e) } computeFrenetFrames(t, e = !1) { let n = new I, s = [], r = [], o = [], a = new I, l = new we; for (let f = 0; f <= t; f++) { let m = f / t; s[f] = this.getTangentAt(m, new I) } r[0] = new I, o[0] = new I; let c = Number.MAX_VALUE, h = Math.abs(s[0].x), u = Math.abs(s[0].y), d = Math.abs(s[0].z); h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), a.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0], a), o[0].crossVectors(s[0], r[0]); for (let f = 1; f <= t; f++) { if (r[f] = r[f - 1].clone(), o[f] = o[f - 1].clone(), a.crossVectors(s[f - 1], s[f]), a.length() > Number.EPSILON) { a.normalize(); let m = Math.acos($t(s[f - 1].dot(s[f]), -1, 1)); r[f].applyMatrix4(l.makeRotationAxis(a, m)) } o[f].crossVectors(s[f], r[f]) } if (e === !0) { let f = Math.acos($t(r[0].dot(r[t]), -1, 1)); f /= t, s[0].dot(a.crossVectors(r[0], r[t])) > 0 && (f = -f); for (let m = 1; m <= t; m++)r[m].applyMatrix4(l.makeRotationAxis(s[m], f * m)), o[m].crossVectors(s[m], r[m]) } return { tangents: s, normals: r, binormals: o } } clone() { return new this.constructor().copy(this) } copy(t) { return this.arcLengthDivisions = t.arcLengthDivisions, this } toJSON() { let t = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } }; return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t } fromJSON(t) { return this.arcLengthDivisions = t.arcLengthDivisions, this } }, ls = class extends rn { constructor(t = 0, e = 0, n = 1, s = 1, r = 0, o = Math.PI * 2, a = !1, l = 0) { super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l } getPoint(t, e = new ct) { let n = e, s = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, o = Math.abs(r) < Number.EPSILON; for (; r < 0;)r += s; for (; r > s;)r -= s; r < Number.EPSILON && (o ? r = 0 : r = s), this.aClockwise === !0 && !o && (r === s ? r = -s : r = r - s); let a = this.aStartAngle + t * r, l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a); if (this.aRotation !== 0) { let h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = l - this.aX, f = c - this.aY; l = d * h - f * u + this.aX, c = d * u + f * h + this.aY } return n.set(l, c) } copy(t) { return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this } toJSON() { let t = super.toJSON(); return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t } fromJSON(t) { return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this } }, po = class extends ls { constructor(t, e, n, s, r, o) { super(t, e, n, n, s, r, o), this.isArcCurve = !0, this.type = "ArcCurve" } }; function Ql() { let i = 0, t = 0, e = 0, n = 0; function s(r, o, a, l) { i = r, t = a, e = -3 * r + 3 * o - 2 * a - l, n = 2 * r - 2 * o + a + l } return { initCatmullRom: function (r, o, a, l, c) { s(o, a, c * (a - r), c * (l - o)) }, initNonuniformCatmullRom: function (r, o, a, l, c, h, u) { let d = (o - r) / c - (a - r) / (c + h) + (a - o) / h, f = (a - o) / h - (l - o) / (h + u) + (l - a) / u; d *= h, f *= h, s(o, a, d, f) }, calc: function (r) { let o = r * r, a = o * r; return i + t * r + e * o + n * a } } } var Kr = new I, xl = new Ql, yl = new Ql, vl = new Ql, cs = class extends rn { constructor(t = [], e = !1, n = "centripetal", s = .5) { super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s } getPoint(t, e = new I) { let n = e, s = this.points, r = s.length, o = (r - (this.closed ? 0 : 1)) * t, a = Math.floor(o), l = o - a; this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : l === 0 && a === r - 1 && (a = r - 2, l = 1); let c, h; this.closed || a > 0 ? c = s[(a - 1) % r] : (Kr.subVectors(s[0], s[1]).add(s[0]), c = Kr); let u = s[a % r], d = s[(a + 1) % r]; if (this.closed || a + 2 < r ? h = s[(a + 2) % r] : (Kr.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Kr), this.curveType === "centripetal" || this.curveType === "chordal") { let f = this.curveType === "chordal" ? .5 : .25, m = Math.pow(c.distanceToSquared(u), f), _ = Math.pow(u.distanceToSquared(d), f), g = Math.pow(d.distanceToSquared(h), f); _ < 1e-4 && (_ = 1), m < 1e-4 && (m = _), g < 1e-4 && (g = _), xl.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, m, _, g), yl.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, m, _, g), vl.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, m, _, g) } else this.curveType === "catmullrom" && (xl.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), yl.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), vl.initCatmullRom(c.z, u.z, d.z, h.z, this.tension)); return n.set(xl.calc(l), yl.calc(l), vl.calc(l)), n } copy(t) { super.copy(t), this.points = []; for (let e = 0, n = t.points.length; e < n; e++) { let s = t.points[e]; this.points.push(s.clone()) } return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this } toJSON() { let t = super.toJSON(); t.points = []; for (let e = 0, n = this.points.length; e < n; e++) { let s = this.points[e]; t.points.push(s.toArray()) } return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t } fromJSON(t) { super.fromJSON(t), this.points = []; for (let e = 0, n = t.points.length; e < n; e++) { let s = t.points[e]; this.points.push(new I().fromArray(s)) } return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this } }; function Kc(i, t, e, n, s) { let r = (n - t) * .5, o = (s - e) * .5, a = i * i, l = i * a; return (2 * e - 2 * n + r + o) * l + (-3 * e + 3 * n - 2 * r - o) * a + r * i + e } function Ed(i, t) { let e = 1 - i; return e * e * t } function Ad(i, t) { return 2 * (1 - i) * i * t } function Cd(i, t) { return i * i * t } function Bs(i, t, e, n) { return Ed(i, t) + Ad(i, e) + Cd(i, n) } function Rd(i, t) { let e = 1 - i; return e * e * e * t } function Id(i, t) { let e = 1 - i; return 3 * e * e * i * t } function Pd(i, t) { return 3 * (1 - i) * i * i * t } function Ld(i, t) { return i * i * i * t } function zs(i, t, e, n, s) { return Rd(i, t) + Id(i, e) + Pd(i, n) + Ld(i, s) } var js = class extends rn { constructor(t = new ct, e = new ct, n = new ct, s = new ct) { super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s } getPoint(t, e = new ct) { let n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3; return n.set(zs(t, s.x, r.x, o.x, a.x), zs(t, s.y, r.y, o.y, a.y)), n } copy(t) { return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this } toJSON() { let t = super.toJSON(); return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t } fromJSON(t) { return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this } }, mo = class extends rn { constructor(t = new I, e = new I, n = new I, s = new I) { super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s } getPoint(t, e = new I) { let n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3; return n.set(zs(t, s.x, r.x, o.x, a.x), zs(t, s.y, r.y, o.y, a.y), zs(t, s.z, r.z, o.z, a.z)), n } copy(t) { return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this } toJSON() { let t = super.toJSON(); return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t } fromJSON(t) { return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this } }, tr = class extends rn { constructor(t = new ct, e = new ct) { super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e } getPoint(t, e = new ct) { let n = e; return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n } getPointAt(t, e) { return this.getPoint(t, e) } getTangent(t, e = new ct) { return e.subVectors(this.v2, this.v1).normalize() } getTangentAt(t, e) { return this.getTangent(t, e) } copy(t) { return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this } toJSON() { let t = super.toJSON(); return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t } fromJSON(t) { return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this } }, go = class extends rn { constructor(t = new I, e = new I) { super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e } getPoint(t, e = new I) { let n = e; return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n } getPointAt(t, e) { return this.getPoint(t, e) } getTangent(t, e = new I) { return e.subVectors(this.v2, this.v1).normalize() } getTangentAt(t, e) { return this.getTangent(t, e) } copy(t) { return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this } toJSON() { let t = super.toJSON(); return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t } fromJSON(t) { return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this } }, er = class extends rn { constructor(t = new ct, e = new ct, n = new ct) { super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n } getPoint(t, e = new ct) { let n = e, s = this.v0, r = this.v1, o = this.v2; return n.set(Bs(t, s.x, r.x, o.x), Bs(t, s.y, r.y, o.y)), n } copy(t) { return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this } toJSON() { let t = super.toJSON(); return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t } fromJSON(t) { return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this } }, nr = class extends rn { constructor(t = new I, e = new I, n = new I) { super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n } getPoint(t, e = new I) { let n = e, s = this.v0, r = this.v1, o = this.v2; return n.set(Bs(t, s.x, r.x, o.x), Bs(t, s.y, r.y, o.y), Bs(t, s.z, r.z, o.z)), n } copy(t) { return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this } toJSON() { let t = super.toJSON(); return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t } fromJSON(t) { return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this } }, ir = class extends rn { constructor(t = []) { super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t } getPoint(t, e = new ct) { let n = e, s = this.points, r = (s.length - 1) * t, o = Math.floor(r), a = r - o, l = s[o === 0 ? o : o - 1], c = s[o], h = s[o > s.length - 2 ? s.length - 1 : o + 1], u = s[o > s.length - 3 ? s.length - 1 : o + 2]; return n.set(Kc(a, l.x, c.x, h.x, u.x), Kc(a, l.y, c.y, h.y, u.y)), n } copy(t) { super.copy(t), this.points = []; for (let e = 0, n = t.points.length; e < n; e++) { let s = t.points[e]; this.points.push(s.clone()) } return this } toJSON() { let t = super.toJSON(); t.points = []; for (let e = 0, n = this.points.length; e < n; e++) { let s = this.points[e]; t.points.push(s.toArray()) } return t } fromJSON(t) { super.fromJSON(t), this.points = []; for (let e = 0, n = t.points.length; e < n; e++) { let s = t.points[e]; this.points.push(new ct().fromArray(s)) } return this } }, _o = Object.freeze({ __proto__: null, ArcCurve: po, CatmullRomCurve3: cs, CubicBezierCurve: js, CubicBezierCurve3: mo, EllipseCurve: ls, LineCurve: tr, LineCurve3: go, QuadraticBezierCurve: er, QuadraticBezierCurve3: nr, SplineCurve: ir }), xo = class extends rn { constructor() { super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1 } add(t) { this.curves.push(t) } closePath() { let t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1); if (!t.equals(e)) { let n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3"; this.curves.push(new _o[n](e, t)) } return this } getPoint(t, e) { let n = t * this.getLength(), s = this.getCurveLengths(), r = 0; for (; r < s.length;) { if (s[r] >= n) { let o = s[r] - n, a = this.curves[r], l = a.getLength(), c = l === 0 ? 0 : 1 - o / l; return a.getPointAt(c, e) } r++ } return null } getLength() { let t = this.getCurveLengths(); return t[t.length - 1] } updateArcLengths() { this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths() } getCurveLengths() { if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths; let t = [], e = 0; for (let n = 0, s = this.curves.length; n < s; n++)e += this.curves[n].getLength(), t.push(e); return this.cacheLengths = t, t } getSpacedPoints(t = 40) { let e = []; for (let n = 0; n <= t; n++)e.push(this.getPoint(n / t)); return this.autoClose && e.push(e[0]), e } getPoints(t = 12) { let e = [], n; for (let s = 0, r = this.curves; s < r.length; s++) { let o = r[s], a = o.isEllipseCurve ? t * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? t * o.points.length : t, l = o.getPoints(a); for (let c = 0; c < l.length; c++) { let h = l[c]; n && n.equals(h) || (e.push(h), n = h) } } return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e } copy(t) { super.copy(t), this.curves = []; for (let e = 0, n = t.curves.length; e < n; e++) { let s = t.curves[e]; this.curves.push(s.clone()) } return this.autoClose = t.autoClose, this } toJSON() { let t = super.toJSON(); t.autoClose = this.autoClose, t.curves = []; for (let e = 0, n = this.curves.length; e < n; e++) { let s = this.curves[e]; t.curves.push(s.toJSON()) } return t } fromJSON(t) { super.fromJSON(t), this.autoClose = t.autoClose, this.curves = []; for (let e = 0, n = t.curves.length; e < n; e++) { let s = t.curves[e]; this.curves.push(new _o[s.type]().fromJSON(s)) } return this } }, hs = class extends xo { constructor(t) { super(), this.type = "Path", this.currentPoint = new ct, t && this.setFromPoints(t) } setFromPoints(t) { this.moveTo(t[0].x, t[0].y); for (let e = 1, n = t.length; e < n; e++)this.lineTo(t[e].x, t[e].y); return this } moveTo(t, e) { return this.currentPoint.set(t, e), this } lineTo(t, e) { let n = new tr(this.currentPoint.clone(), new ct(t, e)); return this.curves.push(n), this.currentPoint.set(t, e), this } quadraticCurveTo(t, e, n, s) { let r = new er(this.currentPoint.clone(), new ct(t, e), new ct(n, s)); return this.curves.push(r), this.currentPoint.set(n, s), this } bezierCurveTo(t, e, n, s, r, o) { let a = new js(this.currentPoint.clone(), new ct(t, e), new ct(n, s), new ct(r, o)); return this.curves.push(a), this.currentPoint.set(r, o), this } splineThru(t) { let e = [this.currentPoint.clone()].concat(t), n = new ir(e); return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this } arc(t, e, n, s, r, o) { let a = this.currentPoint.x, l = this.currentPoint.y; return this.absarc(t + a, e + l, n, s, r, o), this } absarc(t, e, n, s, r, o) { return this.absellipse(t, e, n, n, s, r, o), this } ellipse(t, e, n, s, r, o, a, l) { let c = this.currentPoint.x, h = this.currentPoint.y; return this.absellipse(t + c, e + h, n, s, r, o, a, l), this } absellipse(t, e, n, s, r, o, a, l) { let c = new ls(t, e, n, s, r, o, a, l); if (this.curves.length > 0) { let u = c.getPoint(0); u.equals(this.currentPoint) || this.lineTo(u.x, u.y) } this.curves.push(c); let h = c.getPoint(1); return this.currentPoint.copy(h), this } copy(t) { return super.copy(t), this.currentPoint.copy(t.currentPoint), this } toJSON() { let t = super.toJSON(); return t.currentPoint = this.currentPoint.toArray(), t } fromJSON(t) { return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this } }, xn = class extends hs { constructor(t) { super(t), this.uuid = ys(), this.type = "Shape", this.holes = [] } getPointsHoles(t) { let e = []; for (let n = 0, s = this.holes.length; n < s; n++)e[n] = this.holes[n].getPoints(t); return e } extractPoints(t) { return { shape: this.getPoints(t), holes: this.getPointsHoles(t) } } copy(t) { super.copy(t), this.holes = []; for (let e = 0, n = t.holes.length; e < n; e++) { let s = t.holes[e]; this.holes.push(s.clone()) } return this } toJSON() { let t = super.toJSON(); t.uuid = this.uuid, t.holes = []; for (let e = 0, n = this.holes.length; e < n; e++) { let s = this.holes[e]; t.holes.push(s.toJSON()) } return t } fromJSON(t) { super.fromJSON(t), this.uuid = t.uuid, this.holes = []; for (let e = 0, n = t.holes.length; e < n; e++) { let s = t.holes[e]; this.holes.push(new hs().fromJSON(s)) } return this } }; function Dd(i, t, e = 2) { let n = t && t.length, s = n ? t[0] * e : i.length, r = Yh(i, 0, s, e, !0), o = []; if (!r || r.next === r.prev) return o; let a, l, c; if (n && (r = Bd(i, t, r, e)), i.length > 80 * e) { a = 1 / 0, l = 1 / 0; let h = -1 / 0, u = -1 / 0; for (let d = e; d < s; d += e) { let f = i[d], m = i[d + 1]; f < a && (a = f), m < l && (l = m), f > h && (h = f), m > u && (u = m) } c = Math.max(h - a, u - l), c = c !== 0 ? 32767 / c : 0 } return sr(r, o, e, a, l, c, 0), o } function Yh(i, t, e, n, s) { let r; if (s === $d(i, t, e, n) > 0) for (let o = t; o < e; o += n)r = Qc(o / n | 0, i[o], i[o + 1], r); else for (let o = e - n; o >= t; o -= n)r = Qc(o / n | 0, i[o], i[o + 1], r); return r && us(r, r.next) && (or(r), r = r.next), r } function Ri(i, t) { if (!i) return i; t || (t = i); let e = i, n; do if (n = !1, !e.steiner && (us(e, e.next) || Se(e.prev, e, e.next) === 0)) { if (or(e), e = t = e.prev, e === e.next) break; n = !0 } else e = e.next; while (n || e !== t); return t } function sr(i, t, e, n, s, r, o) { if (!i) return; !o && r && Gd(i, n, s, r); let a = i; for (; i.prev !== i.next;) { let l = i.prev, c = i.next; if (r ? Nd(i, n, s, r) : Ud(i)) { t.push(l.i, i.i, c.i), or(i), i = c.next, a = c.next; continue } if (i = c, i === a) { o ? o === 1 ? (i = Fd(Ri(i), t), sr(i, t, e, n, s, r, 2)) : o === 2 && Od(i, t, e, n, s, r) : sr(Ri(i), t, e, n, s, r, 1); break } } } function Ud(i) { let t = i.prev, e = i, n = i.next; if (Se(t, e, n) >= 0) return !1; let s = t.x, r = e.x, o = n.x, a = t.y, l = e.y, c = n.y, h = Math.min(s, r, o), u = Math.min(a, l, c), d = Math.max(s, r, o), f = Math.max(a, l, c), m = n.next; for (; m !== t;) { if (m.x >= h && m.x <= d && m.y >= u && m.y <= f && Os(s, a, r, l, o, c, m.x, m.y) && Se(m.prev, m, m.next) >= 0) return !1; m = m.next } return !0 } function Nd(i, t, e, n) { let s = i.prev, r = i, o = i.next; if (Se(s, r, o) >= 0) return !1; let a = s.x, l = r.x, c = o.x, h = s.y, u = r.y, d = o.y, f = Math.min(a, l, c), m = Math.min(h, u, d), _ = Math.max(a, l, c), g = Math.max(h, u, d), p = Cl(f, m, t, e, n), w = Cl(_, g, t, e, n), v = i.prevZ, y = i.nextZ; for (; v && v.z >= p && y && y.z <= w;) { if (v.x >= f && v.x <= _ && v.y >= m && v.y <= g && v !== s && v !== o && Os(a, h, l, u, c, d, v.x, v.y) && Se(v.prev, v, v.next) >= 0 || (v = v.prevZ, y.x >= f && y.x <= _ && y.y >= m && y.y <= g && y !== s && y !== o && Os(a, h, l, u, c, d, y.x, y.y) && Se(y.prev, y, y.next) >= 0)) return !1; y = y.nextZ } for (; v && v.z >= p;) { if (v.x >= f && v.x <= _ && v.y >= m && v.y <= g && v !== s && v !== o && Os(a, h, l, u, c, d, v.x, v.y) && Se(v.prev, v, v.next) >= 0) return !1; v = v.prevZ } for (; y && y.z <= w;) { if (y.x >= f && y.x <= _ && y.y >= m && y.y <= g && y !== s && y !== o && Os(a, h, l, u, c, d, y.x, y.y) && Se(y.prev, y, y.next) >= 0) return !1; y = y.nextZ } return !0 } function Fd(i, t) { let e = i; do { let n = e.prev, s = e.next.next; !us(n, s) && $h(n, e, e.next, s) && rr(n, s) && rr(s, n) && (t.push(n.i, e.i, s.i), or(e), or(e.next), e = i = s), e = e.next } while (e !== i); return Ri(e) } function Od(i, t, e, n, s, r) { let o = i; do { let a = o.next.next; for (; a !== o.prev;) { if (o.i !== a.i && qd(o, a)) { let l = Jh(o, a); o = Ri(o, o.next), l = Ri(l, l.next), sr(o, t, e, n, s, r, 0), sr(l, t, e, n, s, r, 0); return } a = a.next } o = o.next } while (o !== i) } function Bd(i, t, e, n) { let s = []; for (let r = 0, o = t.length; r < o; r++) { let a = t[r] * n, l = r < o - 1 ? t[r + 1] * n : i.length, c = Yh(i, a, l, n, !1); c === c.next && (c.steiner = !0), s.push(Xd(c)) } s.sort(zd); for (let r = 0; r < s.length; r++)e = kd(s[r], e); return e } function zd(i, t) { let e = i.x - t.x; if (e === 0 && (e = i.y - t.y, e === 0)) { let n = (i.next.y - i.y) / (i.next.x - i.x), s = (t.next.y - t.y) / (t.next.x - t.x); e = n - s } return e } function kd(i, t) { let e = Vd(i, t); if (!e) return t; let n = Jh(e, i); return Ri(n, n.next), Ri(e, e.next) } function Vd(i, t) { let e = t, n = i.x, s = i.y, r = -1 / 0, o; if (us(i, e)) return e; do { if (us(i, e.next)) return e.next; if (s <= e.y && s >= e.next.y && e.next.y !== e.y) { let u = e.x + (s - e.y) * (e.next.x - e.x) / (e.next.y - e.y); if (u <= n && u > r && (r = u, o = e.x < e.next.x ? e : e.next, u === n)) return o } e = e.next } while (e !== t); if (!o) return null; let a = o, l = o.x, c = o.y, h = 1 / 0; e = o; do { if (n >= e.x && e.x >= l && n !== e.x && Zh(s < c ? n : r, s, l, c, s < c ? r : n, s, e.x, e.y)) { let u = Math.abs(s - e.y) / (n - e.x); rr(e, i) && (u < h || u === h && (e.x > o.x || e.x === o.x && Hd(o, e))) && (o = e, h = u) } e = e.next } while (e !== a); return o } function Hd(i, t) { return Se(i.prev, i, t.prev) < 0 && Se(t.next, i, i.next) < 0 } function Gd(i, t, e, n) { let s = i; do s.z === 0 && (s.z = Cl(s.x, s.y, t, e, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next; while (s !== i); s.prevZ.nextZ = null, s.prevZ = null, Wd(s) } function Wd(i) { let t, e = 1; do { let n = i, s; i = null; let r = null; for (t = 0; n;) { t++; let o = n, a = 0; for (let c = 0; c < e && (a++, o = o.nextZ, !!o); c++); let l = e; for (; a > 0 || l > 0 && o;)a !== 0 && (l === 0 || !o || n.z <= o.z) ? (s = n, n = n.nextZ, a--) : (s = o, o = o.nextZ, l--), r ? r.nextZ = s : i = s, s.prevZ = r, r = s; n = o } r.nextZ = null, e *= 2 } while (t > 1); return i } function Cl(i, t, e, n, s) { return i = (i - e) * s | 0, t = (t - n) * s | 0, i = (i | i << 8) & 16711935, i = (i | i << 4) & 252645135, i = (i | i << 2) & 858993459, i = (i | i << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, i | t << 1 } function Xd(i) { let t = i, e = i; do (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next; while (t !== i); return e } function Zh(i, t, e, n, s, r, o, a) { return (s - o) * (t - a) >= (i - o) * (r - a) && (i - o) * (n - a) >= (e - o) * (t - a) && (e - o) * (r - a) >= (s - o) * (n - a) } function Os(i, t, e, n, s, r, o, a) { return !(i === o && t === a) && Zh(i, t, e, n, s, r, o, a) } function qd(i, t) { return i.next.i !== t.i && i.prev.i !== t.i && !Yd(i, t) && (rr(i, t) && rr(t, i) && Zd(i, t) && (Se(i.prev, i, t.prev) || Se(i, t.prev, t)) || us(i, t) && Se(i.prev, i, i.next) > 0 && Se(t.prev, t, t.next) > 0) } function Se(i, t, e) { return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y) } function us(i, t) { return i.x === t.x && i.y === t.y } function $h(i, t, e, n) { let s = jr(Se(i, t, e)), r = jr(Se(i, t, n)), o = jr(Se(e, n, i)), a = jr(Se(e, n, t)); return !!(s !== r && o !== a || s === 0 && Qr(i, e, t) || r === 0 && Qr(i, n, t) || o === 0 && Qr(e, i, n) || a === 0 && Qr(e, t, n)) } function Qr(i, t, e) { return t.x <= Math.max(i.x, e.x) && t.x >= Math.min(i.x, e.x) && t.y <= Math.max(i.y, e.y) && t.y >= Math.min(i.y, e.y) } function jr(i) { return i > 0 ? 1 : i < 0 ? -1 : 0 } function Yd(i, t) { let e = i; do { if (e.i !== i.i && e.next.i !== i.i && e.i !== t.i && e.next.i !== t.i && $h(e, e.next, i, t)) return !0; e = e.next } while (e !== i); return !1 } function rr(i, t) { return Se(i.prev, i, i.next) < 0 ? Se(i, t, i.next) >= 0 && Se(i, i.prev, t) >= 0 : Se(i, t, i.prev) < 0 || Se(i, i.next, t) < 0 } function Zd(i, t) { let e = i, n = !1, s = (i.x + t.x) / 2, r = (i.y + t.y) / 2; do e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next; while (e !== i); return n } function Jh(i, t) { let e = Rl(i.i, i.x, i.y), n = Rl(t.i, t.x, t.y), s = i.next, r = t.prev; return i.next = t, t.prev = i, e.next = s, s.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n } function Qc(i, t, e, n) { let s = Rl(i, t, e); return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s } function or(i) { i.next.prev = i.prev, i.prev.next = i.next, i.prevZ && (i.prevZ.nextZ = i.nextZ), i.nextZ && (i.nextZ.prevZ = i.prevZ) } function Rl(i, t, e) { return { i, x: t, y: e, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: !1 } } function $d(i, t, e, n) { let s = 0; for (let r = t, o = e - n; r < e; r += n)s += (i[o] - i[r]) * (i[r + 1] + i[o + 1]), o = r; return s } var Il = class { static triangulate(t, e, n = 2) { return Dd(t, e, n) } }, oi = class i { static area(t) { let e = t.length, n = 0; for (let s = e - 1, r = 0; r < e; s = r++)n += t[s].x * t[r].y - t[r].x * t[s].y; return n * .5 } static isClockWise(t) { return i.area(t) < 0 } static triangulateShape(t, e) { let n = [], s = [], r = []; jc(t), th(n, t); let o = t.length; e.forEach(jc); for (let l = 0; l < e.length; l++)s.push(o), o += e[l].length, th(n, e[l]); let a = Il.triangulate(n, s); for (let l = 0; l < a.length; l += 3)r.push(a.slice(l, l + 3)); return r } }; function jc(i) { let t = i.length; t > 2 && i[t - 1].equals(i[0]) && i.pop() } function th(i, t) { for (let e = 0; e < t.length; e++)i.push(t[e].x), i.push(t[e].y) } var hi = class i extends Le { constructor(t = new xn([new ct(.5, .5), new ct(-.5, .5), new ct(-.5, -.5), new ct(.5, -.5)]), e = {}) { super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t, options: e }, t = Array.isArray(t) ? t : [t]; let n = this, s = [], r = []; for (let a = 0, l = t.length; a < l; a++) { let c = t[a]; o(c) } this.setAttribute("position", new se(s, 3)), this.setAttribute("uv", new se(r, 2)), this.computeVertexNormals(); function o(a) { let l = [], c = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, u = e.depth !== void 0 ? e.depth : 1, d = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0, f = e.bevelThickness !== void 0 ? e.bevelThickness : .2, m = e.bevelSize !== void 0 ? e.bevelSize : f - .1, _ = e.bevelOffset !== void 0 ? e.bevelOffset : 0, g = e.bevelSegments !== void 0 ? e.bevelSegments : 3, p = e.extrudePath, w = e.UVGenerator !== void 0 ? e.UVGenerator : Jd, v, y = !1, A, E, C, L; p && (v = p.getSpacedPoints(h), y = !0, d = !1, A = p.computeFrenetFrames(h, !1), E = new I, C = new I, L = new I), d || (g = 0, f = 0, m = 0, _ = 0); let M = a.extractPoints(c), S = M.shape, P = M.holes; if (!oi.isClockWise(S)) { S = S.reverse(); for (let tt = 0, K = P.length; tt < K; tt++) { let J = P[tt]; oi.isClockWise(J) && (P[tt] = J.reverse()) } } function k(tt) { let J = 10000000000000001e-36, $ = tt[0]; for (let ht = 1; ht <= tt.length; ht++) { let it = ht % tt.length, ut = tt[it], kt = ut.x - $.x, zt = ut.y - $.y, T = kt * kt + zt * zt, x = Math.max(Math.abs(ut.x), Math.abs(ut.y), Math.abs($.x), Math.abs($.y)), F = J * x * x; if (T <= F) { tt.splice(it, 1), ht--; continue } $ = ut } } k(S), P.forEach(k); let X = P.length, q = S; for (let tt = 0; tt < X; tt++) { let K = P[tt]; S = S.concat(K) } function G(tt, K, J) { return K || console.error("THREE.ExtrudeGeometry: vec does not exist"), tt.clone().addScaledVector(K, J) } let nt = S.length; function W(tt, K, J) { let $, ht, it, ut = tt.x - K.x, kt = tt.y - K.y, zt = J.x - tt.x, T = J.y - tt.y, x = ut * ut + kt * kt, F = ut * T - kt * zt; if (Math.abs(F) > Number.EPSILON) { let H = Math.sqrt(x), j = Math.sqrt(zt * zt + T * T), Y = K.x - kt / H, Rt = K.y + ut / H, lt = J.x - T / j, Et = J.y + zt / j, At = ((lt - Y) * T - (Et - Rt) * zt) / (ut * T - kt * zt); $ = Y + ut * At - tt.x, ht = Rt + kt * At - tt.y; let st = $ * $ + ht * ht; if (st <= 2) return new ct($, ht); it = Math.sqrt(st / 2) } else { let H = !1; ut > Number.EPSILON ? zt > Number.EPSILON && (H = !0) : ut < -Number.EPSILON ? zt < -Number.EPSILON && (H = !0) : Math.sign(kt) === Math.sign(T) && (H = !0), H ? ($ = -kt, ht = ut, it = Math.sqrt(x)) : ($ = ut, ht = kt, it = Math.sqrt(x / 2)) } return new ct($ / it, ht / it) } let dt = []; for (let tt = 0, K = q.length, J = K - 1, $ = tt + 1; tt < K; tt++, J++, $++)J === K && (J = 0), $ === K && ($ = 0), dt[tt] = W(q[tt], q[J], q[$]); let xt = [], Mt, Ht = dt.concat(); for (let tt = 0, K = X; tt < K; tt++) { let J = P[tt]; Mt = []; for (let $ = 0, ht = J.length, it = ht - 1, ut = $ + 1; $ < ht; $++, it++, ut++)it === ht && (it = 0), ut === ht && (ut = 0), Mt[$] = W(J[$], J[it], J[ut]); xt.push(Mt), Ht = Ht.concat(Mt) } let jt; if (g === 0) jt = oi.triangulateShape(q, P); else { let tt = [], K = []; for (let J = 0; J < g; J++) { let $ = J / g, ht = f * Math.cos($ * Math.PI / 2), it = m * Math.sin($ * Math.PI / 2) + _; for (let ut = 0, kt = q.length; ut < kt; ut++) { let zt = G(q[ut], dt[ut], it); Pt(zt.x, zt.y, -ht), $ === 0 && tt.push(zt) } for (let ut = 0, kt = X; ut < kt; ut++) { let zt = P[ut]; Mt = xt[ut]; let T = []; for (let x = 0, F = zt.length; x < F; x++) { let H = G(zt[x], Mt[x], it); Pt(H.x, H.y, -ht), $ === 0 && T.push(H) } $ === 0 && K.push(T) } } jt = oi.triangulateShape(tt, K) } let ae = jt.length, ee = m + _; for (let tt = 0; tt < nt; tt++) { let K = d ? G(S[tt], Ht[tt], ee) : S[tt]; y ? (C.copy(A.normals[0]).multiplyScalar(K.x), E.copy(A.binormals[0]).multiplyScalar(K.y), L.copy(v[0]).add(C).add(E), Pt(L.x, L.y, L.z)) : Pt(K.x, K.y, 0) } for (let tt = 1; tt <= h; tt++)for (let K = 0; K < nt; K++) { let J = d ? G(S[K], Ht[K], ee) : S[K]; y ? (C.copy(A.normals[tt]).multiplyScalar(J.x), E.copy(A.binormals[tt]).multiplyScalar(J.y), L.copy(v[tt]).add(C).add(E), Pt(L.x, L.y, L.z)) : Pt(J.x, J.y, u / h * tt) } for (let tt = g - 1; tt >= 0; tt--) { let K = tt / g, J = f * Math.cos(K * Math.PI / 2), $ = m * Math.sin(K * Math.PI / 2) + _; for (let ht = 0, it = q.length; ht < it; ht++) { let ut = G(q[ht], dt[ht], $); Pt(ut.x, ut.y, u + J) } for (let ht = 0, it = P.length; ht < it; ht++) { let ut = P[ht]; Mt = xt[ht]; for (let kt = 0, zt = ut.length; kt < zt; kt++) { let T = G(ut[kt], Mt[kt], $); y ? Pt(T.x, T.y + v[h - 1].y, v[h - 1].x + J) : Pt(T.x, T.y, u + J) } } } Z(), et(); function Z() { let tt = s.length / 3; if (d) { let K = 0, J = nt * K; for (let $ = 0; $ < ae; $++) { let ht = jt[$]; Tt(ht[2] + J, ht[1] + J, ht[0] + J) } K = h + g * 2, J = nt * K; for (let $ = 0; $ < ae; $++) { let ht = jt[$]; Tt(ht[0] + J, ht[1] + J, ht[2] + J) } } else { for (let K = 0; K < ae; K++) { let J = jt[K]; Tt(J[2], J[1], J[0]) } for (let K = 0; K < ae; K++) { let J = jt[K]; Tt(J[0] + nt * h, J[1] + nt * h, J[2] + nt * h) } } n.addGroup(tt, s.length / 3 - tt, 0) } function et() { let tt = s.length / 3, K = 0; bt(q, K), K += q.length; for (let J = 0, $ = P.length; J < $; J++) { let ht = P[J]; bt(ht, K), K += ht.length } n.addGroup(tt, s.length / 3 - tt, 1) } function bt(tt, K) { let J = tt.length; for (; --J >= 0;) { let $ = J, ht = J - 1; ht < 0 && (ht = tt.length - 1); for (let it = 0, ut = h + g * 2; it < ut; it++) { let kt = nt * it, zt = nt * (it + 1), T = K + $ + kt, x = K + ht + kt, F = K + ht + zt, H = K + $ + zt; Kt(T, x, F, H) } } } function Pt(tt, K, J) { l.push(tt), l.push(K), l.push(J) } function Tt(tt, K, J) { de(tt), de(K), de(J); let $ = s.length / 3, ht = w.generateTopUV(n, s, $ - 3, $ - 2, $ - 1); R(ht[0]), R(ht[1]), R(ht[2]) } function Kt(tt, K, J, $) { de(tt), de(K), de($), de(K), de(J), de($); let ht = s.length / 3, it = w.generateSideWallUV(n, s, ht - 6, ht - 3, ht - 2, ht - 1); R(it[0]), R(it[1]), R(it[3]), R(it[1]), R(it[2]), R(it[3]) } function de(tt) { s.push(l[tt * 3 + 0]), s.push(l[tt * 3 + 1]), s.push(l[tt * 3 + 2]) } function R(tt) { r.push(tt.x), r.push(tt.y) } } } copy(t) { return super.copy(t), this.parameters = Object.assign({}, t.parameters), this } toJSON() { let t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options; return Kd(e, n, t) } static fromJSON(t, e) { let n = []; for (let r = 0, o = t.shapes.length; r < o; r++) { let a = e[t.shapes[r]]; n.push(a) } let s = t.options.extrudePath; return s !== void 0 && (t.options.extrudePath = new _o[s.type]().fromJSON(s)), new i(n, t.options) } }, Jd = { generateTopUV: function (i, t, e, n, s) { let r = t[e * 3], o = t[e * 3 + 1], a = t[n * 3], l = t[n * 3 + 1], c = t[s * 3], h = t[s * 3 + 1]; return [new ct(r, o), new ct(a, l), new ct(c, h)] }, generateSideWallUV: function (i, t, e, n, s, r) { let o = t[e * 3], a = t[e * 3 + 1], l = t[e * 3 + 2], c = t[n * 3], h = t[n * 3 + 1], u = t[n * 3 + 2], d = t[s * 3], f = t[s * 3 + 1], m = t[s * 3 + 2], _ = t[r * 3], g = t[r * 3 + 1], p = t[r * 3 + 2]; return Math.abs(a - h) < Math.abs(o - c) ? [new ct(o, 1 - l), new ct(c, 1 - u), new ct(d, 1 - m), new ct(_, 1 - p)] : [new ct(a, 1 - l), new ct(h, 1 - u), new ct(f, 1 - m), new ct(g, 1 - p)] } }; function Kd(i, t, e) { if (e.shapes = [], Array.isArray(i)) for (let n = 0, s = i.length; n < s; n++) { let r = i[n]; e.shapes.push(r.uuid) } else e.shapes.push(i.uuid); return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e } var ds = class i extends Le { constructor(t = [new ct(0, -.5), new ct(.5, 0), new ct(0, .5)], e = 12, n = 0, s = Math.PI * 2) { super(), this.type = "LatheGeometry", this.parameters = { points: t, segments: e, phiStart: n, phiLength: s }, e = Math.floor(e), s = $t(s, 0, Math.PI * 2); let r = [], o = [], a = [], l = [], c = [], h = 1 / e, u = new I, d = new ct, f = new I, m = new I, _ = new I, g = 0, p = 0; for (let w = 0; w <= t.length - 1; w++)switch (w) { case 0: g = t[w + 1].x - t[w].x, p = t[w + 1].y - t[w].y, f.x = p * 1, f.y = -g, f.z = p * 0, _.copy(f), f.normalize(), l.push(f.x, f.y, f.z); break; case t.length - 1: l.push(_.x, _.y, _.z); break; default: g = t[w + 1].x - t[w].x, p = t[w + 1].y - t[w].y, f.x = p * 1, f.y = -g, f.z = p * 0, m.copy(f), f.x += _.x, f.y += _.y, f.z += _.z, f.normalize(), l.push(f.x, f.y, f.z), _.copy(m) }for (let w = 0; w <= e; w++) { let v = n + w * h * s, y = Math.sin(v), A = Math.cos(v); for (let E = 0; E <= t.length - 1; E++) { u.x = t[E].x * y, u.y = t[E].y, u.z = t[E].x * A, o.push(u.x, u.y, u.z), d.x = w / e, d.y = E / (t.length - 1), a.push(d.x, d.y); let C = l[3 * E + 0] * y, L = l[3 * E + 1], M = l[3 * E + 0] * A; c.push(C, L, M) } } for (let w = 0; w < e; w++)for (let v = 0; v < t.length - 1; v++) { let y = v + w * t.length, A = y, E = y + t.length, C = y + t.length + 1, L = y + 1; r.push(A, E, L), r.push(C, L, E) } this.setIndex(r), this.setAttribute("position", new se(o, 3)), this.setAttribute("uv", new se(a, 2)), this.setAttribute("normal", new se(c, 3)) } copy(t) { return super.copy(t), this.parameters = Object.assign({}, t.parameters), this } static fromJSON(t) { return new i(t.points, t.segments, t.phiStart, t.phiLength) } }; var Wn = class i extends Le { constructor(t = 1, e = 1, n = 1, s = 1) { super(), this.type = "PlaneGeometry", this.parameters = { width: t, height: e, widthSegments: n, heightSegments: s }; let r = t / 2, o = e / 2, a = Math.floor(n), l = Math.floor(s), c = a + 1, h = l + 1, u = t / a, d = e / l, f = [], m = [], _ = [], g = []; for (let p = 0; p < h; p++) { let w = p * d - o; for (let v = 0; v < c; v++) { let y = v * u - r; m.push(y, -w, 0), _.push(0, 0, 1), g.push(v / a), g.push(1 - p / l) } } for (let p = 0; p < l; p++)for (let w = 0; w < a; w++) { let v = w + c * p, y = w + c * (p + 1), A = w + 1 + c * (p + 1), E = w + 1 + c * p; f.push(v, y, E), f.push(y, A, E) } this.setIndex(f), this.setAttribute("position", new se(m, 3)), this.setAttribute("normal", new se(_, 3)), this.setAttribute("uv", new se(g, 2)) } copy(t) { return super.copy(t), this.parameters = Object.assign({}, t.parameters), this } static fromJSON(t) { return new i(t.width, t.height, t.widthSegments, t.heightSegments) } }; var fs = class i extends Le { constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, o = 0, a = Math.PI) { super(), this.type = "SphereGeometry", this.parameters = { radius: t, widthSegments: e, heightSegments: n, phiStart: s, phiLength: r, thetaStart: o, thetaLength: a }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n)); let l = Math.min(o + a, Math.PI), c = 0, h = [], u = new I, d = new I, f = [], m = [], _ = [], g = []; for (let p = 0; p <= n; p++) { let w = [], v = p / n, y = 0; p === 0 && o === 0 ? y = .5 / e : p === n && l === Math.PI && (y = -.5 / e); for (let A = 0; A <= e; A++) { let E = A / e; u.x = -t * Math.cos(s + E * r) * Math.sin(o + v * a), u.y = t * Math.cos(o + v * a), u.z = t * Math.sin(s + E * r) * Math.sin(o + v * a), m.push(u.x, u.y, u.z), d.copy(u).normalize(), _.push(d.x, d.y, d.z), g.push(E + y, 1 - v), w.push(c++) } h.push(w) } for (let p = 0; p < n; p++)for (let w = 0; w < e; w++) { let v = h[p][w + 1], y = h[p][w], A = h[p + 1][w], E = h[p + 1][w + 1]; (p !== 0 || o > 0) && f.push(v, y, E), (p !== n - 1 || l < Math.PI) && f.push(y, A, E) } this.setIndex(f), this.setAttribute("position", new se(m, 3)), this.setAttribute("normal", new se(_, 3)), this.setAttribute("uv", new se(g, 2)) } copy(t) { return super.copy(t), this.parameters = Object.assign({}, t.parameters), this } static fromJSON(t) { return new i(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength) } }; var ar = class i extends Le { constructor(t = 1, e = .4, n = 12, s = 48, r = Math.PI * 2) { super(), this.type = "TorusGeometry", this.parameters = { radius: t, tube: e, radialSegments: n, tubularSegments: s, arc: r }, n = Math.floor(n), s = Math.floor(s); let o = [], a = [], l = [], c = [], h = new I, u = new I, d = new I; for (let f = 0; f <= n; f++)for (let m = 0; m <= s; m++) { let _ = m / s * r, g = f / n * Math.PI * 2; u.x = (t + e * Math.cos(g)) * Math.cos(_), u.y = (t + e * Math.cos(g)) * Math.sin(_), u.z = e * Math.sin(g), a.push(u.x, u.y, u.z), h.x = t * Math.cos(_), h.y = t * Math.sin(_), d.subVectors(u, h).normalize(), l.push(d.x, d.y, d.z), c.push(m / s), c.push(f / n) } for (let f = 1; f <= n; f++)for (let m = 1; m <= s; m++) { let _ = (s + 1) * f + m - 1, g = (s + 1) * (f - 1) + m - 1, p = (s + 1) * (f - 1) + m, w = (s + 1) * f + m; o.push(_, g, w), o.push(g, p, w) } this.setIndex(o), this.setAttribute("position", new se(a, 3)), this.setAttribute("normal", new se(l, 3)), this.setAttribute("uv", new se(c, 2)) } copy(t) { return super.copy(t), this.parameters = Object.assign({}, t.parameters), this } static fromJSON(t) { return new i(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc) } }; var lr = class i extends Le { constructor(t = new nr(new I(-1, -1, 0), new I(-1, 1, 0), new I(1, 1, 0)), e = 64, n = 1, s = 8, r = !1) { super(), this.type = "TubeGeometry", this.parameters = { path: t, tubularSegments: e, radius: n, radialSegments: s, closed: r }; let o = t.computeFrenetFrames(e, r); this.tangents = o.tangents, this.normals = o.normals, this.binormals = o.binormals; let a = new I, l = new I, c = new ct, h = new I, u = [], d = [], f = [], m = []; _(), this.setIndex(m), this.setAttribute("position", new se(u, 3)), this.setAttribute("normal", new se(d, 3)), this.setAttribute("uv", new se(f, 2)); function _() { for (let v = 0; v < e; v++)g(v); g(r === !1 ? e : 0), w(), p() } function g(v) { h = t.getPointAt(v / e, h); let y = o.normals[v], A = o.binormals[v]; for (let E = 0; E <= s; E++) { let C = E / s * Math.PI * 2, L = Math.sin(C), M = -Math.cos(C); l.x = M * y.x + L * A.x, l.y = M * y.y + L * A.y, l.z = M * y.z + L * A.z, l.normalize(), d.push(l.x, l.y, l.z), a.x = h.x + n * l.x, a.y = h.y + n * l.y, a.z = h.z + n * l.z, u.push(a.x, a.y, a.z) } } function p() { for (let v = 1; v <= e; v++)for (let y = 1; y <= s; y++) { let A = (s + 1) * (v - 1) + (y - 1), E = (s + 1) * v + (y - 1), C = (s + 1) * v + y, L = (s + 1) * (v - 1) + y; m.push(A, E, L), m.push(E, C, L) } } function w() { for (let v = 0; v <= e; v++)for (let y = 0; y <= s; y++)c.x = v / e, c.y = y / s, f.push(c.x, c.y) } } copy(t) { return super.copy(t), this.parameters = Object.assign({}, t.parameters), this } toJSON() { let t = super.toJSON(); return t.path = this.parameters.path.toJSON(), t } static fromJSON(t) { return new i(new _o[t.path.type]().fromJSON(t.path), t.tubularSegments, t.radius, t.radialSegments, t.closed) } }; var Ii = class extends Gn { constructor(t) { super(), this.isMeshStandardMaterial = !0, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Zt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Zt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = wa, this.normalScale = new ct(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new dn, this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t) } copy(t) { return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this } }; var cr = class extends Gn { constructor(t) { super(), this.isMeshPhongMaterial = !0, this.type = "MeshPhongMaterial", this.color = new Zt(16777215), this.specular = new Zt(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Zt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = wa, this.normalScale = new ct(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new dn, this.combine = ko, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t) } copy(t) { return super.copy(t), this.color.copy(t.color), this.specular.copy(t.specular), this.shininess = t.shininess, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this } }; var yo = class extends Gn { constructor(t) { super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = Dh, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t) } copy(t) { return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this } }, vo = class extends Gn { constructor(t) { super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t) } copy(t) { return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this } }; function to(i, t) { return !i || i.constructor === t ? i : typeof t.BYTES_PER_ELEMENT == "number" ? new t(i) : Array.prototype.slice.call(i) } function Qd(i) { return ArrayBuffer.isView(i) && !(i instanceof DataView) } var Pi = class { constructor(t, e, n, s) { this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new e.constructor(n), this.sampleValues = e, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {} } evaluate(t) { let e = this.parameterPositions, n = this._cachedIndex, s = e[n], r = e[n - 1]; n: { t: { let o; e: { i: if (!(t < s)) { for (let a = n + 2; ;) { if (s === void 0) { if (t < r) break i; return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1) } if (n === a) break; if (r = s, s = e[++n], t < s) break t } o = e.length; break e } if (!(t >= r)) { let a = e[1]; t < a && (n = 2, r = a); for (let l = n - 2; ;) { if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0); if (n === l) break; if (s = r, r = e[--n - 1], t >= r) break t } o = n, n = 0; break e } break n } for (; n < o;) { let a = n + o >>> 1; t < e[a] ? o = a : n = a + 1 } if (s = e[n], r = e[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0); if (s === void 0) return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1) } this._cachedIndex = n, this.intervalChanged_(n, r, s) } return this.interpolate_(n, r, t, s) } getSettings_() { return this.settings || this.DefaultSettings_ } copySampleValue_(t) { let e = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = t * s; for (let o = 0; o !== s; ++o)e[o] = n[r + o]; return e } interpolate_() { throw new Error("call to abstract method") } intervalChanged_() { } }, bo = class extends Pi { constructor(t, e, n, s) { super(t, e, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: Sl, endingEnd: Sl } } intervalChanged_(t, e, n) { let s = this.parameterPositions, r = t - 2, o = t + 1, a = s[r], l = s[o]; if (a === void 0) switch (this.getSettings_().endingStart) { case wl: r = t, a = 2 * e - n; break; case Tl: r = s.length - 2, a = e + s[r] - s[r + 1]; break; default: r = t, a = n }if (l === void 0) switch (this.getSettings_().endingEnd) { case wl: o = t, l = 2 * n - e; break; case Tl: o = 1, l = n + s[1] - s[0]; break; default: o = t - 1, l = e }let c = (n - e) * .5, h = this.valueSize; this._weightPrev = c / (e - a), this._weightNext = c / (l - n), this._offsetPrev = r * h, this._offsetNext = o * h } interpolate_(t, e, n, s) { let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = t * a, c = l - a, h = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, m = (n - e) / (s - e), _ = m * m, g = _ * m, p = -d * g + 2 * d * _ - d * m, w = (1 + d) * g + (-1.5 - 2 * d) * _ + (-.5 + d) * m + 1, v = (-1 - f) * g + (1.5 + f) * _ + .5 * m, y = f * g - f * _; for (let A = 0; A !== a; ++A)r[A] = p * o[h + A] + w * o[c + A] + v * o[l + A] + y * o[u + A]; return r } }, Mo = class extends Pi { constructor(t, e, n, s) { super(t, e, n, s) } interpolate_(t, e, n, s) { let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = t * a, c = l - a, h = (n - e) / (s - e), u = 1 - h; for (let d = 0; d !== a; ++d)r[d] = o[c + d] * u + o[l + d] * h; return r } }, So = class extends Pi { constructor(t, e, n, s) { super(t, e, n, s) } interpolate_(t) { return this.copySampleValue_(t - 1) } }, on = class { constructor(t, e, n, s) { if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined"); if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t); this.name = t, this.times = to(e, this.TimeBufferType), this.values = to(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation) } static toJSON(t) { let e = t.constructor, n; if (e.toJSON !== this.toJSON) n = e.toJSON(t); else { n = { name: t.name, times: to(t.times, Array), values: to(t.values, Array) }; let s = t.getInterpolation(); s !== t.DefaultInterpolation && (n.interpolation = s) } return n.type = t.ValueTypeName, n } InterpolantFactoryMethodDiscrete(t) { return new So(this.times, this.values, this.getValueSize(), t) } InterpolantFactoryMethodLinear(t) { return new Mo(this.times, this.values, this.getValueSize(), t) } InterpolantFactoryMethodSmooth(t) { return new bo(this.times, this.values, this.getValueSize(), t) } setInterpolation(t) { let e; switch (t) { case ks: e = this.InterpolantFactoryMethodDiscrete; break; case ro: e = this.InterpolantFactoryMethodLinear; break; case eo: e = this.InterpolantFactoryMethodSmooth; break }if (e === void 0) { let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name; if (this.createInterpolant === void 0) if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation); else throw new Error(n); return console.warn("THREE.KeyframeTrack:", n), this } return this.createInterpolant = e, this } getInterpolation() { switch (this.createInterpolant) { case this.InterpolantFactoryMethodDiscrete: return ks; case this.InterpolantFactoryMethodLinear: return ro; case this.InterpolantFactoryMethodSmooth: return eo } } getValueSize() { return this.values.length / this.times.length } shift(t) { if (t !== 0) { let e = this.times; for (let n = 0, s = e.length; n !== s; ++n)e[n] += t } return this } scale(t) { if (t !== 1) { let e = this.times; for (let n = 0, s = e.length; n !== s; ++n)e[n] *= t } return this } trim(t, e) { let n = this.times, s = n.length, r = 0, o = s - 1; for (; r !== s && n[r] < t;)++r; for (; o !== -1 && n[o] > e;)--o; if (++o, r !== 0 || o !== s) { r >= o && (o = Math.max(o, 1), r = o - 1); let a = this.getValueSize(); this.times = n.slice(r, o), this.values = this.values.slice(r * a, o * a) } return this } validate() { let t = !0, e = this.getValueSize(); e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = !1); let n = this.times, s = this.values, r = n.length; r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = !1); let o = null; for (let a = 0; a !== r; a++) { let l = n[a]; if (typeof l == "number" && isNaN(l)) { console.error("THREE.KeyframeTrack: Time is not a valid number.", this, a, l), t = !1; break } if (o !== null && o > l) { console.error("THREE.KeyframeTrack: Out of order keys.", this, a, l, o), t = !1; break } o = l } if (s !== void 0 && Qd(s)) for (let a = 0, l = s.length; a !== l; ++a) { let c = s[a]; if (isNaN(c)) { console.error("THREE.KeyframeTrack: Value is not a valid number.", this, a, c), t = !1; break } } return t } optimize() { let t = this.times.slice(), e = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === eo, r = t.length - 1, o = 1; for (let a = 1; a < r; ++a) { let l = !1, c = t[a], h = t[a + 1]; if (c !== h && (a !== 1 || c !== t[0])) if (s) l = !0; else { let u = a * n, d = u - n, f = u + n; for (let m = 0; m !== n; ++m) { let _ = e[u + m]; if (_ !== e[d + m] || _ !== e[f + m]) { l = !0; break } } } if (l) { if (a !== o) { t[o] = t[a]; let u = a * n, d = o * n; for (let f = 0; f !== n; ++f)e[d + f] = e[u + f] } ++o } } if (r > 0) { t[o] = t[r]; for (let a = r * n, l = o * n, c = 0; c !== n; ++c)e[l + c] = e[a + c]; ++o } return o !== t.length ? (this.times = t.slice(0, o), this.values = e.slice(0, o * n)) : (this.times = t, this.values = e), this } clone() { let t = this.times.slice(), e = this.values.slice(), n = this.constructor, s = new n(this.name, t, e); return s.createInterpolant = this.createInterpolant, s } }; on.prototype.ValueTypeName = ""; on.prototype.TimeBufferType = Float32Array; on.prototype.ValueBufferType = Float32Array; on.prototype.DefaultInterpolation = ro; var ui = class extends on { constructor(t, e, n) { super(t, e, n) } }; ui.prototype.ValueTypeName = "bool"; ui.prototype.ValueBufferType = Array; ui.prototype.DefaultInterpolation = ks; ui.prototype.InterpolantFactoryMethodLinear = void 0; ui.prototype.InterpolantFactoryMethodSmooth = void 0; var wo = class extends on { constructor(t, e, n, s) { super(t, e, n, s) } }; wo.prototype.ValueTypeName = "color"; var To = class extends on { constructor(t, e, n, s) { super(t, e, n, s) } }; To.prototype.ValueTypeName = "number"; var Eo = class extends Pi { constructor(t, e, n, s) { super(t, e, n, s) } interpolate_(t, e, n, s) { let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = (n - e) / (s - e), c = t * a; for (let h = c + a; c !== h; c += 4)Hn.slerpFlat(r, 0, o, c - a, o, c, l); return r } }, hr = class extends on { constructor(t, e, n, s) { super(t, e, n, s) } InterpolantFactoryMethodLinear(t) { return new Eo(this.times, this.values, this.getValueSize(), t) } }; hr.prototype.ValueTypeName = "quaternion"; hr.prototype.InterpolantFactoryMethodSmooth = void 0; var di = class extends on { constructor(t, e, n) { super(t, e, n) } }; di.prototype.ValueTypeName = "string"; di.prototype.ValueBufferType = Array; di.prototype.DefaultInterpolation = ks; di.prototype.InterpolantFactoryMethodLinear = void 0; di.prototype.InterpolantFactoryMethodSmooth = void 0; var Ao = class extends on { constructor(t, e, n, s) { super(t, e, n, s) } }; Ao.prototype.ValueTypeName = "vector"; var Co = class { constructor(t, e, n) { let s = this, r = !1, o = 0, a = 0, l, c = []; this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.abortController = new AbortController, this.itemStart = function (h) { a++, r === !1 && s.onStart !== void 0 && s.onStart(h, o, a), r = !0 }, this.itemEnd = function (h) { o++, s.onProgress !== void 0 && s.onProgress(h, o, a), o === a && (r = !1, s.onLoad !== void 0 && s.onLoad()) }, this.itemError = function (h) { s.onError !== void 0 && s.onError(h) }, this.resolveURL = function (h) { return l ? l(h) : h }, this.setURLModifier = function (h) { return l = h, this }, this.addHandler = function (h, u) { return c.push(h, u), this }, this.removeHandler = function (h) { let u = c.indexOf(h); return u !== -1 && c.splice(u, 2), this }, this.getHandler = function (h) { for (let u = 0, d = c.length; u < d; u += 2) { let f = c[u], m = c[u + 1]; if (f.global && (f.lastIndex = 0), f.test(h)) return m } return null }, this.abort = function () { return this.abortController.abort(), this.abortController = new AbortController, this } } }, Kh = new Co, Ro = class { constructor(t) { this.manager = t !== void 0 ? t : Kh, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {} } load() { } loadAsync(t, e) { let n = this; return new Promise(function (s, r) { n.load(t, s, e, r) }) } parse() { } setCrossOrigin(t) { return this.crossOrigin = t, this } setWithCredentials(t) { return this.withCredentials = t, this } setPath(t) { return this.path = t, this } setResourcePath(t) { return this.resourcePath = t, this } setRequestHeader(t) { return this.requestHeader = t, this } abort() { return this } }; Ro.DEFAULT_MATERIAL_NAME = "__DEFAULT"; var Xn = class extends Ne { constructor(t, e = 1) { super(), this.isLight = !0, this.type = "Light", this.color = new Zt(t), this.intensity = e } dispose() { } copy(t, e) { return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this } toJSON(t) { let e = super.toJSON(t); return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e } }, ur = class extends Xn { constructor(t, e, n) { super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Ne.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Zt(e) } copy(t, e) { return super.copy(t, e), this.groundColor.copy(t.groundColor), this } }, bl = new we, eh = new I, nh = new I, Io = class { constructor(t) { this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ct(512, 512), this.mapType = bn, this.map = null, this.mapPass = null, this.matrix = new we, this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new as, this._frameExtents = new ct(1, 1), this._viewportCount = 1, this._viewports = [new le(0, 0, 1, 1)] } getViewportCount() { return this._viewportCount } getFrustum() { return this._frustum } updateMatrices(t) { let e = this.camera, n = this.matrix; eh.setFromMatrixPosition(t.matrixWorld), e.position.copy(eh), nh.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(nh), e.updateMatrixWorld(), bl.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(bl, e.coordinateSystem, e.reversedDepth), e.reversedDepth ? n.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), n.multiply(bl) } getViewport(t) { return this._viewports[t] } getFrameExtents() { return this._frameExtents } dispose() { this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose() } copy(t) { return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate, this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this } clone() { return new this.constructor().copy(this) } toJSON() { let t = {}; return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t } }; var ih = new we, Fs = new I, Ml = new I, Pl = class extends Io { constructor() { super(new Ue(90, 1, .5, 500)), this.isPointLightShadow = !0, this._frameExtents = new ct(4, 2), this._viewportCount = 6, this._viewports = [new le(2, 1, 1, 1), new le(0, 1, 1, 1), new le(3, 1, 1, 1), new le(1, 1, 1, 1), new le(3, 0, 1, 1), new le(1, 0, 1, 1)], this._cubeDirections = [new I(1, 0, 0), new I(-1, 0, 0), new I(0, 0, 1), new I(0, 0, -1), new I(0, 1, 0), new I(0, -1, 0)], this._cubeUps = [new I(0, 1, 0), new I(0, 1, 0), new I(0, 1, 0), new I(0, 1, 0), new I(0, 0, 1), new I(0, 0, -1)] } updateMatrices(t, e = 0) { let n = this.camera, s = this.matrix, r = t.distance || n.far; r !== n.far && (n.far = r, n.updateProjectionMatrix()), Fs.setFromMatrixPosition(t.matrixWorld), n.position.copy(Fs), Ml.copy(n.position), Ml.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Ml), n.updateMatrixWorld(), s.makeTranslation(-Fs.x, -Fs.y, -Fs.z), ih.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(ih, n.coordinateSystem, n.reversedDepth) } }, dr = class extends Xn { constructor(t, e, n = 0, s = 2) { super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new Pl } get power() { return this.intensity * 4 * Math.PI } set power(t) { this.intensity = t / (4 * Math.PI) } dispose() { this.shadow.dispose() } copy(t, e) { return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this } }, fr = class extends Zs { constructor(t = -1, e = 1, n = 1, s = -1, r = .1, o = 2e3) { super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = s, this.near = r, this.far = o, this.updateProjectionMatrix() } copy(t, e) { return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this } setViewOffset(t, e, n, s, r, o) { this.view === null && (this.view = { enabled: !0, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix() } clearViewOffset() { this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix() } updateProjectionMatrix() { let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2, r = n - t, o = n + t, a = s + e, l = s - e; if (this.view !== null && this.view.enabled) { let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom; r += c * this.view.offsetX, o = r + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height } this.projectionMatrix.makeOrthographic(r, o, a, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert() } toJSON(t) { let e = super.toJSON(t); return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e } }, Ll = class extends Io { constructor() { super(new fr(-5, 5, 5, -5, .5, 500)), this.isDirectionalLightShadow = !0 } }, qn = class extends Xn { constructor(t, e) { super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Ne.DEFAULT_UP), this.updateMatrix(), this.target = new Ne, this.shadow = new Ll } dispose() { this.shadow.dispose() } copy(t) { return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this } }, pr = class extends Xn { constructor(t, e) { super(t, e), this.isAmbientLight = !0, this.type = "AmbientLight" } }; var Po = class extends Ue { constructor(t = []) { super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = t } }; var jl = "\\[\\]\\.:\\/", jd = new RegExp("[" + jl + "]", "g"), tc = "[^" + jl + "]", tf = "[^" + jl.replace("\\.", "") + "]", ef = /((?:WC+[\/:])*)/.source.replace("WC", tc), nf = /(WCOD+)?/.source.replace("WCOD", tf), sf = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", tc), rf = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", tc), of = new RegExp("^" + ef + nf + sf + rf + "$"), af = ["material", "materials", "bones", "map"], Dl = class { constructor(t, e, n) { let s = n || me.parseTrackName(e); this._targetGroup = t, this._bindings = t.subscribe_(e, s) } getValue(t, e) { this.bind(); let n = this._targetGroup.nCachedObjects_, s = this._bindings[n]; s !== void 0 && s.getValue(t, e) } setValue(t, e) { let n = this._bindings; for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s)n[s].setValue(t, e) } bind() { let t = this._bindings; for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e)t[e].bind() } unbind() { let t = this._bindings; for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e)t[e].unbind() } }, me = class i { constructor(t, e, n) { this.path = e, this.parsedPath = n || i.parseTrackName(e), this.node = i.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound } static create(t, e, n) { return t && t.isAnimationObjectGroup ? new i.Composite(t, e, n) : new i(t, e, n) } static sanitizeNodeName(t) { return t.replace(/\s/g, "_").replace(jd, "") } static parseTrackName(t) { let e = of.exec(t); if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t); let n = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] }, s = n.nodeName && n.nodeName.lastIndexOf("."); if (s !== void 0 && s !== -1) { let r = n.nodeName.substring(s + 1); af.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r) } if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t); return n } static findNode(t, e) { if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t; if (t.skeleton) { let n = t.skeleton.getBoneByName(e); if (n !== void 0) return n } if (t.children) { let n = function (r) { for (let o = 0; o < r.length; o++) { let a = r[o]; if (a.name === e || a.uuid === e) return a; let l = n(a.children); if (l) return l } return null }, s = n(t.children); if (s) return s } return null } _getValue_unavailable() { } _setValue_unavailable() { } _getValue_direct(t, e) { t[e] = this.targetObject[this.propertyName] } _getValue_array(t, e) { let n = this.resolvedProperty; for (let s = 0, r = n.length; s !== r; ++s)t[e++] = n[s] } _getValue_arrayElement(t, e) { t[e] = this.resolvedProperty[this.propertyIndex] } _getValue_toArray(t, e) { this.resolvedProperty.toArray(t, e) } _setValue_direct(t, e) { this.targetObject[this.propertyName] = t[e] } _setValue_direct_setNeedsUpdate(t, e) { this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = !0 } _setValue_direct_setMatrixWorldNeedsUpdate(t, e) { this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0 } _setValue_array(t, e) { let n = this.resolvedProperty; for (let s = 0, r = n.length; s !== r; ++s)n[s] = t[e++] } _setValue_array_setNeedsUpdate(t, e) { let n = this.resolvedProperty; for (let s = 0, r = n.length; s !== r; ++s)n[s] = t[e++]; this.targetObject.needsUpdate = !0 } _setValue_array_setMatrixWorldNeedsUpdate(t, e) { let n = this.resolvedProperty; for (let s = 0, r = n.length; s !== r; ++s)n[s] = t[e++]; this.targetObject.matrixWorldNeedsUpdate = !0 } _setValue_arrayElement(t, e) { this.resolvedProperty[this.propertyIndex] = t[e] } _setValue_arrayElement_setNeedsUpdate(t, e) { this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = !0 } _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) { this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = !0 } _setValue_fromArray(t, e) { this.resolvedProperty.fromArray(t, e) } _setValue_fromArray_setNeedsUpdate(t, e) { this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = !0 } _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) { this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = !0 } _getValue_unbound(t, e) { this.bind(), this.getValue(t, e) } _setValue_unbound(t, e) { this.bind(), this.setValue(t, e) } bind() { let t = this.node, e = this.parsedPath, n = e.objectName, s = e.propertyName, r = e.propertyIndex; if (t || (t = i.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) { console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + "."); return } if (n) { let c = e.objectIndex; switch (n) { case "materials": if (!t.material) { console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this); return } if (!t.material.materials) { console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this); return } t = t.material.materials; break; case "bones": if (!t.skeleton) { console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this); return } t = t.skeleton.bones; for (let h = 0; h < t.length; h++)if (t[h].name === c) { c = h; break } break; case "map": if ("map" in t) { t = t.map; break } if (!t.material) { console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this); return } if (!t.material.map) { console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this); return } t = t.material.map; break; default: if (t[n] === void 0) { console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this); return } t = t[n] }if (c !== void 0) { if (t[c] === void 0) { console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t); return } t = t[c] } } let o = t[s]; if (o === void 0) { let c = e.nodeName; console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.", t); return } let a = this.Versioning.None; this.targetObject = t, t.isMaterial === !0 ? a = this.Versioning.NeedsUpdate : t.isObject3D === !0 && (a = this.Versioning.MatrixWorldNeedsUpdate); let l = this.BindingType.Direct; if (r !== void 0) { if (s === "morphTargetInfluences") { if (!t.geometry) { console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this); return } if (!t.geometry.morphAttributes) { console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this); return } t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r]) } l = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = r } else o.fromArray !== void 0 && o.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (l = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = s; this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][a] } unbind() { this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound } }; me.Composite = Dl; me.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 }; me.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 }; me.prototype.GetterByBindingType = [me.prototype._getValue_direct, me.prototype._getValue_array, me.prototype._getValue_arrayElement, me.prototype._getValue_toArray]; me.prototype.SetterByBindingTypeAndVersioning = [[me.prototype._setValue_direct, me.prototype._setValue_direct_setNeedsUpdate, me.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [me.prototype._setValue_array, me.prototype._setValue_array_setNeedsUpdate, me.prototype._setValue_array_setMatrixWorldNeedsUpdate], [me.prototype._setValue_arrayElement, me.prototype._setValue_arrayElement_setNeedsUpdate, me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [me.prototype._setValue_fromArray, me.prototype._setValue_fromArray_setNeedsUpdate, me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]]; var w_ = new Float32Array(1); var mr = class { constructor() { this.type = "ShapePath", this.color = new Zt, this.subPaths = [], this.currentPath = null } moveTo(t, e) { return this.currentPath = new hs, this.subPaths.push(this.currentPath), this.currentPath.moveTo(t, e), this } lineTo(t, e) { return this.currentPath.lineTo(t, e), this } quadraticCurveTo(t, e, n, s) { return this.currentPath.quadraticCurveTo(t, e, n, s), this } bezierCurveTo(t, e, n, s, r, o) { return this.currentPath.bezierCurveTo(t, e, n, s, r, o), this } splineThru(t) { return this.currentPath.splineThru(t), this } toShapes(t) { function e(p) { let w = []; for (let v = 0, y = p.length; v < y; v++) { let A = p[v], E = new xn; E.curves = A.curves, w.push(E) } return w } function n(p, w) { let v = w.length, y = !1; for (let A = v - 1, E = 0; E < v; A = E++) { let C = w[A], L = w[E], M = L.x - C.x, S = L.y - C.y; if (Math.abs(S) > Number.EPSILON) { if (S < 0 && (C = w[E], M = -M, L = w[A], S = -S), p.y < C.y || p.y > L.y) continue; if (p.y === C.y) { if (p.x === C.x) return !0 } else { let P = S * (p.x - C.x) - M * (p.y - C.y); if (P === 0) return !0; if (P < 0) continue; y = !y } } else { if (p.y !== C.y) continue; if (L.x <= p.x && p.x <= C.x || C.x <= p.x && p.x <= L.x) return !0 } } return y } let s = oi.isClockWise, r = this.subPaths; if (r.length === 0) return []; let o, a, l, c = []; if (r.length === 1) return a = r[0], l = new xn, l.curves = a.curves, c.push(l), c; let h = !s(r[0].getPoints()); h = t ? !h : h; let u = [], d = [], f = [], m = 0, _; d[m] = void 0, f[m] = []; for (let p = 0, w = r.length; p < w; p++)a = r[p], _ = a.getPoints(), o = s(_), o = t ? !o : o, o ? (!h && d[m] && m++, d[m] = { s: new xn, p: _ }, d[m].s.curves = a.curves, h && m++, f[m] = []) : f[m].push({ h: a, p: _[0] }); if (!d[0]) return e(r); if (d.length > 1) { let p = !1, w = 0; for (let v = 0, y = d.length; v < y; v++)u[v] = []; for (let v = 0, y = d.length; v < y; v++) { let A = f[v]; for (let E = 0; E < A.length; E++) { let C = A[E], L = !0; for (let M = 0; M < d.length; M++)n(C.p, d[M].p) && (v !== M && w++, L ? (L = !1, u[M].push(C)) : p = !0); L && u[v].push(C) } } w > 0 && p === !1 && (f = u) } let g; for (let p = 0, w = d.length; p < w; p++) { l = d[p].s, c.push(l), g = f[p]; for (let v = 0, y = g.length; v < y; v++)l.holes.push(g[v].h) } return c } }; function ec(i, t, e, n) { let s = lf(n); switch (e) { case Wl: return i * t; case ql: return i * t / s.components * s.byteLength; case Yo: return i * t / s.components * s.byteLength; case Yl: return i * t * 2 / s.components * s.byteLength; case Zo: return i * t * 2 / s.components * s.byteLength; case Xl: return i * t * 3 / s.components * s.byteLength; case fn: return i * t * 4 / s.components * s.byteLength; case $o: return i * t * 4 / s.components * s.byteLength; case xr: case yr: return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8; case vr: case br: return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16; case Ko: case jo: return Math.max(i, 16) * Math.max(t, 8) / 4; case Jo: case Qo: return Math.max(i, 8) * Math.max(t, 8) / 2; case ta: case ea: return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8; case na: return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16; case ia: return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16; case sa: return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16; case ra: return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16; case oa: return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16; case aa: return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16; case la: return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16; case ca: return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16; case ha: return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16; case ua: return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16; case da: return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16; case fa: return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16; case pa: return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16; case ma: return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16; case ga: return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16; case _a: case xa: case ya: return Math.ceil(i / 4) * Math.ceil(t / 4) * 16; case va: case ba: return Math.ceil(i / 4) * Math.ceil(t / 4) * 8; case Ma: case Sa: return Math.ceil(i / 4) * Math.ceil(t / 4) * 16 }throw new Error(`Unable to determine texture byte length for ${e} format.`) } function lf(i) { switch (i) { case bn: case kl: return { byteLength: 1, components: 1 }; case ms: case Vl: case gs: return { byteLength: 2, components: 1 }; case Xo: case qo: return { byteLength: 2, components: 4 }; case pi: case Wo: case En: return { byteLength: 4, components: 1 }; case Hl: case Gl: return { byteLength: 4, components: 3 } }throw new Error(`Unknown texture type ${i}.`) } typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } })); typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bu() { let i = null, t = !1, e = null, n = null; function s(r, o) { e(r, o), n = i.requestAnimationFrame(s) } return { start: function () { t !== !0 && e !== null && (n = i.requestAnimationFrame(s), t = !0) }, stop: function () { i.cancelAnimationFrame(n), t = !1 }, setAnimationLoop: function (r) { e = r }, setContext: function (r) { i = r } } } function gf(i) { let t = new WeakMap; function e(a, l) { let c = a.array, h = a.usage, u = c.byteLength, d = i.createBuffer(); i.bindBuffer(l, d), i.bufferData(l, c, h), a.onUploadCallback(); let f; if (c instanceof Float32Array) f = i.FLOAT; else if (typeof Float16Array < "u" && c instanceof Float16Array) f = i.HALF_FLOAT; else if (c instanceof Uint16Array) a.isFloat16BufferAttribute ? f = i.HALF_FLOAT : f = i.UNSIGNED_SHORT; else if (c instanceof Int16Array) f = i.SHORT; else if (c instanceof Uint32Array) f = i.UNSIGNED_INT; else if (c instanceof Int32Array) f = i.INT; else if (c instanceof Int8Array) f = i.BYTE; else if (c instanceof Uint8Array) f = i.UNSIGNED_BYTE; else if (c instanceof Uint8ClampedArray) f = i.UNSIGNED_BYTE; else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c); return { buffer: d, type: f, bytesPerElement: c.BYTES_PER_ELEMENT, version: a.version, size: u } } function n(a, l, c) { let h = l.array, u = l.updateRanges; if (i.bindBuffer(c, a), u.length === 0) i.bufferSubData(c, 0, h); else { u.sort((f, m) => f.start - m.start); let d = 0; for (let f = 1; f < u.length; f++) { let m = u[d], _ = u[f]; _.start <= m.start + m.count + 1 ? m.count = Math.max(m.count, _.start + _.count - m.start) : (++d, u[d] = _) } u.length = d + 1; for (let f = 0, m = u.length; f < m; f++) { let _ = u[f]; i.bufferSubData(c, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count) } l.clearUpdateRanges() } l.onUploadCallback() } function s(a) { return a.isInterleavedBufferAttribute && (a = a.data), t.get(a) } function r(a) { a.isInterleavedBufferAttribute && (a = a.data); let l = t.get(a); l && (i.deleteBuffer(l.buffer), t.delete(a)) } function o(a, l) { if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) { let h = t.get(a); (!h || h.version < a.version) && t.set(a, { buffer: a.buffer, type: a.type, bytesPerElement: a.elementSize, version: a.version }); return } let c = t.get(a); if (c === void 0) t.set(a, e(a, l)); else if (c.version < a.version) { if (c.size !== a.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported."); n(c.buffer, a, l), c.version = a.version } } return { get: s, remove: r, update: o } } var _f = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, xf = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, yf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, vf = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, bf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Mf = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Sf = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, wf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Tf = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Ef = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Af = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Cf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Rf = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, If = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Pf = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Lf = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Df = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Uf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Nf = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Ff = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Of = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Bf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, zf = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, kf = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Vf = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Hf = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Gf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Wf = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Xf = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, qf = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Yf = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Zf = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, $f = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Jf = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Kf = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Qf = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, jf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, tp = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, ep = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, np = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, ip = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, sp = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, rp = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, op = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, ap = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, lp = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, cp = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, hp = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, up = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, dp = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, fp = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, pp = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, mp = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, gp = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, _p = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, xp = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, yp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, vp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, bp = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Mp = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Sp = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, wp = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Tp = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Ep = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Ap = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Cp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Rp = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Ip = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Pp = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Lp = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Dp = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Up = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Np = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Fp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Op = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Bp = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, zp = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, kp = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Vp = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Hp = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Gp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Wp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Xp = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, qp = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Yp = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Zp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, $p = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Jp = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Kp = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Qp = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, jp = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, tm = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, em = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, nm = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, im = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, sm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, rm = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, om = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, am = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, lm = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, cm = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, hm = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, um = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, dm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, fm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, pm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, mm = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, gm = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, _m = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, xm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, ym = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, vm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, bm = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Mm = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Sm = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, wm = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Tm = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Em = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Am = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Cm = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Rm = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Im = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Pm = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Lm = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Dm = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Um = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Nm = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Fm = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Om = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Bm = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, zm = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, km = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Vm = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Hm = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Gm = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Wm = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Xm = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, qm = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Ym = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Zm = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, $m = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, qt = { alphahash_fragment: _f, alphahash_pars_fragment: xf, alphamap_fragment: yf, alphamap_pars_fragment: vf, alphatest_fragment: bf, alphatest_pars_fragment: Mf, aomap_fragment: Sf, aomap_pars_fragment: wf, batching_pars_vertex: Tf, batching_vertex: Ef, begin_vertex: Af, beginnormal_vertex: Cf, bsdfs: Rf, iridescence_fragment: If, bumpmap_pars_fragment: Pf, clipping_planes_fragment: Lf, clipping_planes_pars_fragment: Df, clipping_planes_pars_vertex: Uf, clipping_planes_vertex: Nf, color_fragment: Ff, color_pars_fragment: Of, color_pars_vertex: Bf, color_vertex: zf, common: kf, cube_uv_reflection_fragment: Vf, defaultnormal_vertex: Hf, displacementmap_pars_vertex: Gf, displacementmap_vertex: Wf, emissivemap_fragment: Xf, emissivemap_pars_fragment: qf, colorspace_fragment: Yf, colorspace_pars_fragment: Zf, envmap_fragment: $f, envmap_common_pars_fragment: Jf, envmap_pars_fragment: Kf, envmap_pars_vertex: Qf, envmap_physical_pars_fragment: cp, envmap_vertex: jf, fog_vertex: tp, fog_pars_vertex: ep, fog_fragment: np, fog_pars_fragment: ip, gradientmap_pars_fragment: sp, lightmap_pars_fragment: rp, lights_lambert_fragment: op, lights_lambert_pars_fragment: ap, lights_pars_begin: lp, lights_toon_fragment: hp, lights_toon_pars_fragment: up, lights_phong_fragment: dp, lights_phong_pars_fragment: fp, lights_physical_fragment: pp, lights_physical_pars_fragment: mp, lights_fragment_begin: gp, lights_fragment_maps: _p, lights_fragment_end: xp, logdepthbuf_fragment: yp, logdepthbuf_pars_fragment: vp, logdepthbuf_pars_vertex: bp, logdepthbuf_vertex: Mp, map_fragment: Sp, map_pars_fragment: wp, map_particle_fragment: Tp, map_particle_pars_fragment: Ep, metalnessmap_fragment: Ap, metalnessmap_pars_fragment: Cp, morphinstance_vertex: Rp, morphcolor_vertex: Ip, morphnormal_vertex: Pp, morphtarget_pars_vertex: Lp, morphtarget_vertex: Dp, normal_fragment_begin: Up, normal_fragment_maps: Np, normal_pars_fragment: Fp, normal_pars_vertex: Op, normal_vertex: Bp, normalmap_pars_fragment: zp, clearcoat_normal_fragment_begin: kp, clearcoat_normal_fragment_maps: Vp, clearcoat_pars_fragment: Hp, iridescence_pars_fragment: Gp, opaque_fragment: Wp, packing: Xp, premultiplied_alpha_fragment: qp, project_vertex: Yp, dithering_fragment: Zp, dithering_pars_fragment: $p, roughnessmap_fragment: Jp, roughnessmap_pars_fragment: Kp, shadowmap_pars_fragment: Qp, shadowmap_pars_vertex: jp, shadowmap_vertex: tm, shadowmask_pars_fragment: em, skinbase_vertex: nm, skinning_pars_vertex: im, skinning_vertex: sm, skinnormal_vertex: rm, specularmap_fragment: om, specularmap_pars_fragment: am, tonemapping_fragment: lm, tonemapping_pars_fragment: cm, transmission_fragment: hm, transmission_pars_fragment: um, uv_pars_fragment: dm, uv_pars_vertex: fm, uv_vertex: pm, worldpos_vertex: mm, background_vert: gm, background_frag: _m, backgroundCube_vert: xm, backgroundCube_frag: ym, cube_vert: vm, cube_frag: bm, depth_vert: Mm, depth_frag: Sm, distanceRGBA_vert: wm, distanceRGBA_frag: Tm, equirect_vert: Em, equirect_frag: Am, linedashed_vert: Cm, linedashed_frag: Rm, meshbasic_vert: Im, meshbasic_frag: Pm, meshlambert_vert: Lm, meshlambert_frag: Dm, meshmatcap_vert: Um, meshmatcap_frag: Nm, meshnormal_vert: Fm, meshnormal_frag: Om, meshphong_vert: Bm, meshphong_frag: zm, meshphysical_vert: km, meshphysical_frag: Vm, meshtoon_vert: Hm, meshtoon_frag: Gm, points_vert: Wm, points_frag: Xm, shadow_vert: qm, shadow_frag: Ym, sprite_vert: Zm, sprite_frag: $m }, pt = { common: { diffuse: { value: new Zt(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Gt }, alphaMap: { value: null }, alphaMapTransform: { value: new Gt }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Gt } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Gt }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: .98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Gt } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Gt } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Gt }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Gt }, normalScale: { value: new ct(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Gt }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Gt } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Gt } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Gt } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new Zt(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Zt(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Gt }, alphaTest: { value: 0 }, uvTransform: { value: new Gt } }, sprite: { diffuse: { value: new Zt(16777215) }, opacity: { value: 1 }, center: { value: new ct(.5, .5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Gt }, alphaMap: { value: null }, alphaMapTransform: { value: new Gt }, alphaTest: { value: 0 } } }, An = { basic: { uniforms: We([pt.common, pt.specularmap, pt.envmap, pt.aomap, pt.lightmap, pt.fog]), vertexShader: qt.meshbasic_vert, fragmentShader: qt.meshbasic_frag }, lambert: { uniforms: We([pt.common, pt.specularmap, pt.envmap, pt.aomap, pt.lightmap, pt.emissivemap, pt.bumpmap, pt.normalmap, pt.displacementmap, pt.fog, pt.lights, { emissive: { value: new Zt(0) } }]), vertexShader: qt.meshlambert_vert, fragmentShader: qt.meshlambert_frag }, phong: { uniforms: We([pt.common, pt.specularmap, pt.envmap, pt.aomap, pt.lightmap, pt.emissivemap, pt.bumpmap, pt.normalmap, pt.displacementmap, pt.fog, pt.lights, { emissive: { value: new Zt(0) }, specular: { value: new Zt(1118481) }, shininess: { value: 30 } }]), vertexShader: qt.meshphong_vert, fragmentShader: qt.meshphong_frag }, standard: { uniforms: We([pt.common, pt.envmap, pt.aomap, pt.lightmap, pt.emissivemap, pt.bumpmap, pt.normalmap, pt.displacementmap, pt.roughnessmap, pt.metalnessmap, pt.fog, pt.lights, { emissive: { value: new Zt(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: qt.meshphysical_vert, fragmentShader: qt.meshphysical_frag }, toon: { uniforms: We([pt.common, pt.aomap, pt.lightmap, pt.emissivemap, pt.bumpmap, pt.normalmap, pt.displacementmap, pt.gradientmap, pt.fog, pt.lights, { emissive: { value: new Zt(0) } }]), vertexShader: qt.meshtoon_vert, fragmentShader: qt.meshtoon_frag }, matcap: { uniforms: We([pt.common, pt.bumpmap, pt.normalmap, pt.displacementmap, pt.fog, { matcap: { value: null } }]), vertexShader: qt.meshmatcap_vert, fragmentShader: qt.meshmatcap_frag }, points: { uniforms: We([pt.points, pt.fog]), vertexShader: qt.points_vert, fragmentShader: qt.points_frag }, dashed: { uniforms: We([pt.common, pt.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: qt.linedashed_vert, fragmentShader: qt.linedashed_frag }, depth: { uniforms: We([pt.common, pt.displacementmap]), vertexShader: qt.depth_vert, fragmentShader: qt.depth_frag }, normal: { uniforms: We([pt.common, pt.bumpmap, pt.normalmap, pt.displacementmap, { opacity: { value: 1 } }]), vertexShader: qt.meshnormal_vert, fragmentShader: qt.meshnormal_frag }, sprite: { uniforms: We([pt.sprite, pt.fog]), vertexShader: qt.sprite_vert, fragmentShader: qt.sprite_frag }, background: { uniforms: { uvTransform: { value: new Gt }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: qt.background_vert, fragmentShader: qt.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Gt } }, vertexShader: qt.backgroundCube_vert, fragmentShader: qt.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: qt.cube_vert, fragmentShader: qt.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: qt.equirect_vert, fragmentShader: qt.equirect_frag }, distanceRGBA: { uniforms: We([pt.common, pt.displacementmap, { referencePosition: { value: new I }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: qt.distanceRGBA_vert, fragmentShader: qt.distanceRGBA_frag }, shadow: { uniforms: We([pt.lights, pt.fog, { color: { value: new Zt(0) }, opacity: { value: 1 } }]), vertexShader: qt.shadow_vert, fragmentShader: qt.shadow_frag } }; An.physical = { uniforms: We([An.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Gt }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Gt }, clearcoatNormalScale: { value: new ct(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Gt }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Gt }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Gt }, sheen: { value: 0 }, sheenColor: { value: new Zt(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Gt }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Gt }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Gt }, transmissionSamplerSize: { value: new ct }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Gt }, attenuationDistance: { value: 0 }, attenuationColor: { value: new Zt(0) }, specularColor: { value: new Zt(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Gt }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Gt }, anisotropyVector: { value: new ct }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Gt } }]), vertexShader: qt.meshphysical_vert, fragmentShader: qt.meshphysical_frag }; var Ta = { r: 0, b: 0, g: 0 }, Ni = new dn, Jm = new we; function Km(i, t, e, n, s, r, o) { let a = new Zt(0), l = r === !0 ? 0 : 1, c, h, u = null, d = 0, f = null; function m(v) { let y = v.isScene === !0 ? v.background : null; return y && y.isTexture && (y = (v.backgroundBlurriness > 0 ? e : t).get(y)), y } function _(v) { let y = !1, A = m(v); A === null ? p(a, l) : A && A.isColor && (p(A, 1), y = !0); let E = i.xr.getEnvironmentBlendMode(); E === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : E === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || y) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)) } function g(v, y) { let A = m(y); A && (A.isCubeTexture || A.mapping === gr) ? (h === void 0 && (h = new De(new ci(1, 1, 1), new vn({ name: "BackgroundCubeMaterial", uniforms: Ui(An.backgroundCube.uniforms), vertexShader: An.backgroundCube.vertexShader, fragmentShader: An.backgroundCube.fragmentShader, side: Ze, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function (E, C, L) { this.matrixWorld.copyPosition(L.matrixWorld) }, Object.defineProperty(h.material, "envMap", { get: function () { return this.uniforms.envMap.value } }), s.update(h)), Ni.copy(y.backgroundRotation), Ni.x *= -1, Ni.y *= -1, Ni.z *= -1, A.isCubeTexture && A.isRenderTargetTexture === !1 && (Ni.y *= -1, Ni.z *= -1), h.material.uniforms.envMap.value = A, h.material.uniforms.flipEnvMap.value = A.isCubeTexture && A.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(Ni)), h.material.toneMapped = ne.getTransfer(A.colorSpace) !== ce, (u !== A || d !== A.version || f !== i.toneMapping) && (h.material.needsUpdate = !0, u = A, d = A.version, f = i.toneMapping), h.layers.enableAll(), v.unshift(h, h.geometry, h.material, 0, 0, null)) : A && A.isTexture && (c === void 0 && (c = new De(new Wn(2, 2), new vn({ name: "BackgroundMaterial", uniforms: Ui(An.background.uniforms), vertexShader: An.background.vertexShader, fragmentShader: An.background.fragmentShader, side: kn, depthTest: !1, depthWrite: !1, fog: !1, allowOverride: !1 })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function () { return this.uniforms.t2D.value } }), s.update(c)), c.material.uniforms.t2D.value = A, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.toneMapped = ne.getTransfer(A.colorSpace) !== ce, A.matrixAutoUpdate === !0 && A.updateMatrix(), c.material.uniforms.uvTransform.value.copy(A.matrix), (u !== A || d !== A.version || f !== i.toneMapping) && (c.material.needsUpdate = !0, u = A, d = A.version, f = i.toneMapping), c.layers.enableAll(), v.unshift(c, c.geometry, c.material, 0, 0, null)) } function p(v, y) { v.getRGB(Ta, Kl(i)), n.buffers.color.setClear(Ta.r, Ta.g, Ta.b, y, o) } function w() { h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0) } return { getClearColor: function () { return a }, setClearColor: function (v, y = 1) { a.set(v), l = y, p(a, l) }, getClearAlpha: function () { return l }, setClearAlpha: function (v) { l = v, p(a, l) }, render: _, addToRenderList: g, dispose: w } } function Qm(i, t) { let e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = d(null), r = s, o = !1; function a(S, P, B, k, X) { let q = !1, G = u(k, B, P); r !== G && (r = G, c(r.object)), q = f(S, k, B, X), q && m(S, k, B, X), X !== null && t.update(X, i.ELEMENT_ARRAY_BUFFER), (q || o) && (o = !1, y(S, P, B, k), X !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(X).buffer)) } function l() { return i.createVertexArray() } function c(S) { return i.bindVertexArray(S) } function h(S) { return i.deleteVertexArray(S) } function u(S, P, B) { let k = B.wireframe === !0, X = n[S.id]; X === void 0 && (X = {}, n[S.id] = X); let q = X[P.id]; q === void 0 && (q = {}, X[P.id] = q); let G = q[k]; return G === void 0 && (G = d(l()), q[k] = G), G } function d(S) { let P = [], B = [], k = []; for (let X = 0; X < e; X++)P[X] = 0, B[X] = 0, k[X] = 0; return { geometry: null, program: null, wireframe: !1, newAttributes: P, enabledAttributes: B, attributeDivisors: k, object: S, attributes: {}, index: null } } function f(S, P, B, k) { let X = r.attributes, q = P.attributes, G = 0, nt = B.getAttributes(); for (let W in nt) if (nt[W].location >= 0) { let xt = X[W], Mt = q[W]; if (Mt === void 0 && (W === "instanceMatrix" && S.instanceMatrix && (Mt = S.instanceMatrix), W === "instanceColor" && S.instanceColor && (Mt = S.instanceColor)), xt === void 0 || xt.attribute !== Mt || Mt && xt.data !== Mt.data) return !0; G++ } return r.attributesNum !== G || r.index !== k } function m(S, P, B, k) { let X = {}, q = P.attributes, G = 0, nt = B.getAttributes(); for (let W in nt) if (nt[W].location >= 0) { let xt = q[W]; xt === void 0 && (W === "instanceMatrix" && S.instanceMatrix && (xt = S.instanceMatrix), W === "instanceColor" && S.instanceColor && (xt = S.instanceColor)); let Mt = {}; Mt.attribute = xt, xt && xt.data && (Mt.data = xt.data), X[W] = Mt, G++ } r.attributes = X, r.attributesNum = G, r.index = k } function _() { let S = r.newAttributes; for (let P = 0, B = S.length; P < B; P++)S[P] = 0 } function g(S) { p(S, 0) } function p(S, P) { let B = r.newAttributes, k = r.enabledAttributes, X = r.attributeDivisors; B[S] = 1, k[S] === 0 && (i.enableVertexAttribArray(S), k[S] = 1), X[S] !== P && (i.vertexAttribDivisor(S, P), X[S] = P) } function w() { let S = r.newAttributes, P = r.enabledAttributes; for (let B = 0, k = P.length; B < k; B++)P[B] !== S[B] && (i.disableVertexAttribArray(B), P[B] = 0) } function v(S, P, B, k, X, q, G) { G === !0 ? i.vertexAttribIPointer(S, P, B, X, q) : i.vertexAttribPointer(S, P, B, k, X, q) } function y(S, P, B, k) { _(); let X = k.attributes, q = B.getAttributes(), G = P.defaultAttributeValues; for (let nt in q) { let W = q[nt]; if (W.location >= 0) { let dt = X[nt]; if (dt === void 0 && (nt === "instanceMatrix" && S.instanceMatrix && (dt = S.instanceMatrix), nt === "instanceColor" && S.instanceColor && (dt = S.instanceColor)), dt !== void 0) { let xt = dt.normalized, Mt = dt.itemSize, Ht = t.get(dt); if (Ht === void 0) continue; let jt = Ht.buffer, ae = Ht.type, ee = Ht.bytesPerElement, Z = ae === i.INT || ae === i.UNSIGNED_INT || dt.gpuType === Wo; if (dt.isInterleavedBufferAttribute) { let et = dt.data, bt = et.stride, Pt = dt.offset; if (et.isInstancedInterleavedBuffer) { for (let Tt = 0; Tt < W.locationSize; Tt++)p(W.location + Tt, et.meshPerAttribute); S.isInstancedMesh !== !0 && k._maxInstanceCount === void 0 && (k._maxInstanceCount = et.meshPerAttribute * et.count) } else for (let Tt = 0; Tt < W.locationSize; Tt++)g(W.location + Tt); i.bindBuffer(i.ARRAY_BUFFER, jt); for (let Tt = 0; Tt < W.locationSize; Tt++)v(W.location + Tt, Mt / W.locationSize, ae, xt, bt * ee, (Pt + Mt / W.locationSize * Tt) * ee, Z) } else { if (dt.isInstancedBufferAttribute) { for (let et = 0; et < W.locationSize; et++)p(W.location + et, dt.meshPerAttribute); S.isInstancedMesh !== !0 && k._maxInstanceCount === void 0 && (k._maxInstanceCount = dt.meshPerAttribute * dt.count) } else for (let et = 0; et < W.locationSize; et++)g(W.location + et); i.bindBuffer(i.ARRAY_BUFFER, jt); for (let et = 0; et < W.locationSize; et++)v(W.location + et, Mt / W.locationSize, ae, xt, Mt * ee, Mt / W.locationSize * et * ee, Z) } } else if (G !== void 0) { let xt = G[nt]; if (xt !== void 0) switch (xt.length) { case 2: i.vertexAttrib2fv(W.location, xt); break; case 3: i.vertexAttrib3fv(W.location, xt); break; case 4: i.vertexAttrib4fv(W.location, xt); break; default: i.vertexAttrib1fv(W.location, xt) } } } } w() } function A() { L(); for (let S in n) { let P = n[S]; for (let B in P) { let k = P[B]; for (let X in k) h(k[X].object), delete k[X]; delete P[B] } delete n[S] } } function E(S) { if (n[S.id] === void 0) return; let P = n[S.id]; for (let B in P) { let k = P[B]; for (let X in k) h(k[X].object), delete k[X]; delete P[B] } delete n[S.id] } function C(S) { for (let P in n) { let B = n[P]; if (B[S.id] === void 0) continue; let k = B[S.id]; for (let X in k) h(k[X].object), delete k[X]; delete B[S.id] } } function L() { M(), o = !0, r !== s && (r = s, c(r.object)) } function M() { s.geometry = null, s.program = null, s.wireframe = !1 } return { setup: a, reset: L, resetDefaultState: M, dispose: A, releaseStatesOfGeometry: E, releaseStatesOfProgram: C, initAttributes: _, enableAttribute: g, disableUnusedAttributes: w } } function jm(i, t, e) { let n; function s(c) { n = c } function r(c, h) { i.drawArrays(n, c, h), e.update(h, n, 1) } function o(c, h, u) { u !== 0 && (i.drawArraysInstanced(n, c, h, u), e.update(h, n, u)) } function a(c, h, u) { if (u === 0) return; t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u); let f = 0; for (let m = 0; m < u; m++)f += h[m]; e.update(f, n, 1) } function l(c, h, u, d) { if (u === 0) return; let f = t.get("WEBGL_multi_draw"); if (f === null) for (let m = 0; m < c.length; m++)o(c[m], h[m], d[m]); else { f.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u); let m = 0; for (let _ = 0; _ < u; _++)m += h[_] * d[_]; e.update(m, n, 1) } } this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l } function t0(i, t, e, n) { let s; function r() { if (s !== void 0) return s; if (t.has("EXT_texture_filter_anisotropic") === !0) { let C = t.get("EXT_texture_filter_anisotropic"); s = i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT) } else s = 0; return s } function o(C) { return !(C !== fn && n.convert(C) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)) } function a(C) { let L = C === gs && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float")); return !(C !== bn && n.convert(C) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && C !== En && !L) } function l(C) { if (C === "highp") { if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0) return "highp"; C = "mediump" } return C === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp" } let c = e.precision !== void 0 ? e.precision : "highp", h = l(c); h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h); let u = e.logarithmicDepthBuffer === !0, d = e.reversedDepthBuffer === !0 && t.has("EXT_clip_control"), f = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), m = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_TEXTURE_SIZE), g = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), p = i.getParameter(i.MAX_VERTEX_ATTRIBS), w = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), v = i.getParameter(i.MAX_VARYING_VECTORS), y = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), A = m > 0, E = i.getParameter(i.MAX_SAMPLES); return { isWebGL2: !0, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: o, textureTypeReadable: a, precision: c, logarithmicDepthBuffer: u, reversedDepthBuffer: d, maxTextures: f, maxVertexTextures: m, maxTextureSize: _, maxCubemapSize: g, maxAttributes: p, maxVertexUniforms: w, maxVaryings: v, maxFragmentUniforms: y, vertexTextures: A, maxSamples: E } } function e0(i) { let t = this, e = null, n = 0, s = !1, r = !1, o = new Sn, a = new Gt, l = { value: null, needsUpdate: !1 }; this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function (u, d) { let f = u.length !== 0 || d || n !== 0 || s; return s = d, n = u.length, f }, this.beginShadows = function () { r = !0, h(null) }, this.endShadows = function () { r = !1 }, this.setGlobalState = function (u, d) { e = h(u, d, 0) }, this.setState = function (u, d, f) { let m = u.clippingPlanes, _ = u.clipIntersection, g = u.clipShadows, p = i.get(u); if (!s || m === null || m.length === 0 || r && !g) r ? h(null) : c(); else { let w = r ? 0 : n, v = w * 4, y = p.clippingState || null; l.value = y, y = h(m, d, v, f); for (let A = 0; A !== v; ++A)y[A] = e[A]; p.clippingState = y, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += w } }; function c() { l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0 } function h(u, d, f, m) { let _ = u !== null ? u.length : 0, g = null; if (_ !== 0) { if (g = l.value, m !== !0 || g === null) { let p = f + _ * 4, w = d.matrixWorldInverse; a.getNormalMatrix(w), (g === null || g.length < p) && (g = new Float32Array(p)); for (let v = 0, y = f; v !== _; ++v, y += 4)o.copy(u[v]).applyMatrix4(w, a), o.normal.toArray(g, y), g[y + 3] = o.constant } l.value = g, l.needsUpdate = !0 } return t.numPlanes = _, t.numIntersection = 0, g } } function n0(i) { let t = new WeakMap; function e(o, a) { return a === ps ? o.mapping = Li : a === Ho && (o.mapping = Di), o } function n(o) { if (o && o.isTexture) { let a = o.mapping; if (a === ps || a === Ho) if (t.has(o)) { let l = t.get(o).texture; return e(l, o.mapping) } else { let l = o.image; if (l && l.height > 0) { let c = new fo(l.height); return c.fromEquirectangularTexture(i, o), t.set(o, c), o.addEventListener("dispose", s), e(c.texture, o.mapping) } else return null } } return o } function s(o) { let a = o.target; a.removeEventListener("dispose", s); let l = t.get(a); l !== void 0 && (t.delete(a), l.dispose()) } function r() { t = new WeakMap } return { get: n, dispose: r } } var bs = 4, Qh = [.125, .215, .35, .446, .526, .582], Bi = 20, nc = new fr, jh = new Zt, ic = null, sc = 0, rc = 0, oc = !1, Oi = (1 + Math.sqrt(5)) / 2, vs = 1 / Oi, tu = [new I(-Oi, vs, 0), new I(Oi, vs, 0), new I(-vs, 0, Oi), new I(vs, 0, Oi), new I(0, Oi, -vs), new I(0, Oi, vs), new I(-1, 1, -1), new I(1, 1, -1), new I(-1, 1, 1), new I(1, 1, 1)], i0 = new I, Ca = class { constructor(t) { this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial) } fromScene(t, e = 0, n = .1, s = 100, r = {}) { let { size: o = 256, position: a = i0 } = r; ic = this._renderer.getRenderTarget(), sc = this._renderer.getActiveCubeFace(), rc = this._renderer.getActiveMipmapLevel(), oc = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(o); let l = this._allocateTargets(); return l.depthBuffer = !0, this._sceneToCubeUV(t, n, s, l, a), e > 0 && this._blur(l, 0, 0, e), this._applyPMREM(l), this._cleanup(l), l } fromEquirectangular(t, e = null) { return this._fromTexture(t, e) } fromCubemap(t, e = null) { return this._fromTexture(t, e) } compileCubemapShader() { this._cubemapMaterial === null && (this._cubemapMaterial = iu(), this._compileMaterial(this._cubemapMaterial)) } compileEquirectangularShader() { this._equirectMaterial === null && (this._equirectMaterial = nu(), this._compileMaterial(this._equirectMaterial)) } dispose() { this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose() } _setSize(t) { this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax) } _dispose() { this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose(); for (let t = 0; t < this._lodPlanes.length; t++)this._lodPlanes[t].dispose() } _cleanup(t) { this._renderer.setRenderTarget(ic, sc, rc), this._renderer.xr.enabled = oc, t.scissorTest = !1, Ea(t, 0, 0, t.width, t.height) } _fromTexture(t, e) { t.mapping === Li || t.mapping === Di ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), ic = this._renderer.getRenderTarget(), sc = this._renderer.getActiveCubeFace(), rc = this._renderer.getActiveMipmapLevel(), oc = this._renderer.xr.enabled, this._renderer.xr.enabled = !1; let n = e || this._allocateTargets(); return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n } _allocateTargets() { let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = { magFilter: yn, minFilter: yn, generateMipmaps: !1, type: gs, format: fn, colorSpace: Ti, depthBuffer: !1 }, s = eu(t, e, n); if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) { this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = eu(t, e, n); let { _lodMax: r } = this; ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = s0(r)), this._blurMaterial = r0(r, t, e) } return s } _compileMaterial(t) { let e = new De(this._lodPlanes[0], t); this._renderer.compile(e, nc) } _sceneToCubeUV(t, e, n, s, r) { let l = new Ue(90, 1, e, n), c = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], u = this._renderer, d = u.autoClear, f = u.toneMapping; u.getClearColor(jh), u.toneMapping = Zn, u.autoClear = !1, u.state.buffers.depth.getReversed() && (u.setRenderTarget(s), u.clearDepth(), u.setRenderTarget(null)); let _ = new Ei({ name: "PMREM.Background", side: Ze, depthWrite: !1, depthTest: !1 }), g = new De(new ci, _), p = !1, w = t.background; w ? w.isColor && (_.color.copy(w), t.background = null, p = !0) : (_.color.copy(jh), p = !0); for (let v = 0; v < 6; v++) { let y = v % 3; y === 0 ? (l.up.set(0, c[v], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x + h[v], r.y, r.z)) : y === 1 ? (l.up.set(0, 0, c[v]), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y + h[v], r.z)) : (l.up.set(0, c[v], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y, r.z + h[v])); let A = this._cubeSize; Ea(s, y * A, v > 2 ? A : 0, A, A), u.setRenderTarget(s), p && u.render(g, l), u.render(t, l) } g.geometry.dispose(), g.material.dispose(), u.toneMapping = f, u.autoClear = d, t.background = w } _textureToCubeUV(t, e) { let n = this._renderer, s = t.mapping === Li || t.mapping === Di; s ? (this._cubemapMaterial === null && (this._cubemapMaterial = iu()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = nu()); let r = s ? this._cubemapMaterial : this._equirectMaterial, o = new De(this._lodPlanes[0], r), a = r.uniforms; a.envMap.value = t; let l = this._cubeSize; Ea(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, nc) } _applyPMREM(t) { let e = this._renderer, n = e.autoClear; e.autoClear = !1; let s = this._lodPlanes.length; for (let r = 1; r < s; r++) { let o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = tu[(s - r - 1) % tu.length]; this._blur(t, r - 1, r, o, a) } e.autoClear = n } _blur(t, e, n, s, r) { let o = this._pingPongRenderTarget; this._halfBlur(t, o, e, n, s, "latitudinal", r), this._halfBlur(o, t, n, n, s, "longitudinal", r) } _halfBlur(t, e, n, s, r, o, a) { let l = this._renderer, c = this._blurMaterial; o !== "latitudinal" && o !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!"); let h = 3, u = new De(this._lodPlanes[s], c), d = c.uniforms, f = this._sizeLods[n] - 1, m = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * Bi - 1), _ = r / m, g = isFinite(r) ? 1 + Math.floor(h * _) : Bi; g > Bi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`); let p = [], w = 0; for (let C = 0; C < Bi; ++C) { let L = C / _, M = Math.exp(-L * L / 2); p.push(M), C === 0 ? w += M : C < g && (w += 2 * M) } for (let C = 0; C < p.length; C++)p[C] = p[C] / w; d.envMap.value = t.texture, d.samples.value = g, d.weights.value = p, d.latitudinal.value = o === "latitudinal", a && (d.poleAxis.value = a); let { _lodMax: v } = this; d.dTheta.value = m, d.mipInt.value = v - n; let y = this._sizeLods[s], A = 3 * y * (s > v - bs ? s - v + bs : 0), E = 4 * (this._cubeSize - y); Ea(e, A, E, 3 * y, 2 * y), l.setRenderTarget(e), l.render(u, nc) } }; function s0(i) { let t = [], e = [], n = [], s = i, r = i - bs + 1 + Qh.length; for (let o = 0; o < r; o++) { let a = Math.pow(2, s); e.push(a); let l = 1 / a; o > i - bs ? l = Qh[o - i + bs - 1] : o === 0 && (l = 0), n.push(l); let c = 1 / (a - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, m = 6, _ = 3, g = 2, p = 1, w = new Float32Array(_ * m * f), v = new Float32Array(g * m * f), y = new Float32Array(p * m * f); for (let E = 0; E < f; E++) { let C = E % 3 * 2 / 3 - 1, L = E > 2 ? 0 : -1, M = [C, L, 0, C + 2 / 3, L, 0, C + 2 / 3, L + 1, 0, C, L, 0, C + 2 / 3, L + 1, 0, C, L + 1, 0]; w.set(M, _ * m * E), v.set(d, g * m * E); let S = [E, E, E, E, E, E]; y.set(S, p * m * E) } let A = new Le; A.setAttribute("position", new Ae(w, _)), A.setAttribute("uv", new Ae(v, g)), A.setAttribute("faceIndex", new Ae(y, p)), t.push(A), s > bs && s-- } return { lodPlanes: t, sizeLods: e, sigmas: n } } function eu(i, t, e) { let n = new wn(i, t, e); return n.texture.mapping = gr, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n } function Ea(i, t, e, n, s) { i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s) } function r0(i, t, e) {
		let n = new Float32Array(Bi), s = new I(0, 1, 0); return new vn({
			name: "SphericalGaussianBlur", defines: { n: Bi, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${i}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: !1 }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: s } }, vertexShader: gc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: Yn, depthTest: !1, depthWrite: !1
		})
	} function nu() {
		return new vn({
			name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: gc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: Yn, depthTest: !1, depthWrite: !1
		})
	} function iu() {
		return new vn({
			name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: gc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: Yn, depthTest: !1, depthWrite: !1
		})
	} function gc() {
		return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`} function o0(i) { let t = new WeakMap, e = null; function n(a) { if (a && a.isTexture) { let l = a.mapping, c = l === ps || l === Ho, h = l === Li || l === Di; if (c || h) { let u = t.get(a), d = u !== void 0 ? u.texture.pmremVersion : 0; if (a.isRenderTargetTexture && a.pmremVersion !== d) return e === null && (e = new Ca(i)), u = c ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), u.texture; if (u !== void 0) return u.texture; { let f = a.image; return c && f && f.height > 0 || h && f && s(f) ? (e === null && (e = new Ca(i)), u = c ? e.fromEquirectangular(a) : e.fromCubemap(a), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), a.addEventListener("dispose", r), u.texture) : null } } } return a } function s(a) { let l = 0, c = 6; for (let h = 0; h < c; h++)a[h] !== void 0 && l++; return l === c } function r(a) { let l = a.target; l.removeEventListener("dispose", r); let c = t.get(l); c !== void 0 && (t.delete(l), c.dispose()) } function o() { t = new WeakMap, e !== null && (e.dispose(), e = null) } return { get: n, dispose: o } } function a0(i) { let t = {}; function e(n) { if (t[n] !== void 0) return t[n]; let s; switch (n) { case "WEBGL_depth_texture": s = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture"); break; case "EXT_texture_filter_anisotropic": s = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic"); break; case "WEBGL_compressed_texture_s3tc": s = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc"); break; case "WEBGL_compressed_texture_pvrtc": s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"); break; default: s = i.getExtension(n) }return t[n] = s, s } return { has: function (n) { return e(n) !== null }, init: function () { e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent") }, get: function (n) { let s = e(n); return s === null && is("THREE.WebGLRenderer: " + n + " extension not supported."), s } } } function l0(i, t, e, n) { let s = {}, r = new WeakMap; function o(u) { let d = u.target; d.index !== null && t.remove(d.index); for (let m in d.attributes) t.remove(d.attributes[m]); d.removeEventListener("dispose", o), delete s[d.id]; let f = r.get(d); f && (t.remove(f), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, e.memory.geometries-- } function a(u, d) { return s[d.id] === !0 || (d.addEventListener("dispose", o), s[d.id] = !0, e.memory.geometries++), d } function l(u) { let d = u.attributes; for (let f in d) t.update(d[f], i.ARRAY_BUFFER) } function c(u) { let d = [], f = u.index, m = u.attributes.position, _ = 0; if (f !== null) { let w = f.array; _ = f.version; for (let v = 0, y = w.length; v < y; v += 3) { let A = w[v + 0], E = w[v + 1], C = w[v + 2]; d.push(A, E, E, C, C, A) } } else if (m !== void 0) { let w = m.array; _ = m.version; for (let v = 0, y = w.length / 3 - 1; v < y; v += 3) { let A = v + 0, E = v + 1, C = v + 2; d.push(A, E, E, C, C, A) } } else return; let g = new (Jl(d) ? Ys : qs)(d, 1); g.version = _; let p = r.get(u); p && t.remove(p), r.set(u, g) } function h(u) { let d = r.get(u); if (d) { let f = u.index; f !== null && d.version < f.version && c(u) } else c(u); return r.get(u) } return { get: a, update: l, getWireframeAttribute: h } } function c0(i, t, e) { let n; function s(d) { n = d } let r, o; function a(d) { r = d.type, o = d.bytesPerElement } function l(d, f) { i.drawElements(n, f, r, d * o), e.update(f, n, 1) } function c(d, f, m) { m !== 0 && (i.drawElementsInstanced(n, f, r, d * o, m), e.update(f, n, m)) } function h(d, f, m) { if (m === 0) return; t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, d, 0, m); let g = 0; for (let p = 0; p < m; p++)g += f[p]; e.update(g, n, 1) } function u(d, f, m, _) { if (m === 0) return; let g = t.get("WEBGL_multi_draw"); if (g === null) for (let p = 0; p < d.length; p++)c(d[p] / o, f[p], _[p]); else { g.multiDrawElementsInstancedWEBGL(n, f, 0, r, d, 0, _, 0, m); let p = 0; for (let w = 0; w < m; w++)p += f[w] * _[w]; e.update(p, n, 1) } } this.setMode = s, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u } function h0(i) { let t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 }; function n(r, o, a) { switch (e.calls++, o) { case i.TRIANGLES: e.triangles += a * (r / 3); break; case i.LINES: e.lines += a * (r / 2); break; case i.LINE_STRIP: e.lines += a * (r - 1); break; case i.LINE_LOOP: e.lines += a * r; break; case i.POINTS: e.points += a * r; break; default: console.error("THREE.WebGLInfo: Unknown draw mode:", o); break } } function s() { e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0 } return { memory: t, render: e, programs: null, autoReset: !0, reset: s, update: n } } function u0(i, t, e) { let n = new WeakMap, s = new le; function r(o, a, l) { let c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = h !== void 0 ? h.length : 0, d = n.get(a); if (d === void 0 || d.count !== u) { let M = function () { C.dispose(), n.delete(a), a.removeEventListener("dispose", M) }; d !== void 0 && d.texture.dispose(); let f = a.morphAttributes.position !== void 0, m = a.morphAttributes.normal !== void 0, _ = a.morphAttributes.color !== void 0, g = a.morphAttributes.position || [], p = a.morphAttributes.normal || [], w = a.morphAttributes.color || [], v = 0; f === !0 && (v = 1), m === !0 && (v = 2), _ === !0 && (v = 3); let y = a.attributes.position.count * v, A = 1; y > t.maxTextureSize && (A = Math.ceil(y / t.maxTextureSize), y = t.maxTextureSize); let E = new Float32Array(y * A * 4 * u), C = new Ws(E, y, A, u); C.type = En, C.needsUpdate = !0; let L = v * 4; for (let S = 0; S < u; S++) { let P = g[S], B = p[S], k = w[S], X = y * A * 4 * S; for (let q = 0; q < P.count; q++) { let G = q * L; f === !0 && (s.fromBufferAttribute(P, q), E[X + G + 0] = s.x, E[X + G + 1] = s.y, E[X + G + 2] = s.z, E[X + G + 3] = 0), m === !0 && (s.fromBufferAttribute(B, q), E[X + G + 4] = s.x, E[X + G + 5] = s.y, E[X + G + 6] = s.z, E[X + G + 7] = 0), _ === !0 && (s.fromBufferAttribute(k, q), E[X + G + 8] = s.x, E[X + G + 9] = s.y, E[X + G + 10] = s.z, E[X + G + 11] = k.itemSize === 4 ? s.w : 1) } } d = { count: u, texture: C, size: new ct(y, A) }, n.set(a, d), a.addEventListener("dispose", M) } if (o.isInstancedMesh === !0 && o.morphTexture !== null) l.getUniforms().setValue(i, "morphTexture", o.morphTexture, e); else { let f = 0; for (let _ = 0; _ < c.length; _++)f += c[_]; let m = a.morphTargetsRelative ? 1 : 1 - f; l.getUniforms().setValue(i, "morphTargetBaseInfluence", m), l.getUniforms().setValue(i, "morphTargetInfluences", c) } l.getUniforms().setValue(i, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(i, "morphTargetsTextureSize", d.size) } return { update: r } } function d0(i, t, e, n) { let s = new WeakMap; function r(l) { let c = n.render.frame, h = l.geometry, u = t.get(l, h); if (s.get(u) !== c && (t.update(u), s.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === !1 && l.addEventListener("dispose", a), s.get(l) !== c && (e.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) { let d = l.skeleton; s.get(d) !== c && (d.update(), s.set(d, c)) } return u } function o() { s = new WeakMap } function a(l) { let c = l.target; c.removeEventListener("dispose", a), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor) } return { update: r, dispose: o } } var Mu = new Ge, su = new Ks(1, 1), Su = new Ws, wu = new co, Tu = new $s, ru = [], ou = [], au = new Float32Array(16), lu = new Float32Array(9), cu = new Float32Array(4); function Ss(i, t, e) { let n = i[0]; if (n <= 0 || n > 0) return i; let s = t * e, r = ru[s]; if (r === void 0 && (r = new Float32Array(s), ru[s] = r), t !== 0) { n.toArray(r, 0); for (let o = 1, a = 0; o !== t; ++o)a += e, i[o].toArray(r, a) } return r } function Fe(i, t) { if (i.length !== t.length) return !1; for (let e = 0, n = i.length; e < n; e++)if (i[e] !== t[e]) return !1; return !0 } function Oe(i, t) { for (let e = 0, n = t.length; e < n; e++)i[e] = t[e] } function Ia(i, t) { let e = ou[t]; e === void 0 && (e = new Int32Array(t), ou[t] = e); for (let n = 0; n !== t; ++n)e[n] = i.allocateTextureUnit(); return e } function f0(i, t) { let e = this.cache; e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t) } function p0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y); else { if (Fe(e, t)) return; i.uniform2fv(this.addr, t), Oe(e, t) } } function m0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z); else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b); else { if (Fe(e, t)) return; i.uniform3fv(this.addr, t), Oe(e, t) } } function g0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w); else { if (Fe(e, t)) return; i.uniform4fv(this.addr, t), Oe(e, t) } } function _0(i, t) { let e = this.cache, n = t.elements; if (n === void 0) { if (Fe(e, t)) return; i.uniformMatrix2fv(this.addr, !1, t), Oe(e, t) } else { if (Fe(e, n)) return; cu.set(n), i.uniformMatrix2fv(this.addr, !1, cu), Oe(e, n) } } function x0(i, t) { let e = this.cache, n = t.elements; if (n === void 0) { if (Fe(e, t)) return; i.uniformMatrix3fv(this.addr, !1, t), Oe(e, t) } else { if (Fe(e, n)) return; lu.set(n), i.uniformMatrix3fv(this.addr, !1, lu), Oe(e, n) } } function y0(i, t) { let e = this.cache, n = t.elements; if (n === void 0) { if (Fe(e, t)) return; i.uniformMatrix4fv(this.addr, !1, t), Oe(e, t) } else { if (Fe(e, n)) return; au.set(n), i.uniformMatrix4fv(this.addr, !1, au), Oe(e, n) } } function v0(i, t) { let e = this.cache; e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t) } function b0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y); else { if (Fe(e, t)) return; i.uniform2iv(this.addr, t), Oe(e, t) } } function M0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z); else { if (Fe(e, t)) return; i.uniform3iv(this.addr, t), Oe(e, t) } } function S0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w); else { if (Fe(e, t)) return; i.uniform4iv(this.addr, t), Oe(e, t) } } function w0(i, t) { let e = this.cache; e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t) } function T0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y); else { if (Fe(e, t)) return; i.uniform2uiv(this.addr, t), Oe(e, t) } } function E0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z); else { if (Fe(e, t)) return; i.uniform3uiv(this.addr, t), Oe(e, t) } } function A0(i, t) { let e = this.cache; if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w); else { if (Fe(e, t)) return; i.uniform4uiv(this.addr, t), Oe(e, t) } } function C0(i, t, e) { let n = this.cache, s = e.allocateTextureUnit(); n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s); let r; this.type === i.SAMPLER_2D_SHADOW ? (su.compareFunction = Zl, r = su) : r = Mu, e.setTexture2D(t || r, s) } function R0(i, t, e) { let n = this.cache, s = e.allocateTextureUnit(); n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || wu, s) } function I0(i, t, e) { let n = this.cache, s = e.allocateTextureUnit(); n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || Tu, s) } function P0(i, t, e) { let n = this.cache, s = e.allocateTextureUnit(); n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || Su, s) } function L0(i) { switch (i) { case 5126: return f0; case 35664: return p0; case 35665: return m0; case 35666: return g0; case 35674: return _0; case 35675: return x0; case 35676: return y0; case 5124: case 35670: return v0; case 35667: case 35671: return b0; case 35668: case 35672: return M0; case 35669: case 35673: return S0; case 5125: return w0; case 36294: return T0; case 36295: return E0; case 36296: return A0; case 35678: case 36198: case 36298: case 36306: case 35682: return C0; case 35679: case 36299: case 36307: return R0; case 35680: case 36300: case 36308: case 36293: return I0; case 36289: case 36303: case 36311: case 36292: return P0 } } function D0(i, t) { i.uniform1fv(this.addr, t) } function U0(i, t) { let e = Ss(t, this.size, 2); i.uniform2fv(this.addr, e) } function N0(i, t) { let e = Ss(t, this.size, 3); i.uniform3fv(this.addr, e) } function F0(i, t) { let e = Ss(t, this.size, 4); i.uniform4fv(this.addr, e) } function O0(i, t) { let e = Ss(t, this.size, 4); i.uniformMatrix2fv(this.addr, !1, e) } function B0(i, t) { let e = Ss(t, this.size, 9); i.uniformMatrix3fv(this.addr, !1, e) } function z0(i, t) { let e = Ss(t, this.size, 16); i.uniformMatrix4fv(this.addr, !1, e) } function k0(i, t) { i.uniform1iv(this.addr, t) } function V0(i, t) { i.uniform2iv(this.addr, t) } function H0(i, t) { i.uniform3iv(this.addr, t) } function G0(i, t) { i.uniform4iv(this.addr, t) } function W0(i, t) { i.uniform1uiv(this.addr, t) } function X0(i, t) { i.uniform2uiv(this.addr, t) } function q0(i, t) { i.uniform3uiv(this.addr, t) } function Y0(i, t) { i.uniform4uiv(this.addr, t) } function Z0(i, t, e) { let n = this.cache, s = t.length, r = Ia(e, s); Fe(n, r) || (i.uniform1iv(this.addr, r), Oe(n, r)); for (let o = 0; o !== s; ++o)e.setTexture2D(t[o] || Mu, r[o]) } function $0(i, t, e) { let n = this.cache, s = t.length, r = Ia(e, s); Fe(n, r) || (i.uniform1iv(this.addr, r), Oe(n, r)); for (let o = 0; o !== s; ++o)e.setTexture3D(t[o] || wu, r[o]) } function J0(i, t, e) { let n = this.cache, s = t.length, r = Ia(e, s); Fe(n, r) || (i.uniform1iv(this.addr, r), Oe(n, r)); for (let o = 0; o !== s; ++o)e.setTextureCube(t[o] || Tu, r[o]) } function K0(i, t, e) { let n = this.cache, s = t.length, r = Ia(e, s); Fe(n, r) || (i.uniform1iv(this.addr, r), Oe(n, r)); for (let o = 0; o !== s; ++o)e.setTexture2DArray(t[o] || Su, r[o]) } function Q0(i) { switch (i) { case 5126: return D0; case 35664: return U0; case 35665: return N0; case 35666: return F0; case 35674: return O0; case 35675: return B0; case 35676: return z0; case 5124: case 35670: return k0; case 35667: case 35671: return V0; case 35668: case 35672: return H0; case 35669: case 35673: return G0; case 5125: return W0; case 36294: return X0; case 36295: return q0; case 36296: return Y0; case 35678: case 36198: case 36298: case 36306: case 35682: return Z0; case 35679: case 36299: case 36307: return $0; case 35680: case 36300: case 36308: case 36293: return J0; case 36289: case 36303: case 36311: case 36292: return K0 } } var lc = class { constructor(t, e, n) { this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = L0(e.type) } }, cc = class { constructor(t, e, n) { this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Q0(e.type) } }, hc = class { constructor(t) { this.id = t, this.seq = [], this.map = {} } setValue(t, e, n) { let s = this.seq; for (let r = 0, o = s.length; r !== o; ++r) { let a = s[r]; a.setValue(t, e[a.id], n) } } }, ac = /(\w+)(\])?(\[|\.)?/g; function hu(i, t) { i.seq.push(t), i.map[t.id] = t } function j0(i, t, e) { let n = i.name, s = n.length; for (ac.lastIndex = 0; ;) { let r = ac.exec(n), o = ac.lastIndex, a = r[1], l = r[2] === "]", c = r[3]; if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === s) { hu(e, c === void 0 ? new lc(a, i, t) : new cc(a, i, t)); break } else { let u = e.map[a]; u === void 0 && (u = new hc(a), hu(e, u)), e = u } } } var Ms = class { constructor(t, e) { this.seq = [], this.map = {}; let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS); for (let s = 0; s < n; ++s) { let r = t.getActiveUniform(e, s), o = t.getUniformLocation(e, r.name); j0(r, o, this) } } setValue(t, e, n, s) { let r = this.map[e]; r !== void 0 && r.setValue(t, n, s) } setOptional(t, e, n) { let s = e[n]; s !== void 0 && this.setValue(t, n, s) } static upload(t, e, n, s) { for (let r = 0, o = e.length; r !== o; ++r) { let a = e[r], l = n[a.id]; l.needsUpdate !== !1 && a.setValue(t, l.value, s) } } static seqWithValue(t, e) { let n = []; for (let s = 0, r = t.length; s !== r; ++s) { let o = t[s]; o.id in e && n.push(o) } return n } }; function uu(i, t, e) { let n = i.createShader(t); return i.shaderSource(n, e), i.compileShader(n), n } var tg = 37297, eg = 0; function ng(i, t) {
		let e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length); for (let o = s; o < r; o++) { let a = o + 1; n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`) } return n.join(`
`)
	} var du = new Gt; function ig(i) { ne._getMatrix(du, ne.workingColorSpace, i); let t = `mat3( ${du.elements.map(e => e.toFixed(4))} )`; switch (ne.getTransfer(i)) { case Vs: return [t, "LinearTransferOETF"]; case ce: return [t, "sRGBTransferOETF"]; default: return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"] } } function fu(i, t, e) {
		let n = i.getShaderParameter(t, i.COMPILE_STATUS), r = (i.getShaderInfoLog(t) || "").trim(); if (n && r === "") return ""; let o = /ERROR: 0:(\d+)/.exec(r); if (o) {
			let a = parseInt(o[1]); return e.toUpperCase() + `

`+ r + `

`+ ng(i.getShaderSource(t), a)
		} else return r
	} function sg(i, t) {
		let e = ig(t); return [`vec4 ${i}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`)
	} function rg(i, t) { let e; switch (t) { case Eh: e = "Linear"; break; case Ah: e = "Reinhard"; break; case Ch: e = "Cineon"; break; case Vo: e = "ACESFilmic"; break; case Ih: e = "AgX"; break; case Ph: e = "Neutral"; break; case Rh: e = "Custom"; break; default: console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear" }return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }" } var Aa = new I; function og() {
		ne.getLuminanceCoefficients(Aa); let i = Aa.x.toFixed(4), t = Aa.y.toFixed(4), e = Aa.z.toFixed(4); return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`)
	} function ag(i) {
		return [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Mr).join(`
`)
	} function lg(i) {
		let t = []; for (let e in i) { let n = i[e]; n !== !1 && t.push("#define " + e + " " + n) } return t.join(`
`)
	} function cg(i, t) { let e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES); for (let s = 0; s < n; s++) { let r = i.getActiveAttrib(t, s), o = r.name, a = 1; r.type === i.FLOAT_MAT2 && (a = 2), r.type === i.FLOAT_MAT3 && (a = 3), r.type === i.FLOAT_MAT4 && (a = 4), e[o] = { type: r.type, location: i.getAttribLocation(t, o), locationSize: a } } return e } function Mr(i) { return i !== "" } function pu(i, t) { let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps; return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows) } function mu(i, t) { return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection) } var hg = /^[ \t]*#include +<([\w\d./]+)>/gm; function uc(i) { return i.replace(hg, dg) } var ug = new Map; function dg(i, t) { let e = qt[t]; if (e === void 0) { let n = ug.get(t); if (n !== void 0) e = qt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n); else throw new Error("Can not resolve #include <" + t + ">") } return uc(e) } var fg = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g; function gu(i) { return i.replace(fg, pg) } function pg(i, t, e, n) { let s = ""; for (let r = parseInt(t); r < parseInt(e); r++)s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r); return s } function _u(i) {
		let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`; return i.precision === "highp" ? t += `
#define HIGH_PRECISION`: i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION`: i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t
	} function mg(i) { let t = "SHADOWMAP_TYPE_BASIC"; return i.shadowMapType === Nl ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === Lo ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === Tn && (t = "SHADOWMAP_TYPE_VSM"), t } function gg(i) { let t = "ENVMAP_TYPE_CUBE"; if (i.envMap) switch (i.envMapMode) { case Li: case Di: t = "ENVMAP_TYPE_CUBE"; break; case gr: t = "ENVMAP_TYPE_CUBE_UV"; break }return t } function _g(i) { let t = "ENVMAP_MODE_REFLECTION"; return i.envMap && i.envMapMode === Di && (t = "ENVMAP_MODE_REFRACTION"), t } function xg(i) { let t = "ENVMAP_BLENDING_NONE"; if (i.envMap) switch (i.combine) { case ko: t = "ENVMAP_BLENDING_MULTIPLY"; break; case wh: t = "ENVMAP_BLENDING_MIX"; break; case Th: t = "ENVMAP_BLENDING_ADD"; break }return t } function yg(i) { let t = i.envMapCubeUVHeight; if (t === null) return null; let e = Math.log2(t) - 2, n = 1 / t; return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e } } function vg(i, t, e, n) {
		let s = i.getContext(), r = e.defines, o = e.vertexShader, a = e.fragmentShader, l = mg(e), c = gg(e), h = _g(e), u = xg(e), d = yg(e), f = ag(e), m = lg(r), _ = s.createProgram(), g, p, w = e.glslVersion ? "#version " + e.glslVersion + `
`: ""; e.isRawShaderMaterial ? (g = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, m].filter(Mr).join(`
`), g.length > 0 && (g += `
`), p = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, m].filter(Mr).join(`
`), p.length > 0 && (p += `
`)) : (g = [_u(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, m, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", e.batching ? "#define USE_BATCHING" : "", e.batchingColor ? "#define USE_BATCHING_COLOR" : "", e.instancing ? "#define USE_INSTANCING" : "", e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + h : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "", e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "", e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "", e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "", e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "", e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "", e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "", e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "", e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "", e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "", e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "", e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "", e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", e.morphColors ? "#define USE_MORPHCOLORS" : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Mr).join(`
`), p = [_u(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, m, e.useFog && e.fog ? "#define USE_FOG" : "", e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + c : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + u : "", d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "", d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "", d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.dispersion ? "#define USE_DISPERSION" : "", e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + l : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== Zn ? "#define TONE_MAPPING" : "", e.toneMapping !== Zn ? qt.tonemapping_pars_fragment : "", e.toneMapping !== Zn ? rg("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", qt.colorspace_pars_fragment, sg("linearToOutputTexel", e.outputColorSpace), og(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(Mr).join(`
`)), o = uc(o), o = pu(o, e), o = mu(o, e), a = uc(a), a = pu(a, e), a = mu(a, e), o = gu(o), a = gu(a), e.isRawShaderMaterial !== !0 && (w = `#version 300 es
`, g = [f, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
`+ g, p = ["#define varying in", e.glslVersion === $l ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === $l ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
`+ p); let v = w + g + o, y = w + p + a, A = uu(s, s.VERTEX_SHADER, v), E = uu(s, s.FRAGMENT_SHADER, y); s.attachShader(_, A), s.attachShader(_, E), e.index0AttributeName !== void 0 ? s.bindAttribLocation(_, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(_, 0, "position"), s.linkProgram(_); function C(P) {
			if (i.debug.checkShaderErrors) {
				let B = s.getProgramInfoLog(_) || "", k = s.getShaderInfoLog(A) || "", X = s.getShaderInfoLog(E) || "", q = B.trim(), G = k.trim(), nt = X.trim(), W = !0, dt = !0; if (s.getProgramParameter(_, s.LINK_STATUS) === !1) if (W = !1, typeof i.debug.onShaderError == "function") i.debug.onShaderError(s, _, A, E); else {
					let xt = fu(s, A, "vertex"), Mt = fu(s, E, "fragment"); console.error("THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(_, s.VALIDATE_STATUS) + `

Material Name: `+ P.name + `
Material Type: `+ P.type + `

Program Info Log: `+ q + `
`+ xt + `
`+ Mt)
				} else q !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", q) : (G === "" || nt === "") && (dt = !1); dt && (P.diagnostics = { runnable: W, programLog: q, vertexShader: { log: G, prefix: g }, fragmentShader: { log: nt, prefix: p } })
			} s.deleteShader(A), s.deleteShader(E), L = new Ms(s, _), M = cg(s, _)
		} let L; this.getUniforms = function () { return L === void 0 && C(this), L }; let M; this.getAttributes = function () { return M === void 0 && C(this), M }; let S = e.rendererExtensionParallelShaderCompile === !1; return this.isReady = function () { return S === !1 && (S = s.getProgramParameter(_, tg)), S }, this.destroy = function () { n.releaseStatesOfProgram(this), s.deleteProgram(_), this.program = void 0 }, this.type = e.shaderType, this.name = e.shaderName, this.id = eg++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = A, this.fragmentShader = E, this
	} var bg = 0, dc = class { constructor() { this.shaderCache = new Map, this.materialCache = new Map } update(t) { let e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t); return o.has(s) === !1 && (o.add(s), s.usedTimes++), o.has(r) === !1 && (o.add(r), r.usedTimes++), this } remove(t) { let e = this.materialCache.get(t); for (let n of e) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code); return this.materialCache.delete(t), this } getVertexShaderID(t) { return this._getShaderStage(t.vertexShader).id } getFragmentShaderID(t) { return this._getShaderStage(t.fragmentShader).id } dispose() { this.shaderCache.clear(), this.materialCache.clear() } _getShaderCacheForMaterial(t) { let e = this.materialCache, n = e.get(t); return n === void 0 && (n = new Set, e.set(t, n)), n } _getShaderStage(t) { let e = this.shaderCache, n = e.get(t); return n === void 0 && (n = new fc(t), e.set(t, n)), n } }, fc = class { constructor(t) { this.id = bg++, this.code = t, this.usedTimes = 0 } }; function Mg(i, t, e, n, s, r, o) { let a = new Xs, l = new dc, c = new Set, h = [], u = s.logarithmicDepthBuffer, d = s.vertexTextures, f = s.precision, m = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" }; function _(M) { return c.add(M), M === 0 ? "uv" : `uv${M}` } function g(M, S, P, B, k) { let X = B.fog, q = k.geometry, G = M.isMeshStandardMaterial ? B.environment : null, nt = (M.isMeshStandardMaterial ? e : t).get(M.envMap || G), W = nt && nt.mapping === gr ? nt.image.height : null, dt = m[M.type]; M.precision !== null && (f = s.getMaxPrecision(M.precision), f !== M.precision && console.warn("THREE.WebGLProgram.getParameters:", M.precision, "not supported, using", f, "instead.")); let xt = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color, Mt = xt !== void 0 ? xt.length : 0, Ht = 0; q.morphAttributes.position !== void 0 && (Ht = 1), q.morphAttributes.normal !== void 0 && (Ht = 2), q.morphAttributes.color !== void 0 && (Ht = 3); let jt, ae, ee, Z; if (dt) { let re = An[dt]; jt = re.vertexShader, ae = re.fragmentShader } else jt = M.vertexShader, ae = M.fragmentShader, l.update(M), ee = l.getVertexShaderID(M), Z = l.getFragmentShaderID(M); let et = i.getRenderTarget(), bt = i.state.buffers.depth.getReversed(), Pt = k.isInstancedMesh === !0, Tt = k.isBatchedMesh === !0, Kt = !!M.map, de = !!M.matcap, R = !!nt, tt = !!M.aoMap, K = !!M.lightMap, J = !!M.bumpMap, $ = !!M.normalMap, ht = !!M.displacementMap, it = !!M.emissiveMap, ut = !!M.metalnessMap, kt = !!M.roughnessMap, zt = M.anisotropy > 0, T = M.clearcoat > 0, x = M.dispersion > 0, F = M.iridescence > 0, H = M.sheen > 0, j = M.transmission > 0, Y = zt && !!M.anisotropyMap, Rt = T && !!M.clearcoatMap, lt = T && !!M.clearcoatNormalMap, Et = T && !!M.clearcoatRoughnessMap, At = F && !!M.iridescenceMap, st = F && !!M.iridescenceThicknessMap, _t = H && !!M.sheenColorMap, Ot = H && !!M.sheenRoughnessMap, It = !!M.specularMap, mt = !!M.specularColorMap, Wt = !!M.specularIntensityMap, D = j && !!M.transmissionMap, at = j && !!M.thicknessMap, ft = !!M.gradientMap, St = !!M.alphaMap, rt = M.alphaTest > 0, Q = !!M.alphaHash, Ct = !!M.extensions, Vt = Zn; M.toneMapped && (et === null || et.isXRRenderTarget === !0) && (Vt = i.toneMapping); let fe = { shaderID: dt, shaderType: M.type, shaderName: M.name, vertexShader: jt, fragmentShader: ae, defines: M.defines, customVertexShaderID: ee, customFragmentShaderID: Z, isRawShaderMaterial: M.isRawShaderMaterial === !0, glslVersion: M.glslVersion, precision: f, batching: Tt, batchingColor: Tt && k._colorsTexture !== null, instancing: Pt, instancingColor: Pt && k.instanceColor !== null, instancingMorph: Pt && k.morphTexture !== null, supportsVertexTextures: d, outputColorSpace: et === null ? i.outputColorSpace : et.isXRRenderTarget === !0 ? et.texture.colorSpace : Ti, alphaToCoverage: !!M.alphaToCoverage, map: Kt, matcap: de, envMap: R, envMapMode: R && nt.mapping, envMapCubeUVHeight: W, aoMap: tt, lightMap: K, bumpMap: J, normalMap: $, displacementMap: d && ht, emissiveMap: it, normalMapObjectSpace: $ && M.normalMapType === Nh, normalMapTangentSpace: $ && M.normalMapType === wa, metalnessMap: ut, roughnessMap: kt, anisotropy: zt, anisotropyMap: Y, clearcoat: T, clearcoatMap: Rt, clearcoatNormalMap: lt, clearcoatRoughnessMap: Et, dispersion: x, iridescence: F, iridescenceMap: At, iridescenceThicknessMap: st, sheen: H, sheenColorMap: _t, sheenRoughnessMap: Ot, specularMap: It, specularColorMap: mt, specularIntensityMap: Wt, transmission: j, transmissionMap: D, thicknessMap: at, gradientMap: ft, opaque: M.transparent === !1 && M.blending === Si && M.alphaToCoverage === !1, alphaMap: St, alphaTest: rt, alphaHash: Q, combine: M.combine, mapUv: Kt && _(M.map.channel), aoMapUv: tt && _(M.aoMap.channel), lightMapUv: K && _(M.lightMap.channel), bumpMapUv: J && _(M.bumpMap.channel), normalMapUv: $ && _(M.normalMap.channel), displacementMapUv: ht && _(M.displacementMap.channel), emissiveMapUv: it && _(M.emissiveMap.channel), metalnessMapUv: ut && _(M.metalnessMap.channel), roughnessMapUv: kt && _(M.roughnessMap.channel), anisotropyMapUv: Y && _(M.anisotropyMap.channel), clearcoatMapUv: Rt && _(M.clearcoatMap.channel), clearcoatNormalMapUv: lt && _(M.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: Et && _(M.clearcoatRoughnessMap.channel), iridescenceMapUv: At && _(M.iridescenceMap.channel), iridescenceThicknessMapUv: st && _(M.iridescenceThicknessMap.channel), sheenColorMapUv: _t && _(M.sheenColorMap.channel), sheenRoughnessMapUv: Ot && _(M.sheenRoughnessMap.channel), specularMapUv: It && _(M.specularMap.channel), specularColorMapUv: mt && _(M.specularColorMap.channel), specularIntensityMapUv: Wt && _(M.specularIntensityMap.channel), transmissionMapUv: D && _(M.transmissionMap.channel), thicknessMapUv: at && _(M.thicknessMap.channel), alphaMapUv: St && _(M.alphaMap.channel), vertexTangents: !!q.attributes.tangent && ($ || zt), vertexColors: M.vertexColors, vertexAlphas: M.vertexColors === !0 && !!q.attributes.color && q.attributes.color.itemSize === 4, pointsUvs: k.isPoints === !0 && !!q.attributes.uv && (Kt || St), fog: !!X, useFog: M.fog === !0, fogExp2: !!X && X.isFogExp2, flatShading: M.flatShading === !0 && M.wireframe === !1, sizeAttenuation: M.sizeAttenuation === !0, logarithmicDepthBuffer: u, reversedDepthBuffer: bt, skinning: k.isSkinnedMesh === !0, morphTargets: q.morphAttributes.position !== void 0, morphNormals: q.morphAttributes.normal !== void 0, morphColors: q.morphAttributes.color !== void 0, morphTargetsCount: Mt, morphTextureStride: Ht, numDirLights: S.directional.length, numPointLights: S.point.length, numSpotLights: S.spot.length, numSpotLightMaps: S.spotLightMap.length, numRectAreaLights: S.rectArea.length, numHemiLights: S.hemi.length, numDirLightShadows: S.directionalShadowMap.length, numPointLightShadows: S.pointShadowMap.length, numSpotLightShadows: S.spotShadowMap.length, numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps, numLightProbes: S.numLightProbes, numClippingPlanes: o.numPlanes, numClipIntersection: o.numIntersection, dithering: M.dithering, shadowMapEnabled: i.shadowMap.enabled && P.length > 0, shadowMapType: i.shadowMap.type, toneMapping: Vt, decodeVideoTexture: Kt && M.map.isVideoTexture === !0 && ne.getTransfer(M.map.colorSpace) === ce, decodeVideoTextureEmissive: it && M.emissiveMap.isVideoTexture === !0 && ne.getTransfer(M.emissiveMap.colorSpace) === ce, premultipliedAlpha: M.premultipliedAlpha, doubleSided: M.side === ke, flipSided: M.side === Ze, useDepthPacking: M.depthPacking >= 0, depthPacking: M.depthPacking || 0, index0AttributeName: M.index0AttributeName, extensionClipCullDistance: Ct && M.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Ct && M.extensions.multiDraw === !0 || Tt) && n.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: M.customProgramCacheKey() }; return fe.vertexUv1s = c.has(1), fe.vertexUv2s = c.has(2), fe.vertexUv3s = c.has(3), c.clear(), fe } function p(M) { let S = []; if (M.shaderID ? S.push(M.shaderID) : (S.push(M.customVertexShaderID), S.push(M.customFragmentShaderID)), M.defines !== void 0) for (let P in M.defines) S.push(P), S.push(M.defines[P]); return M.isRawShaderMaterial === !1 && (w(S, M), v(S, M), S.push(i.outputColorSpace)), S.push(M.customProgramCacheKey), S.join() } function w(M, S) { M.push(S.precision), M.push(S.outputColorSpace), M.push(S.envMapMode), M.push(S.envMapCubeUVHeight), M.push(S.mapUv), M.push(S.alphaMapUv), M.push(S.lightMapUv), M.push(S.aoMapUv), M.push(S.bumpMapUv), M.push(S.normalMapUv), M.push(S.displacementMapUv), M.push(S.emissiveMapUv), M.push(S.metalnessMapUv), M.push(S.roughnessMapUv), M.push(S.anisotropyMapUv), M.push(S.clearcoatMapUv), M.push(S.clearcoatNormalMapUv), M.push(S.clearcoatRoughnessMapUv), M.push(S.iridescenceMapUv), M.push(S.iridescenceThicknessMapUv), M.push(S.sheenColorMapUv), M.push(S.sheenRoughnessMapUv), M.push(S.specularMapUv), M.push(S.specularColorMapUv), M.push(S.specularIntensityMapUv), M.push(S.transmissionMapUv), M.push(S.thicknessMapUv), M.push(S.combine), M.push(S.fogExp2), M.push(S.sizeAttenuation), M.push(S.morphTargetsCount), M.push(S.morphAttributeCount), M.push(S.numDirLights), M.push(S.numPointLights), M.push(S.numSpotLights), M.push(S.numSpotLightMaps), M.push(S.numHemiLights), M.push(S.numRectAreaLights), M.push(S.numDirLightShadows), M.push(S.numPointLightShadows), M.push(S.numSpotLightShadows), M.push(S.numSpotLightShadowsWithMaps), M.push(S.numLightProbes), M.push(S.shadowMapType), M.push(S.toneMapping), M.push(S.numClippingPlanes), M.push(S.numClipIntersection), M.push(S.depthPacking) } function v(M, S) { a.disableAll(), S.supportsVertexTextures && a.enable(0), S.instancing && a.enable(1), S.instancingColor && a.enable(2), S.instancingMorph && a.enable(3), S.matcap && a.enable(4), S.envMap && a.enable(5), S.normalMapObjectSpace && a.enable(6), S.normalMapTangentSpace && a.enable(7), S.clearcoat && a.enable(8), S.iridescence && a.enable(9), S.alphaTest && a.enable(10), S.vertexColors && a.enable(11), S.vertexAlphas && a.enable(12), S.vertexUv1s && a.enable(13), S.vertexUv2s && a.enable(14), S.vertexUv3s && a.enable(15), S.vertexTangents && a.enable(16), S.anisotropy && a.enable(17), S.alphaHash && a.enable(18), S.batching && a.enable(19), S.dispersion && a.enable(20), S.batchingColor && a.enable(21), S.gradientMap && a.enable(22), M.push(a.mask), a.disableAll(), S.fog && a.enable(0), S.useFog && a.enable(1), S.flatShading && a.enable(2), S.logarithmicDepthBuffer && a.enable(3), S.reversedDepthBuffer && a.enable(4), S.skinning && a.enable(5), S.morphTargets && a.enable(6), S.morphNormals && a.enable(7), S.morphColors && a.enable(8), S.premultipliedAlpha && a.enable(9), S.shadowMapEnabled && a.enable(10), S.doubleSided && a.enable(11), S.flipSided && a.enable(12), S.useDepthPacking && a.enable(13), S.dithering && a.enable(14), S.transmission && a.enable(15), S.sheen && a.enable(16), S.opaque && a.enable(17), S.pointsUvs && a.enable(18), S.decodeVideoTexture && a.enable(19), S.decodeVideoTextureEmissive && a.enable(20), S.alphaToCoverage && a.enable(21), M.push(a.mask) } function y(M) { let S = m[M.type], P; if (S) { let B = An[S]; P = qh.clone(B.uniforms) } else P = M.uniforms; return P } function A(M, S) { let P; for (let B = 0, k = h.length; B < k; B++) { let X = h[B]; if (X.cacheKey === S) { P = X, ++P.usedTimes; break } } return P === void 0 && (P = new vg(i, S, M, r), h.push(P)), P } function E(M) { if (--M.usedTimes === 0) { let S = h.indexOf(M); h[S] = h[h.length - 1], h.pop(), M.destroy() } } function C(M) { l.remove(M) } function L() { l.dispose() } return { getParameters: g, getProgramCacheKey: p, getUniforms: y, acquireProgram: A, releaseProgram: E, releaseShaderCache: C, programs: h, dispose: L } } function Sg() { let i = new WeakMap; function t(o) { return i.has(o) } function e(o) { let a = i.get(o); return a === void 0 && (a = {}, i.set(o, a)), a } function n(o) { i.delete(o) } function s(o, a, l) { i.get(o)[a] = l } function r() { i = new WeakMap } return { has: t, get: e, remove: n, update: s, dispose: r } } function wg(i, t) { return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id } function xu(i, t) { return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id } function yu() { let i = [], t = 0, e = [], n = [], s = []; function r() { t = 0, e.length = 0, n.length = 0, s.length = 0 } function o(u, d, f, m, _, g) { let p = i[t]; return p === void 0 ? (p = { id: u.id, object: u, geometry: d, material: f, groupOrder: m, renderOrder: u.renderOrder, z: _, group: g }, i[t] = p) : (p.id = u.id, p.object = u, p.geometry = d, p.material = f, p.groupOrder = m, p.renderOrder = u.renderOrder, p.z = _, p.group = g), t++, p } function a(u, d, f, m, _, g) { let p = o(u, d, f, m, _, g); f.transmission > 0 ? n.push(p) : f.transparent === !0 ? s.push(p) : e.push(p) } function l(u, d, f, m, _, g) { let p = o(u, d, f, m, _, g); f.transmission > 0 ? n.unshift(p) : f.transparent === !0 ? s.unshift(p) : e.unshift(p) } function c(u, d) { e.length > 1 && e.sort(u || wg), n.length > 1 && n.sort(d || xu), s.length > 1 && s.sort(d || xu) } function h() { for (let u = t, d = i.length; u < d; u++) { let f = i[u]; if (f.id === null) break; f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null } } return { opaque: e, transmissive: n, transparent: s, init: r, push: a, unshift: l, finish: h, sort: c } } function Tg() { let i = new WeakMap; function t(n, s) { let r = i.get(n), o; return r === void 0 ? (o = new yu, i.set(n, [o])) : s >= r.length ? (o = new yu, r.push(o)) : o = r[s], o } function e() { i = new WeakMap } return { get: t, dispose: e } } function Eg() { let i = {}; return { get: function (t) { if (i[t.id] !== void 0) return i[t.id]; let e; switch (t.type) { case "DirectionalLight": e = { direction: new I, color: new Zt }; break; case "SpotLight": e = { position: new I, direction: new I, color: new Zt, distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 }; break; case "PointLight": e = { position: new I, color: new Zt, distance: 0, decay: 0 }; break; case "HemisphereLight": e = { direction: new I, skyColor: new Zt, groundColor: new Zt }; break; case "RectAreaLight": e = { color: new Zt, position: new I, halfWidth: new I, halfHeight: new I }; break }return i[t.id] = e, e } } } function Ag() { let i = {}; return { get: function (t) { if (i[t.id] !== void 0) return i[t.id]; let e; switch (t.type) { case "DirectionalLight": e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ct }; break; case "SpotLight": e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ct }; break; case "PointLight": e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ct, shadowCameraNear: 1, shadowCameraFar: 1e3 }; break }return i[t.id] = e, e } } } var Cg = 0; function Rg(i, t) { return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0) } function Ig(i) { let t = new Eg, e = Ag(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 }; for (let c = 0; c < 9; c++)n.probe.push(new I); let s = new I, r = new we, o = new we; function a(c) { let h = 0, u = 0, d = 0; for (let M = 0; M < 9; M++)n.probe[M].set(0, 0, 0); let f = 0, m = 0, _ = 0, g = 0, p = 0, w = 0, v = 0, y = 0, A = 0, E = 0, C = 0; c.sort(Rg); for (let M = 0, S = c.length; M < S; M++) { let P = c[M], B = P.color, k = P.intensity, X = P.distance, q = P.shadow && P.shadow.map ? P.shadow.map.texture : null; if (P.isAmbientLight) h += B.r * k, u += B.g * k, d += B.b * k; else if (P.isLightProbe) { for (let G = 0; G < 9; G++)n.probe[G].addScaledVector(P.sh.coefficients[G], k); C++ } else if (P.isDirectionalLight) { let G = t.get(P); if (G.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) { let nt = P.shadow, W = e.get(P); W.shadowIntensity = nt.intensity, W.shadowBias = nt.bias, W.shadowNormalBias = nt.normalBias, W.shadowRadius = nt.radius, W.shadowMapSize = nt.mapSize, n.directionalShadow[f] = W, n.directionalShadowMap[f] = q, n.directionalShadowMatrix[f] = P.shadow.matrix, w++ } n.directional[f] = G, f++ } else if (P.isSpotLight) { let G = t.get(P); G.position.setFromMatrixPosition(P.matrixWorld), G.color.copy(B).multiplyScalar(k), G.distance = X, G.coneCos = Math.cos(P.angle), G.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), G.decay = P.decay, n.spot[_] = G; let nt = P.shadow; if (P.map && (n.spotLightMap[A] = P.map, A++, nt.updateMatrices(P), P.castShadow && E++), n.spotLightMatrix[_] = nt.matrix, P.castShadow) { let W = e.get(P); W.shadowIntensity = nt.intensity, W.shadowBias = nt.bias, W.shadowNormalBias = nt.normalBias, W.shadowRadius = nt.radius, W.shadowMapSize = nt.mapSize, n.spotShadow[_] = W, n.spotShadowMap[_] = q, y++ } _++ } else if (P.isRectAreaLight) { let G = t.get(P); G.color.copy(B).multiplyScalar(k), G.halfWidth.set(P.width * .5, 0, 0), G.halfHeight.set(0, P.height * .5, 0), n.rectArea[g] = G, g++ } else if (P.isPointLight) { let G = t.get(P); if (G.color.copy(P.color).multiplyScalar(P.intensity), G.distance = P.distance, G.decay = P.decay, P.castShadow) { let nt = P.shadow, W = e.get(P); W.shadowIntensity = nt.intensity, W.shadowBias = nt.bias, W.shadowNormalBias = nt.normalBias, W.shadowRadius = nt.radius, W.shadowMapSize = nt.mapSize, W.shadowCameraNear = nt.camera.near, W.shadowCameraFar = nt.camera.far, n.pointShadow[m] = W, n.pointShadowMap[m] = q, n.pointShadowMatrix[m] = P.shadow.matrix, v++ } n.point[m] = G, m++ } else if (P.isHemisphereLight) { let G = t.get(P); G.skyColor.copy(P.color).multiplyScalar(k), G.groundColor.copy(P.groundColor).multiplyScalar(k), n.hemi[p] = G, p++ } } g > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = pt.LTC_FLOAT_1, n.rectAreaLTC2 = pt.LTC_FLOAT_2) : (n.rectAreaLTC1 = pt.LTC_HALF_1, n.rectAreaLTC2 = pt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d; let L = n.hash; (L.directionalLength !== f || L.pointLength !== m || L.spotLength !== _ || L.rectAreaLength !== g || L.hemiLength !== p || L.numDirectionalShadows !== w || L.numPointShadows !== v || L.numSpotShadows !== y || L.numSpotMaps !== A || L.numLightProbes !== C) && (n.directional.length = f, n.spot.length = _, n.rectArea.length = g, n.point.length = m, n.hemi.length = p, n.directionalShadow.length = w, n.directionalShadowMap.length = w, n.pointShadow.length = v, n.pointShadowMap.length = v, n.spotShadow.length = y, n.spotShadowMap.length = y, n.directionalShadowMatrix.length = w, n.pointShadowMatrix.length = v, n.spotLightMatrix.length = y + A - E, n.spotLightMap.length = A, n.numSpotLightShadowsWithMaps = E, n.numLightProbes = C, L.directionalLength = f, L.pointLength = m, L.spotLength = _, L.rectAreaLength = g, L.hemiLength = p, L.numDirectionalShadows = w, L.numPointShadows = v, L.numSpotShadows = y, L.numSpotMaps = A, L.numLightProbes = C, n.version = Cg++) } function l(c, h) { let u = 0, d = 0, f = 0, m = 0, _ = 0, g = h.matrixWorldInverse; for (let p = 0, w = c.length; p < w; p++) { let v = c[p]; if (v.isDirectionalLight) { let y = n.directional[u]; y.direction.setFromMatrixPosition(v.matrixWorld), s.setFromMatrixPosition(v.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(g), u++ } else if (v.isSpotLight) { let y = n.spot[f]; y.position.setFromMatrixPosition(v.matrixWorld), y.position.applyMatrix4(g), y.direction.setFromMatrixPosition(v.matrixWorld), s.setFromMatrixPosition(v.target.matrixWorld), y.direction.sub(s), y.direction.transformDirection(g), f++ } else if (v.isRectAreaLight) { let y = n.rectArea[m]; y.position.setFromMatrixPosition(v.matrixWorld), y.position.applyMatrix4(g), o.identity(), r.copy(v.matrixWorld), r.premultiply(g), o.extractRotation(r), y.halfWidth.set(v.width * .5, 0, 0), y.halfHeight.set(0, v.height * .5, 0), y.halfWidth.applyMatrix4(o), y.halfHeight.applyMatrix4(o), m++ } else if (v.isPointLight) { let y = n.point[d]; y.position.setFromMatrixPosition(v.matrixWorld), y.position.applyMatrix4(g), d++ } else if (v.isHemisphereLight) { let y = n.hemi[_]; y.direction.setFromMatrixPosition(v.matrixWorld), y.direction.transformDirection(g), _++ } } } return { setup: a, setupView: l, state: n } } function vu(i) { let t = new Ig(i), e = [], n = []; function s(h) { c.camera = h, e.length = 0, n.length = 0 } function r(h) { e.push(h) } function o(h) { n.push(h) } function a() { t.setup(e) } function l(h) { t.setupView(e, h) } let c = { lightsArray: e, shadowsArray: n, camera: null, lights: t, transmissionRenderTarget: {} }; return { init: s, state: c, setupLights: a, setupLightsView: l, pushLight: r, pushShadow: o } } function Pg(i) { let t = new WeakMap; function e(s, r = 0) { let o = t.get(s), a; return o === void 0 ? (a = new vu(i), t.set(s, [a])) : r >= o.length ? (a = new vu(i), o.push(a)) : a = o[r], a } function n() { t = new WeakMap } return { get: e, dispose: n } } var Lg = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Dg = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`; function Ug(i, t, e) { let n = new as, s = new ct, r = new ct, o = new le, a = new yo({ depthPacking: Uh }), l = new vo, c = {}, h = e.maxTextureSize, u = { [kn]: Ze, [Ze]: kn, [ke]: ke }, d = new vn({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new ct }, radius: { value: 4 } }, vertexShader: Lg, fragmentShader: Dg }), f = d.clone(); f.defines.HORIZONTAL_PASS = 1; let m = new Le; m.setAttribute("position", new Ae(new Float32Array([-1, -1, .5, 3, -1, .5, -1, 3, .5]), 3)); let _ = new De(m, d), g = this; this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Nl; let p = this.type; this.render = function (E, C, L) { if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || E.length === 0) return; let M = i.getRenderTarget(), S = i.getActiveCubeFace(), P = i.getActiveMipmapLevel(), B = i.state; B.setBlending(Yn), B.buffers.depth.getReversed() === !0 ? B.buffers.color.setClear(0, 0, 0, 0) : B.buffers.color.setClear(1, 1, 1, 1), B.buffers.depth.setTest(!0), B.setScissorTest(!1); let k = p !== Tn && this.type === Tn, X = p === Tn && this.type !== Tn; for (let q = 0, G = E.length; q < G; q++) { let nt = E[q], W = nt.shadow; if (W === void 0) { console.warn("THREE.WebGLShadowMap:", nt, "has no shadow."); continue } if (W.autoUpdate === !1 && W.needsUpdate === !1) continue; s.copy(W.mapSize); let dt = W.getFrameExtents(); if (s.multiply(dt), r.copy(W.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / dt.x), s.x = r.x * dt.x, W.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / dt.y), s.y = r.y * dt.y, W.mapSize.y = r.y)), W.map === null || k === !0 || X === !0) { let Mt = this.type !== Tn ? { minFilter: un, magFilter: un } : {}; W.map !== null && W.map.dispose(), W.map = new wn(s.x, s.y, Mt), W.map.texture.name = nt.name + ".shadowMap", W.camera.updateProjectionMatrix() } i.setRenderTarget(W.map), i.clear(); let xt = W.getViewportCount(); for (let Mt = 0; Mt < xt; Mt++) { let Ht = W.getViewport(Mt); o.set(r.x * Ht.x, r.y * Ht.y, r.x * Ht.z, r.y * Ht.w), B.viewport(o), W.updateMatrices(nt, Mt), n = W.getFrustum(), y(C, L, W.camera, nt, this.type) } W.isPointLightShadow !== !0 && this.type === Tn && w(W, L), W.needsUpdate = !1 } p = this.type, g.needsUpdate = !1, i.setRenderTarget(M, S, P) }; function w(E, C) { let L = t.update(_); d.defines.VSM_SAMPLES !== E.blurSamples && (d.defines.VSM_SAMPLES = E.blurSamples, f.defines.VSM_SAMPLES = E.blurSamples, d.needsUpdate = !0, f.needsUpdate = !0), E.mapPass === null && (E.mapPass = new wn(s.x, s.y)), d.uniforms.shadow_pass.value = E.map.texture, d.uniforms.resolution.value = E.mapSize, d.uniforms.radius.value = E.radius, i.setRenderTarget(E.mapPass), i.clear(), i.renderBufferDirect(C, null, L, d, _, null), f.uniforms.shadow_pass.value = E.mapPass.texture, f.uniforms.resolution.value = E.mapSize, f.uniforms.radius.value = E.radius, i.setRenderTarget(E.map), i.clear(), i.renderBufferDirect(C, null, L, f, _, null) } function v(E, C, L, M) { let S = null, P = L.isPointLight === !0 ? E.customDistanceMaterial : E.customDepthMaterial; if (P !== void 0) S = P; else if (S = L.isPointLight === !0 ? l : a, i.localClippingEnabled && C.clipShadows === !0 && Array.isArray(C.clippingPlanes) && C.clippingPlanes.length !== 0 || C.displacementMap && C.displacementScale !== 0 || C.alphaMap && C.alphaTest > 0 || C.map && C.alphaTest > 0 || C.alphaToCoverage === !0) { let B = S.uuid, k = C.uuid, X = c[B]; X === void 0 && (X = {}, c[B] = X); let q = X[k]; q === void 0 && (q = S.clone(), X[k] = q, C.addEventListener("dispose", A)), S = q } if (S.visible = C.visible, S.wireframe = C.wireframe, M === Tn ? S.side = C.shadowSide !== null ? C.shadowSide : C.side : S.side = C.shadowSide !== null ? C.shadowSide : u[C.side], S.alphaMap = C.alphaMap, S.alphaTest = C.alphaToCoverage === !0 ? .5 : C.alphaTest, S.map = C.map, S.clipShadows = C.clipShadows, S.clippingPlanes = C.clippingPlanes, S.clipIntersection = C.clipIntersection, S.displacementMap = C.displacementMap, S.displacementScale = C.displacementScale, S.displacementBias = C.displacementBias, S.wireframeLinewidth = C.wireframeLinewidth, S.linewidth = C.linewidth, L.isPointLight === !0 && S.isMeshDistanceMaterial === !0) { let B = i.properties.get(S); B.light = L } return S } function y(E, C, L, M, S) { if (E.visible === !1) return; if (E.layers.test(C.layers) && (E.isMesh || E.isLine || E.isPoints) && (E.castShadow || E.receiveShadow && S === Tn) && (!E.frustumCulled || n.intersectsObject(E))) { E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, E.matrixWorld); let k = t.update(E), X = E.material; if (Array.isArray(X)) { let q = k.groups; for (let G = 0, nt = q.length; G < nt; G++) { let W = q[G], dt = X[W.materialIndex]; if (dt && dt.visible) { let xt = v(E, dt, M, S); E.onBeforeShadow(i, E, C, L, k, xt, W), i.renderBufferDirect(L, null, k, xt, E, W), E.onAfterShadow(i, E, C, L, k, xt, W) } } } else if (X.visible) { let q = v(E, X, M, S); E.onBeforeShadow(i, E, C, L, k, q, null), i.renderBufferDirect(L, null, k, q, E, null), E.onAfterShadow(i, E, C, L, k, q, null) } } let B = E.children; for (let k = 0, X = B.length; k < X; k++)y(B[k], C, L, M, S) } function A(E) { E.target.removeEventListener("dispose", A); for (let L in c) { let M = c[L], S = E.target.uuid; S in M && (M[S].dispose(), delete M[S]) } } } var Ng = { [Do]: Uo, [No]: Bo, [Fo]: zo, [wi]: Oo, [Uo]: Do, [Bo]: No, [zo]: Fo, [Oo]: wi }; function Fg(i, t) { function e() { let D = !1, at = new le, ft = null, St = new le(0, 0, 0, 0); return { setMask: function (rt) { ft !== rt && !D && (i.colorMask(rt, rt, rt, rt), ft = rt) }, setLocked: function (rt) { D = rt }, setClear: function (rt, Q, Ct, Vt, fe) { fe === !0 && (rt *= Vt, Q *= Vt, Ct *= Vt), at.set(rt, Q, Ct, Vt), St.equals(at) === !1 && (i.clearColor(rt, Q, Ct, Vt), St.copy(at)) }, reset: function () { D = !1, ft = null, St.set(-1, 0, 0, 0) } } } function n() { let D = !1, at = !1, ft = null, St = null, rt = null; return { setReversed: function (Q) { if (at !== Q) { let Ct = t.get("EXT_clip_control"); Q ? Ct.clipControlEXT(Ct.LOWER_LEFT_EXT, Ct.ZERO_TO_ONE_EXT) : Ct.clipControlEXT(Ct.LOWER_LEFT_EXT, Ct.NEGATIVE_ONE_TO_ONE_EXT), at = Q; let Vt = rt; rt = null, this.setClear(Vt) } }, getReversed: function () { return at }, setTest: function (Q) { Q ? et(i.DEPTH_TEST) : bt(i.DEPTH_TEST) }, setMask: function (Q) { ft !== Q && !D && (i.depthMask(Q), ft = Q) }, setFunc: function (Q) { if (at && (Q = Ng[Q]), St !== Q) { switch (Q) { case Do: i.depthFunc(i.NEVER); break; case Uo: i.depthFunc(i.ALWAYS); break; case No: i.depthFunc(i.LESS); break; case wi: i.depthFunc(i.LEQUAL); break; case Fo: i.depthFunc(i.EQUAL); break; case Oo: i.depthFunc(i.GEQUAL); break; case Bo: i.depthFunc(i.GREATER); break; case zo: i.depthFunc(i.NOTEQUAL); break; default: i.depthFunc(i.LEQUAL) }St = Q } }, setLocked: function (Q) { D = Q }, setClear: function (Q) { rt !== Q && (at && (Q = 1 - Q), i.clearDepth(Q), rt = Q) }, reset: function () { D = !1, ft = null, St = null, rt = null, at = !1 } } } function s() { let D = !1, at = null, ft = null, St = null, rt = null, Q = null, Ct = null, Vt = null, fe = null; return { setTest: function (re) { D || (re ? et(i.STENCIL_TEST) : bt(i.STENCIL_TEST)) }, setMask: function (re) { at !== re && !D && (i.stencilMask(re), at = re) }, setFunc: function (re, In, Mn) { (ft !== re || St !== In || rt !== Mn) && (i.stencilFunc(re, In, Mn), ft = re, St = In, rt = Mn) }, setOp: function (re, In, Mn) { (Q !== re || Ct !== In || Vt !== Mn) && (i.stencilOp(re, In, Mn), Q = re, Ct = In, Vt = Mn) }, setLocked: function (re) { D = re }, setClear: function (re) { fe !== re && (i.clearStencil(re), fe = re) }, reset: function () { D = !1, at = null, ft = null, St = null, rt = null, Q = null, Ct = null, Vt = null, fe = null } } } let r = new e, o = new n, a = new s, l = new WeakMap, c = new WeakMap, h = {}, u = {}, d = new WeakMap, f = [], m = null, _ = !1, g = null, p = null, w = null, v = null, y = null, A = null, E = null, C = new Zt(0, 0, 0), L = 0, M = !1, S = null, P = null, B = null, k = null, X = null, q = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS), G = !1, nt = 0, W = i.getParameter(i.VERSION); W.indexOf("WebGL") !== -1 ? (nt = parseFloat(/^WebGL (\d)/.exec(W)[1]), G = nt >= 1) : W.indexOf("OpenGL ES") !== -1 && (nt = parseFloat(/^OpenGL ES (\d)/.exec(W)[1]), G = nt >= 2); let dt = null, xt = {}, Mt = i.getParameter(i.SCISSOR_BOX), Ht = i.getParameter(i.VIEWPORT), jt = new le().fromArray(Mt), ae = new le().fromArray(Ht); function ee(D, at, ft, St) { let rt = new Uint8Array(4), Q = i.createTexture(); i.bindTexture(D, Q), i.texParameteri(D, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(D, i.TEXTURE_MAG_FILTER, i.NEAREST); for (let Ct = 0; Ct < ft; Ct++)D === i.TEXTURE_3D || D === i.TEXTURE_2D_ARRAY ? i.texImage3D(at, 0, i.RGBA, 1, 1, St, 0, i.RGBA, i.UNSIGNED_BYTE, rt) : i.texImage2D(at + Ct, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, rt); return Q } let Z = {}; Z[i.TEXTURE_2D] = ee(i.TEXTURE_2D, i.TEXTURE_2D, 1), Z[i.TEXTURE_CUBE_MAP] = ee(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Z[i.TEXTURE_2D_ARRAY] = ee(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Z[i.TEXTURE_3D] = ee(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), et(i.DEPTH_TEST), o.setFunc(wi), J(!1), $(Ul), et(i.CULL_FACE), tt(Yn); function et(D) { h[D] !== !0 && (i.enable(D), h[D] = !0) } function bt(D) { h[D] !== !1 && (i.disable(D), h[D] = !1) } function Pt(D, at) { return u[D] !== at ? (i.bindFramebuffer(D, at), u[D] = at, D === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = at), D === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = at), !0) : !1 } function Tt(D, at) { let ft = f, St = !1; if (D) { ft = d.get(at), ft === void 0 && (ft = [], d.set(at, ft)); let rt = D.textures; if (ft.length !== rt.length || ft[0] !== i.COLOR_ATTACHMENT0) { for (let Q = 0, Ct = rt.length; Q < Ct; Q++)ft[Q] = i.COLOR_ATTACHMENT0 + Q; ft.length = rt.length, St = !0 } } else ft[0] !== i.BACK && (ft[0] = i.BACK, St = !0); St && i.drawBuffers(ft) } function Kt(D) { return m !== D ? (i.useProgram(D), m = D, !0) : !1 } let de = { [ai]: i.FUNC_ADD, [ah]: i.FUNC_SUBTRACT, [lh]: i.FUNC_REVERSE_SUBTRACT }; de[ch] = i.MIN, de[hh] = i.MAX; let R = { [uh]: i.ZERO, [dh]: i.ONE, [fh]: i.SRC_COLOR, [no]: i.SRC_ALPHA, [yh]: i.SRC_ALPHA_SATURATE, [_h]: i.DST_COLOR, [mh]: i.DST_ALPHA, [ph]: i.ONE_MINUS_SRC_COLOR, [io]: i.ONE_MINUS_SRC_ALPHA, [xh]: i.ONE_MINUS_DST_COLOR, [gh]: i.ONE_MINUS_DST_ALPHA, [vh]: i.CONSTANT_COLOR, [bh]: i.ONE_MINUS_CONSTANT_COLOR, [Mh]: i.CONSTANT_ALPHA, [Sh]: i.ONE_MINUS_CONSTANT_ALPHA }; function tt(D, at, ft, St, rt, Q, Ct, Vt, fe, re) { if (D === Yn) { _ === !0 && (bt(i.BLEND), _ = !1); return } if (_ === !1 && (et(i.BLEND), _ = !0), D !== oh) { if (D !== g || re !== M) { if ((p !== ai || y !== ai) && (i.blendEquation(i.FUNC_ADD), p = ai, y = ai), re) switch (D) { case Si: i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA); break; case Fl: i.blendFunc(i.ONE, i.ONE); break; case Ol: i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE); break; case Bl: i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE); break; default: console.error("THREE.WebGLState: Invalid blending: ", D); break } else switch (D) { case Si: i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA); break; case Fl: i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE); break; case Ol: console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true"); break; case Bl: console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true"); break; default: console.error("THREE.WebGLState: Invalid blending: ", D); break }w = null, v = null, A = null, E = null, C.set(0, 0, 0), L = 0, g = D, M = re } return } rt = rt || at, Q = Q || ft, Ct = Ct || St, (at !== p || rt !== y) && (i.blendEquationSeparate(de[at], de[rt]), p = at, y = rt), (ft !== w || St !== v || Q !== A || Ct !== E) && (i.blendFuncSeparate(R[ft], R[St], R[Q], R[Ct]), w = ft, v = St, A = Q, E = Ct), (Vt.equals(C) === !1 || fe !== L) && (i.blendColor(Vt.r, Vt.g, Vt.b, fe), C.copy(Vt), L = fe), g = D, M = !1 } function K(D, at) { D.side === ke ? bt(i.CULL_FACE) : et(i.CULL_FACE); let ft = D.side === Ze; at && (ft = !ft), J(ft), D.blending === Si && D.transparent === !1 ? tt(Yn) : tt(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), o.setFunc(D.depthFunc), o.setTest(D.depthTest), o.setMask(D.depthWrite), r.setMask(D.colorWrite); let St = D.stencilWrite; a.setTest(St), St && (a.setMask(D.stencilWriteMask), a.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), a.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), it(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === !0 ? et(i.SAMPLE_ALPHA_TO_COVERAGE) : bt(i.SAMPLE_ALPHA_TO_COVERAGE) } function J(D) { S !== D && (D ? i.frontFace(i.CW) : i.frontFace(i.CCW), S = D) } function $(D) { D !== sh ? (et(i.CULL_FACE), D !== P && (D === Ul ? i.cullFace(i.BACK) : D === rh ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : bt(i.CULL_FACE), P = D } function ht(D) { D !== B && (G && i.lineWidth(D), B = D) } function it(D, at, ft) { D ? (et(i.POLYGON_OFFSET_FILL), (k !== at || X !== ft) && (i.polygonOffset(at, ft), k = at, X = ft)) : bt(i.POLYGON_OFFSET_FILL) } function ut(D) { D ? et(i.SCISSOR_TEST) : bt(i.SCISSOR_TEST) } function kt(D) { D === void 0 && (D = i.TEXTURE0 + q - 1), dt !== D && (i.activeTexture(D), dt = D) } function zt(D, at, ft) { ft === void 0 && (dt === null ? ft = i.TEXTURE0 + q - 1 : ft = dt); let St = xt[ft]; St === void 0 && (St = { type: void 0, texture: void 0 }, xt[ft] = St), (St.type !== D || St.texture !== at) && (dt !== ft && (i.activeTexture(ft), dt = ft), i.bindTexture(D, at || Z[D]), St.type = D, St.texture = at) } function T() { let D = xt[dt]; D !== void 0 && D.type !== void 0 && (i.bindTexture(D.type, null), D.type = void 0, D.texture = void 0) } function x() { try { i.compressedTexImage2D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function F() { try { i.compressedTexImage3D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function H() { try { i.texSubImage2D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function j() { try { i.texSubImage3D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function Y() { try { i.compressedTexSubImage2D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function Rt() { try { i.compressedTexSubImage3D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function lt() { try { i.texStorage2D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function Et() { try { i.texStorage3D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function At() { try { i.texImage2D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function st() { try { i.texImage3D(...arguments) } catch (D) { console.error("THREE.WebGLState:", D) } } function _t(D) { jt.equals(D) === !1 && (i.scissor(D.x, D.y, D.z, D.w), jt.copy(D)) } function Ot(D) { ae.equals(D) === !1 && (i.viewport(D.x, D.y, D.z, D.w), ae.copy(D)) } function It(D, at) { let ft = c.get(at); ft === void 0 && (ft = new WeakMap, c.set(at, ft)); let St = ft.get(D); St === void 0 && (St = i.getUniformBlockIndex(at, D.name), ft.set(D, St)) } function mt(D, at) { let St = c.get(at).get(D); l.get(at) !== St && (i.uniformBlockBinding(at, St, D.__bindingPointIndex), l.set(at, St)) } function Wt() { i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, dt = null, xt = {}, u = {}, d = new WeakMap, f = [], m = null, _ = !1, g = null, p = null, w = null, v = null, y = null, A = null, E = null, C = new Zt(0, 0, 0), L = 0, M = !1, S = null, P = null, B = null, k = null, X = null, jt.set(0, 0, i.canvas.width, i.canvas.height), ae.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), o.reset(), a.reset() } return { buffers: { color: r, depth: o, stencil: a }, enable: et, disable: bt, bindFramebuffer: Pt, drawBuffers: Tt, useProgram: Kt, setBlending: tt, setMaterial: K, setFlipSided: J, setCullFace: $, setLineWidth: ht, setPolygonOffset: it, setScissorTest: ut, activeTexture: kt, bindTexture: zt, unbindTexture: T, compressedTexImage2D: x, compressedTexImage3D: F, texImage2D: At, texImage3D: st, updateUBOMapping: It, uniformBlockBinding: mt, texStorage2D: lt, texStorage3D: Et, texSubImage2D: H, texSubImage3D: j, compressedTexSubImage2D: Y, compressedTexSubImage3D: Rt, scissor: _t, viewport: Ot, reset: Wt } } function Og(i, t, e, n, s, r, o) { let a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new ct, h = new WeakMap, u, d = new WeakMap, f = !1; try { f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null } catch { } function m(T, x) { return f ? new OffscreenCanvas(T, x) : Gs("canvas") } function _(T, x, F) { let H = 1, j = zt(T); if ((j.width > F || j.height > F) && (H = F / Math.max(j.width, j.height)), H < 1) if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) { let Y = Math.floor(H * j.width), Rt = Math.floor(H * j.height); u === void 0 && (u = m(Y, Rt)); let lt = x ? m(Y, Rt) : u; return lt.width = Y, lt.height = Rt, lt.getContext("2d").drawImage(T, 0, 0, Y, Rt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + j.width + "x" + j.height + ") to (" + Y + "x" + Rt + ")."), lt } else return "data" in T && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + j.width + "x" + j.height + ")."), T; return T } function g(T) { return T.generateMipmaps } function p(T) { i.generateMipmap(T) } function w(T) { return T.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? i.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D } function v(T, x, F, H, j = !1) { if (T !== null) { if (i[T] !== void 0) return i[T]; console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'") } let Y = x; if (x === i.RED && (F === i.FLOAT && (Y = i.R32F), F === i.HALF_FLOAT && (Y = i.R16F), F === i.UNSIGNED_BYTE && (Y = i.R8)), x === i.RED_INTEGER && (F === i.UNSIGNED_BYTE && (Y = i.R8UI), F === i.UNSIGNED_SHORT && (Y = i.R16UI), F === i.UNSIGNED_INT && (Y = i.R32UI), F === i.BYTE && (Y = i.R8I), F === i.SHORT && (Y = i.R16I), F === i.INT && (Y = i.R32I)), x === i.RG && (F === i.FLOAT && (Y = i.RG32F), F === i.HALF_FLOAT && (Y = i.RG16F), F === i.UNSIGNED_BYTE && (Y = i.RG8)), x === i.RG_INTEGER && (F === i.UNSIGNED_BYTE && (Y = i.RG8UI), F === i.UNSIGNED_SHORT && (Y = i.RG16UI), F === i.UNSIGNED_INT && (Y = i.RG32UI), F === i.BYTE && (Y = i.RG8I), F === i.SHORT && (Y = i.RG16I), F === i.INT && (Y = i.RG32I)), x === i.RGB_INTEGER && (F === i.UNSIGNED_BYTE && (Y = i.RGB8UI), F === i.UNSIGNED_SHORT && (Y = i.RGB16UI), F === i.UNSIGNED_INT && (Y = i.RGB32UI), F === i.BYTE && (Y = i.RGB8I), F === i.SHORT && (Y = i.RGB16I), F === i.INT && (Y = i.RGB32I)), x === i.RGBA_INTEGER && (F === i.UNSIGNED_BYTE && (Y = i.RGBA8UI), F === i.UNSIGNED_SHORT && (Y = i.RGBA16UI), F === i.UNSIGNED_INT && (Y = i.RGBA32UI), F === i.BYTE && (Y = i.RGBA8I), F === i.SHORT && (Y = i.RGBA16I), F === i.INT && (Y = i.RGBA32I)), x === i.RGB && (F === i.UNSIGNED_INT_5_9_9_9_REV && (Y = i.RGB9_E5), F === i.UNSIGNED_INT_10F_11F_11F_REV && (Y = i.R11F_G11F_B10F)), x === i.RGBA) { let Rt = j ? Vs : ne.getTransfer(H); F === i.FLOAT && (Y = i.RGBA32F), F === i.HALF_FLOAT && (Y = i.RGBA16F), F === i.UNSIGNED_BYTE && (Y = Rt === ce ? i.SRGB8_ALPHA8 : i.RGBA8), F === i.UNSIGNED_SHORT_4_4_4_4 && (Y = i.RGBA4), F === i.UNSIGNED_SHORT_5_5_5_1 && (Y = i.RGB5_A1) } return (Y === i.R16F || Y === i.R32F || Y === i.RG16F || Y === i.RG32F || Y === i.RGBA16F || Y === i.RGBA32F) && t.get("EXT_color_buffer_float"), Y } function y(T, x) { let F; return T ? x === null || x === pi || x === _s ? F = i.DEPTH24_STENCIL8 : x === En ? F = i.DEPTH32F_STENCIL8 : x === ms && (F = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === pi || x === _s ? F = i.DEPTH_COMPONENT24 : x === En ? F = i.DEPTH_COMPONENT32F : x === ms && (F = i.DEPTH_COMPONENT16), F } function A(T, x) { return g(T) === !0 || T.isFramebufferTexture && T.minFilter !== un && T.minFilter !== yn ? Math.log2(Math.max(x.width, x.height)) + 1 : T.mipmaps !== void 0 && T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? x.mipmaps.length : 1 } function E(T) { let x = T.target; x.removeEventListener("dispose", E), L(x), x.isVideoTexture && h.delete(x) } function C(T) { let x = T.target; x.removeEventListener("dispose", C), S(x) } function L(T) { let x = n.get(T); if (x.__webglInit === void 0) return; let F = T.source, H = d.get(F); if (H) { let j = H[x.__cacheKey]; j.usedTimes--, j.usedTimes === 0 && M(T), Object.keys(H).length === 0 && d.delete(F) } n.remove(T) } function M(T) { let x = n.get(T); i.deleteTexture(x.__webglTexture); let F = T.source, H = d.get(F); delete H[x.__cacheKey], o.memory.textures-- } function S(T) { let x = n.get(T); if (T.depthTexture && (T.depthTexture.dispose(), n.remove(T.depthTexture)), T.isWebGLCubeRenderTarget) for (let H = 0; H < 6; H++) { if (Array.isArray(x.__webglFramebuffer[H])) for (let j = 0; j < x.__webglFramebuffer[H].length; j++)i.deleteFramebuffer(x.__webglFramebuffer[H][j]); else i.deleteFramebuffer(x.__webglFramebuffer[H]); x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer[H]) } else { if (Array.isArray(x.__webglFramebuffer)) for (let H = 0; H < x.__webglFramebuffer.length; H++)i.deleteFramebuffer(x.__webglFramebuffer[H]); else i.deleteFramebuffer(x.__webglFramebuffer); if (x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && i.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer) for (let H = 0; H < x.__webglColorRenderbuffer.length; H++)x.__webglColorRenderbuffer[H] && i.deleteRenderbuffer(x.__webglColorRenderbuffer[H]); x.__webglDepthRenderbuffer && i.deleteRenderbuffer(x.__webglDepthRenderbuffer) } let F = T.textures; for (let H = 0, j = F.length; H < j; H++) { let Y = n.get(F[H]); Y.__webglTexture && (i.deleteTexture(Y.__webglTexture), o.memory.textures--), n.remove(F[H]) } n.remove(T) } let P = 0; function B() { P = 0 } function k() { let T = P; return T >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + T + " texture units while this GPU supports only " + s.maxTextures), P += 1, T } function X(T) { let x = []; return x.push(T.wrapS), x.push(T.wrapT), x.push(T.wrapR || 0), x.push(T.magFilter), x.push(T.minFilter), x.push(T.anisotropy), x.push(T.internalFormat), x.push(T.format), x.push(T.type), x.push(T.generateMipmaps), x.push(T.premultiplyAlpha), x.push(T.flipY), x.push(T.unpackAlignment), x.push(T.colorSpace), x.join() } function q(T, x) { let F = n.get(T); if (T.isVideoTexture && ut(T), T.isRenderTargetTexture === !1 && T.isExternalTexture !== !0 && T.version > 0 && F.__version !== T.version) { let H = T.image; if (H === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found."); else if (H.complete === !1) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete"); else { Z(F, T, x); return } } else T.isExternalTexture && (F.__webglTexture = T.sourceTexture ? T.sourceTexture : null); e.bindTexture(i.TEXTURE_2D, F.__webglTexture, i.TEXTURE0 + x) } function G(T, x) { let F = n.get(T); if (T.isRenderTargetTexture === !1 && T.version > 0 && F.__version !== T.version) { Z(F, T, x); return } e.bindTexture(i.TEXTURE_2D_ARRAY, F.__webglTexture, i.TEXTURE0 + x) } function nt(T, x) { let F = n.get(T); if (T.isRenderTargetTexture === !1 && T.version > 0 && F.__version !== T.version) { Z(F, T, x); return } e.bindTexture(i.TEXTURE_3D, F.__webglTexture, i.TEXTURE0 + x) } function W(T, x) { let F = n.get(T); if (T.version > 0 && F.__version !== T.version) { et(F, T, x); return } e.bindTexture(i.TEXTURE_CUBE_MAP, F.__webglTexture, i.TEXTURE0 + x) } let dt = { [es]: i.REPEAT, [ri]: i.CLAMP_TO_EDGE, [so]: i.MIRRORED_REPEAT }, xt = { [un]: i.NEAREST, [Lh]: i.NEAREST_MIPMAP_NEAREST, [_r]: i.NEAREST_MIPMAP_LINEAR, [yn]: i.LINEAR, [Go]: i.LINEAR_MIPMAP_NEAREST, [fi]: i.LINEAR_MIPMAP_LINEAR }, Mt = { [Fh]: i.NEVER, [Hh]: i.ALWAYS, [Oh]: i.LESS, [Zl]: i.LEQUAL, [Bh]: i.EQUAL, [Vh]: i.GEQUAL, [zh]: i.GREATER, [kh]: i.NOTEQUAL }; function Ht(T, x) { if (x.type === En && t.has("OES_texture_float_linear") === !1 && (x.magFilter === yn || x.magFilter === Go || x.magFilter === _r || x.magFilter === fi || x.minFilter === yn || x.minFilter === Go || x.minFilter === _r || x.minFilter === fi) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(T, i.TEXTURE_WRAP_S, dt[x.wrapS]), i.texParameteri(T, i.TEXTURE_WRAP_T, dt[x.wrapT]), (T === i.TEXTURE_3D || T === i.TEXTURE_2D_ARRAY) && i.texParameteri(T, i.TEXTURE_WRAP_R, dt[x.wrapR]), i.texParameteri(T, i.TEXTURE_MAG_FILTER, xt[x.magFilter]), i.texParameteri(T, i.TEXTURE_MIN_FILTER, xt[x.minFilter]), x.compareFunction && (i.texParameteri(T, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(T, i.TEXTURE_COMPARE_FUNC, Mt[x.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) { if (x.magFilter === un || x.minFilter !== _r && x.minFilter !== fi || x.type === En && t.has("OES_texture_float_linear") === !1) return; if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) { let F = t.get("EXT_texture_filter_anisotropic"); i.texParameterf(T, F.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, s.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy } } } function jt(T, x) { let F = !1; T.__webglInit === void 0 && (T.__webglInit = !0, x.addEventListener("dispose", E)); let H = x.source, j = d.get(H); j === void 0 && (j = {}, d.set(H, j)); let Y = X(x); if (Y !== T.__cacheKey) { j[Y] === void 0 && (j[Y] = { texture: i.createTexture(), usedTimes: 0 }, o.memory.textures++, F = !0), j[Y].usedTimes++; let Rt = j[T.__cacheKey]; Rt !== void 0 && (j[T.__cacheKey].usedTimes--, Rt.usedTimes === 0 && M(x)), T.__cacheKey = Y, T.__webglTexture = j[Y].texture } return F } function ae(T, x, F) { return Math.floor(Math.floor(T / F) / x) } function ee(T, x, F, H) { let Y = T.updateRanges; if (Y.length === 0) e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, x.width, x.height, F, H, x.data); else { Y.sort((st, _t) => st.start - _t.start); let Rt = 0; for (let st = 1; st < Y.length; st++) { let _t = Y[Rt], Ot = Y[st], It = _t.start + _t.count, mt = ae(Ot.start, x.width, 4), Wt = ae(_t.start, x.width, 4); Ot.start <= It + 1 && mt === Wt && ae(Ot.start + Ot.count - 1, x.width, 4) === mt ? _t.count = Math.max(_t.count, Ot.start + Ot.count - _t.start) : (++Rt, Y[Rt] = Ot) } Y.length = Rt + 1; let lt = i.getParameter(i.UNPACK_ROW_LENGTH), Et = i.getParameter(i.UNPACK_SKIP_PIXELS), At = i.getParameter(i.UNPACK_SKIP_ROWS); i.pixelStorei(i.UNPACK_ROW_LENGTH, x.width); for (let st = 0, _t = Y.length; st < _t; st++) { let Ot = Y[st], It = Math.floor(Ot.start / 4), mt = Math.ceil(Ot.count / 4), Wt = It % x.width, D = Math.floor(It / x.width), at = mt, ft = 1; i.pixelStorei(i.UNPACK_SKIP_PIXELS, Wt), i.pixelStorei(i.UNPACK_SKIP_ROWS, D), e.texSubImage2D(i.TEXTURE_2D, 0, Wt, D, at, ft, F, H, x.data) } T.clearUpdateRanges(), i.pixelStorei(i.UNPACK_ROW_LENGTH, lt), i.pixelStorei(i.UNPACK_SKIP_PIXELS, Et), i.pixelStorei(i.UNPACK_SKIP_ROWS, At) } } function Z(T, x, F) { let H = i.TEXTURE_2D; (x.isDataArrayTexture || x.isCompressedArrayTexture) && (H = i.TEXTURE_2D_ARRAY), x.isData3DTexture && (H = i.TEXTURE_3D); let j = jt(T, x), Y = x.source; e.bindTexture(H, T.__webglTexture, i.TEXTURE0 + F); let Rt = n.get(Y); if (Y.version !== Rt.__version || j === !0) { e.activeTexture(i.TEXTURE0 + F); let lt = ne.getPrimaries(ne.workingColorSpace), Et = x.colorSpace === $n ? null : ne.getPrimaries(x.colorSpace), At = x.colorSpace === $n || lt === Et ? i.NONE : i.BROWSER_DEFAULT_WEBGL; i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, At); let st = _(x.image, !1, s.maxTextureSize); st = kt(x, st); let _t = r.convert(x.format, x.colorSpace), Ot = r.convert(x.type), It = v(x.internalFormat, _t, Ot, x.colorSpace, x.isVideoTexture); Ht(H, x); let mt, Wt = x.mipmaps, D = x.isVideoTexture !== !0, at = Rt.__version === void 0 || j === !0, ft = Y.dataReady, St = A(x, st); if (x.isDepthTexture) It = y(x.format === xs, x.type), at && (D ? e.texStorage2D(i.TEXTURE_2D, 1, It, st.width, st.height) : e.texImage2D(i.TEXTURE_2D, 0, It, st.width, st.height, 0, _t, Ot, null)); else if (x.isDataTexture) if (Wt.length > 0) { D && at && e.texStorage2D(i.TEXTURE_2D, St, It, Wt[0].width, Wt[0].height); for (let rt = 0, Q = Wt.length; rt < Q; rt++)mt = Wt[rt], D ? ft && e.texSubImage2D(i.TEXTURE_2D, rt, 0, 0, mt.width, mt.height, _t, Ot, mt.data) : e.texImage2D(i.TEXTURE_2D, rt, It, mt.width, mt.height, 0, _t, Ot, mt.data); x.generateMipmaps = !1 } else D ? (at && e.texStorage2D(i.TEXTURE_2D, St, It, st.width, st.height), ft && ee(x, st, _t, Ot)) : e.texImage2D(i.TEXTURE_2D, 0, It, st.width, st.height, 0, _t, Ot, st.data); else if (x.isCompressedTexture) if (x.isCompressedArrayTexture) { D && at && e.texStorage3D(i.TEXTURE_2D_ARRAY, St, It, Wt[0].width, Wt[0].height, st.depth); for (let rt = 0, Q = Wt.length; rt < Q; rt++)if (mt = Wt[rt], x.format !== fn) if (_t !== null) if (D) { if (ft) if (x.layerUpdates.size > 0) { let Ct = ec(mt.width, mt.height, x.format, x.type); for (let Vt of x.layerUpdates) { let fe = mt.data.subarray(Vt * Ct / mt.data.BYTES_PER_ELEMENT, (Vt + 1) * Ct / mt.data.BYTES_PER_ELEMENT); e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, rt, 0, 0, Vt, mt.width, mt.height, 1, _t, fe) } x.clearLayerUpdates() } else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, rt, 0, 0, 0, mt.width, mt.height, st.depth, _t, mt.data) } else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, rt, It, mt.width, mt.height, st.depth, 0, mt.data, 0, 0); else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"); else D ? ft && e.texSubImage3D(i.TEXTURE_2D_ARRAY, rt, 0, 0, 0, mt.width, mt.height, st.depth, _t, Ot, mt.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, rt, It, mt.width, mt.height, st.depth, 0, _t, Ot, mt.data) } else { D && at && e.texStorage2D(i.TEXTURE_2D, St, It, Wt[0].width, Wt[0].height); for (let rt = 0, Q = Wt.length; rt < Q; rt++)mt = Wt[rt], x.format !== fn ? _t !== null ? D ? ft && e.compressedTexSubImage2D(i.TEXTURE_2D, rt, 0, 0, mt.width, mt.height, _t, mt.data) : e.compressedTexImage2D(i.TEXTURE_2D, rt, It, mt.width, mt.height, 0, mt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : D ? ft && e.texSubImage2D(i.TEXTURE_2D, rt, 0, 0, mt.width, mt.height, _t, Ot, mt.data) : e.texImage2D(i.TEXTURE_2D, rt, It, mt.width, mt.height, 0, _t, Ot, mt.data) } else if (x.isDataArrayTexture) if (D) { if (at && e.texStorage3D(i.TEXTURE_2D_ARRAY, St, It, st.width, st.height, st.depth), ft) if (x.layerUpdates.size > 0) { let rt = ec(st.width, st.height, x.format, x.type); for (let Q of x.layerUpdates) { let Ct = st.data.subarray(Q * rt / st.data.BYTES_PER_ELEMENT, (Q + 1) * rt / st.data.BYTES_PER_ELEMENT); e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Q, st.width, st.height, 1, _t, Ot, Ct) } x.clearLayerUpdates() } else e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, st.width, st.height, st.depth, _t, Ot, st.data) } else e.texImage3D(i.TEXTURE_2D_ARRAY, 0, It, st.width, st.height, st.depth, 0, _t, Ot, st.data); else if (x.isData3DTexture) D ? (at && e.texStorage3D(i.TEXTURE_3D, St, It, st.width, st.height, st.depth), ft && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, st.width, st.height, st.depth, _t, Ot, st.data)) : e.texImage3D(i.TEXTURE_3D, 0, It, st.width, st.height, st.depth, 0, _t, Ot, st.data); else if (x.isFramebufferTexture) { if (at) if (D) e.texStorage2D(i.TEXTURE_2D, St, It, st.width, st.height); else { let rt = st.width, Q = st.height; for (let Ct = 0; Ct < St; Ct++)e.texImage2D(i.TEXTURE_2D, Ct, It, rt, Q, 0, _t, Ot, null), rt >>= 1, Q >>= 1 } } else if (Wt.length > 0) { if (D && at) { let rt = zt(Wt[0]); e.texStorage2D(i.TEXTURE_2D, St, It, rt.width, rt.height) } for (let rt = 0, Q = Wt.length; rt < Q; rt++)mt = Wt[rt], D ? ft && e.texSubImage2D(i.TEXTURE_2D, rt, 0, 0, _t, Ot, mt) : e.texImage2D(i.TEXTURE_2D, rt, It, _t, Ot, mt); x.generateMipmaps = !1 } else if (D) { if (at) { let rt = zt(st); e.texStorage2D(i.TEXTURE_2D, St, It, rt.width, rt.height) } ft && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, _t, Ot, st) } else e.texImage2D(i.TEXTURE_2D, 0, It, _t, Ot, st); g(x) && p(H), Rt.__version = Y.version, x.onUpdate && x.onUpdate(x) } T.__version = x.version } function et(T, x, F) { if (x.image.length !== 6) return; let H = jt(T, x), j = x.source; e.bindTexture(i.TEXTURE_CUBE_MAP, T.__webglTexture, i.TEXTURE0 + F); let Y = n.get(j); if (j.version !== Y.__version || H === !0) { e.activeTexture(i.TEXTURE0 + F); let Rt = ne.getPrimaries(ne.workingColorSpace), lt = x.colorSpace === $n ? null : ne.getPrimaries(x.colorSpace), Et = x.colorSpace === $n || Rt === lt ? i.NONE : i.BROWSER_DEFAULT_WEBGL; i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Et); let At = x.isCompressedTexture || x.image[0].isCompressedTexture, st = x.image[0] && x.image[0].isDataTexture, _t = []; for (let Q = 0; Q < 6; Q++)!At && !st ? _t[Q] = _(x.image[Q], !0, s.maxCubemapSize) : _t[Q] = st ? x.image[Q].image : x.image[Q], _t[Q] = kt(x, _t[Q]); let Ot = _t[0], It = r.convert(x.format, x.colorSpace), mt = r.convert(x.type), Wt = v(x.internalFormat, It, mt, x.colorSpace), D = x.isVideoTexture !== !0, at = Y.__version === void 0 || H === !0, ft = j.dataReady, St = A(x, Ot); Ht(i.TEXTURE_CUBE_MAP, x); let rt; if (At) { D && at && e.texStorage2D(i.TEXTURE_CUBE_MAP, St, Wt, Ot.width, Ot.height); for (let Q = 0; Q < 6; Q++) { rt = _t[Q].mipmaps; for (let Ct = 0; Ct < rt.length; Ct++) { let Vt = rt[Ct]; x.format !== fn ? It !== null ? D ? ft && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Ct, 0, 0, Vt.width, Vt.height, It, Vt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Ct, Wt, Vt.width, Vt.height, 0, Vt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : D ? ft && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Ct, 0, 0, Vt.width, Vt.height, It, mt, Vt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Ct, Wt, Vt.width, Vt.height, 0, It, mt, Vt.data) } } } else { if (rt = x.mipmaps, D && at) { rt.length > 0 && St++; let Q = zt(_t[0]); e.texStorage2D(i.TEXTURE_CUBE_MAP, St, Wt, Q.width, Q.height) } for (let Q = 0; Q < 6; Q++)if (st) { D ? ft && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, 0, 0, _t[Q].width, _t[Q].height, It, mt, _t[Q].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, Wt, _t[Q].width, _t[Q].height, 0, It, mt, _t[Q].data); for (let Ct = 0; Ct < rt.length; Ct++) { let fe = rt[Ct].image[Q].image; D ? ft && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Ct + 1, 0, 0, fe.width, fe.height, It, mt, fe.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Ct + 1, Wt, fe.width, fe.height, 0, It, mt, fe.data) } } else { D ? ft && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, 0, 0, It, mt, _t[Q]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, 0, Wt, It, mt, _t[Q]); for (let Ct = 0; Ct < rt.length; Ct++) { let Vt = rt[Ct]; D ? ft && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Ct + 1, 0, 0, It, mt, Vt.image[Q]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Ct + 1, Wt, It, mt, Vt.image[Q]) } } } g(x) && p(i.TEXTURE_CUBE_MAP), Y.__version = j.version, x.onUpdate && x.onUpdate(x) } T.__version = x.version } function bt(T, x, F, H, j, Y) { let Rt = r.convert(F.format, F.colorSpace), lt = r.convert(F.type), Et = v(F.internalFormat, Rt, lt, F.colorSpace), At = n.get(x), st = n.get(F); if (st.__renderTarget = x, !At.__hasExternalTextures) { let _t = Math.max(1, x.width >> Y), Ot = Math.max(1, x.height >> Y); j === i.TEXTURE_3D || j === i.TEXTURE_2D_ARRAY ? e.texImage3D(j, Y, Et, _t, Ot, x.depth, 0, Rt, lt, null) : e.texImage2D(j, Y, Et, _t, Ot, 0, Rt, lt, null) } e.bindFramebuffer(i.FRAMEBUFFER, T), it(x) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, H, j, st.__webglTexture, 0, ht(x)) : (j === i.TEXTURE_2D || j >= i.TEXTURE_CUBE_MAP_POSITIVE_X && j <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, H, j, st.__webglTexture, Y), e.bindFramebuffer(i.FRAMEBUFFER, null) } function Pt(T, x, F) { if (i.bindRenderbuffer(i.RENDERBUFFER, T), x.depthBuffer) { let H = x.depthTexture, j = H && H.isDepthTexture ? H.type : null, Y = y(x.stencilBuffer, j), Rt = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, lt = ht(x); it(x) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, lt, Y, x.width, x.height) : F ? i.renderbufferStorageMultisample(i.RENDERBUFFER, lt, Y, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, Y, x.width, x.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Rt, i.RENDERBUFFER, T) } else { let H = x.textures; for (let j = 0; j < H.length; j++) { let Y = H[j], Rt = r.convert(Y.format, Y.colorSpace), lt = r.convert(Y.type), Et = v(Y.internalFormat, Rt, lt, Y.colorSpace), At = ht(x); F && it(x) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, At, Et, x.width, x.height) : it(x) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, At, Et, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, Et, x.width, x.height) } } i.bindRenderbuffer(i.RENDERBUFFER, null) } function Tt(T, x) { if (x && x.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported"); if (e.bindFramebuffer(i.FRAMEBUFFER, T), !(x.depthTexture && x.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture"); let H = n.get(x.depthTexture); H.__renderTarget = x, (!H.__webglTexture || x.depthTexture.image.width !== x.width || x.depthTexture.image.height !== x.height) && (x.depthTexture.image.width = x.width, x.depthTexture.image.height = x.height, x.depthTexture.needsUpdate = !0), q(x.depthTexture, 0); let j = H.__webglTexture, Y = ht(x); if (x.depthTexture.format === ns) it(x) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, j, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, j, 0); else if (x.depthTexture.format === xs) it(x) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, j, 0, Y) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, j, 0); else throw new Error("Unknown depthTexture format") } function Kt(T) { let x = n.get(T), F = T.isWebGLCubeRenderTarget === !0; if (x.__boundDepthTexture !== T.depthTexture) { let H = T.depthTexture; if (x.__depthDisposeCallback && x.__depthDisposeCallback(), H) { let j = () => { delete x.__boundDepthTexture, delete x.__depthDisposeCallback, H.removeEventListener("dispose", j) }; H.addEventListener("dispose", j), x.__depthDisposeCallback = j } x.__boundDepthTexture = H } if (T.depthTexture && !x.__autoAllocateDepthBuffer) { if (F) throw new Error("target.depthTexture not supported in Cube render targets"); let H = T.texture.mipmaps; H && H.length > 0 ? Tt(x.__webglFramebuffer[0], T) : Tt(x.__webglFramebuffer, T) } else if (F) { x.__webglDepthbuffer = []; for (let H = 0; H < 6; H++)if (e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[H]), x.__webglDepthbuffer[H] === void 0) x.__webglDepthbuffer[H] = i.createRenderbuffer(), Pt(x.__webglDepthbuffer[H], T, !1); else { let j = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Y = x.__webglDepthbuffer[H]; i.bindRenderbuffer(i.RENDERBUFFER, Y), i.framebufferRenderbuffer(i.FRAMEBUFFER, j, i.RENDERBUFFER, Y) } } else { let H = T.texture.mipmaps; if (H && H.length > 0 ? e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[0]) : e.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0) x.__webglDepthbuffer = i.createRenderbuffer(), Pt(x.__webglDepthbuffer, T, !1); else { let j = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Y = x.__webglDepthbuffer; i.bindRenderbuffer(i.RENDERBUFFER, Y), i.framebufferRenderbuffer(i.FRAMEBUFFER, j, i.RENDERBUFFER, Y) } } e.bindFramebuffer(i.FRAMEBUFFER, null) } function de(T, x, F) { let H = n.get(T); x !== void 0 && bt(H.__webglFramebuffer, T, T.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), F !== void 0 && Kt(T) } function R(T) { let x = T.texture, F = n.get(T), H = n.get(x); T.addEventListener("dispose", C); let j = T.textures, Y = T.isWebGLCubeRenderTarget === !0, Rt = j.length > 1; if (Rt || (H.__webglTexture === void 0 && (H.__webglTexture = i.createTexture()), H.__version = x.version, o.memory.textures++), Y) { F.__webglFramebuffer = []; for (let lt = 0; lt < 6; lt++)if (x.mipmaps && x.mipmaps.length > 0) { F.__webglFramebuffer[lt] = []; for (let Et = 0; Et < x.mipmaps.length; Et++)F.__webglFramebuffer[lt][Et] = i.createFramebuffer() } else F.__webglFramebuffer[lt] = i.createFramebuffer() } else { if (x.mipmaps && x.mipmaps.length > 0) { F.__webglFramebuffer = []; for (let lt = 0; lt < x.mipmaps.length; lt++)F.__webglFramebuffer[lt] = i.createFramebuffer() } else F.__webglFramebuffer = i.createFramebuffer(); if (Rt) for (let lt = 0, Et = j.length; lt < Et; lt++) { let At = n.get(j[lt]); At.__webglTexture === void 0 && (At.__webglTexture = i.createTexture(), o.memory.textures++) } if (T.samples > 0 && it(T) === !1) { F.__webglMultisampledFramebuffer = i.createFramebuffer(), F.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, F.__webglMultisampledFramebuffer); for (let lt = 0; lt < j.length; lt++) { let Et = j[lt]; F.__webglColorRenderbuffer[lt] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, F.__webglColorRenderbuffer[lt]); let At = r.convert(Et.format, Et.colorSpace), st = r.convert(Et.type), _t = v(Et.internalFormat, At, st, Et.colorSpace, T.isXRRenderTarget === !0), Ot = ht(T); i.renderbufferStorageMultisample(i.RENDERBUFFER, Ot, _t, T.width, T.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + lt, i.RENDERBUFFER, F.__webglColorRenderbuffer[lt]) } i.bindRenderbuffer(i.RENDERBUFFER, null), T.depthBuffer && (F.__webglDepthRenderbuffer = i.createRenderbuffer(), Pt(F.__webglDepthRenderbuffer, T, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null) } } if (Y) { e.bindTexture(i.TEXTURE_CUBE_MAP, H.__webglTexture), Ht(i.TEXTURE_CUBE_MAP, x); for (let lt = 0; lt < 6; lt++)if (x.mipmaps && x.mipmaps.length > 0) for (let Et = 0; Et < x.mipmaps.length; Et++)bt(F.__webglFramebuffer[lt][Et], T, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + lt, Et); else bt(F.__webglFramebuffer[lt], T, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + lt, 0); g(x) && p(i.TEXTURE_CUBE_MAP), e.unbindTexture() } else if (Rt) { for (let lt = 0, Et = j.length; lt < Et; lt++) { let At = j[lt], st = n.get(At), _t = i.TEXTURE_2D; (T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (_t = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(_t, st.__webglTexture), Ht(_t, At), bt(F.__webglFramebuffer, T, At, i.COLOR_ATTACHMENT0 + lt, _t, 0), g(At) && p(_t) } e.unbindTexture() } else { let lt = i.TEXTURE_2D; if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (lt = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(lt, H.__webglTexture), Ht(lt, x), x.mipmaps && x.mipmaps.length > 0) for (let Et = 0; Et < x.mipmaps.length; Et++)bt(F.__webglFramebuffer[Et], T, x, i.COLOR_ATTACHMENT0, lt, Et); else bt(F.__webglFramebuffer, T, x, i.COLOR_ATTACHMENT0, lt, 0); g(x) && p(lt), e.unbindTexture() } T.depthBuffer && Kt(T) } function tt(T) { let x = T.textures; for (let F = 0, H = x.length; F < H; F++) { let j = x[F]; if (g(j)) { let Y = w(T), Rt = n.get(j).__webglTexture; e.bindTexture(Y, Rt), p(Y), e.unbindTexture() } } } let K = [], J = []; function $(T) { if (T.samples > 0) { if (it(T) === !1) { let x = T.textures, F = T.width, H = T.height, j = i.COLOR_BUFFER_BIT, Y = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Rt = n.get(T), lt = x.length > 1; if (lt) for (let At = 0; At < x.length; At++)e.bindFramebuffer(i.FRAMEBUFFER, Rt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + At, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, Rt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + At, i.TEXTURE_2D, null, 0); e.bindFramebuffer(i.READ_FRAMEBUFFER, Rt.__webglMultisampledFramebuffer); let Et = T.texture.mipmaps; Et && Et.length > 0 ? e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Rt.__webglFramebuffer[0]) : e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Rt.__webglFramebuffer); for (let At = 0; At < x.length; At++) { if (T.resolveDepthBuffer && (T.depthBuffer && (j |= i.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && (j |= i.STENCIL_BUFFER_BIT)), lt) { i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Rt.__webglColorRenderbuffer[At]); let st = n.get(x[At]).__webglTexture; i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, st, 0) } i.blitFramebuffer(0, 0, F, H, 0, 0, F, H, j, i.NEAREST), l === !0 && (K.length = 0, J.length = 0, K.push(i.COLOR_ATTACHMENT0 + At), T.depthBuffer && T.resolveDepthBuffer === !1 && (K.push(Y), J.push(Y), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, J)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, K)) } if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), lt) for (let At = 0; At < x.length; At++) { e.bindFramebuffer(i.FRAMEBUFFER, Rt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + At, i.RENDERBUFFER, Rt.__webglColorRenderbuffer[At]); let st = n.get(x[At]).__webglTexture; e.bindFramebuffer(i.FRAMEBUFFER, Rt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + At, i.TEXTURE_2D, st, 0) } e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Rt.__webglMultisampledFramebuffer) } else if (T.depthBuffer && T.resolveDepthBuffer === !1 && l) { let x = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT; i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [x]) } } } function ht(T) { return Math.min(s.maxSamples, T.samples) } function it(T) { let x = n.get(T); return T.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && x.__useRenderToTexture !== !1 } function ut(T) { let x = o.render.frame; h.get(T) !== x && (h.set(T, x), T.update()) } function kt(T, x) { let F = T.colorSpace, H = T.format, j = T.type; return T.isCompressedTexture === !0 || T.isVideoTexture === !0 || F !== Ti && F !== $n && (ne.getTransfer(F) === ce ? (H !== fn || j !== bn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", F)), x } function zt(T) { return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (c.width = T.naturalWidth || T.width, c.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (c.width = T.displayWidth, c.height = T.displayHeight) : (c.width = T.width, c.height = T.height), c } this.allocateTextureUnit = k, this.resetTextureUnits = B, this.setTexture2D = q, this.setTexture2DArray = G, this.setTexture3D = nt, this.setTextureCube = W, this.rebindTextures = de, this.setupRenderTarget = R, this.updateRenderTargetMipmap = tt, this.updateMultisampleRenderTarget = $, this.setupDepthRenderbuffer = Kt, this.setupFrameBufferTexture = bt, this.useMultisampledRTT = it } function Bg(i, t) { function e(n, s = $n) { let r, o = ne.getTransfer(s); if (n === bn) return i.UNSIGNED_BYTE; if (n === Xo) return i.UNSIGNED_SHORT_4_4_4_4; if (n === qo) return i.UNSIGNED_SHORT_5_5_5_1; if (n === Hl) return i.UNSIGNED_INT_5_9_9_9_REV; if (n === Gl) return i.UNSIGNED_INT_10F_11F_11F_REV; if (n === kl) return i.BYTE; if (n === Vl) return i.SHORT; if (n === ms) return i.UNSIGNED_SHORT; if (n === Wo) return i.INT; if (n === pi) return i.UNSIGNED_INT; if (n === En) return i.FLOAT; if (n === gs) return i.HALF_FLOAT; if (n === Wl) return i.ALPHA; if (n === Xl) return i.RGB; if (n === fn) return i.RGBA; if (n === ns) return i.DEPTH_COMPONENT; if (n === xs) return i.DEPTH_STENCIL; if (n === ql) return i.RED; if (n === Yo) return i.RED_INTEGER; if (n === Yl) return i.RG; if (n === Zo) return i.RG_INTEGER; if (n === $o) return i.RGBA_INTEGER; if (n === xr || n === yr || n === vr || n === br) if (o === ce) if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) { if (n === xr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT; if (n === yr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT; if (n === vr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT; if (n === br) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT } else return null; else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) { if (n === xr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT; if (n === yr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT; if (n === vr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT; if (n === br) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT } else return null; if (n === Jo || n === Ko || n === Qo || n === jo) if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) { if (n === Jo) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG; if (n === Ko) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG; if (n === Qo) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG; if (n === jo) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG } else return null; if (n === ta || n === ea || n === na) if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) { if (n === ta || n === ea) return o === ce ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2; if (n === na) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC } else return null; if (n === ia || n === sa || n === ra || n === oa || n === aa || n === la || n === ca || n === ha || n === ua || n === da || n === fa || n === pa || n === ma || n === ga) if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) { if (n === ia) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR; if (n === sa) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR; if (n === ra) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR; if (n === oa) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR; if (n === aa) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR; if (n === la) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR; if (n === ca) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR; if (n === ha) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR; if (n === ua) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR; if (n === da) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR; if (n === fa) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR; if (n === pa) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR; if (n === ma) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR; if (n === ga) return o === ce ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR } else return null; if (n === _a || n === xa || n === ya) if (r = t.get("EXT_texture_compression_bptc"), r !== null) { if (n === _a) return o === ce ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT; if (n === xa) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT; if (n === ya) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT } else return null; if (n === va || n === ba || n === Ma || n === Sa) if (r = t.get("EXT_texture_compression_rgtc"), r !== null) { if (n === va) return r.COMPRESSED_RED_RGTC1_EXT; if (n === ba) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT; if (n === Ma) return r.COMPRESSED_RED_GREEN_RGTC2_EXT; if (n === Sa) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT } else return null; return n === _s ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null } return { convert: e } } var zg = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, kg = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, pc = class { constructor() { this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0 } init(t, e) { if (this.texture === null) { let n = new Qs(t.texture); (t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = n } } getMesh(t) { if (this.texture !== null && this.mesh === null) { let e = t.cameras[0].viewport, n = new vn({ vertexShader: zg, fragmentShader: kg, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: e.z }, depthHeight: { value: e.w } } }); this.mesh = new De(new Wn(20, 20), n) } return this.mesh } reset() { this.texture = null, this.mesh = null } getDepthTexture() { return this.texture } }, mc = class extends Vn { constructor(t, e) { super(); let n = this, s = null, r = 1, o = null, a = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, m = null, _ = typeof XRWebGLBinding < "u", g = new pc, p = {}, w = e.getContextAttributes(), v = null, y = null, A = [], E = [], C = new ct, L = null, M = new Ue; M.viewport = new le; let S = new Ue; S.viewport = new le; let P = [M, S], B = new Po, k = null, X = null; this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function (Z) { let et = A[Z]; return et === void 0 && (et = new os, A[Z] = et), et.getTargetRaySpace() }, this.getControllerGrip = function (Z) { let et = A[Z]; return et === void 0 && (et = new os, A[Z] = et), et.getGripSpace() }, this.getHand = function (Z) { let et = A[Z]; return et === void 0 && (et = new os, A[Z] = et), et.getHandSpace() }; function q(Z) { let et = E.indexOf(Z.inputSource); if (et === -1) return; let bt = A[et]; bt !== void 0 && (bt.update(Z.inputSource, Z.frame, c || o), bt.dispatchEvent({ type: Z.type, data: Z.inputSource })) } function G() { s.removeEventListener("select", q), s.removeEventListener("selectstart", q), s.removeEventListener("selectend", q), s.removeEventListener("squeeze", q), s.removeEventListener("squeezestart", q), s.removeEventListener("squeezeend", q), s.removeEventListener("end", G), s.removeEventListener("inputsourceschange", nt); for (let Z = 0; Z < A.length; Z++) { let et = E[Z]; et !== null && (E[Z] = null, A[Z].disconnect(et)) } k = null, X = null, g.reset(); for (let Z in p) delete p[Z]; t.setRenderTarget(v), f = null, d = null, u = null, s = null, y = null, ee.stop(), n.isPresenting = !1, t.setPixelRatio(L), t.setSize(C.width, C.height, !1), n.dispatchEvent({ type: "sessionend" }) } this.setFramebufferScaleFactor = function (Z) { r = Z, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.") }, this.setReferenceSpaceType = function (Z) { a = Z, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.") }, this.getReferenceSpace = function () { return c || o }, this.setReferenceSpace = function (Z) { c = Z }, this.getBaseLayer = function () { return d !== null ? d : f }, this.getBinding = function () { return u === null && _ && (u = new XRWebGLBinding(s, e)), u }, this.getFrame = function () { return m }, this.getSession = function () { return s }, this.setSession = async function (Z) { if (s = Z, s !== null) { if (v = t.getRenderTarget(), s.addEventListener("select", q), s.addEventListener("selectstart", q), s.addEventListener("selectend", q), s.addEventListener("squeeze", q), s.addEventListener("squeezestart", q), s.addEventListener("squeezeend", q), s.addEventListener("end", G), s.addEventListener("inputsourceschange", nt), w.xrCompatible !== !0 && await e.makeXRCompatible(), L = t.getPixelRatio(), t.getSize(C), _ && "createProjectionLayer" in XRWebGLBinding.prototype) { let bt = null, Pt = null, Tt = null; w.depth && (Tt = w.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, bt = w.stencil ? xs : ns, Pt = w.stencil ? _s : pi); let Kt = { colorFormat: e.RGBA8, depthFormat: Tt, scaleFactor: r }; u = this.getBinding(), d = u.createProjectionLayer(Kt), s.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), y = new wn(d.textureWidth, d.textureHeight, { format: fn, type: bn, depthTexture: new Ks(d.textureWidth, d.textureHeight, Pt, void 0, void 0, void 0, void 0, void 0, void 0, bt), stencilBuffer: w.stencil, colorSpace: t.outputColorSpace, samples: w.antialias ? 4 : 0, resolveDepthBuffer: d.ignoreDepthValues === !1, resolveStencilBuffer: d.ignoreDepthValues === !1 }) } else { let bt = { antialias: w.antialias, alpha: !0, depth: w.depth, stencil: w.stencil, framebufferScaleFactor: r }; f = new XRWebGLLayer(s, e, bt), s.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), y = new wn(f.framebufferWidth, f.framebufferHeight, { format: fn, type: bn, colorSpace: t.outputColorSpace, stencilBuffer: w.stencil, resolveDepthBuffer: f.ignoreDepthValues === !1, resolveStencilBuffer: f.ignoreDepthValues === !1 }) } y.isXRRenderTarget = !0, this.setFoveation(l), c = null, o = await s.requestReferenceSpace(a), ee.setContext(s), ee.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" }) } }, this.getEnvironmentBlendMode = function () { if (s !== null) return s.environmentBlendMode }, this.getDepthTexture = function () { return g.getDepthTexture() }; function nt(Z) { for (let et = 0; et < Z.removed.length; et++) { let bt = Z.removed[et], Pt = E.indexOf(bt); Pt >= 0 && (E[Pt] = null, A[Pt].disconnect(bt)) } for (let et = 0; et < Z.added.length; et++) { let bt = Z.added[et], Pt = E.indexOf(bt); if (Pt === -1) { for (let Kt = 0; Kt < A.length; Kt++)if (Kt >= E.length) { E.push(bt), Pt = Kt; break } else if (E[Kt] === null) { E[Kt] = bt, Pt = Kt; break } if (Pt === -1) break } let Tt = A[Pt]; Tt && Tt.connect(bt) } } let W = new I, dt = new I; function xt(Z, et, bt) { W.setFromMatrixPosition(et.matrixWorld), dt.setFromMatrixPosition(bt.matrixWorld); let Pt = W.distanceTo(dt), Tt = et.projectionMatrix.elements, Kt = bt.projectionMatrix.elements, de = Tt[14] / (Tt[10] - 1), R = Tt[14] / (Tt[10] + 1), tt = (Tt[9] + 1) / Tt[5], K = (Tt[9] - 1) / Tt[5], J = (Tt[8] - 1) / Tt[0], $ = (Kt[8] + 1) / Kt[0], ht = de * J, it = de * $, ut = Pt / (-J + $), kt = ut * -J; if (et.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX(kt), Z.translateZ(ut), Z.matrixWorld.compose(Z.position, Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), Tt[10] === -1) Z.projectionMatrix.copy(et.projectionMatrix), Z.projectionMatrixInverse.copy(et.projectionMatrixInverse); else { let zt = de + ut, T = R + ut, x = ht - kt, F = it + (Pt - kt), H = tt * R / T * zt, j = K * R / T * zt; Z.projectionMatrix.makePerspective(x, F, H, j, zt, T), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert() } } function Mt(Z, et) { et === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(et.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert() } this.updateCamera = function (Z) { if (s === null) return; let et = Z.near, bt = Z.far; g.texture !== null && (g.depthNear > 0 && (et = g.depthNear), g.depthFar > 0 && (bt = g.depthFar)), B.near = S.near = M.near = et, B.far = S.far = M.far = bt, (k !== B.near || X !== B.far) && (s.updateRenderState({ depthNear: B.near, depthFar: B.far }), k = B.near, X = B.far), B.layers.mask = Z.layers.mask | 6, M.layers.mask = B.layers.mask & 3, S.layers.mask = B.layers.mask & 5; let Pt = Z.parent, Tt = B.cameras; Mt(B, Pt); for (let Kt = 0; Kt < Tt.length; Kt++)Mt(Tt[Kt], Pt); Tt.length === 2 ? xt(B, M, S) : B.projectionMatrix.copy(M.projectionMatrix), Ht(Z, B, Pt) }; function Ht(Z, et, bt) { bt === null ? Z.matrix.copy(et.matrixWorld) : (Z.matrix.copy(bt.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(et.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(!0), Z.projectionMatrix.copy(et.projectionMatrix), Z.projectionMatrixInverse.copy(et.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = oo * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1) } this.getCamera = function () { return B }, this.getFoveation = function () { if (!(d === null && f === null)) return l }, this.setFoveation = function (Z) { l = Z, d !== null && (d.fixedFoveation = Z), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = Z) }, this.hasDepthSensing = function () { return g.texture !== null }, this.getDepthSensingMesh = function () { return g.getMesh(B) }, this.getCameraTexture = function (Z) { return p[Z] }; let jt = null; function ae(Z, et) { if (h = et.getViewerPose(c || o), m = et, h !== null) { let bt = h.views; f !== null && (t.setRenderTargetFramebuffer(y, f.framebuffer), t.setRenderTarget(y)); let Pt = !1; bt.length !== B.cameras.length && (B.cameras.length = 0, Pt = !0); for (let R = 0; R < bt.length; R++) { let tt = bt[R], K = null; if (f !== null) K = f.getViewport(tt); else { let $ = u.getViewSubImage(d, tt); K = $.viewport, R === 0 && (t.setRenderTargetTextures(y, $.colorTexture, $.depthStencilTexture), t.setRenderTarget(y)) } let J = P[R]; J === void 0 && (J = new Ue, J.layers.enable(R), J.viewport = new le, P[R] = J), J.matrix.fromArray(tt.transform.matrix), J.matrix.decompose(J.position, J.quaternion, J.scale), J.projectionMatrix.fromArray(tt.projectionMatrix), J.projectionMatrixInverse.copy(J.projectionMatrix).invert(), J.viewport.set(K.x, K.y, K.width, K.height), R === 0 && (B.matrix.copy(J.matrix), B.matrix.decompose(B.position, B.quaternion, B.scale)), Pt === !0 && B.cameras.push(J) } let Tt = s.enabledFeatures; if (Tt && Tt.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && _) { u = n.getBinding(); let R = u.getDepthInformation(bt[0]); R && R.isValid && R.texture && g.init(R, s.renderState) } if (Tt && Tt.includes("camera-access") && _) { t.state.unbindTexture(), u = n.getBinding(); for (let R = 0; R < bt.length; R++) { let tt = bt[R].camera; if (tt) { let K = p[tt]; K || (K = new Qs, p[tt] = K); let J = u.getCameraImage(tt); K.sourceTexture = J } } } } for (let bt = 0; bt < A.length; bt++) { let Pt = E[bt], Tt = A[bt]; Pt !== null && Tt !== void 0 && Tt.update(Pt, et, c || o) } jt && jt(Z, et), et.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: et }), m = null } let ee = new bu; ee.setAnimationLoop(ae), this.setAnimationLoop = function (Z) { jt = Z }, this.dispose = function () { } } }, Fi = new dn, Vg = new we; function Hg(i, t) { function e(g, p) { g.matrixAutoUpdate === !0 && g.updateMatrix(), p.value.copy(g.matrix) } function n(g, p) { p.color.getRGB(g.fogColor.value, Kl(i)), p.isFog ? (g.fogNear.value = p.near, g.fogFar.value = p.far) : p.isFogExp2 && (g.fogDensity.value = p.density) } function s(g, p, w, v, y) { p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(g, p) : p.isMeshToonMaterial ? (r(g, p), u(g, p)) : p.isMeshPhongMaterial ? (r(g, p), h(g, p)) : p.isMeshStandardMaterial ? (r(g, p), d(g, p), p.isMeshPhysicalMaterial && f(g, p, y)) : p.isMeshMatcapMaterial ? (r(g, p), m(g, p)) : p.isMeshDepthMaterial ? r(g, p) : p.isMeshDistanceMaterial ? (r(g, p), _(g, p)) : p.isMeshNormalMaterial ? r(g, p) : p.isLineBasicMaterial ? (o(g, p), p.isLineDashedMaterial && a(g, p)) : p.isPointsMaterial ? l(g, p, w, v) : p.isSpriteMaterial ? c(g, p) : p.isShadowMaterial ? (g.color.value.copy(p.color), g.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = !1) } function r(g, p) { g.opacity.value = p.opacity, p.color && g.diffuse.value.copy(p.color), p.emissive && g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (g.map.value = p.map, e(p.map, g.mapTransform)), p.alphaMap && (g.alphaMap.value = p.alphaMap, e(p.alphaMap, g.alphaMapTransform)), p.bumpMap && (g.bumpMap.value = p.bumpMap, e(p.bumpMap, g.bumpMapTransform), g.bumpScale.value = p.bumpScale, p.side === Ze && (g.bumpScale.value *= -1)), p.normalMap && (g.normalMap.value = p.normalMap, e(p.normalMap, g.normalMapTransform), g.normalScale.value.copy(p.normalScale), p.side === Ze && g.normalScale.value.negate()), p.displacementMap && (g.displacementMap.value = p.displacementMap, e(p.displacementMap, g.displacementMapTransform), g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias), p.emissiveMap && (g.emissiveMap.value = p.emissiveMap, e(p.emissiveMap, g.emissiveMapTransform)), p.specularMap && (g.specularMap.value = p.specularMap, e(p.specularMap, g.specularMapTransform)), p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest); let w = t.get(p), v = w.envMap, y = w.envMapRotation; v && (g.envMap.value = v, Fi.copy(y), Fi.x *= -1, Fi.y *= -1, Fi.z *= -1, v.isCubeTexture && v.isRenderTargetTexture === !1 && (Fi.y *= -1, Fi.z *= -1), g.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Fi)), g.flipEnvMap.value = v.isCubeTexture && v.isRenderTargetTexture === !1 ? -1 : 1, g.reflectivity.value = p.reflectivity, g.ior.value = p.ior, g.refractionRatio.value = p.refractionRatio), p.lightMap && (g.lightMap.value = p.lightMap, g.lightMapIntensity.value = p.lightMapIntensity, e(p.lightMap, g.lightMapTransform)), p.aoMap && (g.aoMap.value = p.aoMap, g.aoMapIntensity.value = p.aoMapIntensity, e(p.aoMap, g.aoMapTransform)) } function o(g, p) { g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, p.map && (g.map.value = p.map, e(p.map, g.mapTransform)) } function a(g, p) { g.dashSize.value = p.dashSize, g.totalSize.value = p.dashSize + p.gapSize, g.scale.value = p.scale } function l(g, p, w, v) { g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, g.size.value = p.size * w, g.scale.value = v * .5, p.map && (g.map.value = p.map, e(p.map, g.uvTransform)), p.alphaMap && (g.alphaMap.value = p.alphaMap, e(p.alphaMap, g.alphaMapTransform)), p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest) } function c(g, p) { g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, g.rotation.value = p.rotation, p.map && (g.map.value = p.map, e(p.map, g.mapTransform)), p.alphaMap && (g.alphaMap.value = p.alphaMap, e(p.alphaMap, g.alphaMapTransform)), p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest) } function h(g, p) { g.specular.value.copy(p.specular), g.shininess.value = Math.max(p.shininess, 1e-4) } function u(g, p) { p.gradientMap && (g.gradientMap.value = p.gradientMap) } function d(g, p) { g.metalness.value = p.metalness, p.metalnessMap && (g.metalnessMap.value = p.metalnessMap, e(p.metalnessMap, g.metalnessMapTransform)), g.roughness.value = p.roughness, p.roughnessMap && (g.roughnessMap.value = p.roughnessMap, e(p.roughnessMap, g.roughnessMapTransform)), p.envMap && (g.envMapIntensity.value = p.envMapIntensity) } function f(g, p, w) { g.ior.value = p.ior, p.sheen > 0 && (g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), g.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (g.sheenColorMap.value = p.sheenColorMap, e(p.sheenColorMap, g.sheenColorMapTransform)), p.sheenRoughnessMap && (g.sheenRoughnessMap.value = p.sheenRoughnessMap, e(p.sheenRoughnessMap, g.sheenRoughnessMapTransform))), p.clearcoat > 0 && (g.clearcoat.value = p.clearcoat, g.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (g.clearcoatMap.value = p.clearcoatMap, e(p.clearcoatMap, g.clearcoatMapTransform)), p.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, e(p.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (g.clearcoatNormalMap.value = p.clearcoatNormalMap, e(p.clearcoatNormalMap, g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Ze && g.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (g.dispersion.value = p.dispersion), p.iridescence > 0 && (g.iridescence.value = p.iridescence, g.iridescenceIOR.value = p.iridescenceIOR, g.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], g.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (g.iridescenceMap.value = p.iridescenceMap, e(p.iridescenceMap, g.iridescenceMapTransform)), p.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = p.iridescenceThicknessMap, e(p.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), p.transmission > 0 && (g.transmission.value = p.transmission, g.transmissionSamplerMap.value = w.texture, g.transmissionSamplerSize.value.set(w.width, w.height), p.transmissionMap && (g.transmissionMap.value = p.transmissionMap, e(p.transmissionMap, g.transmissionMapTransform)), g.thickness.value = p.thickness, p.thicknessMap && (g.thicknessMap.value = p.thicknessMap, e(p.thicknessMap, g.thicknessMapTransform)), g.attenuationDistance.value = p.attenuationDistance, g.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (g.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (g.anisotropyMap.value = p.anisotropyMap, e(p.anisotropyMap, g.anisotropyMapTransform))), g.specularIntensity.value = p.specularIntensity, g.specularColor.value.copy(p.specularColor), p.specularColorMap && (g.specularColorMap.value = p.specularColorMap, e(p.specularColorMap, g.specularColorMapTransform)), p.specularIntensityMap && (g.specularIntensityMap.value = p.specularIntensityMap, e(p.specularIntensityMap, g.specularIntensityMapTransform)) } function m(g, p) { p.matcap && (g.matcap.value = p.matcap) } function _(g, p) { let w = t.get(p).light; g.referencePosition.value.setFromMatrixPosition(w.matrixWorld), g.nearDistance.value = w.shadow.camera.near, g.farDistance.value = w.shadow.camera.far } return { refreshFogUniforms: n, refreshMaterialUniforms: s } } function Gg(i, t, e, n) { let s = {}, r = {}, o = [], a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS); function l(w, v) { let y = v.program; n.uniformBlockBinding(w, y) } function c(w, v) { let y = s[w.id]; y === void 0 && (m(w), y = h(w), s[w.id] = y, w.addEventListener("dispose", g)); let A = v.program; n.updateUBOMapping(w, A); let E = t.render.frame; r[w.id] !== E && (d(w), r[w.id] = E) } function h(w) { let v = u(); w.__bindingPointIndex = v; let y = i.createBuffer(), A = w.__size, E = w.usage; return i.bindBuffer(i.UNIFORM_BUFFER, y), i.bufferData(i.UNIFORM_BUFFER, A, E), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, v, y), y } function u() { for (let w = 0; w < a; w++)if (o.indexOf(w) === -1) return o.push(w), w; return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0 } function d(w) { let v = s[w.id], y = w.uniforms, A = w.__cache; i.bindBuffer(i.UNIFORM_BUFFER, v); for (let E = 0, C = y.length; E < C; E++) { let L = Array.isArray(y[E]) ? y[E] : [y[E]]; for (let M = 0, S = L.length; M < S; M++) { let P = L[M]; if (f(P, E, M, A) === !0) { let B = P.__offset, k = Array.isArray(P.value) ? P.value : [P.value], X = 0; for (let q = 0; q < k.length; q++) { let G = k[q], nt = _(G); typeof G == "number" || typeof G == "boolean" ? (P.__data[0] = G, i.bufferSubData(i.UNIFORM_BUFFER, B + X, P.__data)) : G.isMatrix3 ? (P.__data[0] = G.elements[0], P.__data[1] = G.elements[1], P.__data[2] = G.elements[2], P.__data[3] = 0, P.__data[4] = G.elements[3], P.__data[5] = G.elements[4], P.__data[6] = G.elements[5], P.__data[7] = 0, P.__data[8] = G.elements[6], P.__data[9] = G.elements[7], P.__data[10] = G.elements[8], P.__data[11] = 0) : (G.toArray(P.__data, X), X += nt.storage / Float32Array.BYTES_PER_ELEMENT) } i.bufferSubData(i.UNIFORM_BUFFER, B, P.__data) } } } i.bindBuffer(i.UNIFORM_BUFFER, null) } function f(w, v, y, A) { let E = w.value, C = v + "_" + y; if (A[C] === void 0) return typeof E == "number" || typeof E == "boolean" ? A[C] = E : A[C] = E.clone(), !0; { let L = A[C]; if (typeof E == "number" || typeof E == "boolean") { if (L !== E) return A[C] = E, !0 } else if (L.equals(E) === !1) return L.copy(E), !0 } return !1 } function m(w) { let v = w.uniforms, y = 0, A = 16; for (let C = 0, L = v.length; C < L; C++) { let M = Array.isArray(v[C]) ? v[C] : [v[C]]; for (let S = 0, P = M.length; S < P; S++) { let B = M[S], k = Array.isArray(B.value) ? B.value : [B.value]; for (let X = 0, q = k.length; X < q; X++) { let G = k[X], nt = _(G), W = y % A, dt = W % nt.boundary, xt = W + dt; y += dt, xt !== 0 && A - xt < nt.storage && (y += A - xt), B.__data = new Float32Array(nt.storage / Float32Array.BYTES_PER_ELEMENT), B.__offset = y, y += nt.storage } } } let E = y % A; return E > 0 && (y += A - E), w.__size = y, w.__cache = {}, this } function _(w) { let v = { boundary: 0, storage: 0 }; return typeof w == "number" || typeof w == "boolean" ? (v.boundary = 4, v.storage = 4) : w.isVector2 ? (v.boundary = 8, v.storage = 8) : w.isVector3 || w.isColor ? (v.boundary = 16, v.storage = 12) : w.isVector4 ? (v.boundary = 16, v.storage = 16) : w.isMatrix3 ? (v.boundary = 48, v.storage = 48) : w.isMatrix4 ? (v.boundary = 64, v.storage = 64) : w.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", w), v } function g(w) { let v = w.target; v.removeEventListener("dispose", g); let y = o.indexOf(v.__bindingPointIndex); o.splice(y, 1), i.deleteBuffer(s[v.id]), delete s[v.id], delete r[v.id] } function p() { for (let w in s) i.deleteBuffer(s[w]); o = [], s = {}, r = {} } return { bind: l, update: c, dispose: p } } var Ra = class { constructor(t = {}) { let { canvas: e = Gh(), context: n = null, depth: s = !0, stencil: r = !1, alpha: o = !1, antialias: a = !1, premultipliedAlpha: l = !0, preserveDrawingBuffer: c = !1, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = !1, reversedDepthBuffer: d = !1 } = t; this.isWebGLRenderer = !0; let f; if (n !== null) { if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163."); f = n.getContextAttributes().alpha } else f = o; let m = new Uint32Array(4), _ = new Int32Array(4), g = null, p = null, w = [], v = []; this.domElement = e, this.debug = { checkShaderErrors: !0, onShaderError: null }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = Zn, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1; let y = this, A = !1; this._outputColorSpace = Ye; let E = 0, C = 0, L = null, M = -1, S = null, P = new le, B = new le, k = null, X = new Zt(0), q = 0, G = e.width, nt = e.height, W = 1, dt = null, xt = null, Mt = new le(0, 0, G, nt), Ht = new le(0, 0, G, nt), jt = !1, ae = new as, ee = !1, Z = !1, et = new we, bt = new I, Pt = new le, Tt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 }, Kt = !1; function de() { return L === null ? W : 1 } let R = n; function tt(b, U) { return e.getContext(b, U) } try { let b = { alpha: !0, depth: s, stencil: r, antialias: a, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: u }; if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${"180"}`), e.addEventListener("webglcontextlost", ft, !1), e.addEventListener("webglcontextrestored", St, !1), e.addEventListener("webglcontextcreationerror", rt, !1), R === null) { let U = "webgl2"; if (R = tt(U, b), R === null) throw tt(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.") } } catch (b) { throw console.error("THREE.WebGLRenderer: " + b.message), b } let K, J, $, ht, it, ut, kt, zt, T, x, F, H, j, Y, Rt, lt, Et, At, st, _t, Ot, It, mt, Wt; function D() { K = new a0(R), K.init(), It = new Bg(R, K), J = new t0(R, K, t, It), $ = new Fg(R, K), J.reversedDepthBuffer && d && $.buffers.depth.setReversed(!0), ht = new h0(R), it = new Sg, ut = new Og(R, K, $, it, J, It, ht), kt = new n0(y), zt = new o0(y), T = new gf(R), mt = new Qm(R, T), x = new l0(R, T, ht, mt), F = new d0(R, x, T, ht), st = new u0(R, J, ut), lt = new e0(it), H = new Mg(y, kt, zt, K, J, mt, lt), j = new Hg(y, it), Y = new Tg, Rt = new Pg(K), At = new Km(y, kt, zt, $, F, f, l), Et = new Ug(y, F, J), Wt = new Gg(R, ht, J, $), _t = new jm(R, K, ht), Ot = new c0(R, K, ht), ht.programs = H.programs, y.capabilities = J, y.extensions = K, y.properties = it, y.renderLists = Y, y.shadowMap = Et, y.state = $, y.info = ht } D(); let at = new mc(y, R); this.xr = at, this.getContext = function () { return R }, this.getContextAttributes = function () { return R.getContextAttributes() }, this.forceContextLoss = function () { let b = K.get("WEBGL_lose_context"); b && b.loseContext() }, this.forceContextRestore = function () { let b = K.get("WEBGL_lose_context"); b && b.restoreContext() }, this.getPixelRatio = function () { return W }, this.setPixelRatio = function (b) { b !== void 0 && (W = b, this.setSize(G, nt, !1)) }, this.getSize = function (b) { return b.set(G, nt) }, this.setSize = function (b, U, z = !0) { if (at.isPresenting) { console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."); return } G = b, nt = U, e.width = Math.floor(b * W), e.height = Math.floor(U * W), z === !0 && (e.style.width = b + "px", e.style.height = U + "px"), this.setViewport(0, 0, b, U) }, this.getDrawingBufferSize = function (b) { return b.set(G * W, nt * W).floor() }, this.setDrawingBufferSize = function (b, U, z) { G = b, nt = U, W = z, e.width = Math.floor(b * z), e.height = Math.floor(U * z), this.setViewport(0, 0, b, U) }, this.getCurrentViewport = function (b) { return b.copy(P) }, this.getViewport = function (b) { return b.copy(Mt) }, this.setViewport = function (b, U, z, V) { b.isVector4 ? Mt.set(b.x, b.y, b.z, b.w) : Mt.set(b, U, z, V), $.viewport(P.copy(Mt).multiplyScalar(W).round()) }, this.getScissor = function (b) { return b.copy(Ht) }, this.setScissor = function (b, U, z, V) { b.isVector4 ? Ht.set(b.x, b.y, b.z, b.w) : Ht.set(b, U, z, V), $.scissor(B.copy(Ht).multiplyScalar(W).round()) }, this.getScissorTest = function () { return jt }, this.setScissorTest = function (b) { $.setScissorTest(jt = b) }, this.setOpaqueSort = function (b) { dt = b }, this.setTransparentSort = function (b) { xt = b }, this.getClearColor = function (b) { return b.copy(At.getClearColor()) }, this.setClearColor = function () { At.setClearColor(...arguments) }, this.getClearAlpha = function () { return At.getClearAlpha() }, this.setClearAlpha = function () { At.setClearAlpha(...arguments) }, this.clear = function (b = !0, U = !0, z = !0) { let V = 0; if (b) { let N = !1; if (L !== null) { let ot = L.texture.format; N = ot === $o || ot === Zo || ot === Yo } if (N) { let ot = L.texture.type, gt = ot === bn || ot === pi || ot === ms || ot === _s || ot === Xo || ot === qo, wt = At.getClearColor(), yt = At.getClearAlpha(), Ft = wt.r, Bt = wt.g, Dt = wt.b; gt ? (m[0] = Ft, m[1] = Bt, m[2] = Dt, m[3] = yt, R.clearBufferuiv(R.COLOR, 0, m)) : (_[0] = Ft, _[1] = Bt, _[2] = Dt, _[3] = yt, R.clearBufferiv(R.COLOR, 0, _)) } else V |= R.COLOR_BUFFER_BIT } U && (V |= R.DEPTH_BUFFER_BIT), z && (V |= R.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), R.clear(V) }, this.clearColor = function () { this.clear(!0, !1, !1) }, this.clearDepth = function () { this.clear(!1, !0, !1) }, this.clearStencil = function () { this.clear(!1, !1, !0) }, this.dispose = function () { e.removeEventListener("webglcontextlost", ft, !1), e.removeEventListener("webglcontextrestored", St, !1), e.removeEventListener("webglcontextcreationerror", rt, !1), At.dispose(), Y.dispose(), Rt.dispose(), it.dispose(), kt.dispose(), zt.dispose(), F.dispose(), mt.dispose(), Wt.dispose(), H.dispose(), at.dispose(), at.removeEventListener("sessionstart", Mn), at.removeEventListener("sessionend", Mc), mi.stop() }; function ft(b) { b.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), A = !0 } function St() { console.log("THREE.WebGLRenderer: Context Restored."), A = !1; let b = ht.autoReset, U = Et.enabled, z = Et.autoUpdate, V = Et.needsUpdate, N = Et.type; D(), ht.autoReset = b, Et.enabled = U, Et.autoUpdate = z, Et.needsUpdate = V, Et.type = N } function rt(b) { console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", b.statusMessage) } function Q(b) { let U = b.target; U.removeEventListener("dispose", Q), Ct(U) } function Ct(b) { Vt(b), it.remove(b) } function Vt(b) { let U = it.get(b).programs; U !== void 0 && (U.forEach(function (z) { H.releaseProgram(z) }), b.isShaderMaterial && H.releaseShaderCache(b)) } this.renderBufferDirect = function (b, U, z, V, N, ot) { U === null && (U = Tt); let gt = N.isMesh && N.matrixWorld.determinant() < 0, wt = Yu(b, U, z, V, N); $.setMaterial(V, gt); let yt = z.index, Ft = 1; if (V.wireframe === !0) { if (yt = x.getWireframeAttribute(z), yt === void 0) return; Ft = 2 } let Bt = z.drawRange, Dt = z.attributes.position, Qt = Bt.start * Ft, he = (Bt.start + Bt.count) * Ft; ot !== null && (Qt = Math.max(Qt, ot.start * Ft), he = Math.min(he, (ot.start + ot.count) * Ft)), yt !== null ? (Qt = Math.max(Qt, 0), he = Math.min(he, yt.count)) : Dt != null && (Qt = Math.max(Qt, 0), he = Math.min(he, Dt.count)); let Ee = he - Qt; if (Ee < 0 || Ee === 1 / 0) return; mt.setup(N, V, wt, z, yt); let pe, ue = _t; if (yt !== null && (pe = T.get(yt), ue = Ot, ue.setIndex(pe)), N.isMesh) V.wireframe === !0 ? ($.setLineWidth(V.wireframeLinewidth * de()), ue.setMode(R.LINES)) : ue.setMode(R.TRIANGLES); else if (N.isLine) { let Nt = V.linewidth; Nt === void 0 && (Nt = 1), $.setLineWidth(Nt * de()), N.isLineSegments ? ue.setMode(R.LINES) : N.isLineLoop ? ue.setMode(R.LINE_LOOP) : ue.setMode(R.LINE_STRIP) } else N.isPoints ? ue.setMode(R.POINTS) : N.isSprite && ue.setMode(R.TRIANGLES); if (N.isBatchedMesh) if (N._multiDrawInstances !== null) is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), ue.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances); else if (K.get("WEBGL_multi_draw")) ue.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount); else { let Nt = N._multiDrawStarts, ve = N._multiDrawCounts, ie = N._multiDrawCount, tn = yt ? T.get(yt).bytesPerElement : 1, ki = it.get(V).currentProgram.getUniforms(); for (let en = 0; en < ie; en++)ki.setValue(R, "_gl_DrawID", en), ue.render(Nt[en] / tn, ve[en]) } else if (N.isInstancedMesh) ue.renderInstances(Qt, Ee, N.count); else if (z.isInstancedBufferGeometry) { let Nt = z._maxInstanceCount !== void 0 ? z._maxInstanceCount : 1 / 0, ve = Math.min(z.instanceCount, Nt); ue.renderInstances(Qt, Ee, ve) } else ue.render(Qt, Ee) }; function fe(b, U, z) { b.transparent === !0 && b.side === ke && b.forceSinglePass === !1 ? (b.side = Ze, b.needsUpdate = !0, Ar(b, U, z), b.side = kn, b.needsUpdate = !0, Ar(b, U, z), b.side = ke) : Ar(b, U, z) } this.compile = function (b, U, z = null) { z === null && (z = b), p = Rt.get(z), p.init(U), v.push(p), z.traverseVisible(function (N) { N.isLight && N.layers.test(U.layers) && (p.pushLight(N), N.castShadow && p.pushShadow(N)) }), b !== z && b.traverseVisible(function (N) { N.isLight && N.layers.test(U.layers) && (p.pushLight(N), N.castShadow && p.pushShadow(N)) }), p.setupLights(); let V = new Set; return b.traverse(function (N) { if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite)) return; let ot = N.material; if (ot) if (Array.isArray(ot)) for (let gt = 0; gt < ot.length; gt++) { let wt = ot[gt]; fe(wt, z, N), V.add(wt) } else fe(ot, z, N), V.add(ot) }), p = v.pop(), V }, this.compileAsync = function (b, U, z = null) { let V = this.compile(b, U, z); return new Promise(N => { function ot() { if (V.forEach(function (gt) { it.get(gt).currentProgram.isReady() && V.delete(gt) }), V.size === 0) { N(b); return } setTimeout(ot, 10) } K.get("KHR_parallel_shader_compile") !== null ? ot() : setTimeout(ot, 10) }) }; let re = null; function In(b) { re && re(b) } function Mn() { mi.stop() } function Mc() { mi.start() } let mi = new bu; mi.setAnimationLoop(In), typeof self < "u" && mi.setContext(self), this.setAnimationLoop = function (b) { re = b, at.setAnimationLoop(b), b === null ? mi.stop() : mi.start() }, at.addEventListener("sessionstart", Mn), at.addEventListener("sessionend", Mc), this.render = function (b, U) { if (U !== void 0 && U.isCamera !== !0) { console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera."); return } if (A === !0) return; if (b.matrixWorldAutoUpdate === !0 && b.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), at.enabled === !0 && at.isPresenting === !0 && (at.cameraAutoUpdate === !0 && at.updateCamera(U), U = at.getCamera()), b.isScene === !0 && b.onBeforeRender(y, b, U, L), p = Rt.get(b, v.length), p.init(U), v.push(p), et.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), ae.setFromProjectionMatrix(et, _n, U.reversedDepth), Z = this.localClippingEnabled, ee = lt.init(this.clippingPlanes, Z), g = Y.get(b, w.length), g.init(), w.push(g), at.enabled === !0 && at.isPresenting === !0) { let ot = y.xr.getDepthSensingMesh(); ot !== null && Ga(ot, U, -1 / 0, y.sortObjects) } Ga(b, U, 0, y.sortObjects), g.finish(), y.sortObjects === !0 && g.sort(dt, xt), Kt = at.enabled === !1 || at.isPresenting === !1 || at.hasDepthSensing() === !1, Kt && At.addToRenderList(g, b), this.info.render.frame++, ee === !0 && lt.beginShadows(); let z = p.state.shadowsArray; Et.render(z, b, U), ee === !0 && lt.endShadows(), this.info.autoReset === !0 && this.info.reset(); let V = g.opaque, N = g.transmissive; if (p.setupLights(), U.isArrayCamera) { let ot = U.cameras; if (N.length > 0) for (let gt = 0, wt = ot.length; gt < wt; gt++) { let yt = ot[gt]; wc(V, N, b, yt) } Kt && At.render(b); for (let gt = 0, wt = ot.length; gt < wt; gt++) { let yt = ot[gt]; Sc(g, b, yt, yt.viewport) } } else N.length > 0 && wc(V, N, b, U), Kt && At.render(b), Sc(g, b, U); L !== null && C === 0 && (ut.updateMultisampleRenderTarget(L), ut.updateRenderTargetMipmap(L)), b.isScene === !0 && b.onAfterRender(y, b, U), mt.resetDefaultState(), M = -1, S = null, v.pop(), v.length > 0 ? (p = v[v.length - 1], ee === !0 && lt.setGlobalState(y.clippingPlanes, p.state.camera)) : p = null, w.pop(), w.length > 0 ? g = w[w.length - 1] : g = null }; function Ga(b, U, z, V) { if (b.visible === !1) return; if (b.layers.test(U.layers)) { if (b.isGroup) z = b.renderOrder; else if (b.isLOD) b.autoUpdate === !0 && b.update(U); else if (b.isLight) p.pushLight(b), b.castShadow && p.pushShadow(b); else if (b.isSprite) { if (!b.frustumCulled || ae.intersectsSprite(b)) { V && Pt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(et); let gt = F.update(b), wt = b.material; wt.visible && g.push(b, gt, wt, z, Pt.z, null) } } else if ((b.isMesh || b.isLine || b.isPoints) && (!b.frustumCulled || ae.intersectsObject(b))) { let gt = F.update(b), wt = b.material; if (V && (b.boundingSphere !== void 0 ? (b.boundingSphere === null && b.computeBoundingSphere(), Pt.copy(b.boundingSphere.center)) : (gt.boundingSphere === null && gt.computeBoundingSphere(), Pt.copy(gt.boundingSphere.center)), Pt.applyMatrix4(b.matrixWorld).applyMatrix4(et)), Array.isArray(wt)) { let yt = gt.groups; for (let Ft = 0, Bt = yt.length; Ft < Bt; Ft++) { let Dt = yt[Ft], Qt = wt[Dt.materialIndex]; Qt && Qt.visible && g.push(b, gt, Qt, z, Pt.z, Dt) } } else wt.visible && g.push(b, gt, wt, z, Pt.z, null) } } let ot = b.children; for (let gt = 0, wt = ot.length; gt < wt; gt++)Ga(ot[gt], U, z, V) } function Sc(b, U, z, V) { let N = b.opaque, ot = b.transmissive, gt = b.transparent; p.setupLightsView(z), ee === !0 && lt.setGlobalState(y.clippingPlanes, z), V && $.viewport(P.copy(V)), N.length > 0 && Er(N, U, z), ot.length > 0 && Er(ot, U, z), gt.length > 0 && Er(gt, U, z), $.buffers.depth.setTest(!0), $.buffers.depth.setMask(!0), $.buffers.color.setMask(!0), $.setPolygonOffset(!1) } function wc(b, U, z, V) { if ((z.isScene === !0 ? z.overrideMaterial : null) !== null) return; p.state.transmissionRenderTarget[V.id] === void 0 && (p.state.transmissionRenderTarget[V.id] = new wn(1, 1, { generateMipmaps: !0, type: K.has("EXT_color_buffer_half_float") || K.has("EXT_color_buffer_float") ? gs : bn, minFilter: fi, samples: 4, stencilBuffer: r, resolveDepthBuffer: !1, resolveStencilBuffer: !1, colorSpace: ne.workingColorSpace })); let ot = p.state.transmissionRenderTarget[V.id], gt = V.viewport || P; ot.setSize(gt.z * y.transmissionResolutionScale, gt.w * y.transmissionResolutionScale); let wt = y.getRenderTarget(), yt = y.getActiveCubeFace(), Ft = y.getActiveMipmapLevel(); y.setRenderTarget(ot), y.getClearColor(X), q = y.getClearAlpha(), q < 1 && y.setClearColor(16777215, .5), y.clear(), Kt && At.render(z); let Bt = y.toneMapping; y.toneMapping = Zn; let Dt = V.viewport; if (V.viewport !== void 0 && (V.viewport = void 0), p.setupLightsView(V), ee === !0 && lt.setGlobalState(y.clippingPlanes, V), Er(b, z, V), ut.updateMultisampleRenderTarget(ot), ut.updateRenderTargetMipmap(ot), K.has("WEBGL_multisampled_render_to_texture") === !1) { let Qt = !1; for (let he = 0, Ee = U.length; he < Ee; he++) { let pe = U[he], ue = pe.object, Nt = pe.geometry, ve = pe.material, ie = pe.group; if (ve.side === ke && ue.layers.test(V.layers)) { let tn = ve.side; ve.side = Ze, ve.needsUpdate = !0, Tc(ue, z, V, Nt, ve, ie), ve.side = tn, ve.needsUpdate = !0, Qt = !0 } } Qt === !0 && (ut.updateMultisampleRenderTarget(ot), ut.updateRenderTargetMipmap(ot)) } y.setRenderTarget(wt, yt, Ft), y.setClearColor(X, q), Dt !== void 0 && (V.viewport = Dt), y.toneMapping = Bt } function Er(b, U, z) { let V = U.isScene === !0 ? U.overrideMaterial : null; for (let N = 0, ot = b.length; N < ot; N++) { let gt = b[N], wt = gt.object, yt = gt.geometry, Ft = gt.group, Bt = gt.material; Bt.allowOverride === !0 && V !== null && (Bt = V), wt.layers.test(z.layers) && Tc(wt, U, z, yt, Bt, Ft) } } function Tc(b, U, z, V, N, ot) { b.onBeforeRender(y, U, z, V, N, ot), b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse, b.matrixWorld), b.normalMatrix.getNormalMatrix(b.modelViewMatrix), N.onBeforeRender(y, U, z, V, b, ot), N.transparent === !0 && N.side === ke && N.forceSinglePass === !1 ? (N.side = Ze, N.needsUpdate = !0, y.renderBufferDirect(z, U, V, N, b, ot), N.side = kn, N.needsUpdate = !0, y.renderBufferDirect(z, U, V, N, b, ot), N.side = ke) : y.renderBufferDirect(z, U, V, N, b, ot), b.onAfterRender(y, U, z, V, N, ot) } function Ar(b, U, z) { U.isScene !== !0 && (U = Tt); let V = it.get(b), N = p.state.lights, ot = p.state.shadowsArray, gt = N.state.version, wt = H.getParameters(b, N.state, ot, U, z), yt = H.getProgramCacheKey(wt), Ft = V.programs; V.environment = b.isMeshStandardMaterial ? U.environment : null, V.fog = U.fog, V.envMap = (b.isMeshStandardMaterial ? zt : kt).get(b.envMap || V.environment), V.envMapRotation = V.environment !== null && b.envMap === null ? U.environmentRotation : b.envMapRotation, Ft === void 0 && (b.addEventListener("dispose", Q), Ft = new Map, V.programs = Ft); let Bt = Ft.get(yt); if (Bt !== void 0) { if (V.currentProgram === Bt && V.lightsStateVersion === gt) return Ac(b, wt), Bt } else wt.uniforms = H.getUniforms(b), b.onBeforeCompile(wt, y), Bt = H.acquireProgram(wt, yt), Ft.set(yt, Bt), V.uniforms = wt.uniforms; let Dt = V.uniforms; return (!b.isShaderMaterial && !b.isRawShaderMaterial || b.clipping === !0) && (Dt.clippingPlanes = lt.uniform), Ac(b, wt), V.needsLights = $u(b), V.lightsStateVersion = gt, V.needsLights && (Dt.ambientLightColor.value = N.state.ambient, Dt.lightProbe.value = N.state.probe, Dt.directionalLights.value = N.state.directional, Dt.directionalLightShadows.value = N.state.directionalShadow, Dt.spotLights.value = N.state.spot, Dt.spotLightShadows.value = N.state.spotShadow, Dt.rectAreaLights.value = N.state.rectArea, Dt.ltc_1.value = N.state.rectAreaLTC1, Dt.ltc_2.value = N.state.rectAreaLTC2, Dt.pointLights.value = N.state.point, Dt.pointLightShadows.value = N.state.pointShadow, Dt.hemisphereLights.value = N.state.hemi, Dt.directionalShadowMap.value = N.state.directionalShadowMap, Dt.directionalShadowMatrix.value = N.state.directionalShadowMatrix, Dt.spotShadowMap.value = N.state.spotShadowMap, Dt.spotLightMatrix.value = N.state.spotLightMatrix, Dt.spotLightMap.value = N.state.spotLightMap, Dt.pointShadowMap.value = N.state.pointShadowMap, Dt.pointShadowMatrix.value = N.state.pointShadowMatrix), V.currentProgram = Bt, V.uniformsList = null, Bt } function Ec(b) { if (b.uniformsList === null) { let U = b.currentProgram.getUniforms(); b.uniformsList = Ms.seqWithValue(U.seq, b.uniforms) } return b.uniformsList } function Ac(b, U) { let z = it.get(b); z.outputColorSpace = U.outputColorSpace, z.batching = U.batching, z.batchingColor = U.batchingColor, z.instancing = U.instancing, z.instancingColor = U.instancingColor, z.instancingMorph = U.instancingMorph, z.skinning = U.skinning, z.morphTargets = U.morphTargets, z.morphNormals = U.morphNormals, z.morphColors = U.morphColors, z.morphTargetsCount = U.morphTargetsCount, z.numClippingPlanes = U.numClippingPlanes, z.numIntersection = U.numClipIntersection, z.vertexAlphas = U.vertexAlphas, z.vertexTangents = U.vertexTangents, z.toneMapping = U.toneMapping } function Yu(b, U, z, V, N) { U.isScene !== !0 && (U = Tt), ut.resetTextureUnits(); let ot = U.fog, gt = V.isMeshStandardMaterial ? U.environment : null, wt = L === null ? y.outputColorSpace : L.isXRRenderTarget === !0 ? L.texture.colorSpace : Ti, yt = (V.isMeshStandardMaterial ? zt : kt).get(V.envMap || gt), Ft = V.vertexColors === !0 && !!z.attributes.color && z.attributes.color.itemSize === 4, Bt = !!z.attributes.tangent && (!!V.normalMap || V.anisotropy > 0), Dt = !!z.morphAttributes.position, Qt = !!z.morphAttributes.normal, he = !!z.morphAttributes.color, Ee = Zn; V.toneMapped && (L === null || L.isXRRenderTarget === !0) && (Ee = y.toneMapping); let pe = z.morphAttributes.position || z.morphAttributes.normal || z.morphAttributes.color, ue = pe !== void 0 ? pe.length : 0, Nt = it.get(V), ve = p.state.lights; if (ee === !0 && (Z === !0 || b !== S)) { let qe = b === S && V.id === M; lt.setState(V, b, qe) } let ie = !1; V.version === Nt.__version ? (Nt.needsLights && Nt.lightsStateVersion !== ve.state.version || Nt.outputColorSpace !== wt || N.isBatchedMesh && Nt.batching === !1 || !N.isBatchedMesh && Nt.batching === !0 || N.isBatchedMesh && Nt.batchingColor === !0 && N.colorTexture === null || N.isBatchedMesh && Nt.batchingColor === !1 && N.colorTexture !== null || N.isInstancedMesh && Nt.instancing === !1 || !N.isInstancedMesh && Nt.instancing === !0 || N.isSkinnedMesh && Nt.skinning === !1 || !N.isSkinnedMesh && Nt.skinning === !0 || N.isInstancedMesh && Nt.instancingColor === !0 && N.instanceColor === null || N.isInstancedMesh && Nt.instancingColor === !1 && N.instanceColor !== null || N.isInstancedMesh && Nt.instancingMorph === !0 && N.morphTexture === null || N.isInstancedMesh && Nt.instancingMorph === !1 && N.morphTexture !== null || Nt.envMap !== yt || V.fog === !0 && Nt.fog !== ot || Nt.numClippingPlanes !== void 0 && (Nt.numClippingPlanes !== lt.numPlanes || Nt.numIntersection !== lt.numIntersection) || Nt.vertexAlphas !== Ft || Nt.vertexTangents !== Bt || Nt.morphTargets !== Dt || Nt.morphNormals !== Qt || Nt.morphColors !== he || Nt.toneMapping !== Ee || Nt.morphTargetsCount !== ue) && (ie = !0) : (ie = !0, Nt.__version = V.version); let tn = Nt.currentProgram; ie === !0 && (tn = Ar(V, U, N)); let ki = !1, en = !1, Cs = !1, be = tn.getUniforms(), ln = Nt.uniforms; if ($.useProgram(tn.program) && (ki = !0, en = !0, Cs = !0), V.id !== M && (M = V.id, en = !0), ki || S !== b) { $.buffers.depth.getReversed() && b.reversedDepth !== !0 && (b._reversedDepth = !0, b.updateProjectionMatrix()), be.setValue(R, "projectionMatrix", b.projectionMatrix), be.setValue(R, "viewMatrix", b.matrixWorldInverse); let Ke = be.map.cameraPosition; Ke !== void 0 && Ke.setValue(R, bt.setFromMatrixPosition(b.matrixWorld)), J.logarithmicDepthBuffer && be.setValue(R, "logDepthBufFC", 2 / (Math.log(b.far + 1) / Math.LN2)), (V.isMeshPhongMaterial || V.isMeshToonMaterial || V.isMeshLambertMaterial || V.isMeshBasicMaterial || V.isMeshStandardMaterial || V.isShaderMaterial) && be.setValue(R, "isOrthographic", b.isOrthographicCamera === !0), S !== b && (S = b, en = !0, Cs = !0) } if (N.isSkinnedMesh) { be.setOptional(R, N, "bindMatrix"), be.setOptional(R, N, "bindMatrixInverse"); let qe = N.skeleton; qe && (qe.boneTexture === null && qe.computeBoneTexture(), be.setValue(R, "boneTexture", qe.boneTexture, ut)) } N.isBatchedMesh && (be.setOptional(R, N, "batchingTexture"), be.setValue(R, "batchingTexture", N._matricesTexture, ut), be.setOptional(R, N, "batchingIdTexture"), be.setValue(R, "batchingIdTexture", N._indirectTexture, ut), be.setOptional(R, N, "batchingColorTexture"), N._colorsTexture !== null && be.setValue(R, "batchingColorTexture", N._colorsTexture, ut)); let cn = z.morphAttributes; if ((cn.position !== void 0 || cn.normal !== void 0 || cn.color !== void 0) && st.update(N, z, tn), (en || Nt.receiveShadow !== N.receiveShadow) && (Nt.receiveShadow = N.receiveShadow, be.setValue(R, "receiveShadow", N.receiveShadow)), V.isMeshGouraudMaterial && V.envMap !== null && (ln.envMap.value = yt, ln.flipEnvMap.value = yt.isCubeTexture && yt.isRenderTargetTexture === !1 ? -1 : 1), V.isMeshStandardMaterial && V.envMap === null && U.environment !== null && (ln.envMapIntensity.value = U.environmentIntensity), en && (be.setValue(R, "toneMappingExposure", y.toneMappingExposure), Nt.needsLights && Zu(ln, Cs), ot && V.fog === !0 && j.refreshFogUniforms(ln, ot), j.refreshMaterialUniforms(ln, V, W, nt, p.state.transmissionRenderTarget[b.id]), Ms.upload(R, Ec(Nt), ln, ut)), V.isShaderMaterial && V.uniformsNeedUpdate === !0 && (Ms.upload(R, Ec(Nt), ln, ut), V.uniformsNeedUpdate = !1), V.isSpriteMaterial && be.setValue(R, "center", N.center), be.setValue(R, "modelViewMatrix", N.modelViewMatrix), be.setValue(R, "normalMatrix", N.normalMatrix), be.setValue(R, "modelMatrix", N.matrixWorld), V.isShaderMaterial || V.isRawShaderMaterial) { let qe = V.uniformsGroups; for (let Ke = 0, Wa = qe.length; Ke < Wa; Ke++) { let gi = qe[Ke]; Wt.update(gi, tn), Wt.bind(gi, tn) } } return tn } function Zu(b, U) { b.ambientLightColor.needsUpdate = U, b.lightProbe.needsUpdate = U, b.directionalLights.needsUpdate = U, b.directionalLightShadows.needsUpdate = U, b.pointLights.needsUpdate = U, b.pointLightShadows.needsUpdate = U, b.spotLights.needsUpdate = U, b.spotLightShadows.needsUpdate = U, b.rectAreaLights.needsUpdate = U, b.hemisphereLights.needsUpdate = U } function $u(b) { return b.isMeshLambertMaterial || b.isMeshToonMaterial || b.isMeshPhongMaterial || b.isMeshStandardMaterial || b.isShadowMaterial || b.isShaderMaterial && b.lights === !0 } this.getActiveCubeFace = function () { return E }, this.getActiveMipmapLevel = function () { return C }, this.getRenderTarget = function () { return L }, this.setRenderTargetTextures = function (b, U, z) { let V = it.get(b); V.__autoAllocateDepthBuffer = b.resolveDepthBuffer === !1, V.__autoAllocateDepthBuffer === !1 && (V.__useRenderToTexture = !1), it.get(b.texture).__webglTexture = U, it.get(b.depthTexture).__webglTexture = V.__autoAllocateDepthBuffer ? void 0 : z, V.__hasExternalTextures = !0 }, this.setRenderTargetFramebuffer = function (b, U) { let z = it.get(b); z.__webglFramebuffer = U, z.__useDefaultFramebuffer = U === void 0 }; let Ju = R.createFramebuffer(); this.setRenderTarget = function (b, U = 0, z = 0) { L = b, E = U, C = z; let V = !0, N = null, ot = !1, gt = !1; if (b) { let yt = it.get(b); if (yt.__useDefaultFramebuffer !== void 0) $.bindFramebuffer(R.FRAMEBUFFER, null), V = !1; else if (yt.__webglFramebuffer === void 0) ut.setupRenderTarget(b); else if (yt.__hasExternalTextures) ut.rebindTextures(b, it.get(b.texture).__webglTexture, it.get(b.depthTexture).__webglTexture); else if (b.depthBuffer) { let Dt = b.depthTexture; if (yt.__boundDepthTexture !== Dt) { if (Dt !== null && it.has(Dt) && (b.width !== Dt.image.width || b.height !== Dt.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size."); ut.setupDepthRenderbuffer(b) } } let Ft = b.texture; (Ft.isData3DTexture || Ft.isDataArrayTexture || Ft.isCompressedArrayTexture) && (gt = !0); let Bt = it.get(b).__webglFramebuffer; b.isWebGLCubeRenderTarget ? (Array.isArray(Bt[U]) ? N = Bt[U][z] : N = Bt[U], ot = !0) : b.samples > 0 && ut.useMultisampledRTT(b) === !1 ? N = it.get(b).__webglMultisampledFramebuffer : Array.isArray(Bt) ? N = Bt[z] : N = Bt, P.copy(b.viewport), B.copy(b.scissor), k = b.scissorTest } else P.copy(Mt).multiplyScalar(W).floor(), B.copy(Ht).multiplyScalar(W).floor(), k = jt; if (z !== 0 && (N = Ju), $.bindFramebuffer(R.FRAMEBUFFER, N) && V && $.drawBuffers(b, N), $.viewport(P), $.scissor(B), $.setScissorTest(k), ot) { let yt = it.get(b.texture); R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_CUBE_MAP_POSITIVE_X + U, yt.__webglTexture, z) } else if (gt) { let yt = U; for (let Ft = 0; Ft < b.textures.length; Ft++) { let Bt = it.get(b.textures[Ft]); R.framebufferTextureLayer(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0 + Ft, Bt.__webglTexture, z, yt) } } else if (b !== null && z !== 0) { let yt = it.get(b.texture); R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, yt.__webglTexture, z) } M = -1 }, this.readRenderTargetPixels = function (b, U, z, V, N, ot, gt, wt = 0) { if (!(b && b.isWebGLRenderTarget)) { console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget."); return } let yt = it.get(b).__webglFramebuffer; if (b.isWebGLCubeRenderTarget && gt !== void 0 && (yt = yt[gt]), yt) { $.bindFramebuffer(R.FRAMEBUFFER, yt); try { let Ft = b.textures[wt], Bt = Ft.format, Dt = Ft.type; if (!J.textureFormatReadable(Bt)) { console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format."); return } if (!J.textureTypeReadable(Dt)) { console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type."); return } U >= 0 && U <= b.width - V && z >= 0 && z <= b.height - N && (b.textures.length > 1 && R.readBuffer(R.COLOR_ATTACHMENT0 + wt), R.readPixels(U, z, V, N, It.convert(Bt), It.convert(Dt), ot)) } finally { let Ft = L !== null ? it.get(L).__webglFramebuffer : null; $.bindFramebuffer(R.FRAMEBUFFER, Ft) } } }, this.readRenderTargetPixelsAsync = async function (b, U, z, V, N, ot, gt, wt = 0) { if (!(b && b.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget."); let yt = it.get(b).__webglFramebuffer; if (b.isWebGLCubeRenderTarget && gt !== void 0 && (yt = yt[gt]), yt) if (U >= 0 && U <= b.width - V && z >= 0 && z <= b.height - N) { $.bindFramebuffer(R.FRAMEBUFFER, yt); let Ft = b.textures[wt], Bt = Ft.format, Dt = Ft.type; if (!J.textureFormatReadable(Bt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format."); if (!J.textureTypeReadable(Dt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type."); let Qt = R.createBuffer(); R.bindBuffer(R.PIXEL_PACK_BUFFER, Qt), R.bufferData(R.PIXEL_PACK_BUFFER, ot.byteLength, R.STREAM_READ), b.textures.length > 1 && R.readBuffer(R.COLOR_ATTACHMENT0 + wt), R.readPixels(U, z, V, N, It.convert(Bt), It.convert(Dt), 0); let he = L !== null ? it.get(L).__webglFramebuffer : null; $.bindFramebuffer(R.FRAMEBUFFER, he); let Ee = R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE, 0); return R.flush(), await Wh(R, Ee, 4), R.bindBuffer(R.PIXEL_PACK_BUFFER, Qt), R.getBufferSubData(R.PIXEL_PACK_BUFFER, 0, ot), R.deleteBuffer(Qt), R.deleteSync(Ee), ot } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.") }, this.copyFramebufferToTexture = function (b, U = null, z = 0) { let V = Math.pow(2, -z), N = Math.floor(b.image.width * V), ot = Math.floor(b.image.height * V), gt = U !== null ? U.x : 0, wt = U !== null ? U.y : 0; ut.setTexture2D(b, 0), R.copyTexSubImage2D(R.TEXTURE_2D, z, 0, 0, gt, wt, N, ot), $.unbindTexture() }; let Ku = R.createFramebuffer(), Qu = R.createFramebuffer(); this.copyTextureToTexture = function (b, U, z = null, V = null, N = 0, ot = null) { ot === null && (N !== 0 ? (is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), ot = N, N = 0) : ot = 0); let gt, wt, yt, Ft, Bt, Dt, Qt, he, Ee, pe = b.isCompressedTexture ? b.mipmaps[ot] : b.image; if (z !== null) gt = z.max.x - z.min.x, wt = z.max.y - z.min.y, yt = z.isBox3 ? z.max.z - z.min.z : 1, Ft = z.min.x, Bt = z.min.y, Dt = z.isBox3 ? z.min.z : 0; else { let cn = Math.pow(2, -N); gt = Math.floor(pe.width * cn), wt = Math.floor(pe.height * cn), b.isDataArrayTexture ? yt = pe.depth : b.isData3DTexture ? yt = Math.floor(pe.depth * cn) : yt = 1, Ft = 0, Bt = 0, Dt = 0 } V !== null ? (Qt = V.x, he = V.y, Ee = V.z) : (Qt = 0, he = 0, Ee = 0); let ue = It.convert(U.format), Nt = It.convert(U.type), ve; U.isData3DTexture ? (ut.setTexture3D(U, 0), ve = R.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (ut.setTexture2DArray(U, 0), ve = R.TEXTURE_2D_ARRAY) : (ut.setTexture2D(U, 0), ve = R.TEXTURE_2D), R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL, U.flipY), R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), R.pixelStorei(R.UNPACK_ALIGNMENT, U.unpackAlignment); let ie = R.getParameter(R.UNPACK_ROW_LENGTH), tn = R.getParameter(R.UNPACK_IMAGE_HEIGHT), ki = R.getParameter(R.UNPACK_SKIP_PIXELS), en = R.getParameter(R.UNPACK_SKIP_ROWS), Cs = R.getParameter(R.UNPACK_SKIP_IMAGES); R.pixelStorei(R.UNPACK_ROW_LENGTH, pe.width), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, pe.height), R.pixelStorei(R.UNPACK_SKIP_PIXELS, Ft), R.pixelStorei(R.UNPACK_SKIP_ROWS, Bt), R.pixelStorei(R.UNPACK_SKIP_IMAGES, Dt); let be = b.isDataArrayTexture || b.isData3DTexture, ln = U.isDataArrayTexture || U.isData3DTexture; if (b.isDepthTexture) { let cn = it.get(b), qe = it.get(U), Ke = it.get(cn.__renderTarget), Wa = it.get(qe.__renderTarget); $.bindFramebuffer(R.READ_FRAMEBUFFER, Ke.__webglFramebuffer), $.bindFramebuffer(R.DRAW_FRAMEBUFFER, Wa.__webglFramebuffer); for (let gi = 0; gi < yt; gi++)be && (R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, it.get(b).__webglTexture, N, Dt + gi), R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, it.get(U).__webglTexture, ot, Ee + gi)), R.blitFramebuffer(Ft, Bt, gt, wt, Qt, he, gt, wt, R.DEPTH_BUFFER_BIT, R.NEAREST); $.bindFramebuffer(R.READ_FRAMEBUFFER, null), $.bindFramebuffer(R.DRAW_FRAMEBUFFER, null) } else if (N !== 0 || b.isRenderTargetTexture || it.has(b)) { let cn = it.get(b), qe = it.get(U); $.bindFramebuffer(R.READ_FRAMEBUFFER, Ku), $.bindFramebuffer(R.DRAW_FRAMEBUFFER, Qu); for (let Ke = 0; Ke < yt; Ke++)be ? R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, cn.__webglTexture, N, Dt + Ke) : R.framebufferTexture2D(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, cn.__webglTexture, N), ln ? R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, qe.__webglTexture, ot, Ee + Ke) : R.framebufferTexture2D(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_2D, qe.__webglTexture, ot), N !== 0 ? R.blitFramebuffer(Ft, Bt, gt, wt, Qt, he, gt, wt, R.COLOR_BUFFER_BIT, R.NEAREST) : ln ? R.copyTexSubImage3D(ve, ot, Qt, he, Ee + Ke, Ft, Bt, gt, wt) : R.copyTexSubImage2D(ve, ot, Qt, he, Ft, Bt, gt, wt); $.bindFramebuffer(R.READ_FRAMEBUFFER, null), $.bindFramebuffer(R.DRAW_FRAMEBUFFER, null) } else ln ? b.isDataTexture || b.isData3DTexture ? R.texSubImage3D(ve, ot, Qt, he, Ee, gt, wt, yt, ue, Nt, pe.data) : U.isCompressedArrayTexture ? R.compressedTexSubImage3D(ve, ot, Qt, he, Ee, gt, wt, yt, ue, pe.data) : R.texSubImage3D(ve, ot, Qt, he, Ee, gt, wt, yt, ue, Nt, pe) : b.isDataTexture ? R.texSubImage2D(R.TEXTURE_2D, ot, Qt, he, gt, wt, ue, Nt, pe.data) : b.isCompressedTexture ? R.compressedTexSubImage2D(R.TEXTURE_2D, ot, Qt, he, pe.width, pe.height, ue, pe.data) : R.texSubImage2D(R.TEXTURE_2D, ot, Qt, he, gt, wt, ue, Nt, pe); R.pixelStorei(R.UNPACK_ROW_LENGTH, ie), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, tn), R.pixelStorei(R.UNPACK_SKIP_PIXELS, ki), R.pixelStorei(R.UNPACK_SKIP_ROWS, en), R.pixelStorei(R.UNPACK_SKIP_IMAGES, Cs), ot === 0 && U.generateMipmaps && R.generateMipmap(ve), $.unbindTexture() }, this.initRenderTarget = function (b) { it.get(b).__webglFramebuffer === void 0 && ut.setupRenderTarget(b) }, this.initTexture = function (b) { b.isCubeTexture ? ut.setTextureCube(b, 0) : b.isData3DTexture ? ut.setTexture3D(b, 0) : b.isDataArrayTexture || b.isCompressedArrayTexture ? ut.setTexture2DArray(b, 0) : ut.setTexture2D(b, 0), $.unbindTexture() }, this.resetState = function () { E = 0, C = 0, L = null, $.reset(), mt.reset() }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })) } get coordinateSystem() { return _n } get outputColorSpace() { return this._outputColorSpace } set outputColorSpace(t) { this._outputColorSpace = t; let e = this.getContext(); e.drawingBufferColorSpace = ne._getDrawingBufferColorSpace(t), e.unpackColorSpace = ne._getUnpackColorSpace() } }; function Au(i, t = !1) { let e = i[0].index !== null, n = new Set(Object.keys(i[0].attributes)), s = new Set(Object.keys(i[0].morphAttributes)), r = {}, o = {}, a = i[0].morphTargetsRelative, l = new Le, c = 0; for (let h = 0; h < i.length; ++h) { let u = i[h], d = 0; if (e !== (u.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null; for (let f in u.attributes) { if (!n.has(f)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + '. All geometries must have compatible attributes; make sure "' + f + '" attribute exists among all geometries, or in none of them.'), null; r[f] === void 0 && (r[f] = []), r[f].push(u.attributes[f]), d++ } if (d !== n.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". Make sure all geometries have the same number of attributes."), null; if (a !== u.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". .morphTargetsRelative must be consistent throughout all geometries."), null; for (let f in u.morphAttributes) { if (!s.has(f)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ".  .morphAttributes must be consistent throughout all geometries."), null; o[f] === void 0 && (o[f] = []), o[f].push(u.morphAttributes[f]) } if (t) { let f; if (e) f = u.index.count; else if (u.attributes.position !== void 0) f = u.attributes.position.count; else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". The geometry must have either an index or a position attribute"), null; l.addGroup(c, f, h), c += f } } if (e) { let h = 0, u = []; for (let d = 0; d < i.length; ++d) { let f = i[d].index; for (let m = 0; m < f.count; ++m)u.push(f.getX(m) + h); h += i[d].attributes.position.count } l.setIndex(u) } for (let h in r) { let u = Eu(r[h]); if (!u) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " attribute."), null; l.setAttribute(h, u) } for (let h in o) { let u = o[h][0].length; if (u === 0) break; l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[h] = []; for (let d = 0; d < u; ++d) { let f = []; for (let _ = 0; _ < o[h].length; ++_)f.push(o[h][_][d]); let m = Eu(f); if (!m) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " morphAttribute."), null; l.morphAttributes[h].push(m) } } return l } function Eu(i) { let t, e, n, s = -1, r = 0; for (let c = 0; c < i.length; ++c) { let h = i[c]; if (t === void 0 && (t = h.array.constructor), t !== h.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null; if (e === void 0 && (e = h.itemSize), e !== h.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null; if (n === void 0 && (n = h.normalized), n !== h.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null; if (s === -1 && (s = h.gpuType), s !== h.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null; r += h.count * e } let o = new t(r), a = new Ae(o, e, n), l = 0; for (let c = 0; c < i.length; ++c) { let h = i[c]; if (h.isInterleavedBufferAttribute) { let u = l / e; for (let d = 0, f = h.count; d < f; d++)for (let m = 0; m < e; m++) { let _ = h.getComponent(d, m); a.setComponent(d + u, m, _) } } else o.set(h.array, l); l += h.count * e } return s !== void 0 && (a.gpuType = s), a } function Cu(i, t = Math.PI / 3) { let e = Math.cos(t), n = (1 + 1e-10) * 100, s = [new I, new I, new I], r = new I, o = new I, a = new I, l = new I; function c(_) { let g = ~~(_.x * n), p = ~~(_.y * n), w = ~~(_.z * n); return `${g},${p},${w}` } let h = i.index ? i.toNonIndexed() : i, u = h.attributes.position, d = {}; for (let _ = 0, g = u.count / 3; _ < g; _++) { let p = 3 * _, w = s[0].fromBufferAttribute(u, p + 0), v = s[1].fromBufferAttribute(u, p + 1), y = s[2].fromBufferAttribute(u, p + 2); r.subVectors(y, v), o.subVectors(w, v); let A = new I().crossVectors(r, o).normalize(); for (let E = 0; E < 3; E++) { let C = s[E], L = c(C); L in d || (d[L] = []), d[L].push(A) } } let f = new Float32Array(u.count * 3), m = new Ae(f, 3, !1); for (let _ = 0, g = u.count / 3; _ < g; _++) { let p = 3 * _, w = s[0].fromBufferAttribute(u, p + 0), v = s[1].fromBufferAttribute(u, p + 1), y = s[2].fromBufferAttribute(u, p + 2); r.subVectors(y, v), o.subVectors(w, v), a.crossVectors(r, o).normalize(); for (let A = 0; A < 3; A++) { let E = s[A], C = c(E), L = d[C]; l.set(0, 0, 0); for (let M = 0, S = L.length; M < S; M++) { let P = L[M]; a.dot(P) > e && l.add(P) } l.normalize(), m.setXYZ(p + A, l.x, l.y, l.z) } } return h.setAttribute("normal", m), h } function Jn(i, t, e) { let n = [], s = [], r = [], o = []; for (let l = 0; l <= t; l++)for (let c = 0; c <= i; c++) { let h = c / i, u = l / t, [d, f, m, _ = 1, g = h, p = u] = e(h, u); if (n.push(d, f, m), s.push(_, _, _), r.push(g, p), c < i && l < t) { let w = l * (i + 1) + c, v = w + i + 1; o.push(w, w + 1, v, w + 1, v + 1, v) } } let a = new Le; return a.setAttribute("position", new se(n, 3)), a.setAttribute("color", new se(s, 3)), a.setAttribute("uv", new se(r, 2)), a.setIndex(o), a.computeVertexNormals(), a } function Cn(i) { let t = new Js(i.canvas); return t.colorSpace = Ye, t.wrapS = t.wrapT = es, t.anisotropy = 4, t } function Te(i, t = {}) { return new Ii({ color: i, roughness: .54, ...t }) } function ge(i, t, e, n = !0) { let s = new De(t, e); return s.castShadow = s.receiveShadow = n, i.add(s), s } var Wg = new fs(1, 14, 10), Xg = new fs(1, 7, 5); function $e(i, t, e, n, s, r) { let o = ge(i, e < .032 ? Xg : Wg, t); return o.scale.setScalar(e), o.position.set(n, s, r), o } function Pa(i, t, e, n, s = 10) { let r = new cs(n); return ge(i, new lr(r, n.length * 2, e, s), t) } function Sr(i, t = !1) { let e = new Map; i.updateMatrixWorld(!0); for (let s of i.children) s.traverse(r => { if (!(r instanceof De)) return; let o = r.material, a = e.get(o) ?? [], l = r.geometry.clone().applyMatrix4(r.matrixWorld); if (t) { let c = new Float32Array(l.attributes.position.count * 3); for (let h = 0; h < c.length; h += 3)s.position.toArray(c, h); l.setAttribute("anchor", new Ae(c, 3)) } a.push(l), e.set(o, a) }); let n = new Ie; return e.forEach((s, r) => { let o = Au(s); if (!o) throw new Error(`Failed to combine the ${r.name} geometry.`); ge(n, o, r), s.forEach(a => a.dispose()) }), n } function La(i, t, e, n) { let s = Me(128), r = s.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, `rgba(61,12,21,${n})`), r.addColorStop(.55, `rgba(73,20,26,${n * .5})`), r.addColorStop(1, "rgba(67,20,28,0)"), s.fillStyle = r, s.fillRect(0, 0, 128, 128); let o = ge(i, new Wn(t, e), new Ei({ map: Cn(s), transparent: !0, depthWrite: !1 }), !1); return o.rotation.x = -Math.PI / 2, o } function Ru() { let i = new xn; return i.moveTo(0, -.82), i.bezierCurveTo(-.2, -.66, -.98, -.11, -.98, .37), i.bezierCurveTo(-.98, .93, -.38, 1.06, 0, .57), i.bezierCurveTo(.38, 1.06, .98, .93, .98, .37), i.bezierCurveTo(.98, -.11, .2, -.66, 0, -.82), new hi(i, { depth: .24, bevelSize: .16, bevelThickness: .2, bevelSegments: 5, curveSegments: 9 }) } function Iu() { let i = Me(512, 256), t = i.createLinearGradient(0, 0, 0, 256);["#fff4de", "#ddad9f", "#523149", "#f2b18d", "#402237"].forEach((n, s) => t.addColorStop(s / 4, n)), i.fillStyle = t, i.fillRect(0, 0, 512, 256); for (let n = 0; n < 4; n++)i.fillStyle = n % 2 ? "#fff5da" : "#ffffff", i.fillRect(n * 128 + 36, 23 + n * 7, n % 2 ? 12 : 56, 85); let e = Cn(i); return e.mapping = ps, e } function Da(i) { let t = new Set; i.traverse(e => { e instanceof De && (e.geometry.dispose(), t.add(e.material)), e instanceof Xn && e.dispose() }), t.forEach(e => { for (let n of Object.values(e)) n instanceof Ge && n.dispose(); e.dispose() }) } function an(i, t, e) { return new I(i * Math.sin(t), e, i * Math.cos(t)) } function Pu(i, t) { return Math.sqrt(oe(.5 + .5 * Math.cos(i * Yt * t))) } function Lu() { let i = Me(768, 512), t = Re(8934); i.fillStyle = "#fffafa", i.fillRect(0, 0, 768, 512); for (let e = 0; e < 5900; e++) { let n = t() * 840 - 70, s = t() * 512; i.strokeStyle = t() > .5 ? "#fff9f765" : "#b2676a16", i.lineWidth = .2 + t() * 1.8, i.beginPath(), i.moveTo(n, s), i.quadraticCurveTo(n + 38, s + t() * 2, n + t() * 124, s - .46), i.stroke() } for (let e = 0; e < 12500; e++) { let n = t() * 768, s = t() * 512, r = .45 + t() ** 4 * 1.4; i.fillStyle = "#a3534c1b", i.fillRect(n, s, r, r), i.fillStyle = "#ffffff6d", i.fillRect(n, s + 1.1, r, r) } return Cn(i) } function Du() { let i = Me(1024, 640), t = Re(33134); i.fillStyle = birthday.colors.icing, i.fillRect(0, 0, 1024, 640); for (let e = 0; e < 3; e++) { let n = 38 + e * 219, s = i.createLinearGradient(0, n, 0, n + 150); s.addColorStop(0, "#b0562e"), s.addColorStop(.075, "#e8964b"), s.addColorStop(.23, "#ffd895"), s.addColorStop(.78, "#ffce86"), s.addColorStop(.96, "#e49450"), s.addColorStop(1, "#a95427"), i.fillStyle = s, i.beginPath(); let r = l => 2.9 * Math.sin(l / 72 + e * 3) + Math.cos(l / 21) * 1.7 + t() * 3; for (let l = 0; l <= 1024; l += 4)i.lineTo(l, n + r(l)); for (let l = 1024; l >= 0; l -= 4)i.lineTo(l, n + 150 + r(l)); i.fill(); for (let l = 0; l < 17600; l++) { let c = t() * 1024, h = n + 1 + t() * 148, u = .37 + t() ** 4 * 3.65; i.fillStyle = "#af542e53", i.beginPath(), i.ellipse(c, h, u, u * (.6 + t() * .6), t() * 3, 0, Yt), i.fill(), i.fillStyle = "#fff9b997", i.fillRect(c - u * .48, h + u, u * 1.5, u * .6) } if (e === 2) break; let o = n + 156, a = i.createLinearGradient(0, o, 0, o + 20); a.addColorStop(0, "#9a1832"), a.addColorStop(.6, "#e52b47"), a.addColorStop(1, "#f98c92"), i.fillStyle = a, i.beginPath(); for (let l = 0; l <= 1024; l += 4)i.lineTo(l, o - 3 + r(l)); for (let l = 1024; l >= 0; l -= 4)i.lineTo(l, o + 12 + r(l) + 5 * Math.sin(l / 8)); i.fill(); for (let l = t() * 83; l < 1024; l += 85 + t() * 90) { let c = 28 + t() * 29, h = i.createRadialGradient(l, o + 23, 4, l, o + 25, c); h.addColorStop(0, "#ffe9d1"), h.addColorStop(.7, "#f05555"), h.addColorStop(1, "#c31438"), i.fillStyle = h, i.beginPath(), i.roundRect(l - c, o + 3, c * 2, 44 + t() * 10, [10, 17, 28, 24]), i.fill() } } return i.fillStyle = birthday.colors.cake, i.fillRect(1e3, 0, 24, 640), Cn(i) } function Uu() { let i = Me(768), t = Re(2104); i.fillStyle = birthday.colors.wax, i.fillRect(0, 0, 768, 768), i.save(), i.rotate(-.53); for (let e = -180; e < 1340; e += 128)i.fillStyle = "#fff4e761", i.fillRect(-800, e, 1850, 36), i.fillStyle = "#fff5f2a1", i.fillRect(-800, e + 42, 1850, 6); i.restore(); for (let e = 0; e < 3400; e++) { let n = t() ** 5 * 1.84 + .36; i.fillStyle = e % 2 ? "#fffac597" : "#9b451833", i.fillRect(t() * 768, t() * 768, n, n) } return Cn(i) } var ye = 1.46, wr = 1.985, Fu = 6, Je = Yt / Fu, Ts = Je / 2; function Ua(i) { let t = i * 5 - 2.5, e = .235 + .101 * Math.cos(t * Ut) + .052 * Math.sin(t * Yt / 5), n = .5 + .5 * Math.cos(Yt * t + .56 * Math.sin(Yt * i)); return ye - .155 - e * n ** 2.65 - .022 * Math.cos(Yt * i) } function qg(i, t) { let e = Lu(), n = Te(birthday.colors.cake, { map: e, bumpMap: e, bumpScale: .006, vertexColors: !0, roughness: .63 }); ge(i, Jn(94, 60, (a, l) => { let c = Jt(-Ts, Ts, a), h = (ye - .041) * l - .006, u = wr + .0038 * Math.cos(l * 98 + Math.sin(a * Yt) * .62) - .013 * (1 - Xt(l, 0, .055)), d = (.8 + .2 * Xt(l, 0, .25)) * (1 - .34 * Xt(h, Ua(a) - .102, Ua(a) + .02)); return [u * Math.sin(c), h, u * Math.cos(c), d] }), n); let s = Te(birthday.colors.icing, { vertexColors: !0, roughness: .39, side: ke }), r = a => { let l = Ua(a); return [[1.97, l + .03, .6], [1.99, l + .006, .76], [2.009, l, .89], [2.031, l + .01, .96], [2.043, l + .029, 1], [2.045, l + .056, 1], [2.042, ye - .102, 1], [2.033, ye - .065, 1], [2.021, ye - .038, 1], [2, ye - .017, 1], [1.97, ye - .005, 1], [1.93, ye, 1]] }, o = Array.from({ length: 121 }, (a, l) => r(l / 120)); ge(i, Jn(120, 41, (a, l) => { let c = Jt(-Ts, Ts, a), h = Math.round(l * 41), [u, d, f] = h < 12 ? o[Math.round(a * 120)][h] : [1.93 * (41 - h) / 30, ye, 1], m = 1 - .37 * Math.exp(-((u - 1.638) ** 2) * 20); return [u * Math.sin(c), d, u * Math.cos(c), f * m] }), s); for (let a of [-1, 1]) ge(i, Jn(50, 32, (l, c) => { let h = (a > 0 ? 1 - l : l) * wr, u = c * ye; return [a * h * Math.sin(Ts), u, h * Math.cos(Ts), .94 + c * .06, h / wr, c] }), t) } function Nu(i = !1) { return Jn(i ? 35 : 63, i ? 13 : 25, (t, e) => { let n = t * Yt, s = 7 * n - e * 9.35 - .88 * Math.sin(e * Ut), r = .19 * Math.cos(s) + .046 * Math.sin(s * 2 + .4), a = (1 - e) ** .71 * (.71 + .5 * Math.sin(Math.min(1, e * 3.4) * Ut / 2)) * (.26 + .26 * r), l = .44 * e - .017; return [a * Math.sin(n) + .097 * e ** 4, l, a * Math.cos(n) - .045 * e ** 5, .73 + .16 * Xt(e, 0, .26) + r * .52 + e * .08] }) } function Yg(i) { let t = new Ie; i.add(t), t.position.set(0, ye - .01, 1.61), t.rotation.set(.1, -.14, -.078); let e = Te("#ed1b32", { vertexColors: !0, roughness: .27 }), n = Te("#ffb257", { roughness: .31 }), s = Te("#68892d", { vertexColors: !0, side: ke }), r = 8, o = c => .284 * Math.max(0, Math.cos((c - .257) * Ut / 1.486)) ** .64 * (1 - c * .29), a = c => Math.round(o((c + .48) / r) * 62), l = Jn(88, 53, (c, h) => { let u = Math.min(r - 1, Math.floor(h * r)), d = Yt * c, f = .552 * h, m = c * a(u) - u * .48, _ = (m - Math.round(m)) ** 2 + (h * r - u - .48) ** 2, g = Math.exp(-_ * 23), p = o(h) - .014 * g + .002 * Math.sin(16 * d) * Math.sin(h * Ut); return [p * Math.sin(d), f, p * Math.cos(d), (.51 + .59 * Xt(h, 0, .73)) * (1 - .32 * g)] }); ge(t, l, e); for (let c = 0; c < r; c++) { let h = (c + .48) / r; for (let u = 0; u < a(c); u++) { let d = (u + c * .48) * Yt / a(c), f = an(o(h) - .004, d, h * .552), m = $e(t, n, .0083, f.x, f.y, f.z); m.scale.y *= 1.84, m.rotation.set((o(h + .01) - o(h)) / .006, d, Math.sin(u * 4) * .2, "YXZ") } } for (let c of [-1, 1]) { let h = ge(i, Jn(10, 19, (u, d) => { let f = Math.sin(d * Ut) ** .72, m = 2 * u - 1, _ = .138 * f * (1 + .055 * Math.sin(16 * Ut * d)); return [m * _, .16 * f + .14 * d + .028 * Math.abs(m) - .013 * Math.cos(m * Ut), -.54 * d, (.56 + .52 * d) * (1 + .18 * Math.cos(49 * d - Math.abs(m) * 5)) + (u === .5 ? .37 : 0)] }), s); h.position.set(0, ye, 1.62), h.rotation.y = c * .84 } } function Zg(i, t, e) { let n = Te(birthday.colors.icing, { vertexColors: !0, roughness: .41, side: ke }), s = Te("#fff1df", { roughness: .43 }), r = Te("#fff5dd", { roughness: .22, metalness: .12 }), o = Te("#df315c", { roughness: .31 }), a = Nu(), l = Nu(!0), c = Ru(), h = Re(7832); for (let d of [-1, 1]) { let f = ge(i, a, n); f.position.copy(an(1.67, d * .332, ye)), f.rotation.y = d * 2.1; let m = an(1.53, d * .331, ye + .28); $e(i, e, .056, m.x, m.y, m.z) } for (let d = 0; d < 9; d++) { let f = (d - 4) * Je / 9, m = ge(i, l, n); if (m.position.copy(an(1.986, f - .045, .111)), m.rotation.set(.051, f, -1.15, "YXZ"), m.scale.set(.457, .74, .52), d % 2 === 0) { let _ = an(2.041, f, .236); $e(i, r, .032, _.x, _.y, _.z) } } let u = 2; for (let d = 0; d < u; d++) { let f = Je * (d / u - .5), m = (p, w) => { let v = (1 - (2 * p - 1) ** 2) ** .68; return an(1.997, f + p * Je / u, .747 - v * w) }; Pa(t, s, .024, Array.from({ length: 27 }, (p, w) => m(w / 26, .242))); for (let p = 1; p <= 15; p++) { let w = m(p / 16, .355), v = p === 8; $e(i, v ? e : r, v ? .039 : .021, w.x, w.y, w.z) } let _ = ge(i, c, o); _.position.copy(an(2.002, f, .748)), _.rotation.y = f, _.scale.setScalar(d === 1 ? .109 : .084); let g = an(1.997, f + Je / 4, .712); $e(i, e, .046, g.x, g.y, g.z); for (let p = 0; p < 7; p++) { let w = (d + h()) / u, v = an(1.99, (w - .5) * Je, Jt(.846, Ua(w) - .045, h())); $e(i, h() > .35 ? e : r, .012 + h() * .021, v.x, v.y, v.z) } } for (let d = 0; d < 28; d++) { let f = (h() - .5) * Je, m = d < 10 ? 1.877 + h() * .088 : .95 + h() * .46, _ = .014 + h() ** 2 * .052, g = an(m, f, ye + _ * .67); $e(i, d % 3 ? e : r, _, g.x, g.y, g.z) } for (let d = 0; d < 18; d++) { let f = (d / 18 - .5) * Je, m = an(1.158, f, ye + .008 * Pu(d / 18, 6)); $e(i, r, .025, m.x, m.y, m.z) } Yg(i) } var Na = class { constructor(t) { O(this, "group", new Ie); O(this, "pieces", []); O(this, "filling", Te("#ffffff", { map: Du(), vertexColors: !0, side: ke })); let e = new Ie, n = new Ie; qg(e, this.filling), Zg(n, e, t); let s = Sr(e); s.add(...Sr(n, !0).children); for (let r = 0; r < Fu; r++) { let o = r ? s.clone() : s; this.group.add(o), o.rotation.y = r * Je, this.pieces.push(o) } } separate(t) { this.pieces.forEach((e, n) => { let s = (n === 0 ? .43 : .103) * t; e.position.copy(an(s, n * Je, n === 0 ? .09 * t : 0)) }) } }; var Ou = [[[-1, 0, 0], [-.17882, 0, -.27442, .13136], [-.37001, .26272, -.37001, .50344], [-.37001, .66575, -.32737, .77648], [-.28473, .88721, -.2022, .9436], [-.11967, 1, 0, 1], [.18019, 1, .2751, .87345], [.37001, .74691, .37001, .50481], [.37001, .34388, .32737, .23109], [.28473, .11829, .2022, .05915], [.11967, 0, 0, 0], [-1, 0, .20083], [.06602, .20083, .09835, .27304], [.13067, .34525, .13067, .50481], [.13067, .663, .09835, .73109], [.06602, .79917, 0, .79917], [-.06602, .79917, -.09835, .73109], [-.13067, .663, -.13067, .50481], [-.13067, .34525, -.09835, .27304], [-.06602, .20083, 0, .20083]], [[-1, -.24315, 0], [-.29497, 0, -.32228, .02731], [-.34959, .05462, -.34959, .10504], [-.34959, .15546, -.32228, .18207], [-.29497, .20868, -.24315, .20868], [-.1171, .20868], [-.1171, .78151], [55e-5, .78151], [-.20253, .65686], [-.23895, .63445, -.27116, .63936], [-.30337, .64426, -.32578, .66667], [-.34819, .68908, -.35519, .72129], [-.36219, .7535, -.34959, .78571], [-.33698, .81793, -.29917, .84034], [-.10589, .96078], [-.07508, .98039, -.04217, .9902], [-.00925, 1, .02716, 1], [.08038, 1, .10979, .97269], [.13921, .94538, .13921, .89356], [.13921, .20868], [.25125, .20868], [.30307, .20868, .33038, .18207], [.35769, .15546, .35769, .10504], [.35769, .05462, .33038, .02731], [.30307, 0, .25125, 0]], [[-1, -.22597, 0], [-.28742, 0, -.31466, .02863], [-.34189, .05726, -.34189, .11313], [-.34189, .15223, -.32444, .18296], [-.30698, .21369, -.27905, .24302], [-.03463, .4986], [.01984, .55726, .04288, .59916], [.06593, .64106, .06593, .68296], [.06593, .73603, .03101, .76257], [-.00391, .78911, -.06955, .78911], [-.10307, .78911, -.14078, .78003], [-.17849, .77095, -.22178, .7486], [-.25949, .73184, -.28952, .73883], [-.31955, .74581, -.3398, .76955], [-.36005, .7933, -.36494, .82402], [-.36983, .85475, -.35586, .88478], [-.34189, .9148, -.30558, .93436], [-.24134, .96927, -.1722, .98464], [-.10307, 1, -.03324, 1], [.08129, 1, .1588, .96648], [.23632, .93296, .27682, .86941], [.31732, .80587, .31732, .71229], [.31732, .65363, .29987, .59777], [.28241, .5419, .244, .48603], [.20559, .43017, .14135, .36732], [-.08491, .14385], [-.08491, .2081], [.26006, .2081], [.31174, .2081, .33897, .18156], [.36621, .15503, .36621, .10475], [.36621, .05447, .33897, .02723], [.31174, 0, .26006, 0]], [[-1, -.02113, 0], [-.09128, 0, -.16144, .01376], [-.23159, .02751, -.28248, .05227], [-.3265, .0729, -.34369, .10316], [-.36088, .13343, -.35813, .16506], [-.35538, .1967, -.33544, .22146], [-.31549, .24622, -.28317, .25516], [-.25084, .2641, -.20958, .24622], [-.15868, .22421, -.11604, .21596], [-.0734, .2077, -.03076, .2077], [.01876, .2077, .05177, .21871], [.08478, .22971, .10129, .25241], [.11779, .2751, .11779, .30949], [.11779, .35763, .08409, .38033], [.05039, .40303, -.01425, .40303], [-.08853, .40303], [-.1408, .40303, -.16831, .42916], [-.19582, .4553, -.19582, .50344], [-.19582, .55158, -.16831, .57772], [-.1408, .60385, -.08853, .60385], [-.03901, .60385], [88e-5, .60385, .02907, .61486], [.05727, .62586, .0724, .64718], [.08753, .6685, .08753, .70014], [.08753, .74553, .05521, .76891], [.02288, .7923, -.04039, .7923], [-.0789, .7923, -.11879, .78404], [-.15868, .77579, -.20408, .75516], [-.23984, .74003, -.26941, .74828], [-.29899, .75653, -.31756, .78061], [-.33613, .80468, -.34025, .83425], [-.34438, .86382, -.33062, .89271], [-.31687, .9216, -.27835, .94085], [-.22058, .96974, -.15249, .98487], [-.08441, 1, -.01563, 1], [.09304, 1, .17006, .96836], [.24709, .93673, .28767, .87689], [.32825, .81706, .32825, .73315], [.32825, .67813, .30762, .63136], [.28698, .58459, .24709, .55365], [.2072, .5227, .15356, .50894], [.15356, .5282], [.24984, .51307, .30418, .44773], [.35851, .38239, .35851, .28473], [.35851, .1967, .31312, .13205], [.26773, .0674, .18244, .0337], [.09716, 0, -.02113, 0]], [[-1, .13416, 0], [.07607, 0, .04357, .03181], [.01107, .06362, .01107, .12586], [.01107, .17566], [-.26694, .17566], [-.3278, .17566, -.36169, .20332], [-.39557, .23098, -.39557, .28769], [-.39557, .32089, -.38313, .35201], [-.37068, .38313, -.33887, .42739], [-.00138, .91978], [.02628, .96127, .06086, .98064], [.09544, 1, .14246, 1], [.19502, 1, .22545, .96888], [.25588, .93776, .25588, .87414], [.25588, .36791], [.28907, .36791], [.34163, .36791, .3686, .34302], [.39557, .31812, .39557, .27248], [.39557, .22545, .3686, .20055], [.34163, .17566, .28907, .17566], [.25588, .17566], [.25588, .12586], [.25588, .06501, .22476, .0325], [.19364, 0, .13416, 0], [-1, .01107, .36791], [.01107, .69433], [.04979, .69433], [-.21024, .30844], [-.21024, .36791]], [[-1, -.02348, 0], [-.09052, 0, -.16454, .01536], [-.23856, .03073, -.30141, .06285], [-.33912, .0824, -.35379, .11383], [-.36845, .14525, -.36356, .17737], [-.35868, .2095, -.33843, .23464], [-.31817, .25978, -.28675, .26746], [-.25532, .27514, -.21762, .25559], [-.17153, .23324, -.12194, .22207], [-.07236, .21089, -.02907, .21089], [.01842, .21089, .05194, .22486], [.08546, .23883, .10292, .26536], [.12037, .2919, .12037, .32821], [.12037, .38408, .08266, .4162], [.04495, .44832, -.01789, .44832], [-.04583, .44832, -.07865, .43994], [-.11147, .43156, -.14639, .40782], [-.16175, .39944, -.18829, .38897], [-.21482, .37849, -.24275, .37849], [-.29303, .37849, -.31678, .40223], [-.34052, .42598, -.34052, .46927], [-.34052, .89106], [-.34052, .94413, -.31189, .97207], [-.28326, 1, -.23158, 1], [.20697, 1], [.25864, 1, .28657, .97346], [.31451, .94693, .31451, .89525], [.31451, .84497, .28657, .81844], [.25864, .7919, .20697, .7919], [-.0989, .7919], [-.0989, .57263], [-.15756, .57263], [-.12404, .61173, -.06957, .63198], [-.0151, .65223, .04914, .65223], [.14272, .65223, .21395, .61243], [.28518, .57263, .32498, .5014], [.36479, .43017, .36479, .3352], [.36479, .23464, .318, .15852], [.27121, .0824, .18392, .0412], [.09663, 0, -.02348, 0]], [[-1, .03164, 0], [-.09629, 0, -.18501, .05777], [-.27373, .11554, -.3205, .2249], [-.36726, .33425, -.36726, .49106], [-.36726, .61073, -.337, .70564], [-.30674, .80055, -.24897, .86589], [-.1912, .93122, -.10867, .96561], [-.02613, 1, .0784, 1], [.1348, 1, .19257, .98624], [.25034, .97249, .30261, .94498], [.33563, .92847, .34801, .90028], [.36039, .87208, .35695, .84113], [.35351, .81018, .33563, .78611], [.31774, .76204, .28817, .75241], [.2586, .74278, .22146, .75928], [.18019, .77854, .14443, .78542], [.10867, .7923, .07565, .7923], [.00688, .7923, -.03851, .7641], [-.08391, .7359, -.10729, .67882], [-.13067, .62173, -.13067, .53645], [-.13067, .46492], [-.15131, .46492], [-.13893, .52407, -.10591, .56602], [-.0729, .60798, -.02407, .62999], [.02476, .65199, .08528, .65199], [.16644, .65199, .22971, .61142], [.29298, .57084, .33012, .49931], [.36726, .42779, .36726, .337], [.36726, .23796, .32462, .16231], [.28198, .08666, .20633, .04333], [.13067, 0, .03164, 0], [-1, .01788, .19257], [.05365, .19257, .08047, .20908], [.10729, .22558, .12173, .25585], [.13618, .28611, .13618, .326], [.13618, .36726, .12173, .39684], [.10729, .42641, .08047, .4436], [.05365, .4608, .01788, .4608], [-.01651, .4608, -.04333, .4436], [-.07015, .42641, -.08528, .39684], [-.10041, .36726, -.10041, .326], [-.10041, .28611, -.08528, .25585], [-.07015, .22558, -.04333, .20908], [-.01651, .19257, .01788, .19257]], [[-1, -.17227, 0], [-.21989, 0, -.2493, .02171], [-.27871, .04342, -.28291, .07983], [-.28711, .11625, -.26331, .15966], [.12465, .86415], [.12465, .78992], [-.26891, .78992], [-.32073, .78992, -.34944, .81653], [-.37815, .84314, -.37815, .89496], [-.37815, .94678, -.34944, .97339], [-.32073, 1, -.26891, 1], [.2577, 1], [.30952, 1, .34384, .97199], [.37815, .94398, .37815, .89216], [.37815, .84734, .36485, .81443], [.35154, .78151, .33193, .7451], [-.02661, .08123], [-.04902, .03782, -.08333, .01891], [-.11765, 0, -.17227, 0]], [[-1, 0, 0], [-.11692, 0, -.2022, .0337], [-.28748, .0674, -.33287, .13067], [-.37827, .19395, -.37827, .28061], [-.37827, .35076, -.35007, .4044], [-.32187, .45805, -.27235, .49175], [-.22283, .52545, -.15956, .53232], [-.15956, .49243], [-.24484, .51032, -.29849, .57634], [-.35213, .64237, -.35213, .73453], [-.35213, .81843, -.30949, .87758], [-.26685, .93673, -.18707, .96836], [-.10729, 1, 0, 1], [.10867, 1, .18776, .96836], [.26685, .93673, .30949, .87758], [.35213, .81843, .35213, .73453], [.35213, .67263, .32806, .62105], [.30399, .56946, .26204, .53645], [.22008, .50344, .16506, .49381], [.16506, .53232], [.2586, .51857, .31843, .45048], [.37827, .38239, .37827, .28061], [.37827, .19395, .33287, .13067], [.28748, .0674, .20289, .0337], [.11829, 0, 0, 0], [-1, 0, .18982], [.0729, .18982, .11142, .21802], [.14993, .24622, .14993, .29986], [.14993, .35488, .11142, .38239], [.0729, .4099, 0, .4099], [-.0729, .4099, -.11142, .38239], [-.14993, .35488, -.14993, .29986], [-.14993, .24622, -.11142, .21802], [-.0729, .18982, 0, .18982], [-1, 0, .6011], [.03989, .6011, .0674, .61348], [.09491, .62586, .10935, .64993], [.1238, .674, .1238, .70564], [.1238, .75378, .09078, .78198], [.05777, .81018, 0, .81018], [-.05777, .81018, -.0901, .78198], [-.12242, .75378, -.12242, .70564], [-.12242, .6575, -.0901, .6293], [-.05777, .6011, 0, .6011]], [[-1, -.0784, 0], [-.1348, 0, -.19257, .01376], [-.25034, .02751, -.30261, .05502], [-.33563, .07153, -.34801, .09972], [-.36039, .12792, -.35695, .15887], [-.35351, .18982, -.33563, .21389], [-.31774, .23796, -.28817, .24759], [-.2586, .25722, -.22146, .24072], [-.18019, .22146, -.14443, .21458], [-.10867, .2077, -.07565, .2077], [-.00688, .2077, .0392, .2359], [.08528, .2641, .10798, .32118], [.13067, .37827, .13067, .46355], [.13067, .53508], [.15131, .53508], [.1403, .4773, .1066, .43466], [.0729, .39202, .02407, .37001], [-.02476, .34801, -.08528, .34801], [-.16506, .34801, -.22902, .38858], [-.29298, .42916, -.33012, .50138], [-.36726, .57359, -.36726, .663], [-.36726, .76204, -.32462, .83769], [-.28198, .91334, -.20564, .95667], [-.1293, 1, -.03164, 1], [.09629, 1, .18501, .94223], [.27373, .88446, .3205, .7751], [.36726, .66575, .36726, .50894], [.36726, .38927, .337, .29436], [.30674, .19945, .24897, .13411], [.1912, .06878, .10867, .03439], [.02613, 0, -.0784, 0], [-1, -.01788, .54058], [.01788, .54058, .0447, .55777], [.07153, .57497, .08597, .60454], [.10041, .63411, .10041, .674], [.10041, .71527, .08597, .74553], [.07153, .77579, .0447, .79161], [.01788, .80743, -.01788, .80743], [-.05365, .80743, -.07978, .79161], [-.10591, .77579, -.12105, .74553], [-.13618, .71527, -.13618, .674], [-.13618, .63411, -.12105, .60454], [-.10591, .57497, -.07978, .55777], [-.05365, .54058, -.01788, .54058]]]; function Jg(i) { let t = new mr; for (let e of Ou[Number(i)]) e.length === 3 ? t.moveTo(e[1], e[2]) : e.length === 2 ? t.lineTo(e[0], e[1]) : t.quadraticCurveTo(e[0], e[1], e[2], e[3]); return t.toShapes(!1) } var Fa = class { constructor(t, e) { O(this, "digit", t); O(this, "body", new Ie); O(this, "wick", new Ne); O(this, "glow", new dr("#ffab38", 0, 4, 1.75)); O(this, "ember", new Ii({ color: "#38181b", emissive: "#ff5712", emissiveIntensity: 0 })); let n = Jg(t), s = Te(birthday.colors.wax, { roughness: .36 }), r = Uu(); r.offset.x = .5; let o = Te("#fffaf4", { map: r, bumpMap: r, bumpScale: .0023, roughness: .38 }), a = Te("#ffebce", { roughness: .35 }), l = (m, _, g, p, w) => { let v = new hi(n, { depth: g, bevelSize: m, bevelThickness: _, bevelSegments: 5, curveSegments: 9 }), y = Cu(v, .78), A = y.getAttribute("normal"), E = y.getAttribute("position"), C = g + _; for (let M = 0; M < A.count; M++)E.getZ(M) > C - 1e-4 && A.setXYZ(M, 0, 0, 1); let L = ge(this.body, y, w); L.position.z = p }; l(.052, .043, .126, -.09, s), l(.043, .018, .015, .066, e), l(.009, .013, .01, .094, o); let c = ge(this.body, new Ci(.038, .03, .33, 20), a); c.position.y = -.167; let h = ge(this.body, new Ci(.058, .05, .039, 24), e); h.position.y = -.058; let u = [0, .035, -.034, -.035, .139, -.034, .063, .078, 0, 0][Number(t)]; $e(this.body, s, .055, u, 1.037, 0).scale.set(.087, .036, .066); let f = new I(u + .018, 1.163, .014); Pa(this.body, Te("#4a2822"), .013, [new I(u, 1.046, 0), new I(u, 1.108, .008), f]), $e(this.body, this.ember, .016, f.x, f.y, f.z), this.wick.position.copy(f), this.body.add(this.wick), this.glow.position.set(u, 1.27, .19), this.body.add(this.glow) } }, Oa = class { constructor(t) { O(this, "body", new Ie); O(this, "point", new Ne); O(this, "reflection"); let e = Me(512), n = e.createLinearGradient(0, 0, 458, 158);["#8994ae", "#eef6ff", "#738099", "#e5ebfd", "#ffffff", "#c3cce0", "#8690a1", "#f0faff", "#8994ae"].forEach((u, d) => n.addColorStop(d / 8, u)), e.fillStyle = n, e.fillRect(0, 0, 512, 512), this.reflection = Cn(e), this.reflection.repeat.set(.32, .65); let s = Te("#e0e7ff", { roughness: .24, metalness: .56, map: this.reflection, envMapIntensity: .42, emissiveMap: this.reflection, emissive: "#bbcff5", emissiveIntensity: .49 }), r = Te("#fff3db", { roughness: .24 }), o = new xn; o.moveTo(0, .12), o.bezierCurveTo(.049, .033, .22, 0, .43, 0), o.lineTo(2.055, 0), o.bezierCurveTo(2.098, 0, 2.118, .074, 2.14, .13), o.lineTo(2.276, .13), o.lineTo(2.276, .305), o.lineTo(.36, .269), o.bezierCurveTo(.048, .26, -.04, .213, 0, .12); let a = ge(this.body, new hi(o, { depth: .024, bevelSize: .017, bevelThickness: .012, bevelSegments: 4 }), s); a.position.z = -.012, ge(this.body, new ci(1.72, .021, .051), Te("#e7e5ef", { metalness: .38, roughness: .17 })).position.set(1.224, .021, 0), this.body.add(this.point), this.point.position.set(.1, .24, .028); let c = new ds([[0, 2.24], [.102, 2.24], [.103, 2.34], [.084, 2.5], [.098, 2.94], [.136, 3.32], [.13, 3.41], [.085, 3.48], [0, 3.5]].map(([u, d]) => new ct(u, d)), 32), h = ge(this.body, c, r); h.rotation.z = -Ut / 2, h.position.y = .227; for (let [u, d, f] of [[2.254, .107, .144], [2.335, .029, .117], [2.399, .016, .105], [3.321, .018, .139], [3.38, .039, .141]]) { let m = ge(this.body, new Ci(f, f, d, 32), t); m.rotation.z = -Ut / 2, m.position.set(u, .227, 0) } $e(this.body, t, .079, 3.474, .227, 0); for (let u of [1, -1]) for (let d of [2.583, 2.944, 3.203]) $e(this.body, t, .03, d, .225, (.082 + (d - 2.583) * .044) * u); this.body.visible = !1 } }; function Bu(i) { let t = new Ie, e = Te("#fff5e8", { roughness: .23 }), n = [[0, 0], [.85, 0], [.9, .014], [.94, .065], [1.31, .091], [1.57, .155], [1.76, .206], [1.86, .238], [1.895, .27], [1.89, .294], [1.865, .312], [1.804, .305], [1.66, .266], [1.44, .205], [1.28, .178], [1.07, .169], [0, .169]].map(([o, a]) => new ct(o, a)); ge(t, new ds(n, 144), e); let s = Te("#e98095", { roughness: .29 }); for (let [o, a, l] of [[1.876, .309, .016], [1.827, .31, .006], [1.737, .292, .022], [1.675, .275, .006], [1.405, .203, .008]]) { let c = ge(t, new ar(o, l, 8, 142), o === 1.737 ? s : i); c.rotation.x = Ut / 2, c.position.y = a } let r = new Ie; for (let o = 0; o < 74; o++) { let a = o / 74 * Yt; $e(r, i, .0135, 1.586 * Math.sin(a), .251, 1.586 * Math.cos(a)) } return t.add(Sr(r)), La(t, 3.9, 2.62, .5).position.y = -.015, t } var _c = [[-.06, .86, .88, 1.89, .84], [-.4, .58, 1.38, 1.93, .7], [.24, 1.14, 1.69, 1.7, .64], [-.53, .95, 2.27, 1.54, .57], [.4, 1.2, 2.45, .96, .7]]; function zu(i, t, e) { let n = 0; for (let s = 0; s < e; s++) { let [r, o, a, l, c] = _c[s], h = Math.cos(29 * (i - r) + 17 * t + s), u = .052 * Math.sqrt(1 + h) + .009 * Math.sin(t * 63 + 49 * i); n = Math.max(n, a - l * (r - i) ** 2 - c * (o - t) ** 2 + u) } return n } function ku(i, t) { let e = i.getAttribute("anchor") ?? i.getAttribute("position"), n = new Float32Array(e.count); for (let h = 0; h < e.count; h++)n[h] = t(e.getX(h), e.getY(h), e.getZ(h)); let s = [], r = [], o = i.index?.array, a = o?.length ?? e.count, l = []; for (let h = 0; h < a; h += 3) { l.length = 0; for (let u = 0; u < 3; u++) { let d = h + (u + 1) % 3, f = o ? o[h + u] : h + u, m = o ? o[d] : d, _ = n[f], g = n[m]; _ >= 0 && l.push(f), _ < 0 != g < 0 && (l.push(e.count + r.length), r.push([f, m, _ / (_ - g)])) } l.length >= 3 && s.push(l[0], l[1], l[2]), l.length === 4 && s.push(l[0], l[2], l[3]) } let c = new Le; for (let [h, u] of Object.entries(i.attributes)) { if (h === "anchor") continue; let d = u.itemSize, f = new Float32Array((e.count + r.length) * d); f.set(u.array); let m = e.count * d; for (let [_, g, p] of r) for (let w = 0; w < d; w++)f[m++] = f[_ * d + w] * (1 - p) + f[g * d + w] * p; c.setAttribute(h, new Ae(f, d)) } return c.setIndex(s), c } var Ba = class { constructor(t, e) { O(this, "piece", t); O(this, "filling", e); O(this, "count", 0); O(this, "original", []); O(this, "cap"); for (let n of t.children) n instanceof De && this.original.push({ object: n, geometry: n.geometry }) } get eaten() { return this.count / (_c.length + 1) } nibble() { let [t, e, n] = _c[this.count] ?? [.58, .51, 1.88]; if (this.count++, this.eaten === 1) this.piece.visible = !1; else { let s = (l, c, h) => h - zu(l, Math.min(c, ye), this.count); for (let { object: l, geometry: c } of this.original) l.geometry !== c && l.geometry.dispose(), l.geometry = ku(c, s); this.cap && (this.cap.geometry.dispose(), this.cap.removeFromParent()); let r = Jn(114, 56, (l, c) => { let h = 1 - 2 * l, u = ye * c, d = zu(h, u, this.count), f = .83 + .14 * Math.cos(83 * u + h * 34); return [h, u, d, f, oe(l * .82 + d * .045), c] }), o = Math.tan(Je / 2), a = ku(r, (l, c, h) => Math.min(h * o - Math.abs(l), wr - Math.hypot(l, h)) + .006); this.cap = ge(this.piece, a, this.filling), r.dispose() } return new I(t, e, Math.min(1.86, n - .16)) } }; function Kg() { let i = Me(1024); i.fillStyle = "#fffefa", i.fillRect(0, 0, 1024, 1024); let t = Re(14); for (let e = 0; e < 1024; e += 2)i.fillStyle = `rgba(154,123,115,${.03 + t() * .052})`, i.fillRect(0, e, 1024, .8), i.fillRect(e, 0, .7, 1024); for (let [e, n, s] of [[10, "#ddd1bf", 3], [16, "#f4e5d1", 2], [38, "#dcc097", 3], [47, "#c8b690", 1.8], [64, "#e4d3b0", 1.3]]) i.strokeStyle = n, i.lineWidth = s, i.strokeRect(e, e, 1024 - e * 2, 1024 - e * 2); i.setLineDash([4, 3]), i.strokeStyle = "#b7aea5", i.lineWidth = 1.7, i.strokeRect(23, 23, 978, 978), i.setLineDash([]); for (let e = 0; e < 4; e++) { i.translate(1024, 0), i.rotate(Ut / 2); for (let n = 0; n < 15; n++) { let s = 110 + n * 57; i.beginPath(), i.ellipse(s, 55, 4, 2.2, 0, 0, Yt), i.fillStyle = "#d3b984", i.fill() } i.save(), i.translate(128, 128), i.rotate(3 * Ut / 4), i.fillStyle = "#d7959b", i.beginPath(), i.moveTo(0, 23), i.bezierCurveTo(-38, 3, -18, -26, 0, -9), i.bezierCurveTo(18, -26, 38, 3, 0, 23), i.fill(); for (let n of [-1, 1]) { i.beginPath(), i.moveTo(0, 42), i.quadraticCurveTo(n * 50, 14, n * 86, -46), i.strokeStyle = "#bb9c60", i.stroke(), i.fillStyle = "#ceae70"; for (let s = 0; s < 5; s++)i.beginPath(), i.ellipse(n * (24 + s * 12), 22 - s * 12, 4, 10, n * (s % 2 ? 1.46 : .21), 0, Yt), i.fill() } i.restore() } return Cn(i) } var za = class { constructor() { O(this, "scene", new Ai); O(this, "camera", new Ue(2 * Math.atan(1 / 6) * 180 / Ut, 1, .1, 50)); O(this, "cloth", new Wn(1, 1, 84, 84)); O(this, "fabric", new De(this.cloth, new cr({ color: "#fffefa", map: Kg(), side: ke, vertexColors: !0, toneMapped: !1, specular: "#544d48", shininess: 11 }))); O(this, "fill", new pr("#fffaff", 1.62)); O(this, "arrival", 0); O(this, "wipe", 0); O(this, "spread", 0); let t = new qn("#fff5df", 2.08); t.position.set(-2.8, 3.1, 5.4), this.scene.add(this.fabric, t, this.fill), this.camera.position.z = 3, this.fabric.frustumCulled = !1, this.cloth.setAttribute("color", new Ae(new Float32Array(this.cloth.attributes.position.count * 3), 3)) } draw(t, e) { let n = vt.w / vt.h; this.camera.aspect = n, this.camera.updateProjectionMatrix(); let s = this.wipe, r = this.spread, o = Xt(r, .03, .79), a = Xt(s, 0, .33) - Xt(s, .38, .78), l = Math.sin(Ut * ze(s, .2, .95)) ** 2, c = Math.sin(Ut * 3.1 * s), h = (2.96 - 1.76 * a - .23 * l) * (1 - o), u = (2.72 - 1.8 * Xt(s, .15, .54) + 1.67 * Xt(s, .63, .97)) * (1 - Xt(r, 0, .66)), { position: d, uv: f, color: m } = this.cloth.attributes, _ = 1 - Xt(r, .57, .98), g = e * 2.1; for (let v = 0; v < d.count; v++) { let y = f.getX(v) - .5, A = f.getY(v) - .5, E = y + .062 * A, C = (E + Math.sqrt(E * E + 75e-5)) * .5, L = h + .092 * Math.cos(9 * A + g) * _, M = y - C * (1 - Math.cos(L)) + .227 * (1 - Math.cos(h)) * .5, S = C * Math.sin(L), P = A + .113 * M + .104, B = (P + Math.sqrt(P * P + .0013)) * .5, k = u * (.96 + .04 * Math.sin(7 * M - g)), X = A - B * (1 - Math.cos(k)) - S * Math.sin(k) + .159 * (1 - Math.cos(u)), q = .026 * Math.sin(19 * y + 2 * A - g) + .014 * Math.cos(21 * A + g) + .032 * Math.cos(8 * y - 10 * A + .6 * g) + l * .056 * Math.sin(A * 14 + c), G = B * Math.sin(k) + S * Math.cos(k) + q * _, nt = 1 - _ * (.14 * Math.exp(-Math.abs(E) * 17) + .13 * Math.exp(-Math.abs(P) * 29) + .064 * Math.cos(M * 41 + .4 * g) + oe(-q, 0, .2)); d.setXYZ(v, M, X, G), m.setXYZ(v, nt, nt, nt) } d.needsUpdate = m.needsUpdate = !0, this.cloth.computeVertexNormals(); let p = 1 - this.arrival, w = Math.min(.84, n * .95) * (.9 + .18 * l); this.fabric.scale.setScalar(Jt(w, Math.max(n, 1) * 1.54, Qe(ze(r, .18, 1)))), this.fabric.position.set((n * .68 + .48) * p + l * Math.min(.254, n * .265) * Math.sin(3.41 * Ut * s), -.29 * p + (.048 + .079 * l * Math.cos(Ut * s * 5)) * (1 - r), .23 * l + r * .18), this.fabric.rotation.set((.06 + .28 * c) * (1 - r), -.42 * p + l * c * .3, (-.31 + p * 1.44 - .24 * c + l * .52) * (1 - r)), this.fill.intensity = 1.62 + Xt(r, .8, 1) * 2.16, t.clearDepth(), t.render(this.scene, this.camera) } async play(t) { let { clothEntry: e, wipe: n, fabricFill: s } = birthday.timing; _e("handkerchief"), xe.play("cloth"), await Lt.animate(e, r => { this.arrival = Qe(r), t(Xt(r, .08, 1)) }, Ce), await Lt.animate(n, r => { (this.wipe < .31 && r >= .31 || this.wipe < .65 && r >= .65) && xe.play("cloth"), this.wipe = r }, Ce), _e("fabric"), xe.play("cloth"), await Lt.animate(s, r => { this.spread = r }, Ce) } dispose() { Da(this.scene) } }; var Xe = birthday.timing, zi = 14.5, ka = 1.82, Es = new I, yc = class { constructor(t, e, n) { O(this, "side", e); O(this, "target"); O(this, "candle"); O(this, "flame"); O(this, "hover", 0); O(this, "over", !1); this.candle = new Fa(t, n), this.flame = { wick: { x: 0, y: 0 }, life: 0, wind: 0, phase: e * 1.7, size: 1 }, this.target = Rr(`Blow out candle ${t}`), this.target.el.onpointerenter = () => { this.over = !0 }, this.target.el.onpointerleave = () => { this.over = !1 } } }, xc = [-1.41, .82, .36, 1.13, .37, .06]; function As(i, t, e) { return [Jt(i[0], t[0], e), Jt(i[1], t[1], e), Jt(i[2], t[2], e), Jt(i[3], t[3], e), Jt(i[4], t[4], e), Jt(i[5], t[5], e)] } var Va = class { constructor(t, e, n) { O(this, "sky", t); O(this, "air", e); O(this, "cue", n); O(this, "renderer"); O(this, "world", new Ai); O(this, "camera", new Ue(30, 1, .2, 3e4)); O(this, "pivot", new Ie); O(this, "gold", Te(birthday.colors.gold, { metalness: .72, roughness: .243 })); O(this, "cake", new Na(this.gold)); O(this, "knife", new Oa(this.gold)); O(this, "dish", Bu(this.gold)); O(this, "shadow", La(this.dish, 3.13, 2.5, .61)); O(this, "cutArea", Rr(birthday.instructions.cut)); O(this, "biteArea", Rr(birthday.instructions.bite)); O(this, "wicks"); O(this, "cloth"); O(this, "w", 0); O(this, "h", 0); O(this, "scale", 1); O(this, "frostingY", ye); O(this, "waxScale", 1); O(this, "rise", 0); O(this, "flying", 0); O(this, "leaving", 0); O(this, "split", 0); O(this, "serving", -1); O(this, "eating", 0); O(this, "dismiss", 0); O(this, "knifePose", xc); O(this, "bladeHover", 0); O(this, "bladeOver", !1); O(this, "dragging", !1); O(this, "drag", { x: 0, y: 0 }); O(this, "plateOver", !1); O(this, "plateHover", 0); O(this, "press", 0); O(this, "motion", 1); O(this, "draw", (t, e) => { this.frameCamera(t), this.leaving < 1 && this.candles(t, e), this.knife.body.visible && this.blade(t, e), this.serving >= 0 && this.serve(t, e), this.renderer.clear(), this.dismiss < 1 && this.renderer.render(this.world, this.camera), this.cloth?.draw(this.renderer, t) }); let s = te("table"); this.renderer = new Ra({ canvas: s, alpha: !0, antialias: !0, powerPreference: "high-performance" }), this.renderer.setClearColor(0, 0), this.renderer.autoClear = !1, this.renderer.toneMapping = Vo, this.renderer.toneMappingExposure = .95, this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = Lo, this.world.environment = Iu(), this.world.environmentIntensity = .48; let r = new ur("#ffefe7", "#f09ab1", 1.06), o = new qn("#fff1df", 2.46); o.position.set(-3.5, 7.4, 4.2), o.castShadow = !0, o.shadow.mapSize.set(1024, 1024), Object.assign(o.shadow.camera, { left: -3.35, right: 3.35, bottom: -2.6, top: 4.14, near: .5, far: 15 }), o.shadow.normalBias = .012, o.shadow.bias = -26e-5; let a = new qn("#ffc585", 3.23); a.position.set(2.4, 3.9, -5); let l = new qn("#ffc5db", .92); l.position.set(4.7, 1.2, 2.45), this.world.add(r, o, a, l, this.pivot, this.dish), this.pivot.add(this.cake.group, this.knife.body), this.shadow.position.y = .187, this.dish.visible = !1; let c = String(birthday.age); if (!/^\d{1,3}$/.test(c)) throw new Error("Set age to one, two, or three digits in birthday.config.js."); this.wicks = [...c].map((h, u) => { let d = new yc(h, 2 * u - c.length + 1, this.gold); return this.pivot.add(d.candle.body), d }), e.flames = this.wicks.map(h => h.flame), this.frameCamera(0) } async warmUp() { this.knife.body.visible = this.dish.visible = !0, await this.renderer.compileAsync(this.world, this.camera), this.renderer.clear(), this.renderer.render(this.world, this.camera), this.knife.body.visible = this.dish.visible = !1 } frameCamera(t) { let { w: e, h: n, dpr: s } = vt; (e !== this.w || n !== this.h) && (this.w = e, this.h = n, this.renderer.setPixelRatio(Math.min(1.8, s)), this.renderer.setSize(e, n, !1)); let r = Xt(1.03 - e / n, 0, .57), o = 1 + r * .34, a = Xt(this.serving, .07, .94); this.waxScale = (1.087 + r * .276) * (this.wicks.length === 3 ? .82 : 1); let l = Jt(.211 + r * .041, .368, a) + this.motion * .004 * Math.sin(t * .57); this.frostingY = ye * (o + this.motion * Math.sin(t * 1.6) * .004), this.cake.group.scale.y = this.frostingY / ye; let c = Math.cos(l), h = Math.sin(l), u = (w, v) => zi * (c * (w - ka) - h * v) / (zi - c * v - h * (w - ka)), d = u(-.006, 1.974), f = u(this.frostingY + .225 + this.waxScale * 1.538, -.1), m = Math.min(e * .222, n * .715 / (f - d)), _ = Math.min(e * .231, n * .202), g = Jt(n + d * m, n * .6 - _ * .95, a); this.scale = Jt(m, _, a); let p = this.camera; if (p.position.set(0, ka + zi * h, zi * c), p.lookAt(0, ka, 0), p.aspect = e / n, p.fov = 2 * Math.atan(n / (2 * zi * this.scale)) * 180 / Ut, p.updateProjectionMatrix(), p.projectionMatrix.elements[9] = 2 * (g / n + .92 * (1 - this.rise)) - 1, p.projectionMatrixInverse.copy(p.projectionMatrix).invert(), p.updateMatrixWorld(), this.cue.y = Jt(oe((1 - (f - d) * m / n) * .498, .133, .34), .16 + .063 * r, a), this.pivot.rotation.y = this.motion * (vt.x * .056 + Math.sin(t * .73) * .018), this.pivot.rotation.x = this.motion * vt.y * .004, this.serving >= 0) { let w = Pn(ze(this.serving, .052, .96)), v = zi * (1 / Math.max(67e-5, (1 - w) ** 1.84) - 1), y = (g - n * .25) / (this.scale * zi); this.cake.group.position.set(0, v * (c * y - h), -v * (c + h * y)), this.cake.group.rotation.y = -1.03 * w, this.cake.group.visible = w < .998 } } screen(t) { return t.project(this.camera), { x: (t.x + 1) * vt.w / 2, y: (1 - t.y) * vt.h / 2 } } candles(t, e) { for (let n of this.wicks) { let { candle: s, flame: r, side: o, target: a } = n, l = Math.sign(o) || -1, c = ze(this.flying, o > 0 ? .074 : 0, o > 0 ? 1 : .934), h = Qe(c), u = this.leaving, d = Math.sin(h * Ut), f = Math.sin(Xt(c, .73, 1) * Ut), m = vt.w / (2 * this.scale) + 1.64; n.hover = Ln(n.hover, n.over ? 1 : 0, e, 10); let _ = Math.sin(t * 1.65 + o) * .004 * this.motion; s.body.position.set(o * this.waxScale * .525 + l * m * (1 - h + u * u), this.frostingY + .218 + _ + .84 * (1 - h) + d * .91 - f * .051 + 2.47 * u, -.14 + d * .7 + u * .97), s.body.rotation.set(-d * .17, l * ((1 - h) * 2.8 + u * 2.36), -l * (.027 + (1 - h) * .88 + u * .72 + n.hover * .043) + _), s.body.scale.setScalar(this.waxScale * (1 + .031 * n.hover)), s.body.visible = c > 0 && u < 1, s.glow.intensity = r.life * (1.14 + .09 * Math.cos(t * 9 + o) + .075 * Math.sin(t * 14.3)), s.ember.emissiveIntensity = 1.4 * r.life, r.wick = this.screen(s.wick.getWorldPosition(Es)), r.size = this.scale * this.waxScale * .357 * (1 + n.hover * .12); let g = this.screen(s.body.getWorldPosition(Es)), p = r.wick.y - r.size * 1.34; a.place(g.x, (p + g.y) / 2, this.waxScale * this.scale * .99, g.y - p + 12) } } blade(t, e) { let n = this.knife.body, [s, r, o, a, l, c] = this.knifePose; this.bladeHover = Ln(this.bladeHover, this.bladeOver ? 1 : 0, e, 9), this.knife.reflection.offset.x = .132 * Math.cos(t * 1.8) + this.bladeHover * .19; let h = .011 * Math.sin(t * 2.3); n.position.set(s + this.drag.x, r + this.frostingY + this.drag.y + .047 * Math.sin(t * 2), o), n.rotation.set(c + this.bladeHover * .33 + h * 3, a - Ut / 2, l + h + .039 * this.bladeHover, "YXZ"); let u = this.screen(Es.set(0, this.frostingY + 2.53, 0)).y; this.cutArea.place(vt.w / 2, (u + vt.h) / 2, this.scale * 4.72, vt.h - u) } serve(t, e) { let n = this.cake.pieces[0], s = this.serving, r = Qe(ze(s, 0, .84)), o = Qe(ze(s, .71, .97)), a = Qe(ze(s, .12, .78)), l = .019 * Math.sin(1.48 * t) * o, c = this.dismiss, h = 1.61 + .055 * Math.sin(.9 * t) + vt.x * .129; this.plateHover = Ln(this.plateHover, this.plateOver ? 1 : 0, e, 7); let u = -vt.x * .024 * o + .039 * this.press, d = l - .074 * this.press + .055 * this.plateHover; this.dish.position.set(1.4 * (1 - a) - 3.5 * c, d - (1 - a + c) * vt.h / this.scale, -3.4 * c), this.dish.rotation.set(.012 * Math.cos(t * 1.65) + c * .14, 0, u), this.shadow.material.opacity = o * (1 - this.eating); let f = -Math.sin(h) * 1.03; n.position.set(f * r, d + .09 + r * .101 + .8 * Math.sin(r * Ut) + .23 * (r - o) + u * f, Jt(.43, -Math.cos(h), r) + .81 * Math.sin(r * Ut)), n.rotation.set(-.13 * Math.sin(r * Ut), r * h, u - .09 * Math.sin(r * Ut), "ZXY"), n.scale.y = Jt(this.frostingY / ye, 1, r) * (1 - .057 * this.press); let m = this.screen(Es.set(.21 * this.eating, 1.054, 0)); this.biteArea.place(m.x, m.y, this.scale * 2.87, this.scale * 2.62) } async blow(t) { let { target: e, flame: n, side: s } = t; e.el.hidden = !1, await new Promise(r => { e.el.onclick = () => r() }), e.el.remove(), t.over = !1, xe.play("blow"), await Lt.animate(Xe.blow, r => { n.wind = (Math.sign(s) || 1) * Xt(r, 0, .88), n.life = (1 - Xt(r, .23, 1)) * (1 + .19 * Math.sin(r * Ut * 2)) }, Ce), this.air.smoke(n) } async makeWish() { _e("candles"), xe.play("flight"), await Lt.animate(Xe.candleFlight, e => { this.flying = e }, Ce), xe.play("ignite"), await Lt.animate(Xe.ignite, e => { this.wicks.forEach(({ flame: n, side: s }) => { let r = ze(e, s > 0 ? .21 : 0, 1); n.life = Rs(r) + .26 * Math.sin(r * Ut) ** 2 }) }, Ce), _e("blow"); let t = this.cue.show("blow"); await Promise.all(this.wicks.map(e => this.blow(e))), await t, await Promise.all([this.cue.hide(), Lt.wait(Xe.smoke)]), await Lt.animate(Xe.candleExit, e => { this.leaving = e }), this.wicks.forEach(e => { e.candle.body.visible = !1 }), this.air.flames = [] } waitForCut() { return new Promise(t => { let e = this.cutArea.el; e.hidden = !1, e.style.cursor = "grab"; let n; e.onpointerenter = () => { this.bladeOver = !0 }, e.onpointerleave = () => { this.bladeOver = !1 }, e.onpointerdown = r => { !r.isPrimary || r.button !== 0 || (e.setPointerCapture(r.pointerId), this.dragging = !0, e.style.cursor = "grabbing", n = { x: r.clientX, y: r.clientY }) }, e.onpointermove = r => { !this.dragging || !r.isPrimary || (this.drag.x = oe((r.clientX - n.x) / this.scale, -.64, 1.26), this.drag.y = oe((n.y - r.clientY) / this.scale, -.72, .78)) }, e.onpointercancel = () => { this.dragging = !1, e.style.cursor = "grab", this.drag.x = this.drag.y = 0 }; let s = () => { this.bladeOver = !1, this.dragging = !1, e.remove(), t() }; e.onpointerup = r => { r.isPrimary && this.dragging && s() }, e.onclick = s }) } async sliceCake() { _e("knife"), this.knife.body.visible = !0; let t = [vt.w / (2 * this.scale) + 1, 2.3, 1.3, 1.42, .12, -1.1]; xe.play("knife"), await Lt.animate(Xe.knifeEntry, a => { this.knifePose = As(t, xc, a), this.knifePose[1] += .21 * Math.sin(Ut * a) }), this.air.burst(this.screen(this.knife.point.getWorldPosition(Es)), "magic", 6, .47), _e("cut"); let e = this.cue.show("cut"); await this.waitForCut(), await e, _e("slicing"); let n = this.cue.hide(), s = [...xc]; s[0] += this.drag.x, s[1] += this.drag.y, this.drag.x = this.drag.y = 0; let r = a => [0, .19, 0, a * Je / 2, .1, a * .21]; await Lt.animate(Xe.cut * .12, a => { this.knifePose = As(s, r(1), a), this.motion = 1 - a }); for (let a of [1, -1]) { let l = [0, -this.frostingY + .048, 0, a * Je / 2, .008, .01]; xe.play("cut"), await Lt.animate(Xe.cut * .16, h => { this.knifePose = As(r(a), l, h), this.knifePose[2] += Math.sin(h * 3.8 * Ut) * .084, this.split = a === 1 ? .12 * h : .12 + .39 * h, this.cake.separate(this.split) }, Pn); let c = this.screen(Es.set(a * .98, .44, 1.74)); this.air.burst(c, "crumb", 9, .56), await Lt.animate(Xe.cut * .1, h => { this.knifePose = As(l, r(a), h) }), a === 1 && await Lt.animate(Xe.cut * .14, h => { this.knifePose = As(r(1), r(-1), h), this.knifePose[1] += .69 * Math.sin(h * Ut), this.knifePose[4] += .31 * Math.sin(h * Ut) }) } await n; let o = [-vt.w / this.scale - 2, 1.61, .07, -1.23, .7, 1]; await Lt.animate(Xe.cut * .22, a => { this.knifePose = As(r(-1), o, a), this.cake.separate(Jt(this.split, 1, a)) }), this.knife.body.visible = !1 } async takeBites() { _e("serve"); let t = this.cake.pieces[0]; this.world.attach(t), this.dish.visible = !0, this.serving = 0; let e = Lt.wait(Xe.serve * .836).then(() => xe.play("plate")); await Lt.animate(Xe.serve, l => { this.serving = l }, Ce), await e; let n = new Ba(t, this.cake.filling), s = this.biteArea.el; s.onpointerenter = () => { this.plateOver = !0 }, s.onpointerleave = () => { this.plateOver = !1 }, s.hidden = !1, _e("bite"); let r = this.cue.show("bite"), o = 0, a; for (s.onclick = () => { o++, a?.() }; n.eaten < 1;) { o || await new Promise(c => { a = c }), a = void 0, o--, await Lt.animate(Xe.bite * .24, c => { this.press = c }, Rs); let l = t.localToWorld(n.nibble()); this.air.burst(this.screen(l), "crumb", 27, 1.12), this.eating = n.eaten, xe.play("bite"), await Lt.animate(Xe.bite * .76, c => { this.press = Math.cos(c * Ut * 2) * (1 - c) ** 2 }, Ce) } s.remove(), await r, await this.cue.hide() } async play() { let t = Lt.onFrame(this.draw); te("table").style.visibility = "visible", _e("cake"), await Lt.animate(Xe.cakeRise, e => { this.rise = Qe(e), this.sky.night = Xt(e, 0, .83), this.sky.dust = Jt(.48, 1, Pn(e)) }, Ce), await this.makeWish(), await this.sliceCake(), await this.takeBites(), this.cloth = new za, await this.cloth.play(e => { this.dismiss = e }), t(), this.world.environment?.dispose(), Da(this.world), this.cloth.dispose(), this.renderer.dispose() } }; var Rn = birthday.timing, Vu = i => { let t = i.getBoundingClientRect(); return { x: t.left + t.width / 2, y: t.top + t.height / 2 } }, Qg = (i, t) => Math.hypot(i.x - t.x, i.y - t.y); function jg() {
		te("sender").textContent = `From:
${Vi(birthday.from)}`, te("recipient").textContent = `To:
${Vi(birthday.to)}`; let { greeting: i, paragraphs: t, closing: e, signature: n } = birthday.letter, s = te("writing"), r = (o, a, l = s) => { let c = document.createElement(o); return c.textContent = Vi(a), l.append(c), c }; r("h1", i); for (let o of t) r("p", o); r("strong", n, r("footer", e)), te("finished").textContent = birthday.instructions.finish
	} var Ha = class {
		constructor(t, e) {
			O(this, "cue", t); O(this, "air", e); O(this, "post", te("post")); O(this, "packet", te("packet")); O(this, "hinge", te("hinge")); O(this, "flap", te("flap")); O(this, "stamp", te("stamp")); O(this, "seal", te("seal")); O(this, "sheet", te("letter")); O(this, "writing", te("writing")); O(this, "finish", te("finished")); O(this, "daylight", te("daylight")); O(this, "sprays", te("sprays")); O(this, "w", 0); O(this, "h", 0); O(this, "ew", 0); O(this, "eh", 0); O(this, "letterW", 0); O(this, "letterH", 0); O(this, "diameter", 0); O(this, "tall", !1); O(this, "entered", 0); O(this, "attached", !1); O(this, "holding", !1); O(this, "snapping", !1); O(this, "hovering", !1); O(this, "pressure", 0); O(this, "settle", 0); O(this, "hover", 0); O(this, "returning", !1); O(this, "fold", 0); O(this, "pull", 0); O(this, "home", { x: 0, y: 0 }); O(this, "pos", { x: 0, y: 0 }); O(this, "dragOffset", { x: 0, y: 0 }); O(this, "draw", (t, e) => {
				(vt.w !== this.w || vt.h !== this.h) && this.layout(); let { w: n, h: s, eh: r, ew: o, pull: a, fold: l, entered: c, tall: h } = this, u = Xt(c, 0, .82); this.daylight.style.opacity = String(u), this.daylight.style.setProperty("--sun", `${Math.sin(t * .31) * 1.6 + vt.x * .7}%`), this.sprays.style.opacity = String(Xt(c, .13, 1)), this.sprays.style.transform = `translate(${-vt.x * 9}px,${Math.cos(t * .5) * 4 - vt.y * 9}px) scale(${1 + .39 * (1 - u)})`; let d = Qe(ze(c, 0, .93)), f = (1 - l) * d, m = s * (h ? .483 : .56), _ = Jt(s / 2, m, d) + Math.sin(t * 1.32) * 3.1 * f; this.cue.y = oe((m - r / 2) / s * .53, .142, .234); let g = Jt(_, s * .64, l), p = Jt(g, s + r * 1.29, Qe(ze(a, .16, 1))), w = (1 - d) * -11 + f * (-2.6 + .42 * Math.sin(t * .86) + vt.x * 1.21), v = .023 + .977 * d + .016 * Math.sin(Ut * d); if (this.packet.style.opacity = String(Xt(c, 0, .21)), this.packet.style.transform = `translate(${(n - o) / 2}px,${p - r / 2}px) perspective(${o * 3}px)
      rotateZ(${w}deg) rotateY(${vt.x * 3.8 * f}deg) rotateX(${vt.y * -3.6 * f + (1 - d) * 42}deg) scale(${v})`, this.hinge.style.zIndex = l >= .5 ? "1" : "4", this.hinge.style.filter = `drop-shadow(0 ${2 + 9 * Math.sin(l * Ut)}px ${3 + 4 * Math.sin(l * Ut)}px #5b291754)`, this.flap.style.transform = `rotateX(${l * 180}deg)`, this.attached || this.positionSeal(t, e, _), this.sheet.style.visibility = l ? "visible" : "hidden", !l) return; let y = Qe(ze(a, 0, .93)), A = Jt(o * .94 / this.letterW, 1, Xt(a, .25, 1)), E = s * .445 - this.letterH / 2, C = Math.sin(y * Ut), L = g - r * .436, M = Jt(L, E, y) - s * .057 * C + Math.sin(t * 1.14) * y * 1.6, S = Math.max(0, this.letterH - (p + r * .466 - M) / A), P = .46 * Math.sin(t * .66) * y + 2.74 * C * (this.returning ? -1 : 1); this.sheet.style.clipPath = S ? `inset(-12px -12px ${S}px)` : "none", this.sheet.style.transform = `translate(-50%,${M - p + r / 2}px) perspective(1500px)
      rotateX(${-11 * C + vt.y * 1.41 * y}deg) rotateY(${vt.x * 2.5 * y}deg)
      rotateZ(${P}deg) scale(${A})`, this.sheet.style.setProperty("--crease", `${122 * (1 - y) - 15}%`)
			}); jg()
		} layout() { this.w = vt.w, this.h = vt.h, this.tall = this.w <= this.h, this.ew = Math.min(770, this.w * (this.tall ? .865 : .557), this.h * (this.tall ? .694 : .795)), this.eh = this.ew * .61, this.diameter = Math.max(54, this.ew * (this.tall ? .224 : .188)), this.post.style.setProperty("--ew", `${this.ew}px`), this.post.style.setProperty("--eh", `${this.eh}px`), this.post.style.setProperty("--diameter", `${this.diameter}px`), this.letterW = Math.min(this.w * .89, Math.max(460, this.h * .78), 680), this.letterH = Math.min(this.h * (this.h < 470 ? .716 : .75), 785), this.sheet.style.width = `${this.letterW}px`, this.sheet.style.height = `${this.letterH}px`; let t = oe(Math.min(this.h * .034, this.letterW * .063), 19, 33); for (this.sheet.style.setProperty("--hand-size", `${t}px`); t > 19 && this.writing.scrollHeight > this.writing.clientHeight + 1;)t = Math.max(19, t - .5), this.sheet.style.setProperty("--hand-size", `${t}px`) } positionSeal(t, e, n) { let s = Xt(this.entered, .38, 1), r = this.diameter, o = Math.sin(2.15 * t) * r * .029; this.home = { x: this.w / 2 + (this.tall ? 0 : .714 * this.ew) + (1 - s) * r * 1.74, y: n + (this.tall ? this.eh / 2 + r * 1.13 : r * .19) + o + r * (1 - s) }, !this.holding && !this.snapping && (this.pos = this.home), this.hover = Ln(this.hover, this.holding ? 1.7 : this.hovering ? 1 : 0, e, 11); let a = s * (1 + this.hover * .058 + this.pressure), l = Jt((1 - s) * 56 - 11 + Math.sin(t * 1.83) * 3 + this.hover * 6, -2.6, this.settle); this.seal.style.transform = `translate(-50%,-50%) translate(${this.pos.x}px,${this.pos.y}px) rotate(${l}deg) scale(${a})` } get near() { return Qg(this.pos, Vu(this.stamp)) < this.diameter * .456 } async drop(t = !1) { if (this.snapping || !this.holding) return !1; let e = !t && this.near; this.snapping = !0, this.holding = !1, this.seal.classList.remove("dragging"); let n = this.pos; return await Lt.animate(Rn.snap, s => { let r = e ? Vu(this.stamp) : this.home, o = e ? Rs(ze(s, 0, .78)) : Pn(s); this.pos = { x: Jt(n.x, r.x, o), y: Jt(n.y, r.y, o) }, e && (this.settle = o, this.pressure = -.112 * Math.sin(Ut * ze(s, .32, 1))) }, Ce), this.stamp.classList.remove("near"), this.snapping = !1, e ? (this.attached = !0, this.stamp.hidden = !0, this.seal.className = "attached", this.seal.removeAttribute("style"), this.seal.disabled = !0, this.flap.append(this.seal), xe.play("seal"), this.air.burst(this.pos, "magic", 38, 1.28), !0) : !1 } waitForSeal() { let t = this.seal; return t.disabled = !1, new Promise(e => { let n = async (r = !1) => { await this.drop(r) && e() }, s = (r, o) => { this.pos = { x: oe(r, 0, this.w), y: oe(o, 0, this.h) }, this.stamp.classList.toggle("near", this.near) }; t.onpointerenter = () => { this.hovering = !0 }, t.onpointerleave = () => { this.hovering = !1 }, t.onpointerdown = r => { !r.isPrimary || r.button !== 0 || this.snapping || this.attached || (t.setPointerCapture(r.pointerId), this.holding = !0, this.dragOffset = { x: this.pos.x - r.clientX, y: this.pos.y - r.clientY }, t.classList.add("dragging")) }, t.onpointermove = r => { t.hasPointerCapture(r.pointerId) && s(r.clientX + this.dragOffset.x, r.clientY + this.dragOffset.y) }, t.onpointerup = r => { t.hasPointerCapture(r.pointerId) && (s(r.clientX + this.dragOffset.x, r.clientY + this.dragOffset.y), n()) }, t.onlostpointercapture = () => { this.holding && n(!0) }, t.onkeydown = r => { if (this.attached || this.snapping) return; let o = { ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, ArrowDown: { x: 0, y: 1 }, ArrowUp: { x: 0, y: -1 } }; if (o[r.key]) { r.preventDefault(), this.holding = !0; let a = this.diameter * .36; s(this.pos.x + o[r.key].x * a, this.pos.y + o[r.key].y * a), t.setAttribute("aria-label", this.near ? "Heart in position. Press Enter to seal." : "Move the heart toward the dotted seal with the arrow keys.") } else["Enter", " ", "Escape"].includes(r.key) && (r.preventDefault(), n(r.key === "Escape")) } }) } async read() { _e("reading"), this.sheet.inert = !1, await Lt.wait(Rn.readingDelay), this.finish.hidden = !1; let t = n => { this.finish.style.transform = `translate(-50%, -50%) translateY(${(1 - n) * 14}px)`, this.finish.style.opacity = String(n) }, e = new Promise(n => { this.finish.onclick = () => n() }); await Lt.animate(Rn.button, t), await e, this.sheet.inert = !0, this.finish.disabled = !0, await Lt.animate(Rn.button * .55, n => t(1 - n)), this.finish.hidden = !0 } async play() { _e("envelope"), this.post.hidden = !1, this.seal.disabled = !0, this.daylight.style.opacity = this.sprays.style.opacity = this.packet.style.opacity = "0", this.seal.style.transform = "scale(0)"; let t = Lt.onFrame(this.draw); xe.play("paper"), await Lt.animate(Rn.envelopeEntry, n => { this.entered = n }, Ce), _e("seal"); let e = this.cue.show("seal", !0); return await this.waitForSeal(), await e, await this.cue.hide(), _e("opening"), xe.play("paper"), await Lt.animate(Rn.flap, n => { this.fold = n }), xe.play("paper"), await Lt.animate(Rn.letterSlide, n => { this.pull = n }, Ce), await this.read(), _e("return"), this.returning = !0, xe.play("paper"), await Lt.animate(Rn.letterSlide, n => { this.pull = 1 - n }, Ce), xe.play("paper"), await Lt.animate(Rn.flap, n => { this.fold = 1 - n }), await Lt.wait(Rn.snap), t }
	}; function Tr(i, t, e, n, s, r) { i.save(), i.translate(e, n), i.scale(1, .91), i.rotate(t() * Yt); let o = i.createRadialGradient(0, 0, 0, 0, 0, s); o.addColorStop(0, "#88401506"), o.addColorStop(.74, "#99400413"), o.addColorStop(.91, "#a4471230"), o.addColorStop(.99, "#79380726"), o.addColorStop(1, "#87370705"), i.globalAlpha = r, i.fillStyle = o, i.fillRect(-s, -s, s * 2, s * 2); for (let a = 0; a < 6; a++) { let l = s * (.968 + t() * .065); for (let c = 0; c < 390; c++) { let h = Yt * c / 390, u = .42 + .24 * Math.cos(3 * h) + .17 * Math.sin(h * 6) + .17 * Math.sin(8 * h); u < .16 || t() < .08 || (i.globalAlpha = Math.min(1, r * u * (t() * .56 + .08)), i.strokeStyle = "#763408", i.lineWidth = .6 + u * t() * 9, i.beginPath(), i.arc(0, 0, l + Math.sin(h * 21) * .94 + t() * 1.2, h, h + .026), i.stroke()) } } for (let a = 0; a < 55; a++) { let l = t() * Yt, c = s * (.69 + t() * .72); i.globalAlpha = t() * .57 * r, i.fillStyle = "#71380d", i.beginPath(), i.arc(Math.cos(l) * c, Math.sin(l) * c, t() ** 5 * 7 + .8, 0, Yt), i.fill() } i.restore() } function Hu(i) { let t = i ? 800 : 1040, e = i ? 960 : 640, n = Me(t, e), s = Re(i ? 99 : 824), r = n.createLinearGradient(0, 0, t, e); r.addColorStop(0, i ? "#f3d3a0" : "#d3965e"), r.addColorStop(.36, i ? "#fff1d2" : "#f5cb90"), r.addColorStop(.79, i ? "#ffeaca" : "#e4ae72"), r.addColorStop(1, i ? "#f6d7a2" : "#d29353"), n.fillStyle = r, n.fillRect(0, 0, t, e); for (let o of [6, 18, 41, 118, 280, 720]) { let a = Me(o), l = a.createImageData(o, o); for (let c = 0; c < l.data.length; c += 4) { let h = s() * 255; l.data.set([h, h * .95, h * .87, 255], c) } a.putImageData(l, 0, 0), n.globalAlpha = o === 720 ? .32 : .115, n.globalCompositeOperation = "soft-light", n.drawImage(a.canvas, 0, 0, t, e) } n.globalCompositeOperation = "source-over", n.globalAlpha = 1; for (let o = 0; o < 32800; o++) { let a = s() * t, l = s() * e, c = s() ** 4 * 8; n.strokeStyle = o % 2 ? "#53290525" : "#fffbdf3d", n.lineWidth = s() * (o % 11 === 0 ? 2.4 : 1.1), n.beginPath(), n.moveTo(a, l), n.lineTo(a + 1 + c * Math.cos(o), l + .9 + c * Math.sin(o)), n.stroke() } for (let o = 0; o < 4; o++) { n.save(), n.translate([0, t, t, 0][o], [0, 0, e, e][o]), n.rotate(o * Ut / 2); let a = n.createLinearGradient(0, 0, 0, 60); a.addColorStop(0, "#6d341075"), a.addColorStop(.11, "#9249162c"), a.addColorStop(1, "#af551000"), n.fillStyle = a, n.fillRect(0, 0, o % 2 ? e : t, 60); for (let l = 0; l < 1400; l++)n.fillStyle = "#77380110", n.beginPath(), n.arc(s() * Math.max(t, e), s() ** 5 * 40, .4 + s() * 4, 0, Yt), n.fill(); n.restore() } return i ? (Tr(n, s, 764, 69, 119, .32), Tr(n, s, -29, 873, 138, .29)) : (Tr(n, s, 23, 172, 156, .71), Tr(n, s, 952, 562, 157, .39), Tr(n, s, 791, -41, 137, .39)), `url(${n.canvas.toDataURL("image/jpeg", .94)})` } function t_(i, t, e, n, s) { i.save(), i.translate(e, n), i.rotate(t() * Yt); for (let r = 0; r < 6; r++) { i.rotate(Yt / 6); let o = i.createRadialGradient(0, 0, 0, 0, 0, s); o.addColorStop(0, "#995535"), o.addColorStop(.5, t() < .5 ? "#f0b69d" : "#ffe6cc"), o.addColorStop(1, "#fffdf6"), i.fillStyle = o, i.beginPath(), i.ellipse(0, -s * .5, s * .38, s * (.43 + t() * .19), .35, 0, Yt), i.fill() } i.fillStyle = "#d29239", i.beginPath(), i.arc(0, 0, s * .22, 0, Yt), i.fill(), i.restore() } function e_() { let i = Me(620, 720), t = Re(922); for (let e = 0; e < 8; e++) { let n = 110 + e * 62, s = (680 - e * 52) * (.79 + .18 * t()), r = 45 * t(); i.strokeStyle = e % 2 ? "#9e7944" : "#898052", i.lineWidth = 1.7 + 2 * t(), i.beginPath(), i.moveTo(r, 720), i.quadraticCurveTo(r + n * .42, 720 - s * .62, n, 720 - s), i.stroke(); for (let o = 2; o <= 15; o++) { let a = o / 15, l = r * (1 - a * a) + n * a * (.84 + .16 * a), c = 720 - s * a * (1.24 - .24 * a), h = Math.atan2(-s, n) + (o % 2 ? 1 : -1) * t(), u = t() * 95 + 27, d = l + u * Math.cos(h), f = c + u * Math.sin(h); if (i.lineWidth = 1.3, i.beginPath(), i.moveTo(l, c), i.quadraticCurveTo((d + l) / 2, f + .19 * (c - f), d, f), i.stroke(), o < 6) { i.save(), i.translate(l, c), i.rotate(h); let m = i.createLinearGradient(0, -12, 0, 12); m.addColorStop(0, "#8c885c"), m.addColorStop(.46, "#b3b585"), m.addColorStop(.5, "#737548"), m.addColorStop(1, "#96935e"), i.fillStyle = m, i.beginPath(), i.moveTo(0, 0), i.quadraticCurveTo(u * .4, -29, u + 7, 0), i.quadraticCurveTo(u * .52, 23, 0, 0), i.fill(), i.restore() } else for (let m = 0; m < 4; m++)t_(i, t, d + t() * 28, f + t() * 32, 6 + t() * 10) } } return `url(${i.canvas.toDataURL()})` } function Gu() { let i = te("post"); i.style.setProperty("--kraft", Hu(!1)), i.style.setProperty("--parchment", Hu(!0)), i.style.setProperty("--spray", e_()); let t = Re(193); for (let e = 0; e < 18; e++) { let n = document.createElement("i"), s = (e % 2 ? .73 : .01) + t() * .25, r = t(); n.style.left = `${s * 100}%`, n.style.top = `${r * 100}%`, n.style.setProperty("--petal-size", `${1.1 + t() ** 1.4 * 3.8}vmin`), n.style.setProperty("--angle", `${t() * 360}deg`), te("sprays").append(n) } } var vc = { peony: { whorls: [[11, 1, .91, .04], [10, .83, .91, -.04], [9, .67, .96, .1], [8, .52, 1, .1], [8, .38, .8, .16], [6, .235, .91, .06]], eye: .12, silhouette: "M122 222 C81 186 11 151 19 74 Q17 48 35 51 Q40 27 61 37 Q74 4 96 23 Q118 5 142 26 C164 8 181 29 185 38 C221 26 232 83 210 128 Q192 182 122 222Z" }, rose: { whorls: [[7, 1, 1.25, .12], [7, .84, 1.29, .16], [6, .69, 1.26, .27], [5, .54, 1.31, .32], [5, .398, 1.29, .34], [4, .262, 1.32, .37], [4, .15, 1.38, .29]], eye: .04, silhouette: "M123 220 Q32 194 18 109 C1 42 54 12 104 23 C158 18 221 18 225 76 Q230 145 123 220Z" }, cosmos: { whorls: [[9, 1, .89, .04], [8, .8, .84, -.03]], eye: .268, silhouette: "M122 224 C103 188 36 168 26 90 C13 37 42 31 61 28 Q74 5 99 25 Q124 3 144 26 Q161 13 186 33 C244 35 208 123 170 167Z" }, daisy: { whorls: [[18, 1, .56, .025], [16, .86, .51, -.046], [15, .66, .52, .04]], eye: .278, silhouette: "M119 222 C105 183 33 116 43 56 Q54 10 119 22 Q172 7 191 46 C223 102 140 201 119 222Z" } }; function n_(i, t) { let e = Me(240, 232), n = Re(316), s = new Path2D(t.silhouette), r = e.createRadialGradient(111, 192, 11, 121, 167, 164); r.addColorStop(0, "#842345"), r.addColorStop(.42, i), r.addColorStop(1, i), e.fillStyle = r, e.shadowBlur = 12, e.shadowOffsetY = 6, e.shadowOffsetX = 4, e.shadowColor = "#6921358e", e.fill(s), e.shadowColor = "transparent", e.clip(s); let o = e.createLinearGradient(2, 175, 236, 118);["#6c193e89", "#af38552e", "#fff0d94b", "#fff8f741", "#9828470a", "#72183632", "#fff1ddb2", "#fffced39", "#8a214059"].forEach((l, c) => o.addColorStop(c / 8, l)), e.fillStyle = o, e.fillRect(0, 0, 240, 232); let a = e.createLinearGradient(0, 18, 0, 216); a.addColorStop(0, "#fffde6bf"), a.addColorStop(.14, "#fff4de44"), a.addColorStop(.35, "#fff4ed12"), a.addColorStop(.72, "#6517326b"), a.addColorStop(1, "#731832bc"), e.fillStyle = a, e.fillRect(0, 0, 240, 232); for (let l = 0; l < 107; l++) { let c = n() * 2 - 1; e.strokeStyle = l % 3 ? "#fffdea28" : "#80082a19", e.lineWidth = .35 + n() * 1.02, e.beginPath(), e.moveTo(124 + c * 9, 212), e.bezierCurveTo(129 + c * 66, 115 + n() * 40, 121 + c * 99, 110, 120 + c * 136, n() * 79 - 6), e.stroke() } return e.lineWidth = 4.7, e.strokeStyle = "#fff6e970", e.stroke(s), e.beginPath(), e.moveTo(22, 104), e.bezierCurveTo(16, -44, 175, 58, 222, 31), e.strokeStyle = "#fffad984", e.lineWidth = 4, e.stroke(), e.canvas } function i_() { let i = Me(192); i.translate(96, 96); let t = Re(8), e = i.createRadialGradient(-13, -14, 0, 0, 0, 89); e.addColorStop(0, "#c87823"), e.addColorStop(.65, "#e49a28"), e.addColorStop(.82, "#88411e"), e.addColorStop(1, "#65202c00"), i.fillStyle = e, i.fillRect(-96, -96, 192, 192); for (let n = 0; n < 270; n++) { let s = n * 2.39996, r = Math.sqrt(n) * 4.84 + t() * 5, o = r * Math.sin(s), a = r * Math.cos(s), l = t() * 2 + 2.7; i.fillStyle = "#7d3616b5", i.beginPath(), i.arc(o + 1.3, a + 2.3, l + 1.2, 0, Yt), i.fill(), i.fillStyle = ["#ffde65", "#f6b13e", "#ffc931", "#ffefae"][n % 4], i.beginPath(), i.arc(o, a, l, 0, Yt), i.fill(), i.fillStyle = "#fffaf3c7", i.fillRect(o - 1, a - 2, 2, 2) } return i.canvas } function s_(i) { let t = Me(288); t.translate(144, 144); let e = t.createRadialGradient(0, 0, 0, 0, 0, 135); e.addColorStop(0, "#6e1939"), e.addColorStop(.73, i), e.addColorStop(1, "#a1484a"), t.fillStyle = e, t.shadowColor = "#480e26bb", t.shadowBlur = 17, t.shadowOffsetY = 7, t.beginPath(); for (let n = 0; n <= 132; n++) { let s = n / 132 * Yt, r = 110 + 3 * Math.cos(s * 11); t.lineTo(Math.cos(s) * r, Math.sin(s) * r) } return t.fill(), t.canvas } function Wu(i, t, e, n) { let { silk: s, variety: r, phase: o } = t; for (let [a, l] of r.whorls.entries()) { let [c, h, u, d] = l, f = a / r.whorls.length; for (let m = 0; m < c; m++) { let _ = m * 8.23 + a * 7.1 + o, g = .035 + .11 * Math.cos(_) + .184 * f, p = Xt(n, Math.max(0, g), .82 + f * .17); if (p <= 0) continue; let w = e * h * (.98 + .057 * Math.cos(_)) * p, v = w * u * Jt(.31, 1, p); i.save(), i.rotate(Yt * m / c + a * 1.29 + Math.sin(_) * .059 + (1 - p) * .75), i.transform(1, 0, d * (1.7 - .7 * p), 1, 0, 0), i.drawImage(s, -v * .6, -w * 1.086, v * 1.2, w * 1.16), i.restore() } } } var bc = class { constructor() { O(this, "field", []); O(this, "center", i_()); O(this, "layer", new _i("garden")); O(this, "columns"); O(this, "rows"); O(this, "growth", 0); O(this, "closing", !1); O(this, "draw", t => { let e = this.layer.begin(1.55), { flowerSpread: n, bloom: s, flowerRetreat: r, closeBloom: o } = birthday.timing, a = this.closing ? r : n, l = Math.max(.001, this.closing ? o : s), c = Math.max(vt.w / (this.columns * 2), vt.h / (this.rows * Math.sqrt(3))); for (let h = this.field.length - 1; h >= 0; h--) { let u = this.field[h], d = oe((this.growth * (l + a) - u.delay * a) / l), f = this.closing ? 1 - d : d; f > 0 && this.drawFlower(e, u, f, c, t) } }); let t = Re(15440), e = birthday.colors.flowers, n = birthday.flowerTypes; if (!e.length || !n.length || n.some(c => !Object.hasOwn(vc, c))) throw new Error("Choose at least one flower color and a variety: peony, cosmos, rose or daisy."); let s = Math.sqrt(vt.w * vt.h / (vt.w < 630 ? 41 : 64)); this.columns = Math.max(1, Math.round(vt.w / (2 * s))), this.rows = Math.max(1, Math.round(vt.h / (Math.sqrt(3) * s))); let r = new Map, o = new Map, a = (c, h, u = !1) => { let d = Math.hypot(c, h * .866), f = n[d ? Math.floor(t() * n.length) : 0], m = e[d ? Math.floor(t() * e.length) : 0], _ = `${f}:${m}`; r.has(m) || r.set(m, s_(m)), o.has(_) || o.set(_, { variety: vc[f], base: r.get(m), silk: n_(m, vc[f]), phase: o.size * 1.74 }); let g = d ? u ? .275 + t() * .23 : .777 + t() * (d < 1.21 ? .096 : .281) : 1.174; this.field.push({ x: c, y: h, size: g, rotation: t() * Yt, art: o.get(_), delay: d ? d + .21 * Math.sin(Math.atan2(h, c) * 3 + d) + t() * .17 : 0 }) }; for (let c = -this.rows; c <= this.rows; c++)for (let h = -this.columns + (c % 2 ? .5 : 0); h <= this.columns; h++) { let u = () => h || c ? (t() - .5) * .134 : 0; a(oe(h + u(), -this.columns, this.columns), oe(c + u(), -this.rows, this.rows)), t() < .37 && Math.hypot(h, c) > 1.55 && h < this.columns - .49 && c < this.rows && a(h + .45, c + t() * .6, !0) } this.field.sort((c, h) => c.delay - h.delay); let l = this.field[this.field.length - 1].delay; this.field.forEach(c => { c.delay /= l }) } drawFlower(t, e, n, s, r) { let { art: o, rotation: a, size: l } = e, { w: c, h } = vt, u = c / 2 * (1 + e.x / this.columns), d = h / 2 * (1 + e.y / this.rows), f = a + r * .9, m = s * l * (1 + Math.sin(f) * .016), _ = (l < .6 ? l * .76 : .733) * s * Pn(n) * 1.321; if (t.save(), t.translate(u, d), t.rotate(a + (1 - n) * .73 + Math.sin(f) * .033), t.drawImage(o.base, -_, -_, _ * 2, _ * 2), n < 1) Wu(t, o, m, n); else { if (!o.open) { let p = Me(432); p.translate(216, 216), Wu(p, o, 180, 1), o.open = p.canvas } t.drawImage(o.open, -1.2 * m, -1.2 * m, m * 2.4, m * 2.4) } let g = m * o.variety.eye * Xt(n, .34, .96); if (g > 0 && t.drawImage(this.center, -g, -g, g * 2, g * 2), n > .21 && n < .92) { let p = Math.sin((n - .21) * Ut / .71); Lr(t, .38 * m * n, -m * n, m * .154 * p, "#fff9d5", n) } t.restore() } async reveal(t, e) { let { flowerSpread: n, bloom: s, flowerRetreat: r, closeBloom: o, fullBloom: a } = birthday.timing; _e("flowers"), xe.play("bloom"); let l = Lt.onFrame(this.draw); await Lt.animate(n + s, c => { this.growth = c }, Ce), _e("full-bloom"), await Promise.all([r_(t), Lt.wait(a)]), e(), t.style.visibility = "visible", _e("reveal"), this.closing = !0, xe.play("reveal"), await Lt.animate(r + o, c => { this.growth = c }, Ce), l(), this.layer.remove(), _e("video"), await o_(t) } }; function Xu() { let i = te("memories"); return i.loop = birthday.video.loop, i.muted = !0, i.style.objectPosition = birthday.video.position, i.src = birthday.video.src, i.load(), i } async function r_(i) { if (i.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) return; let t = new Error("The final video could not load. Check video.src and use a local video supported by this browser."); if (i.error) throw t; await new Promise((e, n) => { let s = window.setTimeout(() => a(!1), 15e3), r = () => a(!0), o = () => a(!1); function a(l) { clearTimeout(s), i.removeEventListener("loadeddata", r), i.removeEventListener("error", o), l ? e() : n(t) } i.addEventListener("loadeddata", r), i.addEventListener("error", o) }) } async function o_(i) { i.muted = birthday.video.muted; try { await i.play() } catch (t) { if (!(t instanceof DOMException) || t.name !== "NotAllowedError") throw t; i.muted = !0, await i.play(), birthday.video.muted || document.addEventListener("pointerdown", () => { i.muted = !1 }, { once: !0 }) } } async function qu(i, t) { await new bc().reveal(i, t) } async function a_() { if (!Number.isFinite(birthday.speed) || birthday.speed <= 0 || birthday.timing.creditTravel === 0 || Object.values(birthday.timing).some(c => !Number.isFinite(c) || c < 0)) throw new Error("Use positive speed and creditTravel values and nonnegative times in birthday.config.js."); Rc(), xe.listen(); let i = new Ir, t = new Pr, e = new Cr, n = new Va(i, t, e), s = Xu(), r = Promise.all([n.warmUp(), Cc()]); Gu(), await r; let o = Lt.onFrame(i.draw); Lt.onFrame(t.draw), Lt.start(), await Ic(c => { i.dust = c }), await n.play(), o(), i.layer.remove(), te("table").remove(); let l = await new Ha(e, t).play(); await qu(s, () => { l(), te("post").remove(), t.layer.remove() }), Lt.stop() } a_().catch(i => { console.error(i), Is(i instanceof Error ? i.message : "The film could not start in this browser.") });
})();

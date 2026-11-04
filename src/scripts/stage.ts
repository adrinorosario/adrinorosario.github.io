/**
 * The drifting field of triquetras behind every page.
 * On the home page they can be dragged; elsewhere they sit under a frosted veil.
 */
import { KNOT_PATH, PALETTE, caseColor, type TriquetraColor } from "../lib/triquetra";

const SVG_NS = "http://www.w3.org/2000/svg";
const STATE_KEY = "tq-state";
const HIDDEN_KEY = "tq-hidden";
const PAUSED_KEY = "tq-paused";

/** Band thickness, in units of the shape's own radius. */
const BAND = 0.17;
/** Smallest a triquetra may be drawn, in px, so it still reads as one. */
const MIN_RADIUS = 11;
const MAX_SPEED = 0.1;

interface Child {
  dx: number;
  dy: number;
  r: number;
  c: TriquetraColor;
  rot?: number;
  o?: number;
}

interface Def {
  x: number;
  y: number;
  r: number;
  c: TriquetraColor;
  o?: number;
  rot?: number;
  halo?: boolean;
  children?: Child[];
}

/** x, y and r are fractions of the square the composition is laid out in. */
const FIELD: Def[] = [
  {
    x: 0.43, y: 0.4, r: 0.27, c: "seaBlue", halo: true, rot: 0,
    children: [{ dx: 0, dy: 0, r: 0.105, c: "maroon", rot: 60 }],
  },
  { x: 0.56, y: 0.2, r: 0.058, c: "babyPink", o: 0.78, rot: 20 },
  { x: 0.47, y: 0.46, r: 0.028, c: "aqua", o: 0.95, rot: 40 },
  { x: 0.54, y: 0.43, r: 0.05, c: "jade", o: 0.85, rot: 75 },
  { x: 0.5, y: 0.53, r: 0.055, c: "turmeric", o: 0.9, rot: 10 },
  { x: 0.575, y: 0.505, r: 0.07, c: "oliveGreen", o: 0.85, rot: 200 },
  { x: 0.61, y: 0.54, r: 0.045, c: "yellow", o: 0.82, rot: 95 },
  { x: 0.62, y: 0.555, r: 0.035, c: "babyPink", o: 0.9, rot: 30 },
  { x: 0.42, y: 0.61, r: 0.055, c: "white", o: 0.85, rot: 130 },
  { x: 0.57, y: 0.655, r: 0.07, c: "aqua", o: 0.9, rot: 170 },
  { x: 0.34, y: 0.575, r: 0.02, c: "crimson", rot: 12 },
  { x: 0.3, y: 0.545, r: 0.022, c: "deepRed", rot: 84 },
  {
    x: 0.135, y: 0.565, r: 0.08, c: "white", o: 0.96, rot: 200,
    children: [{ dx: 0, dy: 0, r: 0.026, c: "deepRed", rot: 60 }],
  },
  { x: 0.25, y: 0.595, r: 0.05, c: "turmeric", o: 0.92, rot: 50 },
  { x: 0.3, y: 0.64, r: 0.052, c: "deepRed", o: 0.92, rot: 110 },
  { x: 0.24, y: 0.69, r: 0.048, c: "crimson", o: 0.95, rot: 15 },
  { x: 0.185, y: 0.68, r: 0.05, c: "yellow", o: 0.88, rot: 150 },
  { x: 0.29, y: 0.71, r: 0.04, c: "maroon", o: 0.95, rot: 70 },
  { x: 0.27, y: 0.68, r: 0.04, c: "babyPink", o: 0.8, rot: 220 },
  { x: 0.1, y: 0.1, r: 0.03, c: "yellow", rot: 18 },
  { x: 0.12, y: 0.21, r: 0.058, c: "babyPink", rot: 130 },
  { x: 0.14, y: 0.8, r: 0.022, c: "babyPink", rot: 65 },
  { x: 0.2, y: 0.84, r: 0.036, c: "seaBlue", rot: 40 },
  { x: 0.115, y: 0.875, r: 0.018, c: "white", rot: 100 },
  {
    x: 0.71, y: 0.3, r: 0.115, c: "jade", o: 0.96, rot: 180,
    children: [
      { dx: 0, dy: 0, r: 0.052, c: "aqua", rot: 60, o: 0.9 },
    ],
  },
  { x: 0.74, y: 0.13, r: 0.046, c: "yellow", rot: 35 },
  { x: 0.895, y: 0.15, r: 0.028, c: "crimson", rot: 80 },
  { x: 0.85, y: 0.245, r: 0.03, c: "turmeric", rot: 15 },
  { x: 0.9, y: 0.515, r: 0.024, c: "aqua", rot: 55 },
  { x: 0.75, y: 0.655, r: 0.02, c: "seaBlue", rot: 145 },
  { x: 0.71, y: 0.665, r: 0.04, c: "oliveGreen", o: 0.95, rot: 25 },
  {
    x: 0.83, y: 0.73, r: 0.125, c: "white", o: 0.96, rot: 40,
    children: [{ dx: 0, dy: 0, r: 0.042, c: "aqua", rot: 60 }],
  },
  { x: 0.835, y: 0.6, r: 0.018, c: "deepRed", rot: 75 },
  { x: 0.87, y: 0.61, r: 0.016, c: "maroon", rot: 10 },
  { x: 0.945, y: 0.72, r: 0.02, c: "turmeric", rot: 90 },
  { x: 0.5, y: 0.785, r: 0.03, c: "turmeric", rot: 60 },
  { x: 0.79, y: 0.885, r: 0.018, c: "yellow", rot: 35 },
  { x: 0.74, y: 0.915, r: 0.025, c: "crimson", rot: 120 },
  { x: 0.885, y: 0.925, r: 0.022, c: "seaBlue", rot: 15 },
];

interface Item {
  def: Def;
  x: number;
  y: number;
  r: number;
  a: number;
  vx: number;
  vy: number;
  va: number;
  reach: number;
  dragging: boolean;
  el: SVGGElement;
}

interface Frame {
  x0: number;
  y0: number;
  S: number;
  wall: number;
}

interface Saved {
  u: number;
  v: number;
  a: number;
  vx: number;
  vy: number;
}

const rand = (a: number, b: number) => Math.random() * (b - a) + a;

function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

const isUsable = (s: Saved[] | null): s is Saved[] =>
  Array.isArray(s) &&
  s.length === FIELD.length &&
  s.every((t) => [t.u, t.v, t.a, t.vx, t.vy].every(Number.isFinite));

function read<T>(storage: () => Storage, key: string): T | null {
  try {
    const raw = storage().getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(storage: () => Storage, key: string, value: unknown) {
  try {
    storage().setItem(key, JSON.stringify(value));
  } catch {
    /* Storage can be blocked. The page still works, it just forgets. */
  }
}

const session = () => sessionStorage;

/** Where the composition sits: beside the text on the home page, centred elsewhere. */
function frameFor(w: number, h: number, home: boolean): Frame {
  if (home && w >= 700) {
    const content = document.querySelector(".home-content");
    const wall = content ? content.getBoundingClientRect().right + 40 : w * 0.45;
    const S = Math.min(h * 0.97, Math.max(w - wall - 16, h * 0.8));
    return { x0: Math.max(wall, w - S - Math.max(16, (w - wall - S) / 2)), y0: (h - S) / 2, S, wall };
  }
  const S = Math.min(w, h) * (w >= 1024 ? 0.97 : 1);
  return { x0: (w - S) / 2, y0: (h - S) / 2, S, wall: -Infinity };
}

/** Small seeded value noise, only used to rough up the halo. */
function noise2(seed: number) {
  const hash = (x: number, y: number) => {
    let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 982451653);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  const at = (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const fx = x - xi;
    const fy = y - yi;
    const u = fx * fx * (3 - 2 * fx);
    const v = fy * fy * (3 - 2 * fy);
    const a = hash(xi, yi);
    const b = hash(xi + 1, yi);
    const c = hash(xi, yi + 1);
    const d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  return (x: number, y: number) => (at(x, y) * 0.6 + at(x * 2.1, y * 2.1) * 0.28 + at(x * 4.3, y * 4.3) * 0.12);
}

const HALO_EXTENT = 1.3;

/** A chalky white shadow of the knot, painted once so moving it costs nothing. */
function paintHalo(R: number): string | null {
  const size = Math.ceil(R * 2 * HALO_EXTENT);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.translate(size / 2, size / 2);
  ctx.scale(R, R);
  ctx.lineWidth = BAND + 0.13;
  ctx.lineJoin = "miter";
  ctx.miterLimit = 10;
  ctx.strokeStyle = "#fff";
  ctx.shadowColor = "#fff";
  ctx.shadowBlur = R * 0.05;
  ctx.stroke(new Path2D(KNOT_PATH));

  const image = ctx.getImageData(0, 0, size, size);
  const px = image.data;
  const coarse = noise2(5);
  const fine = noise2(17);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const cover = px[i + 3] / 255;
      if (cover === 0) continue;
      const edge = 0.2 + coarse(x / 16, y / 16) * 0.55;
      const t = Math.min(1, Math.max(0, (cover - edge) / 0.09));
      const speck = 0.78 + fine(x / 2.6, y / 2.6) * 0.3;
      px[i] = px[i + 1] = px[i + 2] = 255;
      px[i + 3] = 255 * t * t * (3 - 2 * t) * Math.min(1, speck);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL("image/png");
}

function knot(c: TriquetraColor, opacity = 1) {
  const hex = PALETTE[c];
  const use = el("use", { href: "#tq" });
  use.setAttribute("style", `color:${hex};--case:${caseColor(hex)};--w:${BAND}`);
  if (opacity < 1) use.setAttribute("opacity", String(opacity));
  return use;
}

function grainTile(): string {
  const c = document.createElement("canvas");
  c.width = c.height = 220;
  const ctx = c.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(220, 220);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 20;
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

function start() {
  const stage = document.getElementById("stage");
  if (!stage) return;
  const home = stage.dataset.home === "true";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const storedPause = read<boolean>(session, PAUSED_KEY);
  const motion = { on: !(storedPause ?? reduced) };

  let teardown: (() => void) | null = null;
  let saved = read<Saved[]>(session, STATE_KEY);
  const grain = stage.querySelector<HTMLElement>(".stage-grain");
  if (grain) grain.style.backgroundImage = `url(${grainTile()})`;

  const snapshot = (items: Item[], f: Frame): Saved[] =>
    items.map((t) => ({ u: (t.x - f.x0) / f.S, v: (t.y - f.y0) / f.S, a: t.a, vx: t.vx, vy: t.vy }));

  function build() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // A tab opened in the background can report no size yet. Wait for the resize.
    if (!w || !h) return;

    teardown?.();
    stage!.querySelector("svg.field")?.remove();

    const f = frameFor(w, h, home);
    const svg = el("svg", { class: "field", width: "100%", height: "100%" });

    const items: Item[] = FIELD.map((def, i) => {
      const r = Math.max(def.r * f.S, MIN_RADIUS);
      const reach = r * (def.halo ? 1.2 : 1);
      const s = isUsable(saved) ? saved[i] : null;
      const x = f.x0 + (s ? s.u : def.x) * f.S;
      const g = el("g", {});
      if (def.o) g.setAttribute("opacity", String(def.o));

      if (def.halo) {
        const url = paintHalo(r);
        if (url) {
          g.appendChild(el("image", {
            href: url, x: -HALO_EXTENT, y: -HALO_EXTENT, width: 2 * HALO_EXTENT, height: 2 * HALO_EXTENT,
          }));
        }
      }
      g.appendChild(knot(def.c));
      def.children?.forEach((c) => {
        const child = knot(c.c, c.o ?? 1);
        const k = Math.max(c.r * f.S, MIN_RADIUS * 0.8) / r;
        child.setAttribute("transform", `translate(${(c.dx * f.S) / r} ${(c.dy * f.S) / r}) rotate(${c.rot ?? 0}) scale(${k})`);
        g.appendChild(child);
      });
      svg.appendChild(g);

      return {
        def, r, reach, el: g, dragging: false,
        x: Math.max(x, f.wall + reach),
        y: f.y0 + (s ? s.v : def.y) * f.S,
        a: s ? s.a : def.rot ?? 0,
        vx: s ? s.vx : rand(-0.06, 0.06),
        vy: s ? s.vy : rand(-0.06, 0.06),
        // Big ones turn slower, so the field feels heavy rather than busy.
        va: rand(0.15, 0.4) * (Math.random() < 0.5 ? -1 : 1) * Math.min(1, 26 / r + 0.2) * 0.1,
      };
    });
    saved = null;
    stage!.insertBefore(svg, stage!.firstChild);

    const place = (t: Item) =>
      t.el.setAttribute("transform", `translate(${t.x} ${t.y}) rotate(${t.a}) scale(${t.r})`);
    items.forEach(place);

    const W = Math.max(w, f.x0 + f.S);
    const H = Math.max(h, f.y0 + f.S);
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      // Same speed on a 60 Hz and a 120 Hz screen; no lurch after a background tab.
      const dt = last ? Math.min((now - last) / 16.67, 3) : 1;
      last = now;
      if (!motion.on) return;
      for (const t of items) {
        if (t.dragging) continue;
        t.vx += rand(-0.003, 0.003) * dt;
        t.vy += rand(-0.003, 0.003) * dt;
        const speed = Math.hypot(t.vx, t.vy);
        if (speed > MAX_SPEED) {
          t.vx *= MAX_SPEED / speed;
          t.vy *= MAX_SPEED / speed;
        }
        t.x += t.vx * dt;
        t.y += t.vy * dt;
        t.a += t.va * dt;
        if (t.x - t.reach < f.wall) t.vx = Math.max(t.vx, 0) + 0.04;
        const slack = t.r * 0.3;
        if (t.x < -slack) { t.x = -slack; t.vx = Math.abs(t.vx) * 0.7; }
        if (t.x > W + slack) { t.x = W + slack; t.vx = -Math.abs(t.vx) * 0.7; }
        if (t.y < -slack) { t.y = -slack; t.vy = Math.abs(t.vy) * 0.7; }
        if (t.y > H + slack) { t.y = H + slack; t.vy = -Math.abs(t.vy) * 0.7; }
        place(t);
      }
    };
    raf = requestAnimationFrame(tick);

    // Dragging, home page only. The biggest stays at the back so nothing hides under it.
    // `stack` is paint order, so grabbing picks whatever is visibly on top.
    const stack = [...items];
    let held: Item | null = null;
    let ox = 0;
    let oy = 0;
    const point = (e: MouseEvent | TouchEvent) => {
      const p = "touches" in e ? e.touches[0] : e;
      return p ? { x: p.clientX, y: p.clientY } : null;
    };
    const down = (e: MouseEvent | TouchEvent) => {
      const p = point(e);
      if (!p) return;
      for (let i = stack.length - 1; i >= 0; i--) {
        const t = stack[i];
        if (Math.hypot(p.x - t.x, p.y - t.y) > t.r * 0.82) continue;
        held = t;
        t.dragging = true;
        ox = p.x - t.x;
        oy = p.y - t.y;
        t.el.style.cursor = "grabbing";
        if (t !== items[0]) {
          stack.splice(i, 1);
          stack.push(t);
          svg.appendChild(t.el);
        }
        e.preventDefault();
        return;
      }
    };
    const move = (e: MouseEvent | TouchEvent) => {
      if (!held) return;
      const p = point(e);
      if (!p) return;
      held.x = p.x - ox;
      held.y = p.y - oy;
      place(held);
      e.preventDefault();
    };
    const up = () => {
      if (!held) return;
      held.dragging = false;
      held.vx = rand(-0.05, 0.05);
      held.vy = rand(-0.05, 0.05);
      held.el.style.cursor = "";
      held = null;
    };
    if (home) {
      stage!.addEventListener("mousedown", down);
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
      stage!.addEventListener("touchstart", down, { passive: false });
      window.addEventListener("touchmove", move, { passive: false });
      window.addEventListener("touchend", up);
    }

    const save = () => write(session, STATE_KEY, snapshot(items, f));
    window.addEventListener("pagehide", save);

    teardown = () => {
      saved = snapshot(items, f);
      cancelAnimationFrame(raf);
      window.removeEventListener("pagehide", save);
      stage!.removeEventListener("mousedown", down);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      stage!.removeEventListener("touchstart", down);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }

  build();

  let timer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = window.setTimeout(build, 250);
  });

  // Top-right controls.
  const root = document.documentElement;
  const motionBtn = document.querySelector<HTMLElement>(".motion-toggle");
  const setMotion = (on: boolean) => {
    motion.on = on;
    root.toggleAttribute("data-paused", !on);
    const label = on ? "Pause motion" : "Play motion";
    motionBtn?.classList.toggle("paused", !on);
    motionBtn?.setAttribute("aria-label", label);
    motionBtn?.setAttribute("data-tip", label);
  };
  setMotion(motion.on);
  motionBtn?.addEventListener("click", () => {
    setMotion(!motion.on);
    write(session, PAUSED_KEY, !motion.on);
  });

  const shapesBtn = document.querySelector<HTMLElement>(".shapes-toggle");
  const setHidden = (hidden: boolean) => {
    root.toggleAttribute("data-shapes-hidden", hidden);
    const label = hidden ? "Show triquetras" : "Hide triquetras";
    shapesBtn?.classList.toggle("off", hidden);
    shapesBtn?.setAttribute("aria-label", label);
    shapesBtn?.setAttribute("data-tip", label);
  };
  setHidden(read<boolean>(session, HIDDEN_KEY) === true);
  shapesBtn?.addEventListener("click", () => {
    const hidden = !root.hasAttribute("data-shapes-hidden");
    setHidden(hidden);
    write(session, HIDDEN_KEY, hidden);
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();

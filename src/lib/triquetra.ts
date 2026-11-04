/**
 * The triquetra, drawn once in unit coordinates (tips sit on a circle of radius 1).
 *
 * It is three circular arcs that cross at three points. Each arc passes over at
 * one crossing and under at the next, so the band really does weave.
 */

export const PALETTE = {
  crimson: "#DC143C",
  yellow: "#FFE135",
  seaBlue: "#006994",
  oliveGreen: "#808000",
  maroon: "#800000",
  turmeric: "#E3A018",
  babyPink: "#F4C2C2",
  aqua: "#00FFFF",
  jade: "#00A86B",
  deepRed: "#B00010",
  white: "#FFFFFF",
} as const;

export type TriquetraColor = keyof typeof PALETTE;

/** Distance from the centre to where two arcs cross. Bigger means a bigger hole. */
const CROSSING = 0.36;
const halfChord = (1 + CROSSING) / 2;
const centreDist = 2 * (1 - halfChord);
export const ARC_RADIUS = Math.hypot(halfChord, (centreDist * Math.sqrt(3)) / 2);

/** Half the length of each "over" patch, as an angle on its own arc. */
const OVER_SPAN = (15 * Math.PI) / 180;

const f = (n: number) => n.toFixed(4);
const polar = (deg: number, r: number): [number, number] => {
  const t = (deg * Math.PI) / 180;
  return [r * Math.cos(t), r * Math.sin(t)];
};

const arc = `A${f(ARC_RADIUS)} ${f(ARC_RADIUS)} 0 0 0`;
const pt = (deg: number, r = 1) => polar(deg, r).map(f).join(" ");

export const KNOT_PATH =
  `M${pt(30)}${arc} ${pt(150)}${arc} ${pt(270)}${arc} ${pt(30)}Z`;

/** The three short stretches that are redrawn on top to make the weave. */
export const OVER_PATHS = [0, 120, 240].map((turn) => {
  const [cx, cy] = polar(90 + turn, centreDist);
  const [xx, xy] = polar(-30 + turn, CROSSING);
  const mid = Math.atan2(xy - cy, xx - cx);
  const a = [cx + ARC_RADIUS * Math.cos(mid - OVER_SPAN), cy + ARC_RADIUS * Math.sin(mid - OVER_SPAN)];
  const b = [cx + ARC_RADIUS * Math.cos(mid + OVER_SPAN), cy + ARC_RADIUS * Math.sin(mid + OVER_SPAN)];
  return `M${f(a[0])} ${f(a[1])}A${f(ARC_RADIUS)} ${f(ARC_RADIUS)} 0 0 1 ${f(b[0])} ${f(b[1])}`;
});

/** A darker edge in the same hue keeps the crossings legible. */
export const caseColor = (hex: string) => `color-mix(in srgb, ${hex} 42%, #000)`;

/** Inner markup of the shared `#tq` shape. Colour comes from `color`, `--case` and `--w`. */
export function knotMarkup(): string {
  const band = (d: string, cls: string) => `<path class="${cls}" d="${d}"/>`;
  return [
    `<path class="tq-fill" d="${KNOT_PATH}"/>`,
    band(KNOT_PATH, "tq-case"),
    band(KNOT_PATH, "tq-band"),
    ...OVER_PATHS.flatMap((d) => [band(d, "tq-case tq-over"), band(d, "tq-band tq-over")]),
  ].join("");
}

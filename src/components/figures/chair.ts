/**
 * Geometrie jedné židle, ze které vycházejí všechny kresby na webu.
 * Jednotky modelu odpovídají zhruba centimetrům; počátek je vlevo dole na úrovni podlahy.
 * Bokorys je kreslen čelem doprava.
 */

export type Pt = readonly [number, number];

export interface View {
  /** Počet jednotek výkresu na jednotku modelu. */
  scale: number;
  /** Poloha počátku modelu ve výkresu. */
  x: number;
  y: number;
}

export interface Shift {
  dx?: number;
  dy?: number;
}

const round = (value: number) => Math.round(value * 100) / 100;

/** Převede bod modelu na souřadnice výkresu (osa y modelu míří nahoru). */
export const at = (view: View, [x, y]: Pt, { dx = 0, dy = 0 }: Shift = {}): Pt => [
  round(view.x + x * view.scale + dx),
  round(view.y - y * view.scale + dy),
];

/** Cesta SVG z bodů modelu. */
export const shape = (view: View, points: readonly Pt[], shift: Shift & { open?: boolean } = {}) =>
  'M' +
  points
    .map((point) => at(view, point, shift).join(' '))
    .join('L') +
  (shift.open ? '' : 'Z');

/** Úsečka mezi dvěma body výkresu. */
export const segment = ([x1, y1]: Pt, [x2, y2]: Pt) => `M${round(x1)} ${round(y1)}L${round(x2)} ${round(y2)}`;

/** Odkazová čára od součásti k vztahové značce; končí kousek před značkou. */
export const leader = (from: Pt, label: Pt, gap = 10) => {
  const [dx, dy] = [label[0] - from[0], label[1] - from[1]];
  const length = Math.hypot(dx, dy);
  const end: Pt = [label[0] - (dx / length) * gap, label[1] - (dy / length) * gap];
  return segment(from, end);
};

/** Šikmé šrafy pod čárou podlahy. */
export const groundHatch = (fromX: number, toX: number, y: number, step = 10, size = 7) => {
  let d = '';
  for (let x = fromX; x <= toX; x += step) d += `M${round(x)} ${round(y)}l${-size} ${size}`;
  return d;
};

/** Šrafy pod úhlem 45° přes obdélník; ořez zajišťuje clipPath. */
export const hatch = (x: number, y: number, width: number, height: number, step = 6) => {
  let d = '';
  for (let offset = -height; offset <= width; offset += step) {
    d += `M${round(x + offset)} ${round(y + height)}l${round(height)} ${round(-height)}`;
  }
  return d;
};

export const HEIGHT = 92;
export const SEAT_TOP = 47;

export const side = {
  /** Zadní noha a opěrková sloupka z jednoho kusu, lomená v úrovni sedáku. */
  back: [[4, 0], [9, 44], [2, 92], [7, 92], [14, 44], [9, 0]],
  seat: [[14, 44], [52, 44], [52, 47], [13.56, 47]],
  apron: [[13.2, 37], [43.24, 37], [43, 44], [14, 44]],
  frontLeg: [[43, 44], [48, 44], [47.5, 0], [44.5, 0]],
  stretcher: [[10.59, 14], [44.02, 14], [43.92, 17], [10.93, 17]],
  outline: [
    [4, 0], [9, 44], [2, 92], [7, 92], [13.56, 47], [52, 47], [52, 44], [48, 44],
    [47.5, 0], [44.5, 0], [44.02, 14], [10.59, 14], [9, 0],
  ],
  holes: [[[10.93, 17], [43.92, 17], [43.24, 37], [13.2, 37]]],
  width: 52,
} as const satisfies Record<string, unknown>;

const spindle = (center: number): Pt[] => [
  [center - 0.8, 66],
  [center + 0.8, 66],
  [center + 0.8, 84],
  [center - 0.8, 84],
];

export const front = {
  legLeft: [[0, 44], [4, 44], [3.5, 0], [0.5, 0]],
  legRight: [[38, 44], [42, 44], [41.5, 0], [38.5, 0]],
  seat: [[-1.5, 44], [43.5, 44], [43.5, 47], [-1.5, 47]],
  postLeft: [[0, 47], [4, 47], [4, 92], [0, 92]],
  postRight: [[38, 47], [42, 47], [42, 92], [38, 92]],
  apron: [[3.92, 37], [38.08, 37], [38, 44], [4, 44]],
  stretcher: [[3.73, 20], [38.27, 20], [38.24, 23], [3.76, 23]],
  topRail: [[4, 84], [38, 84], [38, 92], [4, 92]],
  lowRail: [[4, 62], [38, 62], [38, 66], [4, 66]],
  spindles: [spindle(12.5), spindle(21), spindle(29.5)],
  outline: [
    [0.5, 0], [0, 44], [-1.5, 44], [-1.5, 47], [0, 47], [0, 92], [42, 92], [42, 47], [43.5, 47],
    [43.5, 44], [42, 44], [41.5, 0], [38.5, 0], [38.27, 20], [3.73, 20], [3.5, 0],
  ],
  holes: [
    [[3.76, 23], [38.24, 23], [38.08, 37], [3.92, 37]],
    [[4, 47], [38, 47], [38, 62], [4, 62]],
    [[4, 66], [11.7, 66], [11.7, 84], [4, 84]],
    [[13.3, 66], [20.2, 66], [20.2, 84], [13.3, 84]],
    [[21.8, 66], [28.7, 66], [28.7, 84], [21.8, 84]],
    [[30.3, 66], [38, 66], [38, 84], [30.3, 84]],
  ],
  width: 42,
} as const satisfies Record<string, unknown>;

/** Všechny díly bokorysu jako jedna cesta. */
export const sideParts = (view: View) =>
  [side.back, side.seat, side.apron, side.frontLeg, side.stretcher].map((part) => shape(view, part)).join('');

/** Všechny díly nárysu jako jedna cesta. */
export const frontParts = (view: View) =>
  [
    front.legLeft,
    front.legRight,
    front.seat,
    front.postLeft,
    front.postRight,
    front.apron,
    front.stretcher,
    front.topRail,
    front.lowRail,
    ...front.spindles,
  ]
    .map((part) => shape(view, part))
    .join('');

/** Jen vnější obrys a otvory, bez spojů. */
export const sideOutline = (view: View) =>
  shape(view, side.outline) + side.holes.map((hole) => shape(view, hole)).join('');

export const frontOutline = (view: View) =>
  shape(view, front.outline) + front.holes.map((hole) => shape(view, hole)).join('');

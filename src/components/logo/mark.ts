import type { LogoVariant } from '../../config/brand.ts';

/**
 * Konstrukce znaku v mřížce 64 × 64.
 * Písmena mají silné dříky a vlasové příčky a patky jako Baskerville;
 * příčka pokračuje za písmeno jako osa výkresu a celek uzavírá kružnice.
 */

export const SIZE = 64;
export const RING = { cx: 32, cy: 32, r: 27 };
export const AXIS = 'M1 32H63';

const STEM = { width: 4, top: 17, bottom: 47 };
const SERIF = 3.5;

const stemPositions: Record<LogoVariant, number[]> = {
  hh: [16, 30, 44],
  h: [21, 39],
};

export const stems = (variant: LogoVariant) =>
  stemPositions[variant].map((x) => ({ x, y: STEM.top, width: STEM.width, height: STEM.bottom - STEM.top }));

/** Patky nahoře a dole a příčky mezi sousedními dříky. */
export const hairlines = (variant: LogoVariant) => {
  const xs = stemPositions[variant];
  const serifs = xs
    .map((x) => {
      const from = x - SERIF;
      const to = x + STEM.width + SERIF;
      return `M${from} ${STEM.top}H${to}M${from} ${STEM.bottom}H${to}`;
    })
    .join('');
  const bars = xs
    .slice(0, -1)
    .map((x, index) => `M${x + STEM.width} ${RING.cy}H${xs[index + 1]}`)
    .join('');
  return serifs + bars;
};

export interface MarkColors {
  ink: string;
  accent: string;
}

/** Samostatný soubor SVG se znakem v pevných barvách. */
export const markSvg = (variant: LogoVariant, { ink, accent }: MarkColors) =>
  [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}" fill="none">`,
    `<path d="${AXIS}" stroke="${accent}" stroke-width="1.25" stroke-dasharray="7 2 1.5 2"/>`,
    `<circle cx="${RING.cx}" cy="${RING.cy}" r="${RING.r}" stroke="${ink}" stroke-width="1.5"/>`,
    ...stems(variant).map(
      ({ x, y, width, height }) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${ink}"/>`,
    ),
    `<path d="${hairlines(variant)}" stroke="${ink}" stroke-width="1.5"/>`,
    '</svg>',
  ].join('');

/**
 * Zjednodušený znak pro faviconu: tmavý čtverec, světlé dříky, zlatá příčka.
 * Bez kružnice a os, aby byl čitelný i v 16 px.
 */
export const faviconSvg = (variant: LogoVariant, { ink, accent, background }: MarkColors & { background: string }) => {
  const xs = variant === 'hh' ? [5.5, 14, 22.5] : [8.5, 19.5];
  const width = 4;
  const top = 8;
  const bottom = 24;
  const serif = variant === 'hh' ? 1.5 : 2.5;
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">',
    `<rect width="32" height="32" rx="2" fill="${background}"/>`,
    `<path d="${xs
      .slice(0, -1)
      .map((x, index) => `M${x + width} 16H${xs[index + 1]}`)
      .join('')}" stroke="${accent}" stroke-width="1.5"/>`,
    ...xs.map((x) => `<rect x="${x}" y="${top}" width="${width}" height="${bottom - top}" fill="${ink}"/>`),
    `<path d="${xs
      .map((x) => `M${x - serif} ${top + 0.6}H${x + width + serif}M${x - serif} ${bottom - 0.6}H${x + width + serif}`)
      .join('')}" stroke="${ink}" stroke-width="1.2"/>`,
    '</svg>',
  ].join('');
};

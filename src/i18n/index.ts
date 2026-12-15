import type { Locale } from '../config/site.ts';
import cs, { type Dictionary } from './cs.ts';
import en from './en.ts';

const dictionaries: Record<Locale, Dictionary> = { cs, en };

export const t = (locale: Locale): Dictionary => dictionaries[locale];
export type { Dictionary };

import type { Locale } from '../config/site.ts';

/** Adresy všech stránek v obou jazycích. Jediné místo, kde se adresy definují. */
export const routes = {
  home: { cs: '/', en: '/en/' },
  patents: { cs: '/patenty/', en: '/en/patents/' },
  trademarks: { cs: '/ochranne-znamky/', en: '/en/trademarks/' },
  utilityModels: { cs: '/uzitne-vzory/', en: '/en/utility-models/' },
  designs: { cs: '/prumyslove-vzory/', en: '/en/industrial-designs/' },
  about: { cs: '/o-nas/', en: '/en/about/' },
  contact: { cs: '/kontakt/', en: '/en/contact/' },
  privacy: { cs: '/zpracovani-osobnich-udaju/', en: '/en/privacy/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof routes;

export const services = ['patents', 'trademarks', 'utilityModels', 'designs'] as const satisfies PageKey[];
export type ServiceKey = (typeof services)[number];

/** Položky hlavní navigace v pořadí zobrazení. */
export const mainNav = [...services, 'about', 'contact'] as const satisfies PageKey[];

/** Kotva formuláře na stránce Kontakt. */
export const formAnchor = 'formular';

export const pathFor = (page: PageKey, locale: Locale): string => routes[page][locale];

export const otherLocale = (locale: Locale): Locale => (locale === 'cs' ? 'en' : 'cs');

/**
 * Protějšek stránky v druhém jazyce.
 * Stránky mimo mapu (404, interní) vedou na úvod druhého jazyka.
 */
export const alternatePath = (page: PageKey | undefined, locale: Locale): string =>
  pathFor(page ?? 'home', otherLocale(locale));

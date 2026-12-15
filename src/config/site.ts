/**
 * Ostrý build se zapíná proměnnou prostředí SITE_RELEASE=production.
 * Bez ní vzniká náhled: obsahuje vzorník, má zakázanou indexaci
 * a smí zobrazovat údaje, které kancelář ještě nepotvrdila.
 */
export const isRelease = process.env.SITE_RELEASE === 'production';

export const locales = ['cs', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'cs';

/**
 * Jazyky, jejichž stránky už existují. Přepínač jazyka se zobrazí,
 * jen když je druhý jazyk zveřejněný.
 */
export const publishedLocales: readonly Locale[] = ['cs'];

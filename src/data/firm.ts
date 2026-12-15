import { isRelease } from '../config/site.ts';

/**
 * Údaje o kanceláři. Každý nese zdroj a příznak, zda ho kancelář potvrdila.
 * Ostrý build (SITE_RELEASE=production) selže, pokud stránka zobrazí nepotvrzený údaj.
 */
interface Fact<T> {
  value: T;
  source: string;
  verified: boolean;
}

const fact = <T>(value: T, source: string, verified = false): Fact<T> => ({ value, source, verified });

export const firm = {
  name: fact('A. Holas & partner', 'starý web'),
  holder: fact('Ing. Mgr. Hana Holasová', 'ARES, rejstřík Komory patentových zástupců'),
  ico: fact('65853202', 'ARES, rejstřík Komory patentových zástupců'),
  street: fact('Křížová 105/4', 'ARES'),
  postalCode: fact('603 00', 'ARES'),
  city: fact('Brno', 'ARES'),
  phones: fact(['+420 543 242 630', '+420 543 242 736'], 'rejstřík Komory patentových zástupců, starý web'),
  email: fact('aholas@volny.cz', 'rejstřík Komory patentových zástupců, starý web'),
  hours: fact({ opens: '8.00', closes: '16.00' }, 'starý web'),
  founded: fact(1991, 'starý web'),
} as const;

export type FirmKey = keyof typeof firm;

export const registryUrl = 'https://www.patzastupci.cz/rejstrik-zastupcu.php';

/** Hodnota údaje k zobrazení na webu. */
export const get = <K extends FirmKey>(key: K): (typeof firm)[K]['value'] => {
  const item = firm[key];
  if (isRelease && !item.verified) {
    throw new Error(`Údaj „${key}“ kancelář zatím nepotvrdila (zdroj: ${item.source}). Ostrý web ho nesmí zobrazit.`);
  }
  return item.value;
};

/** Seznam nepotvrzených údajů pro výpis při sestavení. */
export const unverified = () =>
  Object.entries(firm)
    .filter(([, item]) => !item.verified)
    .map(([key, item]) => `${key} (${item.source})`);

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, '')}`;

export const mapLinks = () => {
  const query = encodeURIComponent(`${get('street')}, ${get('postalCode')} ${get('city')}`);
  return {
    mapy: `https://mapy.cz/zakladni?q=${query}`,
    google: `https://www.google.com/maps/search/?api=1&query=${query}`,
  };
};

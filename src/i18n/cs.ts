/** Texty rozhraní v češtině. Anglická verze musí mít stejnou stavbu. */
const cs = {
  locale: 'cs',
  htmlLang: 'cs',
  descriptor: 'Patentová a známková kancelář',
  skipLink: 'Přeskočit na obsah',
  cta: 'Domluvit konzultaci',
  nav: {
    label: 'Hlavní navigace',
    open: 'Menu',
    close: 'Zavřít menu',
  },
  pages: {
    home: 'Úvod',
    patents: 'Patenty',
    trademarks: 'Ochranné známky',
    utilityModels: 'Užitné vzory',
    designs: 'Průmyslové vzory',
    about: 'O nás',
    contact: 'Kontakt',
    privacy: 'Zpracování osobních údajů',
  },
  langSwitch: {
    label: 'Jazyk',
    current: 'CS',
    other: 'EN',
    otherName: 'English',
  },
  contact: {
    address: 'Adresa',
    phone: 'Telefon',
    email: 'E-mail',
    hours: 'Konzultační hodiny',
    hoursValue: (opens: string, closes: string) => `pondělí–pátek, ${opens}–${closes}`,
    hoursNote: 'Jiný termín po telefonické domluvě.',
    map: 'Zobrazit na mapě',
    country: 'Česká republika',
  },
  footer: {
    services: 'Služby',
    office: 'Kancelář',
    contact: 'Kontakt',
    holder: (name: string, ico: string) => `${name} · IČO ${ico}`,
    registry: 'Patentová zástupkyně zapsaná v rejstříku Komory patentových zástupců ČR',
    rights: 'Všechna práva vyhrazena.',
  },
  card: {
    protection: 'Doba ochrany',
    more: 'Více',
  },
  figure: 'Obr.',
  external: 'otevře se v novém okně',
};

export type Dictionary = typeof cs;
export default cs;

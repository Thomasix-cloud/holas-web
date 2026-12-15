import type { Dictionary } from './cs.ts';

const en = {
  locale: 'en',
  htmlLang: 'en',
  descriptor: 'Patent and Trademark Agency',
  skipLink: 'Skip to content',
  cta: 'Book a consultation',
  nav: {
    label: 'Main navigation',
    open: 'Menu',
    close: 'Close menu',
  },
  pages: {
    home: 'Home',
    patents: 'Patents',
    trademarks: 'Trademarks',
    utilityModels: 'Utility models',
    designs: 'Industrial designs',
    about: 'About',
    contact: 'Contact',
    privacy: 'Privacy',
  },
  langSwitch: {
    label: 'Language',
    current: 'EN',
    other: 'CS',
    otherName: 'Čeština',
  },
  contact: {
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    hours: 'Office hours',
    hoursValue: (opens: string, closes: string) => `Monday–Friday, ${opens}–${closes}`,
    hoursNote: 'Other times by appointment.',
    map: 'Show on map',
    country: 'Czech Republic',
  },
  footer: {
    services: 'Services',
    office: 'Office',
    contact: 'Contact',
    holder: (name: string, ico: string) => `${name} · Company ID ${ico}`,
    registry: 'Patent attorney registered with the Chamber of Patent Attorneys of the Czech Republic',
    rights: 'All rights reserved.',
  },
  card: {
    protection: 'Term of protection',
    more: 'More',
  },
  figure: 'Fig.',
  external: 'opens in a new window',
} satisfies Dictionary;

export default en;

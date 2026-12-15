import { defineConfig, fontProviders } from 'astro/config';
import type { AstroIntegration } from 'astro';
import { unverified } from './src/data/firm.ts';

const isRelease = process.env.SITE_RELEASE === 'production';

/**
 * Interní stránky existují jen v náhledu; do ostrého webu se nesestavují.
 * Vzorník ukazuje komponenty, stránky /og-cs/ a /og-en/ slouží jako předloha grafiky pro sdílení.
 */
const internalPages: AstroIntegration = {
  name: 'holas-internal-pages',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (isRelease) return;
      injectRoute({ pattern: '/vzornik/', entrypoint: './src/styleguide/Styleguide.astro' });
      injectRoute({ pattern: '/og-cs/', entrypoint: './src/styleguide/OgCs.astro' });
      injectRoute({ pattern: '/og-en/', entrypoint: './src/styleguide/OgEn.astro' });
    },
  },
};

/** Po sestavení vypíše údaje o kanceláři, které čekají na potvrzení. */
const unverifiedReport: AstroIntegration = {
  name: 'holas-unverified-report',
  hooks: {
    'astro:build:done': ({ logger }) => {
      const pending = unverified();
      if (pending.length === 0) return;
      logger.warn(`Nepotvrzené údaje o kanceláři (${pending.length}):\n  - ${pending.join('\n  - ')}`);
    },
  },
};

export default defineConfig({
  site: 'https://www.holas.cz',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Lišta by se dostala do snímků pořizovaných z vývojového serveru (npm run brand).
  devToolbar: { enabled: false },
  i18n: {
    locales: ['cs', 'en'],
    defaultLocale: 'cs',
    routing: { prefixDefaultLocale: false },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Holas Serif',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { weight: '400 700', style: 'normal', src: ['./src/assets/fonts/holas-serif-var.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { weight: '400 700', style: 'normal', src: ['./src/assets/fonts/inter-var.woff2'] },
        ],
      },
    },
  ],
  integrations: [internalPages, unverifiedReport],
});

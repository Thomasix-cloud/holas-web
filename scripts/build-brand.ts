/**
 * Vytvoří soubory značky: samostatné znaky SVG, faviconu, ikony a grafiku pro sdílení.
 *
 * Použití: npm run brand
 * Grafika pro sdílení se snímá z běžícího vývojového serveru (npm run dev).
 * Bez něj se vytvoří jen znaky a ikony.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium, type Browser } from '@playwright/test';
import { brandName, logoVariant, type LogoVariant } from '../src/config/brand.ts';
import { faviconSvg, markSvg } from '../src/components/logo/mark.ts';

const root = new URL('../', import.meta.url);
const baseUrl = process.env.BASE_URL ?? 'http://localhost:4321';

/** Barvy se čtou z tokenů, aby existovaly na jediném místě. */
const tokens = await readFile(new URL('src/styles/tokens.css', root), 'utf8');
const token = (name: string) => {
  const match = tokens.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,8})`));
  if (!match?.[1]) throw new Error(`Token --${name} nenalezen`);
  return match[1];
};
const navy = token('navy');
const ivory = token('ivory');
const gold = token('gold');

const write = async (path: string, data: string | Uint8Array) => {
  const url = new URL(path, root);
  await mkdir(new URL('./', url), { recursive: true });
  await writeFile(url, data);
  console.log(`  ${path}`);
};

const renderPng = async (browser: Browser, svg: string, size: number) => {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  const sized = svg.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
  await page.setContent(`<body style="margin:0;background:transparent">${sized}</body>`);
  const png = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  await page.close();
  return png;
};

/** Soubor ICO s obrázky PNG uvnitř. */
const toIco = (images: { size: number; png: Uint8Array }[]) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map(({ png }) => png)]);
};

console.log('Znaky:');
for (const variant of ['hh', 'h'] satisfies LogoVariant[]) {
  await write(`src/assets/logo/mark-${variant}-light.svg`, markSvg(variant, { ink: navy, accent: gold }));
  await write(`src/assets/logo/mark-${variant}-dark.svg`, markSvg(variant, { ink: ivory, accent: gold }));
}

console.log(`Ikony (varianta ${logoVariant}):`);
const favicon = faviconSvg(logoVariant, { ink: ivory, accent: gold, background: navy });
const square = favicon.replace('rx="2"', 'rx="0"');
await write('public/favicon.svg', favicon);

const browser = await chromium.launch();
try {
  const ico = await Promise.all([16, 32, 48].map(async (size) => ({ size, png: await renderPng(browser, favicon, size) })));
  await write('public/favicon.ico', toIco(ico));
  await write('public/apple-touch-icon.png', await renderPng(browser, square, 180));
  await write('public/icon-192.png', await renderPng(browser, favicon, 192));
  await write('public/icon-512.png', await renderPng(browser, favicon, 512));

  await write(
    'public/site.webmanifest',
    JSON.stringify(
      {
        name: brandName,
        short_name: 'Holas',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
        theme_color: navy,
        background_color: ivory,
        display: 'browser',
        start_url: '/',
      },
      null,
      2,
    ) + '\n',
  );

  console.log('Grafika pro sdílení:');
  const reachable = await fetch(`${baseUrl}/og-cs/`).then(
    (response) => response.ok,
    () => false,
  );
  if (!reachable) {
    console.log(`  přeskočeno: ${baseUrl} neběží (spusťte npm run dev)`);
  } else {
    for (const lang of ['cs', 'en']) {
      const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
      await page.goto(`${baseUrl}/og-${lang}/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await write(`public/og/${lang}.png`, await page.locator('.og').screenshot());
      await page.close();
    }
  }
} finally {
  await browser.close();
}

/**
 * Snímek stránky nebo jejího prvku pro vizuální kontrolu.
 * Použití: node scripts/shot.ts <url> <výstup.png> [šířka] [selektor] [pořadí]
 */
import { chromium } from '@playwright/test';

const [url, out, width = '1280', selector, index = '0'] = process.argv.slice(2);
if (!url || !out) throw new Error('Použití: node scripts/shot.ts <url> <výstup.png> [šířka] [selektor] [pořadí]');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 }, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

if (selector) {
  await page.locator(selector).nth(Number(index)).screenshot({ path: out });
} else {
  await page.screenshot({ path: out, fullPage: true });
}

const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
console.log(`${out}: šířka ${width}px, vodorovný přesah ${overflow}px`);
await browser.close();

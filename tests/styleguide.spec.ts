import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const width of [360, 768, 1024, 1440]) {
  test(`vzorník nepřetéká při šířce ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/vzornik/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
}

for (const path of ['/vzornik/', '/', '/patenty/', '/o-nas/', '/kontakt/', '/zpracovani-osobnich-udaju/', '/neexistuje/']) {
  test(`${path} projde kontrolou přístupnosti včetně kontrastu`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`)).toEqual([]);
  });
}

test('písma se načítají z vlastní domény', async ({ page }) => {
  const fontRequests: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'font') fontRequests.push(request.url());
  });
  await page.goto('/vzornik/');
  await page.evaluate(() => document.fonts.ready);
  expect(fontRequests.length).toBe(2);
  for (const url of fontRequests) expect(new URL(url).origin).toBe(new URL(page.url()).origin);
});

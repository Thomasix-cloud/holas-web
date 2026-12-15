import { expect, test } from '@playwright/test';

test('první Tab nabídne přeskočení na obsah a odkaz vede do <main>', async ({ page }) => {
  await page.goto('/vzornik/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Přeskočit na obsah' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await expect(skip).toHaveAttribute('href', '#obsah');
  await expect(page.locator('main#obsah')).toHaveCount(1);
});

test('na desktopu je navigace vidět a tlačítko menu ne', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/vzornik/');
  await expect(page.getByRole('navigation', { name: 'Hlavní navigace' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
});

test.describe('bez JavaScriptu', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test('mobilní menu jde otevřít i zavřít', async ({ page }) => {
    await page.goto('/vzornik/');
    const nav = page.getByRole('navigation', { name: 'Hlavní navigace' });
    await expect(nav).toBeHidden();
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link')).toHaveCount(6);
    await page.getByRole('button', { name: 'Zavřít menu' }).click();
    await expect(nav).toBeHidden();
  });
});

test('aktuální stránka je v navigaci označená, stránka mimo mapu ne', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/uzitne-vzory/');
  await expect(page.locator('.site-nav [aria-current="page"]')).toHaveText('Užitné vzory');
  await page.goto('/neexistuje/');
  await expect(page.locator('.site-nav [aria-current="page"]')).toHaveCount(0);
});

test('bez zveřejněné angličtiny se přepínač jazyka nezobrazí', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /English/ })).toHaveCount(0);
});

test('všechny odkazy v navigaci a patičce vedou na existující stránky', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page.locator('header a[href^="/"], footer a[href^="/"]').evaluateAll((links) =>
    [...new Set(links.map((link) => link.getAttribute('href')!.split('#')[0]!))],
  );
  for (const href of hrefs) expect((await request.get(href)).status(), href).toBe(200);
});

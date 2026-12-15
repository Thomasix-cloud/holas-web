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

test('stránka mimo mapu adres nemá aktivní položku a přepínač vede na anglický úvod', async ({ page }) => {
  await page.goto('/neexistuje/');
  await expect(page.locator('.site-nav [aria-current="page"]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en/');
});

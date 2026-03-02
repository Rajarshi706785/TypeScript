import { test, expect } from '@playwright/test';

test.describe('Example', () => {
  test('homepage has correct title @smoke', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('homepage has correct heading @regression', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Example Domain' })).toBeVisible();
  });

  test('homepage has a link @smoke', async ({ page }) => {
    await page.goto('/');
    const link = page.getByRole('link', { name: 'More information...' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', /iana\.org/);
  });
});

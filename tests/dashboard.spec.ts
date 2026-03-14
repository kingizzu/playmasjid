import { test, expect } from '@playwright/test';

test.describe('Dashboard Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login');
    await page.fill('#username', 'admin');
    await page.fill('#password', 'admin123');
    await page.click('button[type="submit"]');
    // Wait for redirect to dashboard
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.locator('h1', { hasText: 'Papan Pemuka' })).toBeVisible();
  });

  test('should navigate to My Infaq', async ({ page }) => {
    // Click on the 'Urus Infaq Saya' link
    await page.click('text="Urus Infaq Saya"');
    await expect(page).toHaveURL(/\/my-infaq$/);
  });

  test('should navigate to Quran', async ({ page }) => {
    // Click on the 'Bacaan Al-Quran' link
    await page.click('text="Bacaan Al-Quran"');
    await expect(page).toHaveURL(/\/quran$/);
  });
});

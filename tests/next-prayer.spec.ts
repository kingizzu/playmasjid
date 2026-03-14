import { test, expect } from '@playwright/test';

test.describe('Next Prayer & Notifications', () => {
  // We need to grant notification permissions for the test
  test.use({ permissions: ['notifications'] });

  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login');
    await page.fill('#username', 'admin');
    await page.fill('#password', 'admin123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('should navigate to Next Prayer and load the page', async ({ page }) => {
    // Direct navigation for faster testing
    await page.goto('/next-prayer');
    await expect(page.locator('h1', { hasText: 'Next Prayer Times' })).toBeVisible();
    
    // Check if the prayer card is visible
    await expect(page.locator('.next-prayer-card')).toBeVisible();

    // Check if the Today's Prayer Schedule is visible
    await expect(page.locator('text=Today\'s Prayer Schedule')).toBeVisible();
  });
});

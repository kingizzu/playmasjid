import { test, expect } from '@playwright/test';

test.describe('Qibla Compass Page', () => {
    test.beforeEach(async ({ page }) => {
        // Login before each test
        await page.goto('/login');
        await page.fill('#username', 'admin');
        await page.fill('#password', 'admin123');
        await page.click('button[type="submit"]');
        await expect(page).toHaveURL(/\/dashboard$/);
    });

    test('should load Qibla page and display compass', async ({ page }) => {
        await page.goto('/qibla');
        // Wait for the container explicitly before checking anything else
        await page.waitForSelector('.qibla-compass-container', { state: 'visible', timeout: 15000 });

        await expect(page.locator('h1', { hasText: 'Qibla Direction' })).toBeVisible();

        // Check if the compass container is visible
        await expect(page.locator('.qibla-compass-container')).toBeVisible();
        await expect(page.locator('.compass-arrow')).toBeVisible();

        // Check if the info block is visible
        await expect(page.locator('h3', { hasText: 'Qibla Direction' })).toBeVisible();
        
        // Ensure "Get My Location" button exists
        await expect(page.getByRole('button', { name: /Get My Location/i })).toBeVisible();
    });
});

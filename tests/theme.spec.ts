import { test, expect } from '@playwright/test';

test.describe('Theme Initialization', () => {
    test('should apply stored theme on load', async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem('theme', 'dark');
        });

        await page.goto('/');
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    });
});

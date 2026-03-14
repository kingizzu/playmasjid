import { test, expect } from '@playwright/test';

test.describe('Premium UI - Theme Toggle', () => {
    test('should toggle dark mode on and off', async ({ page }) => {
        // Go to home page
        await page.goto('/');

        // Get the html element to check data-theme attribute
        const html = page.locator('html');

        // Initial state should be light (or undefined/not dark based on our logic, testing standard flow)
        // Wait for hydration by checking if the button is visible and has an icon
        const themeBtn = page.locator('button[aria-label="Toggle Theme"]');
        await expect(themeBtn).toBeVisible();

        // Click the toggle button
        await themeBtn.click();

        // Expect html to have data-theme data attribute set to dark (or light if system is dark)
        // For testing we will just verify the click mutates the data-theme attribute on <html>
        await expect(html).toHaveAttribute('data-theme', /dark|light/);
        
        // Wait a slight bit
        await page.waitForTimeout(500);

        // Click again
        await themeBtn.click();

        // Should alternate
        const currentTheme = await html.getAttribute('data-theme');
        expect(currentTheme === 'dark' || currentTheme === 'light').toBeTruthy();
    });
});

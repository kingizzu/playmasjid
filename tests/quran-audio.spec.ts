import { test, expect } from '@playwright/test';
import { mockQuranApi, stubAudioPlayback } from './mocks';
import { seedAuth } from './test-helpers';

test.describe('Quran Audio Features', () => {
    test.beforeEach(async ({ page }) => {
        await seedAuth(page);
        await mockQuranApi(page);
        await stubAudioPlayback(page);
    });

    test('should load Quran page, display audio elements and play button', async ({ page }) => {
        await page.goto('/quran');
        await expect(page.locator('h1', { hasText: 'Al-Quran Al-Karim' })).toBeVisible();

        // Wait for Surahs to load.
        // We know 'Al-Fatihah' should load by default on mount. Wait up to 15s for API response in CI
        await expect(page.locator('text=Al-Fatihah').first()).toBeVisible({ timeout: 15000 });

        // Ensure the Global Surah Play Button exists
        const playButton = page.getByRole('button', { name: /Mula Bacaan Surah/i });
        await expect(playButton).toBeVisible({ timeout: 15000 });

        // Click the play button
        await playButton.click();

        // Verify the button changes to "Jeda Bacaan"
        await expect(page.getByRole('button', { name: /Jeda Bacaan/i })).toBeVisible({ timeout: 10000 });
    });
});

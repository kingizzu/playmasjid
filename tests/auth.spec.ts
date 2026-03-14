import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should login successfully as admin', async ({ page }) => {
    // Navigate to login page
    await page.goto('/login');

    // Make sure we are on the login page
    await expect(page.locator('h2', { hasText: 'Log Masuk ke PlayMasjid' })).toBeVisible();

    // Fill credentials
    await page.fill('#username', 'admin');
    await page.fill('#password', 'admin123');

    // Submit form
    await page.click('button[type="submit"]');

    // Wait for redirect to dashboard
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.locator('text=Log masuk berjaya! Sedang mengalihkan...')).toBeHidden({ timeout: 5000 });
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/login');

    await page.fill('#username', 'wronguser');
    await page.fill('#password', 'wrongpass');
    await page.click('button[type="submit"]');

    // Error message should appear
    await expect(page.locator('.alert-danger')).toHaveText('Nama pengguna atau kata laluan tidak sah');
  });

  test('should require both fields', async ({ page }) => {
    await page.goto('/login');
    await page.click('button[type="submit"]');

    // Error message for missing username
    await expect(page.locator('.alert-danger')).toHaveText('Sila masukkan nama pengguna anda');
  });
});

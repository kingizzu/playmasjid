import { test, expect } from '@playwright/test';
import { mockPrayerTimes } from './mocks';

test.describe('Public Pages', () => {
  test('home loads', async ({ page }) => {
    await mockPrayerTimes(page);
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Selamat Datang/i })).toBeVisible();
  });

  test('about loads', async ({ page }) => {
    await page.goto('/about');
    await expect(page.getByRole('heading', { name: 'Tentang PlayMasjid' })).toBeVisible();
  });

  test('contact loads', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('heading', { name: 'Hubungi Kami' })).toBeVisible();
  });

  test('login loads', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: /Log Masuk ke PlayMasjid/i })).toBeVisible();
  });

  test('signup loads', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.getByRole('heading', { name: 'Daftar Akaun' })).toBeVisible();
  });
});

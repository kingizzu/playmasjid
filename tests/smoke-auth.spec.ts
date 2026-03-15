import { test, expect } from '@playwright/test';
import { mockPrayerTimes, mockQuranApi, stubAudioPlayback } from './mocks';
import { seedAuth } from './test-helpers';

test.describe('Authenticated Pages', () => {
  test.beforeEach(async ({ page }) => {
    await seedAuth(page);
    await mockPrayerTimes(page);
  });

  test('dashboard loads', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page.getByRole('heading', { name: 'Papan Pemuka' })).toBeVisible();
  });

  test('my-infaq loads', async ({ page }) => {
    await page.goto('/my-infaq');
    await expect(page.getByRole('heading', { name: 'Infaq Saya' })).toBeVisible();
  });

  test('my-waqf loads', async ({ page }) => {
    await page.goto('/my-waqf');
    await expect(page.getByRole('heading', { name: 'Manage My Waqf' })).toBeVisible();
  });

  test('my-kuliah loads', async ({ page }) => {
    await page.goto('/my-kuliah');
    await expect(page.getByRole('heading', { name: 'My Kuliah' })).toBeVisible();
  });

  test('activity loads', async ({ page }) => {
    await page.goto('/activity');
    await expect(page.getByRole('heading', { name: 'Aktiviti Masjid' })).toBeVisible();
  });

  test('next-prayer loads', async ({ page }) => {
    await page.goto('/next-prayer');
    await expect(page.getByRole('heading', { name: 'Next Prayer Times' })).toBeVisible();
  });

  test('qibla loads', async ({ page }) => {
    await page.goto('/qibla');
    await expect(page.getByRole('heading', { name: 'Qibla Direction', level: 1 })).toBeVisible();
  });

  test('quran loads', async ({ page }) => {
    await mockQuranApi(page);
    await stubAudioPlayback(page);
    await page.goto('/quran');
    await expect(page.getByRole('heading', { name: 'Al-Quran Al-Karim' })).toBeVisible();
  });

  test('tasbih loads', async ({ page }) => {
    await page.goto('/tasbih');
    await expect(page.getByRole('heading', { name: 'Manage Tasbih' })).toBeVisible();
  });

  test('zakat loads', async ({ page }) => {
    await page.goto('/zakat');
    await expect(page.getByRole('heading', { name: 'Kalkulator Zakat' })).toBeVisible();
  });

  test('dua loads', async ({ page }) => {
    await page.goto('/dua');
    await expect(page.getByRole('heading', { name: 'Doa-Doa Harian' })).toBeVisible();
  });

  test('pengurusan-jenazah loads', async ({ page }) => {
    await page.goto('/pengurusan-jenazah');
    await expect(page.getByRole('heading', { name: 'Pengurusan Jenazah' })).toBeVisible();
  });

  test('profile loads', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.getByRole('heading', { name: 'Profil Saya' })).toBeVisible();
  });
});

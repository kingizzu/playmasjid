import { test, expect } from '@playwright/test';

test.describe('API', () => {
  test('prayer-times returns expected shape', async ({ request }) => {
    const response = await request.get('/api/prayer-times?lat=6.1333&lon=102.2417&method=3');
    expect(response.ok()).toBeTruthy();
    const json = await response.json();
    expect(json).toHaveProperty('Fajr');
    expect(json).toHaveProperty('Dhuhr');
    expect(json).toHaveProperty('Asr');
    expect(json).toHaveProperty('Maghrib');
    expect(json).toHaveProperty('Isha');
  });
});

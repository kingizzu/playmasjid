import { expect, Page } from '@playwright/test';

export async function loginAsAdmin(page: Page) {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: /Log Masuk ke PlayMasjid/i })).toBeVisible();
  await page.fill('#username', 'admin');
  await page.fill('#password', 'admin123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/\/dashboard$/);
}

export async function seedAuth(page: Page) {
  await page.addInitScript(() => {
    const originalRemove = localStorage.removeItem.bind(localStorage);
    localStorage.removeItem = (key: string) => {
      if (key === 'playmasjid_auth') {
        return;
      }
      originalRemove(key);
    };
  });

  await page.addInitScript(() => {
    const auth = { user: { username: 'Admin', email: 'admin', isAdmin: true } };
    localStorage.setItem('playmasjid_auth', JSON.stringify(auth));
  });
}

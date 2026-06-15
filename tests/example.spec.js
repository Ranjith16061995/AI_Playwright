import { test, expect } from '@playwright/test';

test('homepage has example title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Example Domain/);
});

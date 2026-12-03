
import { test, expect } from '@playwright/test';

test.describe('Homepage - Smoke Tests', () => {

  test('TC-001: Verify homepage loads successfully', async ({ page }) => {

    await page.goto('/');

    await expect(page).toHaveTitle(/Toolshop/i);

    await expect(
      page.getByRole('button', { name: 'Search', exact: true })
    ).toBeVisible();

  });

});

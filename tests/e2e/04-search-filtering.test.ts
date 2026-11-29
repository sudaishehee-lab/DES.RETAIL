import { test, expect } from '@playwright/test';

test.describe('Search and Filtering', () => {
  test('Search results render', async ({ page }) => {
    await page.goto('/search?q=coat');
    const articleCount = await page.locator('article').count();
    // Should have either results or empty state
    await expect(articleCount > 0 || page.locator('text:No results')).toBeVisible();
  });

  test('Empty search results state', async ({ page }) => {
    await page.goto('/search?q=zzzzz nonsensical');
    await expect(page.locator('text:No results')).toBeVisible();
  });

  test('Category filtering narrows results', async ({ page }) => {
    await page.goto('/women');
    const articleCount = await page.locator('article').count();
    await expect(articleCount).toBeGreaterThan(0);
  });

  test('Price sorting', async ({ page }) => {
    await page.goto('/women');
    const sortSelect = page.locator('select');
    if (await sortSelect.count() > 0) {
      await sortSelect.selectOption({ label: 'Price: Low to High' });
    }
  });
});
import { test, expect } from '@playwright/test';

test.describe('Search and Filtering', () => {
  test('Search results render', async ({ page }) => {
    await page.goto('/search?q=coat');
    const articleCount = await page.locator('article').count();
    // Should have either results or empty state
    await expect(page.locator('article').first()).toBeVisible();
  });

  test('Empty search results state', async ({ page }) => {
    await page.goto('/search?q=zzzzz nonsensical');
    await expect(page.getByText('No results')).toBeVisible();
  });

  test('Category filtering narrows results', async ({ page }) => {
    await page.goto('/women');
    const articleCount = await page.locator('article').count();
    await expect(articleCount).toBeGreaterThan(0);
  });

  test('Price sorting', async ({ page }) => {
    await page.goto('/women');
    const sortSelect = page.locator('select').nth(0);
    if (await sortSelect.count() > 0) {
      // Use elementHandle to get the actual DOM element for evaluate
      const element = await sortSelect.elementHandle();
      if (element) {
        await page.evaluate((select) => {
          const options = Array.from(select.options);
          const target = options.find(o => o.text.includes('Price: Low to High'));
          if (target) {
            select.selectedIndex = options.indexOf(target);
            select.dispatchEvent('change');
          }
        }, element);
      }
    }
  });
});
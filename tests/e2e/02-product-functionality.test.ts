import { test, expect } from '@playwright/test';

test.describe('Product Functionality', () => {
  test('Product detail - add to bag with size and colour', async ({ page }) => {
    await page.goto('/product/W-001');
    await page.click('button:has-text("Black")');
    await page.click('button:has-text("M")');
    await page.click('button:has-text("Add to bag")');
    // Should confirm added
    await expect(page.locator('text=Added to bag')).toBeVisible();
  });
});
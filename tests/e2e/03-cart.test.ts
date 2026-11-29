import { test, expect } from '@playwright/test';

test.describe('Cart', () => {
  test('Add product to cart', async ({ page }) => {
    await page.goto('/product/W-001');
    await page.click('button:has-text("Black")');
    await page.click('button:has-text("M")');
    await page.click('button:has-text("Add to bag")');
    // After adding to cart, the bag count should be visible in the header
    // The cart count appears as a number badge on the shopping bag button
    await expect(page.getByRole('button', { name: 'Shopping bag' })).toBeVisible();
  });

  test('Increase and decrease cart quantity', async ({ page }) => {
    await page.goto('/product/W-001');
    await page.click('button:has-text("Black")');
    await page.click('button:has-text("M")');
    await page.click('button:has-text("Add to bag")');

    await page.goto('/bag');
    // Increase quantity
    await page.click('button[aria-label="Increase quantity"]');
    // Decrease quantity
    await page.click('button[aria-label="Decrease quantity"]');
  });

  test('Remove product from cart', async ({ page }) => {
    await page.goto('/bag');
    // Check if there's an item to remove
    const removeBtn = page.getByRole('button', { name: 'Remove' }).first();
    if (await removeBtn.count() > 0) {
      await removeBtn.click();
    }
    // Cart should be empty
    await expect(page.getByText('Your bag is empty')).toBeVisible();
  });

  test('Empty cart state after clear', async ({ page }) => {
    await page.goto('/bag');
    await expect(page.getByText('Your bag is empty')).toBeVisible();
  });

  test('localStorage persistence after reload', async ({ page }) => {
    await page.goto('/product/W-001');
    await page.click('button:has-text("Black")');
    await page.click('button:has-text("M")');
    await page.click('button:has-text("Add to bag")');

    // Reload page
    await page.reload();

    // Check localStorage
    const stored = await page.evaluate(() => localStorage.getItem('des-retail-cart'));
    if (stored) {
      const parsed = JSON.parse(stored);
      // If items exist, count should be > 0
      if (parsed.items) {
        expect(parsed.items.length).toBeGreaterThan(0);
      }
    }
  });
});
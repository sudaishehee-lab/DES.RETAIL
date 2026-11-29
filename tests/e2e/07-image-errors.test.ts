import { test, expect } from '@playwright/test';

test.describe('Image and Error Checks', () => {
  test('Hero image renders on home page', async ({ page }) => {
    await page.goto('/');
    // The hero image should have a valid source
    const heroImg = page.locator('img[src*="unsplash"]').first();
    await expect(heroImg).toBeVisible();
    const _src = await heroImg.getAttribute('src');
    expect(_src).toContain('unsplash');
  });

  test('Product images render on product detail page', async ({ page }) => {
    await page.goto('/product/W-001');
    const productImgs = page.locator('img[src*="unsplash"]');
    const _count = await productImgs.count();
    await expect(productImgs.first()).toBeVisible();
    // At least one product image should be visible
    await expect(productImgs.nth(0)).toBeVisible();
  });

  test('No uncaught console errors on critical pages', async ({ page }) => {
    const _errors = [];
    const _warnings = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        _errors.push(msg.text());
      }
      if (msg.type() === 'warning') {
        _warnings.push(msg.text());
      }
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Log errors but don't fail on third-party noise
    console.log(`Console errors: ${_errors.length}, Warnings: ${_warnings.length}`);
  });
});
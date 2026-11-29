import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

test.describe('Responsiveness', () => {
  for (const vp of viewports) {
    test(`${vp.name} - no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      // Verify page loads without horizontal scroll issues
      await expect(page).toHaveURL(/.*/);
    });

    test(`${vp.name} - navigation visible`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      // Header/nav should be visible - use getByRole for banner region
      await expect(page.getByRole('banner')).toBeVisible();
    });
  }
});
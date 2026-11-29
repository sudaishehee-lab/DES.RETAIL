import { test, expect } from '@playwright/test';

const baseURL = 'http://localhost:5173';

test.describe('Routing', () => {
  test('Home page renders', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/des-retail/i);
    // Use a more specific selector - the main heading
    await expect(page.locator('h1')).toBeVisible();
    // The page has articles (product cards)
    const articleCount = await page.locator('article').count();
    await expect(articleCount > 0).toBeTruthy();
  });

  test('Women page renders', async ({ page }) => {
    await page.goto('/women');
    await expect(page.locator('text:Women')).toBeVisible();
    await expect(page.locator('text:pieces in this category')).toBeVisible();
  });

  test('Men page renders', async ({ page }) => {
    await page.goto('/men');
    await expect(page.locator('text:Men')).toBeVisible();
  });

  test('Product Detail page renders', async ({ page }) => {
    await page.goto('/product/W-001');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('Search page renders', async ({ page }) => {
    await page.goto('/search?q=coat');
    const articleCount = await page.locator('article').count();
    await expect(articleCount > 0 || page.locator('text:No results')).toBeVisible();
  });

  test('Shopping Bag page renders', async ({ page }) => {
    await page.goto('/bag');
    await expect(page.locator('text:Shopping Bag')).toBeVisible();
  });

  test('Checkout page renders', async ({ page }) => {
    await page.goto('/checkout');
    await expect(page.locator('text:Place demonstration order')).toBeVisible();
  });

  test('Campaigns page renders', async ({ page }) => {
    await page.goto('/campaigns');
    await expect(page.locator('text:Campaigns')).toBeVisible();
  });

  test('Brand Story page renders', async ({ page }) => {
    await page.goto('/brand-story');
    await expect(page.locator('text:Quiet luxury, considered.')).toBeVisible();
  });

  test('NotFound page renders for unknown route', async ({ page }) => {
    await page.goto('/this-does-not-exist');
    await expect(page.locator('text:Page not found')).toBeVisible();
  });

  test('Category page renders', async ({ page }) => {
    await page.goto('/category/essentials');
    await expect(page.locator('h1')).toBeVisible();
  });
});
import { test, expect } from '@playwright/test';

test.describe('Routing', () => {
  test('Home page renders', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/DES.RETAIL/);
    // Use a more specific selector - the main heading
    await expect(page.locator('h1')).toBeVisible();
    // The page has articles (product cards)
    const articleCount = await page.locator('article').count();
    await expect(articleCount > 0).toBeTruthy();
  });

  test('Women page renders', async ({ page }) => {
    await page.goto('/women');
    // Use getByRole heading to specifically target the h1, not nav links
    await expect(page.getByRole('heading', { name: 'Women' })).toBeVisible();
    // Subtitle text from the StoreListing component
    await expect(page.getByText('Tailoring, knitwear and considered evening wear')).toBeVisible();
  });

  test('Men page renders', async ({ page }) => {
    await page.goto('/men');
    // Use getByRole heading to specifically target the h1, not nav links
    await expect(page.getByRole('heading', { name: 'Men' })).toBeVisible();
  });

  test('Product Detail page renders', async ({ page }) => {
    await page.goto('/product/W-001');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('Search page renders', async ({ page }) => {
    await page.goto('/search?q=coat');
    const articleCount = await page.locator('article').count();
    await expect(articleCount > 0).toBeTruthy();
  });

  test('Shopping Bag page renders', async ({ page }) => {
    await page.goto('/bag');
    await expect(page.getByText('Shopping Bag')).toBeVisible();
  });

  test('Checkout page renders', async ({ page }) => {
    // Add a product to cart first so the form is displayed
    await page.goto('/product/W-001');
    await page.click('button:has-text("Black")');
    await page.click('button:has-text("M")');
    await page.click('button:has-text("Add to bag")');
    await page.goto('/checkout', { waitFor: 'networkidle' });
    // The demo order button appears when cart has items
    await expect(page.getByText('Place demonstration order')).toBeVisible();
  });

  test('Campaigns page renders', async ({ page }) => {
    await page.goto('/campaigns');
    // Use getByRole heading to specifically target the h1, not nav links
    await expect(page.getByRole('heading', { name: 'Campaigns' })).toBeVisible();
  });

  test('Brand Story page renders', async ({ page }) => {
    await page.goto('/brand-story');
    await expect(page.getByRole('heading', { name: 'Quiet luxury, considered.' })).toBeVisible();
  });

  test('NotFound page renders for unknown route', async ({ page }) => {
    await page.goto('/this-does-not-exist');
    await expect(page.getByText('Page not found')).toBeVisible();
  });

  test('Category page renders', async ({ page }) => {
    await page.goto('/category/essentials');
    await expect(page.locator('h1')).toBeVisible();
  });
});
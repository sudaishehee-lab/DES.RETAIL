import { test, expect } from '@playwright/test';

test.describe('Checkout', () => {
  test('Required field validation shows errors', async ({ page }) => {
    // Add a product to cart first so the form is displayed
    await page.goto('/product/W-001');
    await page.click('button:has-text("Black")');
    await page.click('button:has-text("M")');
    await page.click('button:has-text("Add to bag")');
    await page.goto('/checkout');
    await page.click('button:has-text("Place demonstration order")');
    // Should show validation errors
    const errorAlerts = page.locator('.text-red-700, .alert-role');
    await expect(errorAlerts.first()).toBeVisible();
  });

  test('Invalid email validation', async ({ page }) => {
    // Add a product to cart first so the form is displayed
    await page.goto('/product/W-001');
    await page.click('button:has-text("Black")');
    await page.click('button:has-text("M")');
    await page.click('button:has-text("Add to bag")');
    await page.goto('/checkout');
    // Fill form with invalid email
    await page.fill('input[name="email"]', 'not-an-email');
    await page.fill('input[name="firstName"]', 'Test');
    await page.fill('input[name="lastName"]', 'User');
    await page.fill('input[name="address"]', '123 Test St');
    await page.fill('input[name="city"]', 'Testville');
    await page.fill('input[name="postcode"]', '12345');
    await page.click('button:has-text("Place demonstration order")');
    // Should show email error
    const emailError = page.getByText('Enter a valid email address');
    await expect(emailError).toBeVisible();
  });

  test('Demo checkout clears cart and shows confirmation', async ({ page }) => {
    // First add a product to cart
    await page.goto('/product/W-001');
    await page.click('button:has-text("Black")');
    await page.click('button:has-text("M")');
    await page.click('button:has-text("Add to bag")');

    // Go to checkout
    await page.goto('/checkout');

    // Fill valid form (demo only)
    await page.fill('input[name="email"]', 'test@test.com');
    await page.fill('input[name="firstName"]', 'Test');
    await page.fill('input[name="lastName"]', 'User');
    await page.fill('input[name="address"]', '123 Test St');
    await page.fill('input[name="city"]', 'Testville');
    await page.fill('input[name="postcode"]', '12345');

    await page.click('button:has-text("Place demonstration order")');

    // Should show demo confirmation
    await expect(page.getByText('This is a demonstration')).toBeVisible();

    // Cart should be cleared
    await page.goto('/bag');
    await expect(page.getByText('Your bag is empty')).toBeVisible();
  });
});
import { test, expect } from '@playwright/test';

test.describe('Owner Management', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate strictly to the base URL (empty string appends nothing to baseURL)
    await page.goto(''); 
    await expect(page).toHaveTitle(/PetClinic/i);
  });

  test('TC001-01: Verify navigation to Add Owner page', async ({ page }) => {
    await page.getByRole('link', { name: /find owners/i }).click();
    await page.getByRole('link', { name: /add owner/i }).click();
    
    await expect(page).toHaveURL(/\/owners\/new/);
    await expect(page.locator('#firstName')).toBeVisible();
    await expect(page.locator('#lastName')).toBeVisible();
    await expect(page.locator('#address')).toBeVisible();
    await expect(page.locator('#city')).toBeVisible();
    await expect(page.locator('#telephone')).toBeVisible();
  });

  test('TC001-02: Verify successful owner creation with valid data', async ({ page }) => {
    // Generate unique data
    const timestamp = Date.now();
    const firstName = `TestFirstName_${timestamp}`;
    const lastName = `TestLastName_${timestamp}`;
    const address = '123 Test St';
    const city = 'TestCity';
    const telephone = '1234567890';

    // Navigate to Add Owner
    await page.getByRole('link', { name: /find owners/i }).click();
    await page.getByRole('link', { name: /add owner/i }).click();

    // Fill form
    await page.locator('#firstName').fill(firstName);
    await page.locator('#lastName').fill(lastName);
    await page.locator('#address').fill(address);
    await page.locator('#city').fill(city);
    await page.locator('#telephone').fill(telephone);
    
    // Submit
    await page.getByRole('button', { name: 'Add Owner' }).click();

    // Validation
    await expect(page).toHaveURL(/\/owners\/\d+/);
    await expect(page.getByRole('heading', { name: 'Owner Information' })).toBeVisible();
    
    // Verify details on page
    await expect(page.locator('body')).toContainText(firstName);
    await expect(page.locator('body')).toContainText(lastName);
    await expect(page.locator('body')).toContainText(telephone);
  });

  test('TC001-03: Verify validation for empty required fields', async ({ page }) => {
    await page.getByRole('link', { name: /find owners/i }).click();
    await page.getByRole('link', { name: /add owner/i }).click();

    // Leave empty and submit
    await page.getByRole('button', { name: 'Add Owner' }).click();

    // Expect validation errors
    await expect(page).toHaveURL(/\/owners\/new/);
    // Generic check for validation text
    await expect(page.locator('body')).toContainText('may not be empty'); 
  });

  test('TC001-04: Verify validation for numeric telephone', async ({ page }) => {
    await page.getByRole('link', { name: /find owners/i }).click();
    await page.getByRole('link', { name: /add owner/i }).click();

    await page.locator('#firstName').fill('Test');
    await page.locator('#lastName').fill('User');
    await page.locator('#address').fill('123 St');
    await page.locator('#city').fill('City');
    await page.locator('#telephone').fill('INV@LID'); // Non-numeric

    await page.getByRole('button', { name: 'Add Owner' }).click();

    await expect(page).toHaveURL(/\/owners\/new/);
    await expect(page.locator('body')).toContainText('numeric value out of bounds'); 
  });

  test('TC002-01: Verify find owner by last name (Exact match)', async ({ page }) => {
    // Navigate
    await page.getByRole('link', { name: /find owners/i }).click();

    // Search for an existing owner (defaults to Davis)
    await page.locator('input[name="lastName"]').fill('Davis');
    await page.getByRole('button', { name: 'Find Owner' }).click();

    // Success if we go to owner details OR list
    // If multiple matches, it goes to list. If one, details.
    // 'Davis' seems to return multiple results or list view.
    const url = page.url();
    if (url.includes('owners.html')) {
        await expect(page.locator('#owners')).toContainText('Davis');
    } else {
        await expect(page).toHaveURL(/\/owners\/\d+/);
        await expect(page.getByRole('heading', { name: 'Owner Information' })).toBeVisible();
        await expect(page.locator('body')).toContainText('Davis');
    }
  });

  test('TC002-04: Verify search for non-existent owner', async ({ page }) => {
    await page.getByRole('link', { name: /find owners/i }).click();
    await page.locator('input[name="lastName"]').fill('NonExistentXYZ_' + Date.now());
    await page.getByRole('button', { name: 'Find Owner' }).click();

    await expect(page.locator('body')).toContainText('has not been found');
  });

});

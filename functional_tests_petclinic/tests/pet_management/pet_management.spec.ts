import { test, expect, Page } from '@playwright/test';

test.describe('Pet Management', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate strictly to the base URL
    await page.goto('');
    await expect(page).toHaveTitle(/PetClinic/i);
  });

  /**
   * Helper function to create a unique owner for pet tests.
   * Returns the owner details used.
   */
  async function createUniqueOwner(page: Page) {
    const timestamp = Date.now();
    const firstName = `PetOwnerFN_${timestamp}`;
    const lastName = `PetOwnerLN_${timestamp}`;
    const address = '456 Pet St';
    const city = 'PetCity';
    const telephone = '9876543210';

    await page.getByRole('link', { name: /find owners/i }).click();
    await page.getByRole('link', { name: /add owner/i }).click();

    await page.locator('#firstName').fill(firstName);
    await page.locator('#lastName').fill(lastName);
    await page.locator('#address').fill(address);
    await page.locator('#city').fill(city);
    await page.locator('#telephone').fill(telephone);

    await page.getByRole('button', { name: 'Add Owner' }).click();

    // Verify we are on the owner details page
    await expect(page).toHaveURL(/\/owners\/\d+/);
    await expect(page.getByRole('heading', { name: 'Owner Information' })).toBeVisible();
    
    return { firstName, lastName };
  }

  test('TC003-01: Verify successful pet creation', async ({ page }) => {
    // 1. Create a fresh owner to ensure test isolation
    await createUniqueOwner(page);

    // 2. Click 'Add New Pet'
    await page.getByRole('link', { name: 'Add New Pet' }).click();
    await expect(page).toHaveURL(/\/owners\/\d+\/pets\/new/);

    // 3. Fill Form
    const petName = `Fluffy_${Date.now()}`;
    await page.locator('#name').fill(petName);
    await page.locator('#birthDate').fill('2020/01/01'); // YYYY/MM/DD
    await page.locator('#type').selectOption('cat');

    // 4. Submit
    await page.getByRole('button', { name: 'Add Pet' }).click();

    // 5. Verify Redirect and Data
    await expect(page).toHaveURL(/\/owners\/\d+/);
    await expect(page.getByRole('heading', { name: 'Owner Information' })).toBeVisible();
    
    // Check if the new pet name is visible in the details (looking for definition list or table cell)
    await expect(page.locator('body')).toContainText(petName);
    await expect(page.locator('body')).toContainText('2020-01-01'); 
  });

  test('TC003-02: Verify date format validation', async ({ page }) => {
    // Pre-req: Owner exists
    await createUniqueOwner(page);

    await page.getByRole('link', { name: 'Add New Pet' }).click();

    await page.locator('#name').fill('InvalidDatePet');
    await page.locator('#birthDate').fill('2020-01-01'); // Invalid format (dashes)
    
    await page.locator('#type').selectOption('dog');
    await page.getByRole('button', { name: 'Add Pet' }).click();

    // Expect to stay on page and see error
    await expect(page).toHaveURL(/\/owners\/\d+\/pets\/new/);
  });

  test('TC003-03: Verify required fields for pet', async ({ page }) => {
    // Pre-req: Owner exists
    await createUniqueOwner(page);

    await page.getByRole('link', { name: 'Add New Pet' }).click();

    // Leave empty
    await page.locator('#name').fill('');
    await page.locator('#birthDate').fill('');
    
    await page.getByRole('button', { name: 'Add Pet' }).click();

    await expect(page).toHaveURL(/\/owners\/\d+\/pets\/new/);
    await expect(page.locator('body')).toContainText('is required');
  });

});

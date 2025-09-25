import { test, expect } from '@playwright/test';

test('Login and perform actions', async ({ page }) => {
  const username = 'amitpokar';
  const password = '123456';

  await page.goto('https://rysunintranetrevampwebsitestage.rysun.in:9090/intranet', { waitUntil: 'domcontentloaded' });

  // Wait for the Username field to be visible
  await page.locator('input[name="Username"]').waitFor({ state: 'visible' });

  // Perform login
  await page.locator('text=Others').click();
  await page.locator('input[name="Username"]').fill(username);
  await page.locator('input[name="Password"]').fill(password);
  await page.locator('button[name="Login"]').click();

  // Wait for the next page to load and perform actions
  await page.locator('text=PROJECT OPERATIONS').waitFor({ state: 'visible' });
  await page.locator('text=PROJECT OPERATIONS').click();
  await page.locator('text=Resource Time Sheet').click();
  
  // Select the project and perform search
  await page.locator('text=Select Project').click();
  await page.locator('option', { hasText: 'BAPS - Samarpan' }).click();
  await page.locator('button', { name: 'Search' }).click();

  // Interact with the row
  const row = page.locator('text=Row Selected 1 1 08-09-2025');
  await row.locator('span').click();
  await page.locator('option', { hasText: '12' }).click();
  
  // Fill the textarea and save
  const textAreaRow = page.locator('text=Row Unselected 1 1 08-09-2025');
  await textAreaRow.locator('textarea').fill('Hello i am doing some task');
  await page.locator('button', { name: 'Save' }).click();
});

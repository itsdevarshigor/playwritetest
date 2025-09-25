import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  try {
    // Increase timeout for page.goto
    await page.goto('https://rysunintranetrevampwebsitestage.rysun.in:9090/intranet', { waitUntil: 'load', timeout: 60000 });
    
    await page.getByRole('link', { name: ' Others' }).click();
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('devarshigor');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('123456');
    await page.getByRole('button', { name: 'Login' }).click();
    
  } catch (error) {
    console.error('Error during test execution:', error);
  }
});

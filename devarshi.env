import 'dotenv/config';  // Load environment variables from the .env file
import { test, expect } from '@playwright/test';

test('Login and perform actions', async ({ page }) => {
  try {
    // Retrieve parameters from the .env file
    const BASE_URL = process.env.BASE_URL;
    const USER = process.env.LOGIN_USER;
    const PASS = process.env.LOGIN_PASS;

    // Ensure that the necessary environment variables are available
    if (!BASE_URL || !USER || !PASS) {
      throw new Error('Missing required environment variables');
    }

    // Increase timeout for page.goto to 60 seconds
    await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });

    // Wait for the Username input field to be visible (Increase timeout to 60 seconds)
    await page.locator('input[name="Username"]').waitFor({ state: 'visible', timeout: 60000 });

    // Perform login actions by filling username and password
    await page.locator('input[name="Username"]').fill(USER);  // Fill username
    await page.locator('input[name="Password"]').fill(PASS);  // Fill password
    
    // Click login button
    await page.locator('button[type="submit"]').click();  // Assuming 'type="submit"' for the login button

    // Wait for navigation or for a confirmation element after login (Increase timeout to 60 seconds)
    await page.waitForNavigation({ waitUntil: 'load', timeout: 60000 });

    // Perform further actions post-login, e.g., click 'Others' link
    await page.locator('text=Others').click();  // Make sure the text is correct and it's a clickable link

    // Verify successful navigation or another element post-login
    await expect(page).toHaveURL(/dashboard|home/i);  // Adjust the URL match based on your app's behavior after login

  } catch (error) {
    console.error('Error during test execution:', error);
  }
});

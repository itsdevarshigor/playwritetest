import 'dotenv/config'; // Load environment variables from the .env file
import { test, expect } from '@playwright/test';

// Credentials/URL come from the .env file so the spec works across environments.
// NOTE: the account used here must have access to the "Package Subscription"
// module (a regular employee account does not).
const BASE_URL =
  process.env.BASE_URL ||
  'https://rysunintranetrevampwebsitestage.rysun.in:9090/intranet';
const USER = process.env.LOGIN_USER;
const PASS = process.env.LOGIN_PASS;

test('Package Subscription - add member to a plan', async ({ page }) => {
  test.skip(!USER || !PASS, 'Set LOGIN_USER and LOGIN_PASS in .env');

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });

  // The app may show a "Pick an account" screen first; go to the manual
  // login form via the "Others" link when it is present.
  const others = page.getByRole('link', { name: /Others/ });
  if (await others.count()) {
    await others.first().click();
  }

  await page.getByPlaceholder('Username').fill(USER);
  await page.getByPlaceholder('Password').fill(PASS);
  await page.getByRole('button', { name: 'Login' }).click();

  // Wait until login completes and the dashboard is loaded.
  await page.waitForURL('**/dashboard', { timeout: 60000 });

  // Open the Package Subscription module.
  await page.getByRole('link', { name: /Package Subscription/ }).click();

  // Open the plans list for the desired package card (the 5th card).
  await page.locator('.package-card .viewall').nth(4).click();

  // Robust row selection.
  //
  // The recorded selector matched the ENTIRE concatenated row text:
  //   getByRole('row', { name: '2 Autoayeumt Individual 300.' })
  // That is brittle: the leading serial number ("2"), the exact member/plan
  // name and the price formatting ("300." vs "300.00") all change with the
  // data, so the row can no longer be found and the click times out.
  //
  // Instead, match the row by a single stable cell value and click its action
  // link. Adjust the `hasText` value below to the plan/member you want to open.
  const row = page.getByRole('row').filter({ hasText: /Individual/i });
  await row.first().getByRole('link').first().click();

  // Add a member to the plan.
  await page.getByRole('combobox', { name: 'Member Name' }).click();
  await page.getByRole('combobox', { name: 'Member Name' }).fill('gb0411');
  await page.getByText(/GB0411/i).click();
});

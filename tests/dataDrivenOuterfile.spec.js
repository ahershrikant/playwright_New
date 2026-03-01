import { test, expect } from '@playwright/test';
import alldata from '../test-data/data-login.json';

test.describe('Data driven invalid login tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  alldata.forEach((data) => {
    test(`Invalid login - ${data.scenario}`, async ({ page }) => {

      await page.getByPlaceholder('Username').fill(data.username);
      await page.getByPlaceholder('Password').fill(data.password);
      await page.locator('#login-button').click();

      await expect(
        page.locator('div.error-message-container.error h3')
      ).toHaveText(data.errorMsg);
    });
  });
});

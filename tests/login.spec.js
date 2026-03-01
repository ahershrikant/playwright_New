import { test, expect } from '@playwright/test';
import Base from '../pages/base';

test.describe('Login tests', () => {
  test('should navigate to the login page', async ({ page }) => {
    const base = new Base(page);
    await base.visitHomePage();

    //await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
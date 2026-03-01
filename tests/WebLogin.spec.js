import  { test, expect } from '@playwright/test';
test('test', async ({ page, context }) => {
  await context.tracing.start({ screenshots: true, snapshots: true });
  
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').click();
  await page.getByPlaceholder('Username').fill('error_user');
  await page.getByPlaceholder('password').click();
  await page.getByPlaceholder('password').fill('secret_sauce');
  await page.locator("//*[@id='login-button']").click();
  await page.locator('//select[@class="product_sort_container"]').selectOption('za');


});
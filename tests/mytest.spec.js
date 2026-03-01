import { test } from '@playwright/test';

test('my test', async ({ page }) => {
    await page.goto('http://localhost:4200/');
});
    
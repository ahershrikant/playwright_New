import  { test, expect } from '@playwright/test';

const dataSet=[
     {
        scenario:"with valid credentials",
        username:"standard_user",
        password:"Wer",
        errorMeg:"Epic sadface: Username and password do not match any user in this service"
     },
     {
        scenario:"with invalid emty username",
        username:"",
        password:"secret_sauce",
        errorMeg:"Epic sadface: Username is required"
     }
]

test.describe("Login Test",()=>{

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

for(const data of dataSet){
test(`Invalid user details - ${data.scenario}`, async ({ page}) => {
  await page.getByPlaceholder('Username').click();
  await page.getByPlaceholder('Username').fill(data.username);
  await page.getByPlaceholder('password').click();
  await page.getByPlaceholder('password').fill(data.password);
  await page.locator("//*[@id='login-button']").click();
  await expect(page.locator('//div[@class="error-message-container error"]/h3')).toHaveText(data.errorMeg);

     });
    }
  });

const { test, expect } = require('@playwright/test');
const { CustomerLoginPage } = require('../pages/CustomerLoginPage');

test('OrangeHRM Login – Industry Standard Hybrid', async ({ page }) => {

  const loginPage = new CustomerLoginPage(page);

  await loginPage.open();

  await expect(page).toHaveTitle('STORE');

  await loginPage.login('John Blazed', 'John123');



  //await expect(page).toHaveURL(/dashboard/);
});

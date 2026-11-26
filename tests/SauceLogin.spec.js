const{test, expect,request} = require('@playwright/test');
const {Loginusers}= require('../PageObjects/SaucePO.spec');
const{Dashboard} = require('../PageObjects/Dashboard.spec');


test('E2E Testing', async({browser})=> {

  const ProductName = 'Sauce Labs Bolt T-Shirt';
  const Context = await browser.newContext();
  const page   = await Context.newPage();
  const loginusers = new Loginusers(page);
  await loginusers.goto();
  await loginusers.Validuser("standard_user","secret_sauce");
   const dashboard = new Dashboard(page);
   await dashboard.SearchProduct(ProductName);
   await dashboard.navigatetocart();
    await expect(
        page.getByText(ProductName).nth(0)
    ).toBeVisible();
    dashboard.verifycart();
  await expect(page.getByText('Checkout: Your Information')).toBeVisible();
  await page.getByPlaceholder('First Name').fill('Test12');
  await page.getByPlaceholder('Last Name').fill('D F');
  await page.getByPlaceholder('Zip/Postal Code').fill('560045');
  await page.locator('#continue').click();
  await expect(page.getByText('Checkout: Overview')).toBeVisible();
  await expect(
    page.getByText('Sauce Labs Bolt T-Shirt').nth(0)
).toBeVisible();
await page.getByText('Finish').click();
await expect(page.getByText('Thank you for your order!')).toBeVisible();

})
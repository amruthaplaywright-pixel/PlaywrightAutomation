const {test,expect} = require('@playwright/test');
const{QaLogins} = require('../PageObjects/QaLogin.spec');
const dataset = JSON.parse(JSON.stringify(require('../Testdata/QapracticeTestdata.json')));
console.log(dataset.email);

test.only('QA login', async({browser})=>{

     const context = await browser.newContext();
    const page = await context.newPage();
    const qaLogin = new QaLogins(page);
    await qaLogin.Qagoto();
    await qaLogin.QaValidusers(dataset.email,dataset.Password);
    await expect( page.getByText('SHOPPING CART')).toBeVisible();

    //find the element and add to cart 
    const Item = page.locator('.shop-item');
   
    const ItemsName = await page.locator('.shop-item-title').allTextContents();
   
  const count = await Item.count();
  console.log(count);
  const Shpopitem = "Gucci Bloom Eau de";
  for(let i =0; i<count; ++i){

     if( await Item.nth(i).locator('.shop-item-title').textContent() === Shpopitem){

         await Item.nth(i).getByText('ADD TO CART').click();
     }


  }
 
await expect(page.locator('.cart-item-title').first()).toHaveText(Shpopitem);
await page.getByText('PROCEED TO CHECKOUT').click();

/////shopping details with dropdwon -- methods -selectOption() and custom will have to use playwright locators
await expect(page.getByText('Shipping Details')).toBeVisible();
await page.getByPlaceholder('Enter phone number').fill('9876098765');
await page.getByPlaceholder('5876 Little Streets').fill('101 street');
await page.getByPlaceholder('London').fill('Bangalore');
await page.locator('#countries_dropdown_menu').selectOption('India');
await page.locator('#submitOrderBtn').click();
// final validation
await expect(page.getByText('Congrats! Your order of ')).toBeVisible();

})

test('button and checkbox',async({browser})=>{


  const context = await browser.newContext();
 const page = await context.newPage();
  await page.goto("https://qa-practice.razvanvancea.ro/checkboxes.html");
  await page.getByText('Check me out - 1').waitFor();
  const labels = await page.locator('.form-check-label');
  const total = await labels.count();
  console.log(total);
  const checkitem = 'Check me out - 2';
 for(let i=0;i< total;++i){

  if ( await page.locator('.form-check-label').nth(i).textContent() === checkitem){
    await page.locator('#checkbox2').click();
    console.log('checked')}
    else{
        console.log('Not');
    }
}




}
)
//radio  button

test('Radio button', async({browser})=>{
  
    const context = await browser.newContext();
 const page = await context.newPage();
await page.goto("https://qa-practice.razvanvancea.ro/radiobuttons.html");
const list = (await page).locator('.form-check');
const listcount = await list.count();
console.log("listcount");
const radio3 = "Radio button 3";
for (let i =0;i<listcount;++i){
  if(await list.nth(i).locator(".form-check-label").textContent() === radio3){

    (await page).locator("#radio-button3").click();
    console.log("selected the third radiobutton");
   }
   else if (await list.nth(i).isDisabled()){
   console.log("radio is disabled")}
  }


}
)
//new tab or window 
/*Promise.all() in Playwright JavaScript is used to execute multiple asynchronous operations concurrently and wait until all of them are completed.

It is especially useful when handling:

New tabs and windows.

Alerts and dialogs.

Download events.

File uploads.

Navigation events.

Network responses.*/
test('handle new tab',async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://qa-practice.razvanvancea.ro/tab.html");
    const link = page.getByText('Press me - New Tab');
    
      const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        link.click()
    ]);
    await newTab.waitForLoadState();
      console.log('New tab URL:', newTab.url());

    console.log('New tab title:', await newTab.title());
    await expect(newTab.getByText('Table Example')).toBeVisible();

})
// btn double click and scroll down ,mouse over 
test('double clik',async({browser})=>{

   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://qa-practice.razvanvancea.ro/double-click.html");
   await page.getByText("Double click me").dblclick();
   await expect(page.getByText('Congrats, you double clicked!')).toBeVisible();
  await page.goto("https://qa-practice.razvanvancea.ro/scroll.html");
  const element = page.getByText('THE END');
  await element.scrollIntoViewIfNeeded();
  await expect(element).toBeVisible();
  console.log("Elements is visible now ");
//mouse over 
await page.goto("https://qa-practice.razvanvancea.ro/mouse-hover.html");
const hover = page.getByText('Hover over me, example no.2');
await hover.hover();
await expect (page.getByText('I am shown when someone hovers over the text above.')).toBeVisible();
//show and hide the elements 
await page.goto("https://qa-practice.razvanvancea.ro/show-hide-element.html");
const hide = page.getByText('Show / Hide', { exact: true });
  await hide.click();
 await expect(
        page.getByText('This text will be hidden', { exact: true })
    ).toBeHidden();

})

//static table
test('static table',async({browser})=>{

   const context = await browser.newContext();
   const page = await context.newPage();
 await page.goto("https://qa-practice.razvanvancea.ro/web-table.html");
 const table =  page.locator('table');
 console.log(table);
 const rows = page.locator('table tr');
console.log(await rows.count());
const columns =  page.locator('table tr').first().locator('th , td');
const value =  await page.locator('table tr').nth(2).locator('th, td').nth(2).innerText();
console.log(value);
console.log(await columns.count());

})

test('handle iframes', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
  //await page.goto("https://qa-practice.razvanvancea.ro/iframe.html");
   //onst iframe =  page.frameLocator('frame')
   //wait expect(iframe.locator('.lead')).toBeVisible();

   //handling the alert 
 await page.goto('https://qa-practice.razvanvancea.ro/alerts.html');

page.on('dialog', async dialog => {

    console.log(dialog.message());

    await dialog.accept();

});

await page.locator('#alert-btn').click();

//file upload
await page.goto('https://qa-practice.razvanvancea.ro/file-upload.html');
await expect(page.getByText('File Upload Example')).toBeVisible();
await page.locator('#file_upload').setInputFiles(
    'C:\\Users\\Abhijith\\OneDrive\\Desktop\\Capture.PNG'
);
await page.locator('button[type="submit"]').click();
await expect(page.getByText('You have successfully uploaded "Capture.PNG"')).toBeVisible();


})



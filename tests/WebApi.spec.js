
const { test, expect, request } = require('@playwright/test');

const Payload = {
    userEmail: "test555new@gmail.com",
    userPassword: "Test@555"
};

let token;

test.beforeAll(async () => {

    const ApiContext = await request.newContext();

    const Loginresponse = await ApiContext.post(
        "https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: Payload
        }
    );

    expect(Loginresponse.ok()).toBeTruthy();

    // Get API response
    const LoginresponseJson = await Loginresponse.json();

    console.log(LoginresponseJson);

    // Store authentication token
    token = LoginresponseJson.token;

    expect(token).toBeTruthy();

    await ApiContext.dispose();

});

test('Web api testing', async ({ browser }) => {

    const Context = await browser.newContext();

    const page = await Context.newPage();

    // Open application
    await page.goto("https://rahulshettyacademy.com/client/");

    // Set token in local storage
    await page.evaluate((token) => {
        localStorage.setItem('token', token);
    }, token);

    // Reload page to apply authentication
    await page.reload();

    // Verify product
    await expect(
        page.getByText('ZARA COAT 3')
    ).toBeVisible();

    await Context.close();

});

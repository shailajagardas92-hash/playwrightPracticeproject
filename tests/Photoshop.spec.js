const {test, expect}=require('@playwright/test');
test('practicing form and shop functionality', async ({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    //await page.getByLabel("Name").fill("shailaja");
    //await page.locator('[name="email"]').fill("shailajagardas92@gmail.com");
    await page.getByPlaceholder("password").fill("shaila@1010");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").click();
    await page.getByRole("button",{name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

    await page.getByRole("link",{name: 'Shop'}).click();
    await page.getByRole("link", {name: 'Samsung Note 8'}).click();
     await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
});
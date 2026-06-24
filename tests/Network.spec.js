const { test, expect } = require('@playwright/test');

test("network insect API", async ({ browser}) => 
{
    const context= await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('#userEmail').fill("shailajagardas92@gmail.com");
    await page.locator('#userPassword').fill("Shailaja@1010");
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');

    await page.locator("button[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' }));
    
    await page.locator("button:has-text('View')").first().click();
    const errortext= await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
    console.log(errortext);    
});
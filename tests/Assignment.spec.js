const {test, expect}= require('@playwright/test');
const { request } = require('node:http');

test('Practicing an assignment let shop login functionality', async ({browser})=>
{
    const context=await browser.newContext();
    const page = await context.newPage();
    const product = await page.locator(".card-body");
    const productname="ZARA COAT 3";
    page.on('request',request=>console.log(request.url()));
    page.on('response',response=>console.log(response.url(),response.status()));
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('#userEmail').fill("shailajagardas92@gmail.com");
    await page.locator('#userPassword').fill("Shailaja@1010");
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    const title=await page.locator(".card-body b").allTextContents();
    console.log(title);
    await page.screenshot({path:'screenshot.png'});
    const count = await product.count();
    for(let i=0;i<count;i++)
    {
        if( await product.nth(i).locator("b").textContent() === productname )
        {
            await product.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
   
     await page.locator("[routerlink*='cart']").click();
     await page.locator("div li").first().waitFor();
     const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
     expect(bool).toBeTruthy();
     await page.locator("text=checkout").click(); 

     await page.getByPlaceholder("Select Country").pressSequentially("ind");
     const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for(let i=0;i<optionsCount;i++)
    {
         const text=await dropdown.locator("button").nth(i).textContent();
         if(text === " India")
         {
            await dropdown.locator("button").nth(i).click();
            break;
         }
    }
    const monthdropdown = await page.locator("//body//app-root//select[1]");
   await monthdropdown.selectOption("10");

   const yeardropdown = await page.locator("//body//app-root//select[2]");
   await yeardropdown.selectOption("29");

   await page.locator("[class='input txt']").first().fill("123");
   await page.locator("[class='input txt']").last().fill("shaila");
   
   await page.locator('[name="coupon"]').fill("rahulshettyacademy");
   await page.locator('.btn-primary').click();
   await page.locator('.action__submit').click();

   expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
    
 const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
 console.log(orderId);

 await page.locator("button[routerlink*='myorders']").click();
 await page.locator("//table//tbody").waitFor();
 const row =await page.locator("tbody tr");
 for(let i=0; i<await row.count(); i++)
 {
    const roworderid = await row.nth(i).locator("th").textContent();
    if(orderId.includes(roworderid))
    {
        await row.nth(i).locator("button").first().click();
        break;
    }
 }
  const ordersummary= await page.locator(".email-title").textContent();
  await  page.locator(".email-title").screenshot({path:'partialscreenshot.png'});
  console.log(ordersummary);

});
 

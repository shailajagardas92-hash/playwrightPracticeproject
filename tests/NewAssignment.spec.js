const {test, expect}= require('@playwright/test');

test('Practicing an assignment let shop login functionality', async ({browser})=>
{
    const context=await browser.newContext();
    const page = await context.newPage();
    const product = await page.locator(".card-body");
    const productname="ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("shailajagardas92@gmail.com");
    await page.getByPlaceholder("enter your password").fill("Shailaja@1010");
    await page.getByRole("button",{name:"Login"}).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator(".card-body b").filter({hasText:"ZARA COAT 3"})
    .getByRole("button",{name:'Add To Cart'}).click();
    
     await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();
     await page.locator("div li").first().waitFor();
     await expect(page.getByText('ZARA COAT 3')).toBeVisible();
     
     await page.getByRole("button",{name:"Checkout"}).click(); 

     await page.getByPlaceholder("Select Country").pressSequentially("ind");
     await page.getByRole("button",{name:"india"}).nth(1).click();
    
     await page.getByRole('combobox').first().selectOption("10");
     await page.getByRole('combobox').last().selectOption("29");

     await page.locator("[class='input txt']").first().fill("123");
     await page.locator("[class='input txt']").last().fill("shaila");
   
     await page.locator('[name="coupon"]').fill("rahulshettyacademy");
     await page.locator('.btn-primary').click();
     await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
    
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
  console.log(ordersummary);
 await page.pause();
});
 

const {test, expect, request} = require('@playwright/test');
const {APIUtils} = require('../Utils/APIUtils');
const loginPayLoad = {userEmail:"shailajagardas92@gmail.com",userPassword:"Shailaja@1010"};
const orderPayLoad = {orders: [{country: "Argentina", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let response;
const fakerequestpayload= { data: [], message: "No Orders" };

test.beforeAll( async()=>
{
   const apiContext = await request.newContext();
   const apiUtils = new APIUtils(apiContext,loginPayLoad);
   response =  await apiUtils.createOrder(orderPayLoad);
 
})
 
//create order is success
test('@API Place the order', async ({page})=>
{ 
    await page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, response.token );
 await page.goto("https://rahulshettyacademy.com/client");

await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route => {

        const response= await page.request.fetch(route.request())
        let body=JSON.stringify(fakerequestpayload)
        route.fulfill(
            {
                response,
                body,
            }
        )

    });

 await page.locator("button[routerlink*='myorders']").click();
 page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
 
  console.log(await page.locator(".mt-4").textContent());
 
});  
 

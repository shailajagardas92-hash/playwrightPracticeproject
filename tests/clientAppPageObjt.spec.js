 const {test, expect} = require('@playwright/test');
 const {POManager} = require('../PageObject/POManager');
const { json } = require('node:stream/consumers');
 const dataset=JSON.parse(JSON.stringify(require('../Utils/POMtestdata.json')));


 for(const data of dataset)
 {
 test(`Client App login ${data.productName}`, async ({page})=>
 {
   const poManager = new POManager(page);
    //js file- Login js, DashboardPage

     const products = page.locator(".card-body");
     const loginPage = poManager.getLoginPage();
     await loginPage.GoTo();
     await loginPage.ValidLogin(data.username,data.password);
     const dashboardPage = poManager.getDashboardPage();
     await dashboardPage.searchProductAddCart(data.productName);
     await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const orderReviewPage = poManager.getOrderReviewPage();
    await orderReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await orderReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const orderHistoryPage = poManager.getOrderHistoryPage();
   await orderHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy();
 });}
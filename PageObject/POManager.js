const {LoginPage} = require('./LoginPage');
const {DashboardPage} = require('./DashboardPage');
const {OrderHistoryPage} = require('./OrderHistoryPage');
const {OrderReviewPage} = require('./OrderReviewPage');
const {CartPage} = require('./CartPage');
class POManager
{
constructor(page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.orderHistoryPage = new OrderHistoryPage(this.page);
    this.orderReviewPage = new OrderReviewPage(this.page);
    this.cartPage = new CartPage(this.page);


}

getLoginPage()
{
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashboardPage()
{
    return this.dashboardPage;
}
getOrderHistoryPage()
{
    return this.orderHistoryPage;
}

getOrderReviewPage()
{
    return this.orderReviewPage;
}
}
module.exports = {POManager};
const { expect } = require("@playwright/test");

class LoginPage 
{
    constructor(page) 
    {
        this.page = page;
        this.SignInbutton =page.locator("[value='Login']");
        this.username=page.locator("#userEmail");
        this.password=page.locator("#userPassword");

    }

    async GoTo() 
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }
    async ValidLogin(username,password) 
    {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.SignInbutton.click();
        
    }
}
module.exports = { LoginPage };
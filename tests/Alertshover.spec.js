const {test, expect}= require('@playwright/test');

test('tab change, alert and hover functionality',async({browser})=>
{
const context= await browser.newContext();
const page=await context.newPage();
// await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
// await page.goto("https://www.google.com/");
// await page.goBack();
// await page.goForward();


 await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
 await expect(page.locator("#displayed-text")).toBeVisible();
 await page.locator("#hide-textbox").click();
 await expect(page.locator("#displayed-text")).toBeHidden();
 await page.pause();
 await page.locator("#mousehover").hover();

});
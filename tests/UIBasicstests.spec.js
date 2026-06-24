const {test,expect} = require('@playwright/test');
const { promises } = require('node:dns');
const { request } = require('node:http');

test('my first test case', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#password').fill("Learning@830$3mK2");
    await page.locator('#signInBtn').click();


});

test('dropdown and radio button functionality', async ({browser})=>
{
const context = await browser.newContext();
    const page = await context.newPage();
    const document = await page.locator("[href*='documents-request']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const dropdown=page.locator('select.form-control');
    await dropdown.selectOption('teach');
    await page.locator('.radiotextsty').last().click();
    await page.locator('#okayBtn').click();
    await expect(page.locator('.radiotextsty').last()).toBeChecked();
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck;
    //expect(await page.locator('#terms').isChecked()).toBeFalsy();
    await expect(document).toHaveAttribute("class","blinkingText");

}
);


test('linking click and navigating new tab', async ({browser})=>
{
  const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),
      documentLink.click(),
   
   ])
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 

});

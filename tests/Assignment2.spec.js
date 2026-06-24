const {test, expect } = require("@playwright/test");

test("practicing first assignment", async({browser})=>
{
 const context= await browser.newContext();
 const page= await context.newPage();
 await page.goto(" https://eventhub.rahulshettyacademy.com");
 await page.getByPlaceholder('you@email.com').fill("shailajagardas92@gmail.com");
 await page.getByLabel('Password').fill("Shailaja@1010");
 await page.getByRole('button', { name: 'Sign In' }).click();
 await page.getByText("Discover & Book").isVisible();

 await page.locator('#nav-events').click();
 await page.getByRole('heading', { name: 'Dilli Diwali Mela' }).click();

await page.getByRole('textbox', { name: 'Full Name*' }).fill("shailaja");
 await page.getByRole('textbox', { name: 'Email*' }).fill("shailajagardas92@gmail.com");
 await page.getByRole('textbox', { name: 'Phone Number*' }).fill("+91 9876543210");
 await page.getByRole('button', { name: 'Confirm Booking' }).click();
 const bookingref=await page.getByRole('heading', { name: 'Booking Confirmed! 🎉' }).isVisible();
 
 await page.goto("https://eventhub.rahulshettyacademy.com/bookings");
 await page.getByRole('button', { name: 'View Details' }).click();
 

 await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
await page.getByText('Eligible for refund. Single-ticket bookings qualify for a full refund.', { exact: true }).isVisible();

});

test("practicing second assignment", async({browser})=>
{
 const context= await browser.newContext();
 const page= await context.newPage();
 await page.goto(" https://eventhub.rahulshettyacademy.com");
 await page.getByPlaceholder('you@email.com').fill("shailajagardas92@gmail.com");
 await page.getByLabel('Password').fill("Shailaja@1010");
 await page.getByRole('button', { name: 'Sign In' }).click();
 await page.getByText("Discover & Book").isVisible();

 await page.locator('#nav-events').click();
 await page.getByRole('heading', { name: 'Dilli Diwali Mela' }).click();

 await page.getByRole('button', { name: '+' }).click();
 await page.getByRole('textbox', { name: 'Full Name*' }).fill("shailaja");
 await page.getByRole('textbox', { name: 'Email*' }).fill("shailajagardas92@gmail.com");
 await page.getByRole('textbox', { name: 'Phone Number*' }).fill("+91 9876543210");
 await page.getByRole('button', { name: 'Confirm Booking' }).click();
 const bookingref=await page.getByRole('heading', { name: 'Booking Confirmed! 🎉' }).isVisible();
 
 await page.goto("https://eventhub.rahulshettyacademy.com/bookings");
 await page.getByRole('button', { name: 'View Details' }).click();   
 

 await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
 await page.getByText('Not eligible for refund. Group bookings (2 tickets) are non-refundable.', { exact: true }).isVisible();

});
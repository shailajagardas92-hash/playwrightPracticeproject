const {test, expect}= require("@playwright/test");

test("practicing first assignment", async({browser})=>
{
 const context= await browser.newContext();
 const page= await context.newPage();
 await page.goto(" https://eventhub.rahulshettyacademy.com");
 await page.getByPlaceholder('you@email.com').fill("shailajagardas92@gmail.com");
 await page.getByLabel('Password').fill("Shailaja@1010");
 await page.getByRole('button', { name: 'Sign In' }).click();
 await page.getByText("Discover & Book").isVisible();

 await page.getByRole('button', { name: 'Admin' }).click();
 await page.getByRole('link', { name: 'Manage Events' }).first().click();
 await page.getByPlaceholder('Event title').fill("Playwright");
 await page.getByPlaceholder("Describe the event…").fill("To learn playwright please book workshop.. limited seats are available..");
 await page.getByLabel('Category*').selectOption("Workshop");
 await page.getByLabel('City*', { exact: true }).fill("HYDERABAD");
 await page.getByPlaceholder('Venue name & address').fill("NTR garden, hussain sagar, tank band, hyderabad..");
 await page.locator('#event-date-\\&-time').fill("2026-10-10T10:00");
 await page.getByPlaceholder('0.00').fill("200");
 await page.getByLabel('Total Seats*').fill("100");
 await page.getByRole('button', { name: '+ Add Event' }).click();

 await page.locator("#nav-events").click();
 await page.getByRole('heading', { name: 'Dilli Diwali Mela' }).isVisible();

 await page.getByRole('heading', { name: 'Playwright' }).locator('a').filter({ hasText: 'Book Now' }).first().click();

 await page.getByRole('button', { name: '+' }).click();
 await page.getByRole('textbox', { name: 'Full Name*' }).fill("shailaja");
 await page.getByRole('textbox', { name: 'Email*' }).fill("shailajagardas92@gmail.com");
 await page.getByRole('textbox', { name: 'Phone Number*' }).fill("+91 9876543210");
 await page.getByRole('button', { name: 'Confirm Booking' }).click();
 const bookingref=await page.getByRole('heading', { name: 'Booking Confirmed! 🎉' }).isVisible();
 console.log(bookingref);

 await page.getByRole('button', { name: 'View My Bookings' }).click();



});
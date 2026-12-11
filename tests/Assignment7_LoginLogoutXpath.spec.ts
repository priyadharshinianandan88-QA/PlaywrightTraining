// Assignment no-5
// ==================
// Navigate to https://automationplayground.com/crm/ app and automate login and logout using Xpath

import {test, expect} from "@playwright/test";

test ("Login and logout from automation playground", async ({page})=>{

await page.goto("https://automationplayground.com/crm/");

//enter login credentials and click submit
await page.locator("//a[@name='sign-in-link']").click();
await page.locator("//input[@id='email-id']").fill("test@gmail.com");
await page.locator("//input[@id='password']").fill("test123");
await page.locator("//button[@name='submit-name']").click();

//assertion to confirm successful login and logout from the website
await expect(page.locator("//h2")).toHaveText("Our Happy Customers");
await page.waitForTimeout(2000);
await page.locator("//a[@class='nav-link']").click();

})
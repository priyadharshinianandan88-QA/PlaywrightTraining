// Assignment no-6
// ==================
// Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login app and automate 
// login and logout using Xpath

import {test, expect} from "@playwright/test";

test ("Login and logout from OrangeHRM site", async ({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

//enter login credentials and click submit
await page.locator("//input[@name='username']").fill("Admin");
await page.locator("//input[@name='password']").fill("admin123");
await page.locator("//button[@type='submit']").click();

//verify that the dashboard is displayed - assertion with url
await expect(page).toHaveURL(/dashboard/);

//logout by clicking dropdown option 
await page.locator("//i[@class='oxd-icon bi-caret-down-fill oxd-userdropdown-icon']").click();
await page.locator("//a[@href='/web/index.php/auth/logout']").click();
await page.waitForTimeout(2000);
})
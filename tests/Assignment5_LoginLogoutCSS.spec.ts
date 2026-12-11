// Assignment3:
// Write script for Login  and Logout Functionality of Orangehrm using cssSelector
// Use URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

import {test, expect} from "@playwright/test";

test("OrangeHRM site - login and logout functions", async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForTimeout(2000);

await expect(page).toHaveTitle("OrangeHRM");

//login to OrangeHRM
await page.locator("input[placeholder='Username']").fill("Admin");
await page.locator("input[placeholder='Password']").fill("admin123");
await page.locator("button[type='submit']").click();

//verify that the dashboard is displayed - assertion with url
await expect(page).toHaveURL(/dashboard/);

//select icon dropdown to navigate to logout option 
await page.locator("i.oxd-userdropdown-icon").click();  //icon locator to select logout 
await page.locator("ul.oxd-dropdown-menu>li:nth-child(4)>a").click();

await page.waitForTimeout(2000);

})
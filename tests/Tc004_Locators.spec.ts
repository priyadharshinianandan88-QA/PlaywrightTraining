import {test, expect} from "@playwright/test";

test ("Test locators", async ({page})=>{

   await page.goto("https://automationplayground.com/crm/");

   await expect(page.locator("a[name='sign-in-link']")).toBeVisible();
   await page.locator ("a[name='sign-in-link']").click();

await page.waitForTimeout(2000);
})
// Assignment 4: Automate from website 3 test cases with css selector
// Navigate to this application 
// https://practicetestautomation.com/practice-test-login/

// TestData:
// Use next credentials to execute Login:
// Username: student
// Password: Password123

// Test case 1: Positive LogIn test
// Open page
// Type username student into Username field
// Type password Password123 into Password field
// Push Submit button
// Verify new page URL contains practicetestautomation.com/logged-in-successfully/
// Verify new page contains expected text ('Congratulations' or 'successfully logged in')
// Verify button Log out is displayed on the new 

import {test, expect} from "@playwright/test";

test("Postive LogIn test",async({page})=>{

await page.goto("https://practicetestautomation.com/practice-test-login/");

//enter login credentials
await page.locator("input[name='username']").fill("student");
await page.locator("input[name='password']").fill("Password123");
await page.locator("button#submit").click();

await page.waitForTimeout(2000);

//assertions to check url, text displayed and button displayed after successful login 
await expect(page).toHaveURL(/practicetestautomation\.com\/logged\-in\-successfully/);
await expect(page.locator("h1.post-title")).toHaveText("Logged In Successfully");
await expect(page.locator("a.has-very-dark-gray-background-color")).toBeVisible();
})

// Test case 2: Negative username test
// Open page
// Type username incorrectUser into Username field
// Type password Password123 into Password field
// Push Submit button
// Verify error message is displayed
// Verify error message text is Your username is invalid!

test("Negative username test", async({page})=>{

await page.goto("https://practicetestautomation.com/practice-test-login/");

//enter invalid username during login 
await page.locator("input[name='username']").fill("student123");
await page.locator("input[name='password']").fill("Password123");
await page.locator("button#submit").click();

await page.waitForTimeout(2000);

//assertion to verify that error message text displayed

await expect(page.locator("div#error")).toHaveText("Your username is invalid!");

})

// Test case 3: Negative password test
// Open page
// Type username student into Username field
// Type password incorrectPassword into Password field
// Push Submit button
// Verify error message is displayed
// Verify error message text is Your password is invalid!

test("Negative password test", async({page})=>{

await page.goto("https://practicetestautomation.com/practice-test-login/");

//enter invalid password during login 
await page.locator("input[name='username']").fill("student");
await page.locator("input[name='password']").fill("Password1234");
await page.locator("button#submit").click();

await page.waitForTimeout(2000);

//assertion to verify that error message text displayed

await expect(page.locator("div#error")).toHaveText("Your password is invalid!");

})
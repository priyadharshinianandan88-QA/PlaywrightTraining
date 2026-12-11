// Navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html app
// and automate all locators examples

import {test, expect, Locator} from "@playwright/test";
import { scrollUptoElement } from "./Generics/ScrollUtility.js";

test ("Automate using built-in locators", async({page})=>{

test.setTimeout(60000);

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

//all getByRole locator elements - click or highlight them 
await page.getByRole('button',{name:'Primary Action'}).click();
await page.waitForTimeout(1000);
await page.getByRole('button',{name:'Toggle Button'}).click();
await page.waitForTimeout(1000);
await page.getByRole('textbox',{name:'Username:'}).fill("TestUser");
await page.waitForTimeout(1000);
await page.getByRole('checkbox',{name:'Accept terms'}).check();
await page.waitForTimeout(1000);
await page.getByRole('link',{name:'Home'}).nth(1).click();
await page.waitForTimeout(1000);
await page.getByRole('link',{name:'Products'}).first().click();
await page.waitForTimeout(1000);
await page.getByRole('link',{name:'Contact'}).first().click();
await page.waitForTimeout(1000);
await page.getByRole('alert').highlight();
await page.waitForTimeout(1000);

//scroll into next section - getByText()
//await page.getByText("getByText()").scrollIntoViewIfNeeded();
let section2:Locator=page.getByText("getByText()");
scrollUptoElement(page,section2);

//all getByRole locator elements - click or highlight them  
await page.getByText("This paragraph contains some").highlight();
await page.waitForTimeout(1000);
await page.getByText("Another paragraph with").highlight();
await page.waitForTimeout(1000);
await page.getByText("List item 1").highlight();
await page.waitForTimeout(1000);

await page.getByText("List item 2 with ").highlight();
await page.waitForTimeout(1000);

await page.getByText("Special: Unique text identifier").highlight();
await page.waitForTimeout(1000);

await page.getByText("Submit Form").click();
await page.waitForTimeout(1000);

//getByLabel locators - enter details and select radio button
await page.getByLabel('email').fill("test@gmail.com");
await page.getByLabel('Password:').fill("password");
await page.getByLabel('Your Age:').fill("34");
await page.getByLabel('Express').click();
await page.waitForTimeout(2000);  

//getByPlaceholder locators - enter details and select radio button
await page.getByPlaceholder('Enter your full name').fill("Priya");
await page.getByPlaceholder('Phone number').fill('45464564');
await page.getByPlaceholder('Type your message').fill('This is for Playwright built-in locators practice');
await page.getByPlaceholder('Search products').fill('Mobiles');
await page.getByRole('button',{name:'Search'}).click();
await page.waitForTimeout(2000);

//getByAltText locator - highlight Playwright logo with red bordered outline box 
await page.getByAltText('logo image').highlight({ style: 'outline: 2px dashed red' });
//await page.getByAltText('logo image').highlight({ style: { color: 'red' }});
await page.waitForTimeout(1000);

//getByTitle locator elements - click or highlight
await page.getByTitle('Home page link').click();
await page.waitForTimeout(1000);
await page.getByTitle('HyperText Markup Language').highlight();
await page.waitForTimeout(1000);
await page.getByTitle('Tooltip text').highlight();
await page.waitForTimeout(1000);
await page.getByTitle('Click to save your changes').click();
await page.waitForTimeout(1000);

//getByTestId locator elements - 
await page.getByTestId('profile-name').highlight();
await page.waitForTimeout(1000);
await page.getByTestId('profile-email').highlight();
await page.waitForTimeout(1000);
await page.getByTestId('edit-profile-btn').click();
await page.waitForTimeout(1000);
await page.getByTestId('product-grid').highlight();
await page.waitForTimeout(1000);  
await page.getByTestId('nav-home').click();
await page.waitForTimeout(1000);  
await page.getByTestId('nav-products').click();
await page.waitForTimeout(1000);  

})



// Assignment1:Open website and verify title.
// Steps
// Navigate to website https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
// Verify page title
// Verify URL
// Expected
// Correct title OrangeHRM should display
// Correct URL should open


import {test,expect} from "@playwright/test";

test ('Test url and title', async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//store title and url 
let appTitle:string=await page.title();
let appUrl:string=page.url();

//verify title and url - page level assertions
await expect(page).toHaveTitle("OrangeHRM");
await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

//print both values
console.log("Application Title is: "+appTitle);
console.log("Application URL is: "+appUrl);


})
import {expect, test} from "@playwright/test";

test ("Test OrangeHRM title and URL",async({page})=>{

//open the application 
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

//get the title
let appTitle:string=await page.title();

//verify the title- Page level assertion - autowait applicable

await expect(page).toHaveTitle("OrangeHRM");

//verify the title- Variable level assertion - autowait not applicable

expect(appTitle).toBe("OrangeHRM");

console.log("Application title is "+appTitle);

//get the url and validate full url 

let appUrl:string=page.url();

await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

//match partial url - page level assertion

await expect(page).toHaveURL(/index\.php/);

console.log("Application URL is "+appUrl);

//partial url match - variable level assertion

expect(appUrl).toBe("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
expect(appUrl).toContain("index.php");
console.log("Application URL is "+appUrl);

})
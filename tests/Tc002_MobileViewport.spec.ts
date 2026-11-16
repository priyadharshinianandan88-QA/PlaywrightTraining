import {test,expect} from "@playwright/test";

test ("Test Mobile Web Application", async({page})=>{

 await page.goto("https://www.saucedemo.com/");
 let appTitle:string=await page.title(); //to store title in a variable
let booleanTitle:boolean=appTitle==="Swag Labs"; //to store boolean value based on title result

 await expect(page).toHaveTitle("Swag Labs"); //page level assertion
expect(booleanTitle).toBeTruthy(); //boolean based assertion
expect(appTitle).toBe("Swag Labs"); //variable level assertion 

console.log("Application Title Matched! : " + appTitle);
 
await page.waitForTimeout(2000);

})
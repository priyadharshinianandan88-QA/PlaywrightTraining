// Assignment4:Practice navigation methods.
// Steps
// Open https://www.amazon.in/
// open https://www.google.com/
// get the title and print same
// Navigate back
// get the title and print same
// Navigate forward
// get the title and print same
// Reload page

import {test} from "@playwright/test";

test ("Navigation methods", async({page})=>{

    await page.goto("https://www.amazon.in/");
    
    await page.goto("https://www.google.com/");
    
    await page.waitForTimeout(2000);

    let title1:string=await page.title();
    console.log("Current title is: " +title1);
    
    page.goBack();
    await page.waitForTimeout(2000);

    let title2:string=await page.title();
    console.log("Previous title is: " +title2);
    
    page.goForward();
    await page.waitForTimeout(2000);

    let title3:string=await page.title();
    console.log("Current title again is: " +title3);

    page.reload();
    await page.waitForTimeout(2000);
})
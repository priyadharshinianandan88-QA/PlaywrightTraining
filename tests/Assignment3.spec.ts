// Assignment3:Test on Msedge
// write script to open Msedge browser
// Navigate to website https://automationplayground.com/crm/ 
// verify title Customer Service
// verify url contains com/crm

import {test, expect, chromium, Browser, BrowserContext, Page } from "@playwright/test";

test ("Test on MsEdge browser",async()=>{

 let browser:Browser= await chromium.launch({channel:'msedge'});  
 let context:BrowserContext=await browser.newContext();
 let page:Page= await context.newPage();

 //launch page and assign to variables 
 await page.goto("https://automationplayground.com/crm");
 let appTitle:string=await page.title();
 let appUrl:string= page.url();

 //variable level assertions
 expect(appTitle).toBe("Customer Service");
 expect(appUrl).toContain("com/crm");

 await page.waitForTimeout(2000);

//print title and url
console.log("Application title is: "+appTitle);
console.log("Application URL is: "+appUrl);

})
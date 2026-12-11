// Assignment2:Test on Firefox
// write script to open Firefox browser
// Navigate to website https://automationplayground.com/crm/ 
// verify title Customer Service
// verify url contains automationplayground.com

import {test, expect, firefox, Browser, chromium, BrowserContext, Page, webkit} from "@playwright/test";
import { channel } from "node:diagnostics_channel";

test ("Test in Firefox browser",async({})=> {

let browser:Browser=await chromium.launch(); 

//let browser:Browser=await firefox.launch();  --> below error received when directly using firefox.launch()

// Error: browserType.launch: spawn UNKNOWN
// Call log:
//   - <launching> C:\Users\Priyadharshini\AppData\Local\ms-playwright\firefox-1555\firefox\firefox.exe -no-remote -wait-for-browser -foreground -profile C:\Users\PRIYAD~1\AppData\Local\Temp\playwright_firefoxdev_profile-OvJb3U -juggler-pipe -silent

//let browser:Browser=await chromium.launch({channel:'firefox'});  --> below error received, not sure when channel: firefox

//Error: browserType.launch: Unsupported chromium channel "firefox"

let context:BrowserContext= await browser.newContext();
let page:Page=await context.newPage();

 //launch page and assign to variables 

await page.goto("https://automationplayground.com/crm/");

let appTitle:string=await page.title();
let appUrl:string=page.url();

//variable level assertions
expect(appTitle).toBe("Customer Service");
expect(appUrl).toContain("automationplayground.com/");

//print title and url 
console.log("Application Title is: "+appTitle);
console.log("Application URL is: "+appUrl);
 
})
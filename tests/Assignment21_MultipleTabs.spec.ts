// Assignment20: Multiple tabs
//  multiple applications in Mutiple tabs: total tabs should be 5


import  {test, chromium, Browser, BrowserContext, Page} from "@playwright/test";
import {readingSitesJSON} from "../src/utility/ReadJSONFile.js";

//standard test to pass the sites directly in an array 
test ("Open multiple sites in different tabs", async()=>{

let browser:Browser=await chromium.launch({channel:'msedge'});

let context1:BrowserContext=await browser.newContext();

let sitesToLaunch=["https://google.com","https://automationplayground.com/",
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    "https://selectorshub.com/",
    "https://the-internet.herokuapp.com/"
]

console.log("Total number of sites opened is: "+sitesToLaunch.length);

for(let i of sitesToLaunch)
{
let page:Page=await context1.newPage();
await page.goto(i);
await page.waitForLoadState("domcontentloaded");
}
})

//data driven from JSON file through utility

test.only ("Open multiple sites in different tabs through Json datafile", async()=>{

let browser:Browser=await chromium.launch({channel:'msedge'});

let context1:BrowserContext=await browser.newContext();

//data is taken from utility created with function to use data from JSON file and return here to launch different sites
let sitesToLaunch=readingSitesJSON("MultipleSites");
console.log("Total number of sites opened is: "+sitesToLaunch.length);

for(let i of sitesToLaunch)
{
let page:Page=await context1.newPage();
await page.goto(i);
await page.waitForLoadState("domcontentloaded");
}
})
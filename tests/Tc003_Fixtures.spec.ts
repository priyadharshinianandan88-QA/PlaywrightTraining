import {test,expect, chromium, Browser, BrowserContext, Page, APIResponse} from "@playwright/test";
import { channel } from "node:diagnostics_channel";

test ("Test browser -> 2 contexts -> page (user role based appln)", async()=>{

//open chrome browser

let browser:Browser=await chromium.launch({channel:'chrome'});

//open two contexts - two windows
let context1:BrowserContext=await browser.newContext();
let context2:BrowserContext=await browser.newContext();

//open pages for each context 

let page1:Page=await context1.newPage();
await page1.goto("https://www.google.com");

let page2:Page= await context2.newPage();
await page2.goto("https://www.facebook.com");

await page2.waitForTimeout(2000);
})

//API testing

test ("test API",async({request})=>{

    let response:APIResponse= await request.get("https://restful-booker.herokuapp.com/booking");
  //verify status code and print it 
  expect(response.status()).toBe(200);
  console.log("API response code is: "+response.status());
  
  expect(response.statusText()).toBe("OK");
  console.log("API message is: "+response.statusText());
  
  let jsonResponse=await response.json();
  console.log(jsonResponse);
  
})
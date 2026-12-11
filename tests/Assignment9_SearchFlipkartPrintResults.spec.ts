//open flipkart.com site
//close the popup to enter telephone number
//enter "shoes" as search criteria
//take the list of results and print it in the console

import {test, expect, Locator} from "@playwright/test";

test ("Identify search results in Flipkart", async({page})=>{

await page.goto("https://www.flipkart.com/");

await page.locator("//span[@role='button']").click();
await page.locator("//input[@name='q']").first().fill("shoes");
await page.waitForTimeout(2000);

//validation to check if the result list is visible 
await page.locator("//form[@action='/search']/descendant::a/descendant::div[3]").first().waitFor({state:'visible'}); //x path axes 

//await page.locator("//ul[contains(@class,'VCplLH')]/li").first().waitFor({state:'visible'}); //div[contains(@class,'dKRkjn')] - this didn't work 

let result:string[]=await page.locator("//form[@action='/search']/descendant::a/descendant::div[3]").allInnerTexts();

//let result:string[]=await page.locator("//ul[contains(@class,'VCplLH')]/li").allInnerTexts();  //div[contains(@class,'dKRkjn')] - this didn't work 

await page.waitForTimeout(2000);
console.log("Total number of search results is "+result.length);

for (let i of result)
{

console.log(i);

}

})
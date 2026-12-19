// Assignment 18: Pagination table
// Naviagate to https://selectorshub.com/xpath-practice-page/ app and Find total pages
// find Country Hongkong and check the checkbox
// - count for country: India 

import {test, expect, Locator} from "@playwright/test";

test("Selectors hub pagination table number of pages", async({page})=>{

await page.goto("https://selectorshub.com/xpath-practice-page/");


await page.locator("table#tablepress-1").scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);

let visibleButtons1:string[]=await page.locator("//nav[@aria-label='pagination']//button[not(contains(@aria-label,'Previous')) and not (contains(@aria-label,'Next'))]").allInnerTexts();
let pageCount1=visibleButtons1.length;
//console.log("Number of visible pages is: "+pageCount1);

//click last > button to move to next page and repeat the same till all buttons are visible - this clicks only until 6th page
for (let i of visibleButtons1)
{
await page.locator("//nav[@aria-label='pagination']//button").last().click();
await page.waitForTimeout(1000);
}

let visibleButtons2:string[]=await page.locator("//nav[@aria-label='pagination']//button[not(contains(@aria-label,'Previous')) and not (contains(@aria-label,'Next'))]").allInnerTexts();
let pageCount2=visibleButtons2.length;
console.log("Number of pages is: "+(pageCount1+pageCount2-2));

})

/*
// Grab the button right before the "Next" button - Quick way to identify the total pages
const lastPageBtn = page.locator("//nav[@aria-label='pagination']//button[@aria-label='Next']/preceding-sibling::button[1]");
const totalPages = Number(await lastPageBtn.innerText());

console.log("Total number of pages is:", totalPages);

*/

test("Selectors hub pagination table Hongkong checkbox", async({page})=>{

await page.goto("https://selectorshub.com/xpath-practice-page/");


await page.locator("table#tablepress-1").scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);

let visibleButtons1:string[]=await page.locator("//nav[@aria-label='pagination']//button").allInnerTexts();

for (let i of visibleButtons1)
{
//get all countries listed in the page and print them in an array
let allCountries:string[]=await page.locator("//table[@id='tablepress-1']//tbody//tr//td[5]").allInnerTexts();
console.log(allCountries);

let expCountry='Hong Kong';
   if (allCountries.includes(expCountry))

        {
        await page.locator("//table[@id='tablepress-1']//tbody//tr").filter({hasText:expCountry}).locator("//preceding-sibling::td/input['checkbox']").check();
        await page.waitForTimeout(2000);
           break;
        }

//click last > button to move to next page, repeat the process till Hong Kong is identified
await page.locator("//nav[@aria-label='pagination']//button").last().click();
await page.waitForTimeout(1000);

// ("//table[@id='tablepress-1']//tbody//tr//td[5][text()='Hong Kong']")

}

})

test.only("Selectors hub pagination table count India occurence", async({page})=>{

await page.goto("https://selectorshub.com/xpath-practice-page/");


await page.locator("table#tablepress-1").scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);

//last > button stored to a variable, to move to next pages till end of the table

let lastButton:Locator=page.locator("//nav[@aria-label='pagination']//button").last();

let pageNum=0;
let totalIndiaCount=0;
while(true)
{
//get all countries listed in the page and print them in an array
let allCountries:string[]=await page.locator("//table[@id='tablepress-1']//tbody//tr//td[5]").allInnerTexts();
console.log(allCountries);
pageNum++;
let expCountry='India';
   
   if (allCountries.includes(expCountry))

        {
        let countIndia:number=await page.locator("//table[@id='tablepress-1']//tbody//tr").filter({hasText:expCountry}).count();
        await page.waitForTimeout(1000);
        console.log(`India Count in this page ${pageNum}: `+countIndia);
        totalIndiaCount=totalIndiaCount+countIndia;
        }

    //when last page is displayed, > will be disabled, so the loop can exit at this point 
    if (await lastButton.isDisabled())
    {
    break;
      }

await lastButton.click();
await page.waitForTimeout(1000);
}

 console.log("Total India count is: "+totalIndiaCount);

})

test("Get page numbers ignoring < and > buttons", async({page})=>{

await page.goto("https://selectorshub.com/xpath-practice-page/");


await page.locator("table#tablepress-1").scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);

let visibleButtons1:string[]=await page.locator("//nav[@aria-label='pagination']//button[not(contains(@aria-label,'Previous')) and not (contains(@aria-label,'Next'))]").allInnerTexts(); //filter({hasNotText:'<'})
console.log(visibleButtons1);

})
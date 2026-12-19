// Navigate to https://www.redbus.in/ app and automate datepicker

import {test, expect} from "@playwright/test";

test ("Automate datepicker", async({page})=>{

await page.goto("https://www.redbus.in/");
await page.waitForLoadState("domcontentloaded");

await page.locator("div[class^='dateInputWrapper']").click(); //redbus requires the "Date" field to be selected first

//await page.locator("//div//span[text()='Date of Journey']").click(); //this locator is not working 

//expected values to be selected in the calendar
let day="10";
let expMonth="April";
let expYear="2027";

while(true)
{

//get and split the current month and year values

let currentMonthYear=await page.locator("p[class^='monthYear']").innerText(); //then we can pass the current values from the calendar
console.log("Current Month and Year is: "+currentMonthYear);
let actMonth=currentMonthYear.split(" ")[0];
let actYear=currentMonthYear.split(" ")[1];
// console.log(actMonth);
// console.log(actYear);

if(actMonth===expMonth && actYear===expYear)
{
//this means, the expectated month and date are reached already, so no action required
break;
}
else
{
    //month selection until the expected month is reached
   await page.locator("i[aria-label^='Next month']").click();
}

}

//now locate the day from the calendar month using filter method
//better to have first() since more than 1 element may match the given day

page.locator("ul[class^='datesWrap'] span").filter({hasText:day}).first().click() 
await page.waitForTimeout(2000);

})
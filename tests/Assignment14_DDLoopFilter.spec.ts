// Navigate to https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/#google_vignette and 
// automate single selection dropdown and use both technique for loop + filter()

import {test, expect, Locator} from "@playwright/test";

test ("Test dropdown selection with for loop", async({page})=>{

await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/#google_vignette");
await page.waitForTimeout(1000);

await page.getByPlaceholder("Type to filter").last().click();
await page.waitForTimeout(1000);

//locate the dropdown elements and store them in an array
//xpath option for the same elements - (//div[@class='comboTreeDropDownContainer'])[3]//span[@class='comboTreeItemTitle']

page.locator("div.comboTreeDropDownContainer").last().locator("span.comboTreeItemTitle").first().waitFor({state:'visible'});
let allOptions:Locator[]=await page.locator("div.comboTreeDropDownContainer").last().locator("span.comboTreeItemTitle").all();
console.log("Total options are: "+allOptions.length);

//using for loop, identify the required option and select it
for (let option of allOptions)
{

  if ((await option.innerText()).includes("choice 2 3"))
  {
    option.click();
  }

}

await page.waitForTimeout(2000);

})

test.only("Test dropdown selection using filter method", async({page})=>{

await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/#google_vignette");
await page.waitForTimeout(1000);

await page.getByPlaceholder("Type to filter").last().click();
await page.waitForTimeout(1000);

//locate the dropdown elements and store them in an array
page.locator("div.comboTreeDropDownContainer").last().locator("span.comboTreeItemTitle").first().waitFor({state:'visible'});
let allOptions:Locator=page.locator("div.comboTreeDropDownContainer").last().locator("span.comboTreeItemTitle");
console.log("Total options are: "+await allOptions.count());

await allOptions.filter({hasText:"choice 6 1"}).click();
await page.waitForTimeout(2000);

})
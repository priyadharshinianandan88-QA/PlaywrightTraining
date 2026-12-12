import {test, Locator } from "@playwright/test";

test("Multiple selection using filter method", async({page})=>{

await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/#google_vignette");
await page.waitForTimeout(1000);

await page.getByPlaceholder("Select").first().click();

//xpath for all 15 items to be identified from 1st Multiple selection dropdown 
page.locator("(//div[@class='comboTreeDropDownContainer'])[1]//span[contains(@class,'comboTreeItemTitle')]").first().waitFor({state:'visible'});
let allOptions:Locator=page.locator("(//div[@class='comboTreeDropDownContainer'])[1]//span[contains(@class,'comboTreeItemTitle')]");
console.log("Total options are: "+await allOptions.count());

//definte elements to be selected in an array and pass it to the for loop to select them using filter method
let arr:string[]=['choice 2','choice 2 3','choice 4', 'choice 6 1'];
for (let i of arr)
{

await allOptions.filter({hasText:i}).first().click();

}
await page.waitForTimeout(2000);
})


test("Multiple cascaded selection using filter method", async({page})=>{

await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/#google_vignette");
await page.waitForTimeout(1000);

await page.getByPlaceholder("Select").last().click();

//xpath for all 15 items to be identified from 2nd Multiple selection dropdown 
page.locator("(//div[@class='comboTreeDropDownContainer'])[2]//span[contains(@class,'comboTreeItemTitle')]").first().waitFor({state:'visible'});
let allOptions:Locator=page.locator("(//div[@class='comboTreeDropDownContainer'])[2]//span[contains(@class,'comboTreeItemTitle')]");
console.log("Total options are: "+await allOptions.count());

//definte elements to be selected in an array and pass it to the for loop to select them using filter method
let arr:string[]=['choice 2','choice 2 3','choice 4', 'choice 6 1'];
for (let i of arr)
{

await allOptions.filter({hasText:i}).first().click();
await page.waitForTimeout(1000);
}
await page.waitForTimeout(3000);
})


test.skip('Test for Footer list with Array.filter()',async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?");

    //from footers find Brands option and click

    let allFooters:Locator[]=await page.locator("footer a").all();
    console.log("Total footer links are: "+allFooters.length);

    // JavaScript filter() cannot be used with playwright async functions 
    let brandsLink:Locator[]= allFooters.filter((footer) => 
        {
            footer.filter({ hasText: 'Brands' });
        })
    await brandsLink[0].click();
   
    await page.waitForTimeout(2000);

})
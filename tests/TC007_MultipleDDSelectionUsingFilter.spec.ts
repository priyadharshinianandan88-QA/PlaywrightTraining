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



test.only("Text for multiple selection Javascript based dropdown with filter",async({page})=>{


await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");

await page.getByPlaceholder("Select").first().click();

let allOptions=page.locator("div.comboTreeDropDownContainer").first().locator("span.comboTreeItemTitle");
console.log("Total Options are: "+await allOptions.count());//15


//hastText matches single specified option
//await allOptions.filter({hasText:"choice 2 2"}).click();

//hasNotText:Find option excluding specific text
let option4=allOptions.filter({hasNotText:'choice 2'});
console.log("HasNotText: "+await option4.count());//11

//has & hasNot will work only with decendent not 
//has:Locator
//parent tag: li
let parentTag=page.locator("(//div[@class='comboTreeDropDownContainer'])[1]//li");
let allChilds=parentTag.filter({has:page.locator("span.comboTreeItemTitle")});
console.log("With Has total childs: "+await allChilds.count());//15


//Find parent element whithout specified child 
// parentTag=page.locator("//li")//look for entire dom
// let totalParent=parentTag.filter({hasNot:page.locator("span.comboTreeItemTitle")});
// console.log("hasNot : total parent which is not accociated with this child: "+await totalParent.count());//2

/*hasNot does not mean exclude all elements matching the inner locator from the outer locator.
 It means exclude outer candidates that contain a matching inner element.*/

let allParent=parentTag.filter({hasNot:page.locator("//ul/li")});
console.log(await allParent.count());
console.log(allParent);

await page.waitForTimeout(2000);


})
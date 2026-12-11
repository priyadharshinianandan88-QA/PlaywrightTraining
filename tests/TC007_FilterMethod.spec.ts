import {test, Locator } from "@playwright/test";

test('Test for Footer list with Array.filter()',async({page})=>{

    await page.goto("https://tutorialsninja.com/demo/index.php?");

    //from footers find Brands option and click

    let allFooters:Locator[]=await page.locator("footer a").all();
    console.log("Total footer links are: "+allFooters.length);

    // JavaScript filter()
    let brandsLink:Locator[]= allFooters.filter((footer) => 
        {
            footer.filter({ hasText: 'Brands' });
        })
    await brandsLink[0].click();
   
    await page.waitForTimeout(2000);

})
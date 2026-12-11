//Navigate to https://www.amazon.in/ app and find all Footers in console

import {test, expect, Locator} from "@playwright/test";

test ("Footer elements from Amazon", async({page})=>{

await page.goto("https://www.amazon.in/");

await page.locator("//div[contains(@class,'navFooterLinkCol')]//ul/li").first().waitFor({state:'visible'});
let allFooterLinks:Locator[]=await page.locator("//div[contains(@class,'navFooterLinkCol')]//ul/li").all();

console.log("Total number of footer links is: "+allFooterLinks.length);

for (let i of allFooterLinks)
{

    console.log(await i.innerText());
    if ((await (i.innerText())).includes("Amazon App Download"))
    await i.click();
   
}
await page.waitForTimeout(2000);
})
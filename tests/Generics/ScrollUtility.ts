import {Locator, Page} from "@playwright/test";

export async function scrollDown(page:Page):Promise<void>
{
await page.evaluate(()=>
    {
window.scrollTo(0,document.body.scrollHeight);

})

}

export async function scrollUp(page:Page):Promise<void>

{
await page.evaluate(()=>{

window.scrollTo(0,0);

})

}

export async function scrollUptoElement (page:Page, element:Locator):Promise<void>
{
await element.scrollIntoViewIfNeeded();

}
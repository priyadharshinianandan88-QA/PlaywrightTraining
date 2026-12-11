// Navigate to https://formy-project.herokuapp.com/enabled app 
// and automate disable element

import {test, expect, Locator} from "@playwright/test";

test ("Automate disabled element using Javascript", async({page})=>{

await page.goto("https://formy-project.herokuapp.com/enabled");

let disabledEle:Locator=page.getByPlaceholder("Disabled input here...")
console.log("Is the element Disabled? "+await disabledEle.isDisabled());

await page.evaluate(()=>{

  let disabledEle=document.querySelector("#disabledInput") as HTMLInputElement;
  disabledEle.value="Hello...This is Javascript"

})

await page.waitForTimeout(2000);

})
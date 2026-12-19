//Assignment 13: Alert
// Navigate to https://the-internet.herokuapp.com/javascript_alerts app and handle simple
// alert with result

import {test, expect} from "@playwright/test"

test ('Handle simple alert',async({page})=>{

page.on('dialog',async (alertBox)=>{

console.log(alertBox.message());
console.log(alertBox.type());
alertBox.accept();  
await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");
console.log("Result is: "+page.locator("#result").innerText());

})

await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

await page.getByText("Click for JS Alert").click();
await page.waitForTimeout(2000);

})

// Assignment 14: Alert
// Navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html app and handle all alerts
// with result


//create login spec file and create a storage state path where to store it 

import {test } from "@playwright/test";

test ("Login to the application and store the session", async({page})=>{


await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");
await page.getByPlaceholder("E-Mail Address").fill("userPriya@gmail.com");
await page.getByPlaceholder("Password").fill("test123");
await page.getByRole('button',{name:'Login'}).click();

//setting storageState 

await page.context().storageState({path:"auth/session.json"});
await page.waitForTimeout(2000);


})
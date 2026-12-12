
//resuse login function from storageState

import {test} from "@playwright/test";

test.use({storageState:"auth/session.json"});

test ("Test reuse login function from storageState", async({page})=>{


await page.goto("https://tutorialsninja.com/demo/index.php?route=checkout/cart");

await page.waitForTimeout(2000);


})


// Navigate to https://the-internet.herokuapp.com/infinite_scroll app
// and automate infinite scroll

import {test} from "@playwright/test";
import { scrollDown } from "./Generics/ScrollUtility.js";

test ("Automate infinite scroll", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/infinite_scroll");
    
    await page.waitForTimeout(2000);

    await scrollDown(page);

    await page.waitForTimeout(2000);

    await scrollDown(page);

})
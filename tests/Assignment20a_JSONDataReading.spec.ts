// Assignment 19: Data driven testing
// Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login and 
// use Json file and csv file maintain data and do data driven testing

import {test, expect} from "@playwright/test";
import fs from "fs"
import {readingJSONFile, readingJsonDDTFile} from "../src/utility/ReadJSONFile.js"

test ("Test Orange Hrm direct login", async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill("Admin");
await page.getByPlaceholder("Password").fill("admin123");
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})

test("Test Orange Hrm login using Json test data", async({page})=>{
 
let data:any=JSON.parse(fs.readFileSync("src/testData/OrangeHrm.json","utf-8"));
console.log(data);

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(data.username);
await page.getByPlaceholder("Password").fill(data.password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})

test("Test Orange Hrm login using Json utility", async({page})=>{

let data=readingJSONFile("OrangeHrm");

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(data.username);
await page.getByPlaceholder("Password").fill(data.password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})


let dataDDT=readingJsonDDTFile("OrangeHrmDDT");

for (let data of dataDDT)

{

test.only(`Test Orange Hrm login using Json DDT ${data.id}`, async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(data.username);
await page.getByPlaceholder("Password").fill(data.password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})


}
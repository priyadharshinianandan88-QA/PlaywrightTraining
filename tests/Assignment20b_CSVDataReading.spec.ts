// Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login and 
// use Json file and csv file maintain data and do data driven testing

import {test, expect} from "@playwright/test";
import fs from "fs"
import Papa from "papaparse";
import {readingCSVFile, readingCSVDDTFile} from "../src/utility/ReadCSVFile.js"

test("Test Orange Hrm login using CSV test data", async({page})=>{
 
let csvData=fs.readFileSync("src/testData/OrangeHrm.csv","utf-8");
let resultData=Papa.parse(csvData,{header:true, skipEmptyLines:true});

let data:any=resultData.data[1];

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(data.username);
await page.getByPlaceholder("Password").fill(data.password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})

test("Test Orange Hrm login using CSV utility", async({page})=>{
 
let data=readingCSVFile("OrangeHrm",1);

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(data.username);
await page.getByPlaceholder("Password").fill(data.password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})

// test case for data driven testing 

let dataDDT=readingCSVDDTFile("OrangeHrmDDT");

//test.setTimeout(40000);

for (let data of dataDDT)

{

test.only(`Test Orange Hrm login using CSV DDT ${data.id}`, async({page})=>{


await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(data.username);
await page.getByPlaceholder("Password").fill(data.password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})

    }

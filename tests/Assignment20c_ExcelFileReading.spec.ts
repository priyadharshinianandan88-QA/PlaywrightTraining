import {test, expect} from "@playwright/test";
import XLSX from "xlsx"
import {readingExcelFile, readingExcelDDT} from "../src/utility/ReadExcelFile.js"

test("Test Orange Hrm login using Excel test data", async({page})=>{
 
let workbook=XLSX.readFile("src/testData/OrangeHrm.xlsx");

let worksheet=workbook.Sheets["OrangeHrmLogin"];

let jsonData:any=XLSX.utils.sheet_to_json(worksheet);

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(jsonData[0].username);
await page.getByPlaceholder("Password").fill(jsonData[0].password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})


test("Test Orange Hrm login using Excel utility", async({page})=>{
 
let jsonData=readingExcelFile("OrangeHrm","OrangeHrmLogin",0);

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(jsonData.username);
await page.getByPlaceholder("Password").fill(jsonData.password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})


let data=readingExcelDDT("OrangeHrm","OrangeHrmDDT");

for (let jsonData of data)

{

test.only(`Test Orange Hrm login using Excel DDT ${jsonData.id}`, async({page})=>{
 
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForLoadState("domcontentloaded");

await page.getByPlaceholder("Username").fill(jsonData.username);
await page.getByPlaceholder("Password").fill(jsonData.password);
await page.getByRole('button', {name:'Login'}).click();

await page.waitForTimeout(2000);

})

}   
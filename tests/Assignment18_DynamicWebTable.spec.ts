// Assignment 17:Dynamic WebTable
// Navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html app
// and automate scenario CPU load of Chrome browser
// Memory Size of Firefox process: 30.9 MB -> refer to 2nd TC in this

 
import {test, expect, firefox} from "@playwright/test";

test ('Automate dynamic web table and verify the CPU load of chrome browser', async({page})=>{
    
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.getByText("Dynamic Web Table").scrollIntoViewIfNeeded();

//print all headings and the number columns
let allHeadings:string[]=await page.locator("//table[@id='taskTable']//th").allInnerTexts();
console.log (allHeadings);
console.log("Number of columns is: "+allHeadings.length);

//identify number of rows

console.log("Number of rows is: "+await page.locator("//table[@id='taskTable']//tr").count());

//identify the browser names 
let browserName:string[]=await page.locator("//table[@id='taskTable']//tbody//td[1]").allInnerTexts();
console.log("Number of browsers are: "+browserName.length);

//identify chrome line item and get its siblings 
let count=0;
for (let browser of browserName)
{
    count++;
if (browser.includes("Chrome"))
{
   console.log("Position of Chrome is: "+count);

   let chromeData:string[]=await page.locator("//table[@id='taskTable']//tr["+count+"]//td").allInnerTexts();
   console.log(chromeData);
   
        chromeData.forEach(async(ele)=> {

          if (ele.includes("%"))
             {
                let chromeCPU=ele;
                console.log("CPU load of Chrome is: "+chromeCPU);
                expect(await page.locator("//strong[@class='chrome-cpu']").innerText()).toBe(chromeCPU);
                console.log("CPU load of Chrome browser validated");
                
                }    
            })
             
}
     
}

//console.log("Firefox memory is: "+await page.locator("//strong[@class='chrome-cpu']").innerText());

await page.waitForTimeout(2000);
    
})

// Memory Size of Firefox process: 30.9 MB

test.only('Automate dynamic web table and verify Memory Size of Firefox browser', async({page})=>{
    
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

await page.getByText("Dynamic Web Table").scrollIntoViewIfNeeded();
await page.waitForTimeout(2000);

//get the memory size from table using sibling locator
let expMemory:string=await page.locator("//table[@id='taskTable']//td[text()='Firefox']//following-sibling::td[contains(text(),'MB') and not (contains(text(),'/s'))]").innerText();
console.log("Memory Size of Firefox process from table is: "+expMemory);

//get the value from the label displayed below the table and compare with table value
let actMemory:string=await page.locator("strong.firefox-memory").innerText();
if (expMemory===actMemory)
{
    console.log("Memory Size of Firefox process is matching");
    
}

})
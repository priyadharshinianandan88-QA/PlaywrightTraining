
import fs from "fs"
import Papa from "papaparse"

export function readingCSVFile (filename:string,index:number):any
{

let csvData=fs.readFileSync("src/testData/"+filename+".csv","utf-8");
let resultData=Papa.parse(csvData,{header:true, skipEmptyLines:true});

return resultData.data[index];


}

//function for data driven testing

export function readingCSVDDTFile (filename:string):any
{

let csvData=fs.readFileSync("src/testData/"+filename+".csv","utf-8");
let resultData=Papa.parse(csvData,{header:true, skipEmptyLines:true});

return resultData.data;


}


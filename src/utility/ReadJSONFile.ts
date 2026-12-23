import fs from "fs"

export function readingJSONFile (filename:string):any

{
    let data:any=JSON.parse(fs.readFileSync("src/testData/"+filename+".json","utf-8"));
   return data;

}

//function for data driven testing 

export function readingJsonDDTFile (filename:string):any

{
    let dataDDT:any=JSON.parse(fs.readFileSync("src/testData/"+filename+".json","utf-8"));
   return dataDDT;

}

//function to read sites from file and pass to TC to launch them in separate tabs
export function readingSitesJSON (filename:string):any
{

let sitesData= JSON.parse(fs.readFileSync("src/testData/"+filename+".json","utf-8"));
return sitesData;
}
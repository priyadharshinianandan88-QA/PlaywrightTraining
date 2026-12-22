import XLSX from "xlsx"


export function readingExcelFile(filename:string,sheet:string,index:number):any

{

let workbook=XLSX.readFile("src/testData/"+filename+".xlsx");

let worksheet=workbook.Sheets[sheet];

let jsonData:any=XLSX.utils.sheet_to_json(worksheet);

return jsonData[index];

}

export function readingExcelDDT(filename:string,sheet:string):any

{

let workbook=XLSX.readFile("src/testData/"+filename+".xlsx");

let worksheet=workbook.Sheets[sheet];

let jsonData:any=XLSX.utils.sheet_to_json(worksheet);

return jsonData;

}
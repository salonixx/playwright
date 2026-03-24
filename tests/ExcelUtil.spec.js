const { test } = require("@playwright/test");
const ExcelJs = require("exceljs");


async function writeData(searchText,replaceText, filePath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet("Sheet1");
    const output = await readData(worksheet,searchText);

    const cell = worksheet.getCell(output.row, output.column);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
   
}

async function readData(worksheet,searchText) {
    let output = { row: -1, column: -1 };
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = cellNumber;
            }
        })   
    })
    return output;
}

test.only("Excel download upload test", async ({page})=>{
    const searchText = "Kivi";
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent("download");
    await page.locator("#downloadButton").click();
    await downloadPromise;
    writeData(searchText,"Pineapple","C:\\Users\\10847855\\Downloads\\download.xlsx");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("C:\\Users\\10847855\\Downloads\\download.xlsx");
    
})
const ExcelJs = require('exceljs');
const {test, expect } = require("@playwright/test");

async function Excelwrite(searchtext, replacetext,change,filePath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet("Sheet1");
    const output = await Readexcel(worksheet, searchtext)

    const cell = worksheet.getCell(output.row, output.column + change.colchange);
    cell.value = replacetext;
    await workbook.xlsx.writeFile(filePath);
}

async function Readexcel(worksheet, searchtext) {
    let output = { row: -1, column: -1 };
    worksheet.eachRow((row, rownumber) => {
        row.eachCell((cell, colnumber) => {
            if (cell.value === searchtext) {
                output.row = rownumber;
                output.column = colnumber;

            }
        })

    })
    return output;
}

test("uplaod and download xlsx file", async({browser})=>
{
const context=await browser.newContext();
const page= await context.newPage();
await page.goto("https://rahulshettyacademy.com/upload-download-test/");
const downloadpromise= page.waitForEvent('download'); 
await page.getByRole('button',{name:'Download'}).click();
await downloadpromise;
Excelwrite("Mango", 350, { rowchange: 0, colchange: 2 }, "C:\\Users\\shail\\Downloads\\download.xlsx");
await page.locator("#fileinput").click();
await page.locator("#fileinput").setInputFiles("C:\\Users\\shail\\Downloads\\download.xlsx");

});


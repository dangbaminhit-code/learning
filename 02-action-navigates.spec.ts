import {test} from '@playwright/test'
test.describe('Navigate tests', async() => {
    test("Navigate basic",async({page}) => {

    await page.goto("https://tailieu.hoctest.com/");

});
    test("Navigate with options - referer",async({page}) => {
        await page.goto("https://tailieu.hoctest.com/",{
            referer: "https://www.google.com/"
        });
    
    });
 
    test("Navigate with options - timeout",async({page}) => {
        await page.goto("https://tailieu.hoctest.com/",{
            timeout: 10000
        }); 
    });

    test("Navigate with options - waitUntil",async({page}) => {
        await page.goto("https://tailieu.hoctest.com/",{
            waitUntil: "networkidle"
        }); 
    });   

});
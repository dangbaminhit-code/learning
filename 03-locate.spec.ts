import {test} from '@playwright/test'
test.describe('Locate tests', async() => {
    test("Locate basic",async({page}) => {

    await page.goto("https://tailieu.hoctest.com/");
    const element = page.locator("#search");
    await element.fill("Playwright");

});
    test("Locate with options - nth",async({page}) => {
        await page.goto("https://tailieu.hoctest.com/");
        const element = page.locator(".nav-link").nth(0);
        await element.click();
    
    });
 
    test("Locate with options - first",async({page}) => {
        await page.goto("https://tailieu.hoctest.com/");
        const element = page.locator(".nav-link").first();
        await element.click(); 
    });

    test("Locate with options - last",async({page}) => {
        await page.goto("https://tailieu.hoctest.com/");
        const element = page.locator(".nav-link").last();
        await element.click(); 
    });
    
    test("Locate with options - filter",async({page}) => {
        await page.goto("https://tailieu.hoctest.com/");
        const element = page.locator(".nav-link").filter({hasText: "Tài liệu"});
        await element.click(); 
    });
});
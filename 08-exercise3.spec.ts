import {test} from '@playwright/test';
test('Exercise 3', async ({ page }) => {
    await test.step('Navigate to the form page', async () => {
        await page.goto('https://material.playwrightvn.com/');
    });
    await test.step('Click on todo page', async () => {
        await page.locator("//a[@href='03-xpath-todo-list.html']").click();
    });
    await test.step('Add 100 todo items', async () => {
        for (let i = 1; i <= 100; i++) {
            await page.locator("//input[@id='new-task']").fill(`Todo ${i}`);
            await page.locator("//button[@id='add-task']").click();
        }
    });

     await test.step(' xoá todo có số lẻ', async () => {
        page.on('dialog', async dialog => {            
            await dialog.accept();
        });
    
    for (let i = 1; i <= 100; i++) {
            if (i % 2 !== 0) {
                await page.locator(`//button[@id="todo-${i}-delete"]`).click();
            }
        }
     
}); 
});
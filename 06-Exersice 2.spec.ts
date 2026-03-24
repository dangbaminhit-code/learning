import {test, expect} from '@playwright/test';
test('Exercise 2', async ({ page }) => {
    await test.step('Navigate to the form page', async () => {
        await page.goto('https://material.playwrightvn.com/');
    });
    await test.step('Click on Product page', async () => {
        await page.locator("//a[@href='02-xpath-product-page.html']").click();
    });
    await test.step('Add product 1 to cart', async () => {
        await page.locator("//button[@data-product-id='1']").click({ clickCount: 2 });
    });
     await test.step('Add product 2 to cart', async () => {
        await page.locator("//button[@data-product-id='2']").click({ clickCount: 3 });
    });
      await test.step('Add product 3 to cart', async () => {
        await page.locator("//button[@data-product-id='3']").click();
    });
});     
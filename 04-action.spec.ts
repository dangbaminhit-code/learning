import {test} from '@playwright/test'
test.describe('Click tests', async() => {
    test("Click basic",async({page}) => {

    await page.goto("https://material.playwrightvn.com/018-mouse.html");
    const clickArea = page.locator("//div[@id='clickArea']");
    await clickArea.click();
    await clickArea.click({
        button: "right"
    });    
    await clickArea.click({
        button: "middle"
    });
    await clickArea.click({
        clickCount: 2               
    });     
    await clickArea.click({
        delay: 1000
    });
    await clickArea.click({
        position: {
            x: 10,
            y: 10
        }
    }); 
    await clickArea.click({
        force: true
    }); 
    await clickArea.click({
        noWaitAfter: true
    }); 
    await clickArea.click({
        timeout: 5000
    });     



    
}); 
});

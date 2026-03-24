import {test} from '@playwright/test';
import { timeStamp } from 'node:console';
test('basic test', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/");
  await page.goto("https://google.com/");
})

test('test click button', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/018-mouse.html");
  await page.locator("//div[@id='clickArea']").click(); 
  await page.locator("//div[@id='clickArea']").dblclick();
  await page.locator("//div[@id='clickArea']").click({button: 'right'});
  await page.locator("//div[@id='clickArea']").click({
    modifiers: ['Control']  
  });
})

test('test fill input', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//input[@id='username']").pressSequentially("Playwright");
    delay:100;
  await page.locator("//input[@id='female']").check();
  await page.locator("//input[@id='reading']").check();
  await page.locator("//input[@id='traveling']").check();
  await page.locator("//input[@id='traveling']").uncheck();
  const isCheck = await page.locator("//input[@id='traveling']").isChecked();
  console.log(isCheck);
});

test ('test select option', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//select[@id='interests']").selectOption("music");
})

test ('test select country', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//select[@id='country']").selectOption("canada");
})

test ('test select multiple option', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//select[@id='interests']").selectOption(["music", "art"]);
})

test (' test datetime', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//input[@id='dob']").fill("2000-01-01");
})

test ('test upload file', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//input[@id='avatar']").setInputFiles("C:/Users/PC/Desktop/Playwright/Playwright-Testing/tests/test.png");
})

test ('test hover', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/018-mouse.html");
  await page.locator("//div[@id='hoverArea']").hover();
})

test ('test scroll', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/018-mouse.html");
  await page.locator("//div[@id='scrollArea']").scrollIntoViewIfNeeded();
})

test ('test drag and drop', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/018-mouse.html");
  await page.locator("//div[@id='dragSource']").dragTo(page.locator("//div[@id='dropTarget']"));
})    

test ('enable', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//input[@id='username']").fill("Playwright");
  await page.locator("//input[@id='email']").fill("playwright@example.com");
  await page.locator("//button[@id='submit']").click();
})

test ('date picker, slider, color picker', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//input[@id='dob']").fill("2000-01-01");
  await page.locator("//input[@id='rating']").fill("3");
  await page.locator("//input[@id='favcolor']").fill("#ff0000");
})

test ('test input file with multiple files', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//input[@id='profile']").setInputFiles(
    "/Users/MAC/Downloads/PW2/tests/a1.txt"
  );
})  

test ('hover', async ({ page }) => {
  await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
  await page.locator("//div[@class='tooltip']").hover();
})
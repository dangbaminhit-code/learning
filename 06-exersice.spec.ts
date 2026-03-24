import {test, expect} from '@playwright/test';
import { markAsUncloneable } from 'node:worker_threads';

const date = "2024-08-16";
const username = "Playwright";
const email = "playwright@example.com";
const description = "This is a test description.";
const country = "canada";

test("test form submission", async ({ page }) => {
    await test.step("Navigate to the form page", async () => {
        await page.goto("https://material.playwrightvn.com/");
    });
    await test.step("Click on User Registration", async () => {
        await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
    });
    await test.step("Fill in the form fields", async () => {
        await page.locator("//input[@id='username']").fill(username);
        await page.locator("//input[@id='email']").fill(email);
        await page.locator("//input[@id='male']").check();
        await page.locator("//input[@id='traveling']").check();
        await page.locator("//textarea[@id='bio']").fill(description);
        await page.locator("//input[@id='dob']").fill(date);
        await page.locator("//select[@id='country']").selectOption(country);
        await page.locator("//div[@class='tooltip']").hover();  
        await page.locator("//input[@id='newsletter']").check();
    });
    await test.step("Submit the form", async () => {
        await page.locator("//button[normalize-space()='Register']").click();   
    })  ;
})
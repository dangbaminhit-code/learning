import { test } from "@playwright/test";
test.describe("Authentication tests", () => {

    test("login fail", async ({ page }) => {
        await test.step("Navigate to the login page", async () => {
        await page.goto("https://material.playwrightvn.com/");
  });
        await test.step("Click on login page", async () => {
        await page.locator("//a[@href='02-xpath-login.html']").click();
  });
        await test.step("Enter invalid credentials and submit the form", async () => {
        await page.locator("//input[@type='text' and @id='username']").fill("invalidUser");
        await page.locator("//input[@type='password' and @id='password']").fill("invalidPass");
        await page.locator("//button[@type='submit']").click();
  });
        await test.step("Verify that the error message is displayed", async () => {
        const errorMessage = await page.locator("//div[@class='error-message']").textContent();
        test.expect(errorMessage).toBe("Invalid username or password.");
  });       
});
    test("login success", async ({ page }) => {
        await test.step("Navigate to the login page", async () => {
        await page.goto("https://material.playwrightvn.com/");
  });
        await test.step("Click on login page", async () => {
        await page.locator("//a[@href='02-xpath-login.html']").click();
  });
        await test.step("Enter valid credentials and submit the form", async () => {
        await page.locator("//input[@type='text' and @id='username']").fill("admin");
        await page.locator("//input[@type='password' and @id='password']").fill("admin123");
        await page.locator("//button[@type='submit']").click();
  });
        await test.step("Verify that the user is redirected to the dashboard", async () => {
        const url = page.url();
        test.expect(url).toBe("https://material.playwrightvn.com/dashboard");
  });   
});

});
import{test,expect} from '@playwright/test';

test.describe('Authentication', () => {
    let xpathUsername="//input[@id='user_login']";
    let xpathPassword="//input[@id='user_pass']";
    let xpathLoginButton="//input[@id='wp-submit']";
    let xpathErrorMsg="//div[@id='login_error']";
    let xpathHeadingDashboard="//h1[test()='Dashboard']";
    let xpathHeadingAtGlance="//h2[test()='At a Glance']";
    let xpathHeadingActivity="//h2[test()='Activity']";
    
    const usernam="admin";
    const password="admin123";
    const passwordInvalid="admin1234";

    test.beforeEach(async ({ page }) => {
     await test.step('Navigate to login page', async () => {
        await page.goto('https://pw-practice-dev-playwrightvn.com/wp-admin');
    });

   test.afterEach(async ({ page }) => {
    await.page.close();
   });

    test('Login with invalid credentials', async ({ page }) => {
        await test.step('Enter invalid username and password', async () => {
            await page.fill(xpathUsername, usernam);
            await page.fill(xpathPassword, passwordInvalid);
            const actualUsername = await page.inputValue(xpathUsername);
            const actualPassword = await page.inputValue(xpathPassword);
            expect(actualUsername).toBe(usernam);
            expect(actualPassword).toBe(passwordInvalid);
        }); 
        await test.step('Click on login button', async () => {
            await page.click(xpathLoginButton);
        });
        await test.step('Verify error message is displayed', async () => {
            const isErrorMsgVisible = await page.isVisible(xpathErrorMsg);
            expect(isErrorMsgVisible).toBeTruthy();
        });
    });

    test('Login with valid credentials', async ({ page }) => {
        await test.step('Enter valid username and password', async () => {
            await page.fill(xpathUsername, usernam);
            await page.fill(xpathPassword, password);
            const actualUsername = await page.inputValue(xpathUsername);
            const actualPassword = await page.inputValue(xpathPassword);
            expect(actualUsername).toBe(usernam);
            expect(actualPassword).toBe(password);
        }); 
        await test.step('Click on login button', async () => {
            await page.click(xpathLoginButton);
        });
        await test.step('Verify dashboard is displayed', async () => {
            const isDashboardVisible = await page.isVisible(xpathHeadingDashboard);
            expect(isDashboardVisible).toBeTruthy();
        });
        await test.step('Verify At a Glance section is displayed', async () => {
            const isAtGlanceVisible = await page.isVisible(xpathHeadingAtGlance);
            expect(isAtGlanceVisible).toBeTruthy();
        });
        await test.step('Verify Activity section is displayed', async () => {
            const isActivityVisible = await page.isVisible(xpathHeadingActivity);
            expect(isActivityVisible).toBeTruthy();
        });
    });
});     
});
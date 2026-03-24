import{expect, test} from '@playwright/test';
import {LoginPage} from './16-Login-page.spec';

test('Test-POM', async ({page})=>{
    const loginPage=new LoginPage(page);
    const username ='student';
    const password ='Password123';
    await test.step('Navigate to Login Page', async()=>{
        await loginPage.navigateToLoginPage();
        await loginPage.fillUsername(username);
        await loginPage.fillPassword(password);
        await loginPage.clickLoginButton(); 
    });
});

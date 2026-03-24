import{Page} from '@playwright/test';
import{BasePage} from './15-POM1.spec';

export class LoginPage extends BasePage{
    usernameInput=this.page.locator('#username');
    passwordInput=this.page.locator('#password');
    loginButton=this.page.locator('button[type="submit"]');
    errorMessage=this.page.locator('#flash');       

    constructor (page:Page){
        super(page);
    }

    async navigateToLoginPage(){
        await this.navigateTo('https://the-internet.herokuapp.com/login');
    }
    async fillUsername(username:string){
        await this.usernameInput.fill(username);    
    
    }
    async fillPassword(password:string){
        await this.passwordInput.fill(password);
    }
    async clickLoginButton(){
        await this.loginButton.click();
    }
    async getErrorMessage(){
        return await this.errorMessage.textContent();
    }       
    async login(username:string,password:string){
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickLoginButton();
    }
}
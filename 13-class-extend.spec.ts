import{Page} from '@playwright/test';
class BasePage {
    // thuoc tinh
    page: Page;
    xpathDashboard = "#dashboard";

    // ham khoi tao
    constructor(page: Page) {
        this.page = page;
    }

    // phuong thuc

    async navigateToDashboard() {
        await this.page.goto('https://example.com/dashboard');
    }
    async isDashboardVisible() {
        return await this.page.isVisible(this.xpathDashboard);
    }           

}

class LoginPage extends BasePage {
    // thuoc tinh
    xpathUsername = "#username";
    xpathPassword = "#password";
    xpathLoginButton = "#login";

    // ham khoi tao
    constructor(page: Page) {
        super(page);
    }

    // phuong thuc
    async login(username: string, password: string) {
        await this.page.fill(this.xpathUsername, username);
        await this.page.fill(this.xpathPassword, password);
        await this.page.click(this.xpathLoginButton);
    }
}

export { BasePage, LoginPage }; 
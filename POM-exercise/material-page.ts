import{Locator, Page} from "@playwright/test";

export class MaterialPage{
    page:Page;
    xpathRegisterPage!: string;
    xpathProductPage!: string;
    xpathTodoPage!: string;
    personalNote!: Locator;

    constructor(page:Page){
        this.page=page;
        
    }
    async navigateToMaterialPage(){ 
        await this.page.goto('https://material.playwright.com/');
    }   
    async gotoPage(pageName:string){
        await this.page.locator(`//a[text()='${pageName}']`).click()    ;
    }   
}
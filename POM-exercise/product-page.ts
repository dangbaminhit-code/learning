import {Page} from "@playwright/test";
import {MaterialPage} from "./material-page";
import { info } from "node:console";
export class ProductPage extends MaterialPage{
    constructor(page:Page){
        super(page);
    }
    async gotoProductPage(){
        await this.navigateToMaterialPage();
        await this.gotoPage("Products");
    }
    async addProductToCart(productName:string, quantity:number)
    {
        await this.page.locator(`//div[contains(test(),'${productName}')]//button[contains(text(),'Add to Cart')]`).click();

}
    async getInfoProductInCart(productName:string){
        const price = await this.page.locator(`//div[contains(test(),'${productName}')]//span[@class='price']`).textContent();
        const quantity = await this.page.locator(`//div[contains(test(),'${productName}')]//span[@class='quantity']`).textContent();
        const total = await this.page.locator(`//div[contains(test(),'${productName}')]//span[@class='total']`).textContent();
        const infoProduct = {
            price: price,
            quantity: quantity,
            total: total
        };  
        return infoProduct;
    }
    
}
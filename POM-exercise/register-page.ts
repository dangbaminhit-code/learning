import { Page
 } from "@playwright/test";
 import {MaterialPage} from "./material-page";

export class RegisterPage extends MaterialPage{
    xpathUsername = "//input[@id='username']";
    xpathEmail= "//input[@id='email']";
    xpathGenderMale= "//input[@id='male']";
    xpathGenderFemale= "//input[@id='female']";
    getXpathOptionHobby(hobby:"reading"|"travelling"|"cooking"){
        return `//input[@id='${hobby}']`;
    }
    xpathSelectInterest= "//select[@id='interest']";
    xpathSelectCountry= "//select[@id='country']";
    xpathDateOfBirth= "//input[@id='dob']";
    xpathProfilePicture= "//input[@id='profile']";
    xpathBiography= "//textarea[@id='bio']";
    xpathNewletter= "//input[@id='newsletter']";
    xpathBtnRegister="//button[contains(text(),'Register')]";

    constructor(page:Page){
        super(page);
    }
    async gotoRegisterPage(){
        await this.navigateToMaterialPage();
        await this.gotoPage("Register");
    }
    async fillUsername(username:string){
        await this.page.locator(this.xpathUsername).fill(username);
    }
    async fillEmail(email:string){
        await this.page.locator(this.xpathEmail).fill(email);
    }
    async checkGender(gender:"male" | "female"){
        if(gender==="male"){
            await this.page.locator(this.xpathGenderMale).check();
        }else{
            await this.page.locator(this.xpathGenderFemale).check();
        }
    }
    async checkHobby(hobby:"reading"|"travelling"|"cooking"){
        await this.page.locator(this.getXpathOptionHobby(hobby)).check();
    }
    async selectInterest(interest:"technology"|"science"|"art"|"music"){
        await this.page.locator(this.xpathSelectInterest).selectOption(interest);
    }
    async selectCountry(country:"usa"|"canada"|"uk"|"australia"){
        await this.page.locator(this.xpathSelectCountry).selectOption(country);
    }
    async fillDateOfBirth(dob:string){
        await this.page.locator(this.xpathDateOfBirth).fill(dob);
    }
    async uploadProfilePicture(filePath:string){
        await this.page.locator(this.xpathProfilePicture).setInputFiles(filePath);
    }
    async fillBiography(bio:string){
        await this.page.locator(this.xpathBiography).fill(bio);
    }
    async checkNewsletter(){
        await this.page.locator(this.xpathNewletter).check();
    }
    async clickRegisterButton(){
        await this.page.locator(this.xpathBtnRegister).click();
    }

    async fillFormRegister(information:{
        username:string,
        email:string,
        gender:"male" | "female",
        hobbies: "reading"|"travelling"|"cooking",
        interest:"technology"|"science"|"art"|"music",
        country:"usa"|"canada"|"uk"|"australia",
        dob:string,
        profilePicture:string,
        bio:string,
        
    }){
        await this.fillUsername(information.username);
        await this.fillEmail(information.email);
        await this.checkGender(information.gender);
        await this.checkHobby(information.hobbies);
        await this.selectInterest(information.interest);
        await this.selectCountry(information.country);
        await this.fillDateOfBirth(information.dob);
        await this.uploadProfilePicture(information.profilePicture);
        await this.fillBiography(information.bio);
}
    async getInfoNewestIntable(){
        const numberofRows= await this.page.locator("//tbody/tr").count();
        let userInfo={
            username: await this.page.locator(`//tbody/tr[${numberofRows}]/td[2]`).textContent(),
            email: await this.page.locator(`//tbody/tr[${numberofRows}]/td[3]`).textContent(), 
            information: await this.page.locator(`//tbody/tr[${numberofRows}]/td[4]`).textContent(),
        }
        return userInfo;
        }
}  
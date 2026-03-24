import{RegisterPage} from "./register-page";
import {expect,test} from "@playwright/test";

let date="1990-01-01";
let username="testuser";
let email="testuser@example.com";   
let description="This is a test biography.";

test ("Register a new user", async ({page})=>{
    const registerPage = new RegisterPage(page);
    await test.step("Navigate to Register Page", async()=>{
        await registerPage.gotoRegisterPage();
    });
    await test.step("Fill in the registration form", async()=>{
        await registerPage.fillUsername(username);
        await registerPage.fillEmail(email);
        await registerPage.checkGender("male");
        await registerPage.checkHobby("reading");
        await registerPage.selectInterest("technology");
        await registerPage.selectCountry("usa");
        await registerPage.fillDateOfBirth(date);
        await registerPage.fillBiography(description);
        await registerPage.checkNewsletter();

        await registerPage.clickRegisterButton();
    });
    await test.step("Verify registration success", async()=>{
        // Add assertions here to verify successful registration, e.g., check for a success message or redirection      
        const userInfo= await registerPage.getInfoNewestIntable();  
        const actualUsername=userInfo.username;
        const actualEmail=userInfo.email;
        const actualInformation=userInfo.information;

        expect(actualUsername).toBe(username);
        expect(actualEmail).toBe(email);
        expect(actualInformation).toContain(description);
        expect(actualInformation).toContain(date);
        expect(actualInformation).toContain("Male");
        expect(actualInformation).toContain("Reading");
        expect(actualInformation).toContain("Technology");
        expect(actualInformation).toContain("USA"); 
        
    });
    })
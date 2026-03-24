import {test } from "@playwright/test";
test('add personal notes', async ({ page }) => {
    const notes =[
        {title: "Note 1", content: "Content of Note 1"},
        {title: "Note 2", content: "Content of Note 2"},
        {title: "Note 3", content: "Content of Note 3"},
        {title: "Note 4", content: "Content of Note 4"},
        {title: "Note 5", content: "Content of Note 5"},
        {title: "Note 6", content: "Content of Note 6"},        
        {title: "Note 7", content: "Content of Note 7"},
        {title: "Note 8", content: "Content of Note 8"},        
        {title: "Note 9", content: "Content of Note 9"},
        {title: "Note 10", content: "Content of Note 10"}
    ];  
    await test.step('Navigate to the form page', async () => {
        await page.goto('https://material.playwrightvn.com/');
    });
    await test.step('Click on personal notes page', async () => {
        await page.locator("//a[@href='04-xpath-personal-notes.html']").click();

    });
    
    await test.step('Add 10 personal notes', async () => {
        for (const note of notes) {
            await page.locator("//input[@type='text' and @id='note-title']").fill(note.title);
            await page.locator("//textarea[@id='note-content']").fill(note.content);
            await page.locator("//button[@id='add-note']").click();
        }
    });
     await test.step('serach for a note and verify the result', async () => {
        await page.locator("//input[@type='text' and @id='search']").fill('Note 5');
        })
    });         

     
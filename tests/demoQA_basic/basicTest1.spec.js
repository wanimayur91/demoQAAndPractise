const {test,expect} = require('@playwright/test');
const { POManager } = require('../../pageObjects/poManager');

test('test basic elements accessibility', async({browser,request})=>{
    const context1 = await browser.newContext();
    const page = await context1.newPage();
    const poManager = new POManager(page);
    const formPage = poManager.getFormPage();
    const homePage = poManager.getHomePage();

    await page.route("**ad*", async route=>{
        await route.abort();
        console.log("ads were aborted")
    })
    
    await homePage.gotoHomePage();
    await homePage.navigateToFormsPage();

    await formPage.openForm();
    await formPage.fillForm();
    await page.pause();
    await formPage.uploadFile();





})
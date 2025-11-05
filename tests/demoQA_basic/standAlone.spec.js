const {test,expect} = require('@playwright/test');

test('test basic elements accessibility', async({browser})=>{
    const context1 = await browser.newContext();
    const page = await context1.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    // await page.setInputFiles("#singleFileInput","../../data/Screenshot 2025-10-07 102403.png");
    await page.locator("#singleFileInput").setInputFiles("data\Screenshot 2025-10-07 102403.png");   
})

test('check ads are blocked by routing APIs', async({browser})=>{
    const context1 = await browser.newContext();
    const page = await context1.newPage();

    await page.route("**ad*", async route=>{
        await route.abort();
        console.log("ads were aborted")
    })

    await page.goto("https://demoqa.com/");
    
    //await page.pause();
})

test('practise chaining locators', async({browser})=>{
    const context1 = await browser.newContext();
    const page = await context1.newPage();

    await page.goto("https://automationexercise.com/");

    const productInfo = page.locator(".productinfo");
    const recommendedItems = page.locator(".recommended_items");
    const productName = page.locator("p");

    const productNames = await productInfo.locator("p").allTextContents();
    console.log(productNames);

    let productList = await productInfo.all();
    let productInv =[];
    for(let i=0; i < productList.length;i++){
        const prodName = await productInfo.locator("p").nth(i).textContent();
        const prodCartButton = productInfo.locator(".btn").nth(i);
        const prodPriceTag = await productInfo.locator("h2").nth(i).textContent();
        const prodPrice = prodPriceTag.substring(4);
        productInv.push({prodName,prodPrice,prodCartButton});
    }

    const totalPrice = await productInv.reduce((sum,a) => sum =sum+ parseInt(a.prodPrice), 0);
    console.log(productInv)
    console.log(totalPrice);
})

test('ajax loaded element handling execution', async({browser},testInfo)=>{
    const context1 = await browser.newContext();
    const page = await context1.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/p/gui-elements-ajax-hidden.html");

    //await Promise.all([])
    await page.locator("button#loadContent").click();
    const ajaxElement = page.locator("div#ajaxContent");
    // await ajaxElement.waitFor({state:"visible"});
    await page.waitForSelector("div#ajaxContent",{state:"visible"});
    const str = await ajaxElement.locator("h2").textContent();
    await ajaxElement.scrollIntoViewIfNeeded();
    const ss1 = await page.screenshot();
    await testInfo.attach("ss1",{body:ss1,contentType:"image/png"});

    console.log(str);

})
const {test,expect}=require('@playwright/test')

test("pop up validation", async({page})=>
{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
//await page.goto("https://google.com");
//await page.goBack();
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden();
//await page.pause();
page.on('dialog',dialog=>dialog.accept());
await page.locator("#confirmbtn").click();
await page.locator("#mousehover").hover();
const framePage=await page.frameLocator("#courses-iframe");
await framePage.locator("li a[href*='lifetime-access']:visible").click();
const charText=await framePage.locator(".text h2").textContent();
console.log(charText.split(" ")[1]);
//this is first change
//this is second change and adding to the develope branch
//changes to the develop branch

//second changes to the develop branch
});


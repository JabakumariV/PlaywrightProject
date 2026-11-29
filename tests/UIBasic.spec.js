//import playwrightConfig, { expect } from "../playwright.config";

const {test,expect}=require('@playwright/test');

test('Browser context Playwright test', async ({browser})=>
//instead of function() we can use ()=> 
{
 const context= await browser.newContext();
 const page=await context.newPage();
 await page.goto("https://ultimaworks.ltm.com/home");
 console.log(await page.title());
await expect(page).toHaveTitle("ULTIMA WORKS");

});

test('page context playwright test', async({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const username=page.locator("#username");
const password=page.locator("[type='password']");
console.log(await page.title());
await username.fill("jabakumari");
await password.fill("1234");
await page.locator("[id='signInBtn']").click();
console.log(await page.locator("[style*='block']").textContent());
await expect(await page.locator("[style*='block']")).toContainText("Incorrect");
});
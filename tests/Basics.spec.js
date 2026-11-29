const {test,expect}=require('@playwright/test');
const { promises } = require('node:dns');
//const { expect } = require('../playwright.config');

test('Page Validation', async({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const username=page.locator("#username");
const password=page.locator("[type='password']");
const cartname=page.locator(".card-body a");

console.log(await page.title());
await username.fill("jabakumari");
await password.fill("1234");
await page.locator("[id='signInBtn']").click();

username.fill("");
password.fill("");
await username.fill("rahulshettyacademy");
await password.fill("Learning@830$3mK2");
await page.locator("[id='signInBtn']").click();

console.log(await cartname .first().textContent());
console.log(await cartname.nth(1).textContent());
console.log(await cartname.allTextContents());
});

test.only('UI Validation', async({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const username=page.locator("#username");
const password=page.locator("[type='password']");

await expect(page.locator("[href*='documents-request']")).toHaveAttribute('class','blinkingText');

await username.fill("rahulshettyacademy");
await password.fill("Learning@830$3mK2");
await page.locator("select.form-control").selectOption("Consultant");
await page.locator(".radiotextsty").nth(1).click();
await page.locator("#okayBtn").click();
console.log(await page.locator(".radiotextsty").nth(1).isChecked());
await expect(page.locator(".radiotextsty").nth(1)).toBeChecked(); //checking if user radio is selected
await page.locator("#terms").click(); //checking chec box
await expect(page.locator("#terms")).toBeChecked(); //verifying if cchk box is checked
await page.locator("#terms").uncheck(); //unchecking chk box
expect(await page.locator("#terms").isChecked()).toBeTruthy(); //verifying if checkbox is unchecked

await page.locator("[id='signInBtn']").click();


});

test('child window',async({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const username=page.locator("#username");
    const documentLInk=await page.locator("[href*='documents-request']");

    const [newPage]=await Promise.all(
        [
            context.waitForEvent('page'),
            documentLInk.click(),
        ]
    )

    const text = await newPage.locator(".red").textContent();
    console.log(text);
    const emailarray=text.split("@");
    const domain=emailarray[1].split(" ")[0];
   console.log(domain);
    await page.locator(username).fill(domain); 
    console.log(await page.locator(username).inputValue());//to get value entered in the username box dynamically passed while runtime
});

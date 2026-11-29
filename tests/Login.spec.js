const {test,expect}=require('@playwright/test');
//const { expect } = require('../playwright.config');

test('login test', async({page})=>
{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

const username=page.locator("#userEmail");
const password=page.locator("#userPassword");
const loginButton=page.locator("[type='submit']");
const Products=page.locator(".card-body");
const requiredItem='ZARA COAT 3';
const user="jabakumari@gmail.com";
await username.fill("jabakumari@gmail.com");
await password.fill("Jaba@8870");

await loginButton.click();
await page.waitForLoadState('networkidle');
//console.log(await page.locator(".card-body b").first().textContent());
await page.locator(".card-body b").first().waitFor(); // can use this also if above method is not working
console.log(await page.locator(".card-body b").allTextContents());

const count=await Products.count();
for(let i=0;i<count;++i)
{
    if(await Products.nth(i).locator("b").textContent() === requiredItem)
    {
       await Products.nth(i).locator("text= Add To Cart").click();
        break;// after finding the required item, will be stoping execution there
    }
}
await page.locator("[routerlink*='cart']").click();
await page.locator("div ul").first().waitFor();//checking whether all the elements (at least first element) in the cart page is loaded
const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();
await page.locator("text=Checkout").click();
//await page.locator("[class='input txt']").nth(1).fill("123");
//await page.pause();

await page.locator("[placeholder*='Country']").pressSequentially("ind");
const dropdown=await page.locator("[class*='ta-result']");
await dropdown.waitFor();
const dropdownoptions=await dropdown.locator("button").count();

for(let i=0;i<dropdownoptions;++i)
{
    const option=await dropdown.locator("button").nth(i).textContent();
    if(option ===" India")
    {
        await dropdown.locator("button").nth(i).click();
        break;
    }
}

await page.locator("body > app-root > app-order > section > div > div > div.col-md-7 > div > div > div.payment__info > div.payment__cc > form > div > div:nth-child(2) > div:nth-child(2) > input")
.fill("123");
await page.locator("body > app-root > app-order > section > div > div > div.col-md-7 > div > div > div.payment__info > div.payment__cc > form > div > div:nth-child(3) > div > input")
.fill("Jabakumari");
await page.locator("[name='coupon']").fill("rahulshettyacademy");
await page.locator("[type='submit']").click();
expect(await page.locator("p:has-text('* Coupon Applied')")).toHaveText("* Coupon Applied");
expect(await page.locator(".user__name [type='text']").first()).toHaveText(user);
await page.locator("[class*='action__submit']").click();
expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderID);
await page.locator("[routerlink='/dashboard/myorders']").nth(1).click();

await page.locator("tbody").waitFor();
const ListOfOrders=await page.locator("tbody tr");
//ListOfOrders.waitFor();
const orderCount=await ListOfOrders.count();

for(let i=0; i<orderCount;++i)
{
    const ReqOrder=await ListOfOrders.nth(i).locator("th").textContent();
    if(orderID.includes(ReqOrder))
    {
        await ListOfOrders.nth(i).locator("button").first().click();
        break;
    }
}
const orderDetails=await page.locator("div .col-text").textContent();
console.log(orderDetails);
expect(orderID.trim().includes(orderDetails)).toBeTruthy();
//await page.pause();
});
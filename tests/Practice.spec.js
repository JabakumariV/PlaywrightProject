const {test,expect}=require('@playwright/test');
const { timeout } = require('../playwright.config');
//const { expect } = require('../playwright.config');
test("New Practice",async({page})=>
{
    //timeout: global->test->step
    const slowExpect=expect.configure({timeout:8000});
    //page.setDefaultTimeout({timeout:9000}); 
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").check();
await page.getByLabel("Employed").check();
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("Password").fill("123");
await page.getByRole("button",{name:"Submit"}).click();
//await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
//all expect assertions will wait for default 5 secs, to increase the time limit
await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:40_000});
await page.getByRole("link",{name:"Shop"}).click();
//using test level timeout
await slowExpect(page.locator(".my-4").nth(0)).toHaveText("Shop Name");
await page.locator("app-card").filter({hasText:'Blackberry'}).getByRole("button").click();

}
);
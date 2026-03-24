const {test} = require('@playwright/test');


test('Special locators form filling test', async ({page}) => {
       
        await page.goto("https://rahulshettyacademy.com/angularpractice/");
        await page.getByPlaceholder("Password").fill("Meow@445");
        await page.getByLabel("Check me out if you Love IceCreams!").click();
        await page.getByLabel("Gender").selectOption("Female");
        await page.getByLabel("Employed").check();
        await page.getByRole("button",{name: 'Submit'}).click();
        await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
        await page.getByRole("link",{name: 'Shop'}).click();
        await page.locator("app-card").filter({hasText:'Samsung Note 8'}).getByRole("button").click();

});
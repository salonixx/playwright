const {test, expect} = require('@playwright/test');

test('Browser Context Playwright test', async ({ browser}) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const userName = page.locator('#username');
        const password = page.locator('#password');
        const signIn = page.locator('#signInBtn');
        const cardTitles = page.locator(".card-body a");

       
        console.log(await page.title());
         
        await userName.fill("Saloni");
        await password.fill("saloni15");
        await signIn.click();
        console.log(await page.locator("[style*='block']").textContent());
        await expect(page.locator("[style*='block']")).toContainText('Incorrect');

        await userName.fill("");
        await userName.fill("rahulshettyacademy");
        await password.fill("");
        await password.fill("Learning@830$3mK2");
        await signIn.click();
        console.log(await cardTitles.first().textContent());
        console.log(await  cardTitles.nth(1).textContent());

        const allTitles = await cardTitles.allTextContents();

        console.log(allTitles);

});

test('UI Controls', async ({ page }) => {
    
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const userName = page.locator('#username');
        const password = page.locator('#password');
        const signIn = page.locator('#signInBtn');
        await userName.fill("rahulshettyacademy");
        await password.fill("Learning@830$3mK2");

        await page.locator(".radiotextsty").last().click();
        await page.locator("#okayBtn").click();
        console.log(await page.locator(".radiotextsty").last().isChecked());
        await expect(page.locator(".radiotextsty").last()).toBeChecked();

        const dropdown = page.locator("select.form-control");
        await dropdown.selectOption("consult");

        await page.locator("#terms").click();
        await expect(page.locator("#terms")).toBeChecked();
        await page.locator("#terms").uncheck();
        expect(await page.locator("#terms").isChecked()).toBeFalsy();

        await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class","blinkingText");
        await signIn.click();
    
});

test('Child Window Handling', async ({ browser }) => {
    
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const documentLink =  page.locator("[href*='documents-request']");
        const userName = page.locator('#username');
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            documentLink.click(),
        ])
        const text = await newPage.locator(".red").textContent();
        const arrayText = text.split("@");
        const domain = arrayText[1].split(" ")[0];

        await userName.fill(domain);
        console.log(await page.locator('#username').inputValue());
    
});
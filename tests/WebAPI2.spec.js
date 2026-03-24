const {test, expect} = require('@playwright/test');

let webContext;
test.beforeAll(async({browser})=>{
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        const userEmail = page.locator('#userEmail');
        const email = "kodamsaloni3@gmail.com";
        const password = page.locator('#userPassword');
        const login = page.locator('#login');

        await userEmail.fill(email);
        await password.fill("S@lly5050");
        await login.click();
        await page.waitForLoadState('networkidle');
        await context.storageState({path: 'state.json'});
        webContext = await browser.newContext({storageState:'state.json'});      

})

test('Client App login', async () => {
        const email = "kodamsaloni3@gmail.com";
        const page = await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        const products = page.locator(".card-body");
        const cardTitles = page.locator(".card-body b");
        const productName = 'ZARA COAT 3';
        await page.locator(".card-body b").first().waitFor();
        const allTitles = await cardTitles.allTextContents();
        console.log(allTitles);

        const count = await products.count();
        for(let i=0; i< count; i++){
            if(await products.nth(i).locator("b").textContent() === productName){
                await products.nth(i).locator("text = Add To Cart").click();
                break;
            }
        }
         await page.locator('button[routerlink*="/cart"]').click();
         await page.locator("div li").first().waitFor();
        const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        expect(bool).toBeTruthy();

        await page.locator("text=Checkout").click();
        await page.locator("div.field.small input").nth(1).fill("445");
        await page.locator("//div[contains(text(),'Name')]/following-sibling::input").fill("Meow");
        await page.locator("input[name*='coupon']").fill("rahulshettyacademy");
        await page.getByRole('button', { name: 'Apply Coupon' }).click();
      
        const country = page.locator("input[placeholder*='Country']");
        await country.waitFor({ state: "visible" });
        await country.click(); 
        await country.pressSequentially("ind", { delay: 150 });

        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();


        const optionsCount = await dropdown.locator("button").count();
        for(let i=0; i< optionsCount; i++){
                const text = await dropdown.locator("button").nth(i).textContent();
                if(text === " Indonesia"){
                        await dropdown.locator("button").nth(i).click();
                        break;
                }
        }
        
        await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
        await page.locator(".action__submit").click();
        await expect(page.locator("h1")).toHaveText(' Thankyou for the order. ');
        const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        console.log("Order ID:", orderID);

        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();
        const rows = await page.locator("tbody tr");

        for(let i=0; i< await rows.count(); i++){
                const rowOrderID = await rows.nth(i).locator("th").textContent();
                if(orderID.includes(rowOrderID)){
                        await rows.nth(i).locator("button").first().click();
                        break;
                }
        }

        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderID.includes(orderIdDetails)).toBeTruthy();

});

test('Test Case 2', async () => {
        const page = await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        const cardTitles = page.locator(".card-body b");
        await page.locator(".card-body b").first().waitFor();
        const allTitles = await cardTitles.allTextContents();
        console.log(allTitles);
});
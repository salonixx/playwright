const {test, expect} = require('@playwright/test');

test('Client App login', async ({page}) => {
       
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        const userEmail = page.getByPlaceholder("email@example.com");
        const email = "kodamsaloni3@gmail.com";
        const password = page.getByPlaceholder("enter your passsword");
        const login = page.getByRole("button",{name:'Login'});
         
        await userEmail.fill(email);
        await password.fill("S@lly5050");
        await login.click();

        await page.waitForLoadState("networkidle");
        await page.locator(".card-body b").first().waitFor();
        await page.locator(".card-body").filter({hasText:'ZARA COAT 3'}).getByRole("button",{name:'Add To Cart'}).click();

        await page.getByRole("listitem").getByRole("button",{name:'Cart'}).click();
        await page.locator("div li").first().waitFor();
        await expect (page.getByText("ZARA COAT 3")).toBeVisible();

        await page.getByRole("button",{name:'Checkout'}).click();
        await page.locator("div.field.small input").nth(1).fill("445");
        await page.locator("//div[contains(text(),'Name')]/following-sibling::input").fill("Meow");
        await page.locator("input[name*='coupon']").fill("rahulshettyacademy");
        await page.getByRole('button', { name: 'Apply Coupon' }).click();
      
        const country = page.getByPlaceholder("Select Country");
        await country.waitFor({ state: "visible" });
        await country.click(); 
        await country.pressSequentially("ind", { delay: 150 });

        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();

        await page.getByRole("button").filter({hasText:'Indonesia'}).click();
        await page.getByText("PLACE ORDER").click();
        await expect (page.getByText(" Thankyou for the order. ")).toBeVisible();
        const raw = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        const orderID = raw?.trim();
        console.log("Order ID:", orderID);
        
        await page.getByRole("button",{name:'ORDERS'}).click();
        await page.locator("tbody tr").first().waitFor();
        
        const cleanId = orderID.match(/[a-f0-9]{24}/i)?.[0];
        await page
        .locator(`tbody tr:has(th:has-text("${cleanId}"))`)
        .getByText("View", { exact: true })
        .click();

        const orderIdDetails = await page.locator(".col-text").textContent();
        await expect (page.getByText(orderIdDetails)).toBeVisible();
});

const {test} = require('@playwright/test');

test('Abort API responses test', async ({ browser}) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        page.route("**/*.{css,jpg}",
            route=> route.abort()
        );
        page.on("request",request=> console.log(request.url()));
        page.on("response",response=> console.log(response.url(), response.status()));
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const userName = page.locator('#username');
        const password = page.locator('#password');
        const signIn = page.locator('#signInBtn');
        await userName.fill("rahulshettyacademy");
        await password.fill("Learning@830$3mK2");
        await signIn.click();
        await page.pause();
       

});

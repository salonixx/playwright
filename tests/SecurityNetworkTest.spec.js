const { test,expect, request } = require('@playwright/test');
const loginPayload = { userEmail: "kodamsaloni3@gmail.com", userPassword: "S@lly5050" };
const orderPayload = { orders: [{ country: "Christmas Island", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
const { APIUtils } = require("./utils/APIUtils");
let response;
let apiContext;
test.beforeAll(async () => {
    apiContext = await request.newContext({ ignoreHTTPSErrors: true });
    const apiutils = new APIUtils(apiContext, loginPayload);
    response = await apiutils.createOrder(orderPayload);

})

test("Security Test Request Intercept", async ({ page }) => {
        await page.addInitScript(value => {
            window.localStorage.setItem('token', value);
        }, response.token);

        await page.goto("https://rahulshettyacademy.com/client/");
        await page.locator("button[routerlink*='myorders']").click();

        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
            route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=64ce67ea7244490f9597bff6" }))
        await page.locator("button:has-text('View')").nth(1).click();
        await page.pause();
        await expect (page.locator(".blink_me")).toHaveText("You are not authorize to view this order");

})


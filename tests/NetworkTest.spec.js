const {test, request} = require('@playwright/test');
const loginPayload = {userEmail: "kodamsaloni3@gmail.com", userPassword: "S@lly5050"};
const orderPayload = {orders: [{country: "Christmas Island", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const fakePayloadOrders = {data: [], message: "No Orders"};
const {APIUtils} =  require("./utils/APIUtils");
let response;
let apiContext;
test.beforeAll(async ()=>{
    apiContext = await request.newContext({ignoreHTTPSErrors: true});
    const apiutils = new APIUtils(apiContext, loginPayload);
    response = await apiutils.createOrder(orderPayload);

})
test('Verifying the placed order', async ({page}) => {
       
         await page.addInitScript(value =>{
              window.localStorage.setItem('token',value);
            },response.token);
        
        await page.goto("https://rahulshettyacademy.com/client/");
        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>{
                const response = await apiContext.fetch(route.request());
                let body = JSON.stringify(fakePayloadOrders);
                route.fulfill({
                    response,
                    body,
                })
            }
        )
        await page.locator("button[routerlink*='myorders']").click();
        //await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
        console.log(await page.locator(".mt-4").textContent());

});

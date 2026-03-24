const {test, expect, request} = require('@playwright/test');
const loginPayload ={userEmail: "kodamsaloni3@gmail.com", userPassword: "S@lly5050"};
const orderPayload = {orders: [{country: "Christmas Island", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const {APIUtils} =require("./utils/APIUtils");
let response;
test.beforeAll(async ()=>{
    const apiContext = await request.newContext({ignoreHTTPSErrors: true});
    const apiutils = new APIUtils(apiContext, loginPayload);
    response = await apiutils.createOrder(orderPayload);

})
test('Verifying the placed order', async ({page}) => {
       
        await page.addInitScript(value =>{
              window.localStorage.setItem('token',value);
            },response.token);
        
        await page.goto("https://rahulshettyacademy.com/client/");
        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();
        const rows = await page.locator("tbody tr");

        for(let i=0; i< await rows.count(); i++){
                const rowOrderID = await rows.nth(i).locator("th").textContent();
                if(response.orderID.includes(rowOrderID)){
                        await rows.nth(i).locator("button").first().click();
                        break;
                }
        }

        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(response.orderID.includes(orderIdDetails)).toBeTruthy();

});

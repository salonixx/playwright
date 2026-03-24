const {test, expect} = require('@playwright/test');

test('Calendar validations test', async ({browser}) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
        const link = await page.getByRole("link",{name: 'Top Deals'});
        const[newPage] = await Promise.all([
            context.waitForEvent('page'),
            link.click(),            
        ])
        const monthNumber = 10;
        const date = 15;
        const year = 2027;
        const expectedList = [monthNumber, date, year];

        await newPage.locator(".react-date-picker__inputGroup").click();
        await newPage.locator(".react-calendar__navigation__label").click();
        await newPage.locator(".react-calendar__navigation__label").click();
        await newPage.getByText(year).click();
        await newPage.locator(".react-calendar__tile").nth(monthNumber - 1).click();
        await newPage.locator("//abbr[contains(text(),'"+date+"')]").click();

        const inputs = newPage.locator(".react-date-picker__inputGroup__input");

        for(let i=0; i<expectedList.length; i++){
            const value = await inputs.nth(i).inputValue();
            expect(Number(value)).toEqual(expectedList[i]);
        }
        
});
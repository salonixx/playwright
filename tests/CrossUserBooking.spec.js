import { test, expect } from '@playwright/test';

const YAHOO_USER = { email: 'playwright255@yahoo.com', password: 'Zucchini@45' };
const GMAIL_USER = { email: 'playwright233@gmail.com', password: 'Zucchini@45' };

async function loginAs(page, user) {
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  await page.getByPlaceholder('you@email.com').fill(user.email);
  await page.getByLabel('Password').fill(user.password);
  await page.locator('#login-btn').click();
}

test('gmail user sees Access Denied when viewing yahoo user booking', async ({ page, request }) => {

  const loginRes = await request.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", 
    {
        data: {
              email: YAHOO_USER.email, 
              password: YAHOO_USER.password 
            },
    });
  expect(loginRes.ok()).toBeTruthy();
  const { token } = await loginRes.json();
  const eventsRes = await request.get("https://api.eventhub.rahulshettyacademy.com/api/events",
     {
        headers: { 
             Authorization: `Bearer ${token}` },
    });
  expect(eventsRes.ok()).toBeTruthy();
  const eventsData = await eventsRes.json();
  const eventId = eventsData.data[0].id;

 
  const bookingRes = await request.post("https://api.eventhub.rahulshettyacademy.com/api/bookings", 
    {
      headers: { 
        Authorization: `Bearer ${token}` 
      },
      data: {
        eventId,
        customerName:  'Yahoo User',
        customerEmail: YAHOO_USER.email,
        customerPhone: '9999999999',
        quantity:      1,
      },
  });
  expect(bookingRes.ok()).toBeTruthy();
  const yahooBookingId = (await bookingRes.json()).data.id;

  console.log(`Yahoo booking created via API. ID: ${yahooBookingId}`);
  await page.pause();
  await loginAs(page, GMAIL_USER);
  await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${yahooBookingId}`);
 
  await expect(page.getByText('Access Denied')).toBeVisible();
  await expect(page.getByText('You are not authorized to view this booking.')).toBeVisible();
});

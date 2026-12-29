import { test } from '@playwright/test';

test('Take screenshot', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');

  const uniqueNumber = Date.now();
  await page.screenshot({path: `screenshots/the-internet-homepage-${uniqueNumber}.png`,fullPage: true,});

});
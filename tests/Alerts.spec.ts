import { test, expect } from '@playwright/test';

test('Handle JS Alert', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.on('dialog', async dialog => {
    //expect(dialog.message()).toBe('I am a JS Alert');
    if (dialog.message() == "I am a JS Alert") {
      await dialog.accept();
    }
    else if (dialog.message() == "I am a JS Confirm") {
      await dialog.dismiss();
    }
  });

  await page.getByText('Click for JS Alert').click();

  await expect(page.locator('#result'))
    .toHaveText('You successfully clicked an alert');
  await page.pause()


  //added extra lines


});

















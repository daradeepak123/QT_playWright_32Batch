import { test, expect } from '@playwright/test';

test('Enter text inside iframe editor', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/iframe');

  const editor = page.frameLocator('#mce_0_ifr').locator("body[id='tinymce']");

  await editor.fill('Hello Playwright! This is iframe text.');

  await expect(editor).toContainText('Hello Playwright!');
});
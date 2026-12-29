import { test } from '@playwright/test';

test('Ctrl click all hyperlinks and inspect tabs', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  const parentTab = page;

  const links = page.locator('#content ul a');
  const count = await links.count();
  // Open all links in new tabs
  for (let i = 0; i < count; i++) {
    await links.nth(i).click({ modifiers: ['Control'] });
  }

 // Get all opened tabs
  const tabs = context.pages();
  // Navigate through each tab
  for (const tab of tabs) {
    if (tab === parentTab) continue;

    // Handle JavaScript popups (alert, confirm, prompt)
    tab.on('dialog', async dialog => {
      console.log('Popup:', dialog.message());
      await dialog.accept();
    });

    console.log(await tab.url())
    console.log('Title:', await tab.title());

    // Close the tab
    await tab.close();
  }

  // Return to parent tab
  await parentTab.bringToFront();

  console.log('Parent tab title:', await parentTab.title());
});
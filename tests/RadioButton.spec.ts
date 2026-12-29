import { test, expect, Locator } from '@playwright/test';
import { performClick } from '../src/utils/uiUtils';

test('Dealing with radio button', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');

  const maleRadioBtnLocator: Locator = page.getByRole('radio', { name: 'Male', exact: true});

  await performClick(maleRadioBtnLocator);
  await expect(maleRadioBtnLocator).toBeChecked();
})

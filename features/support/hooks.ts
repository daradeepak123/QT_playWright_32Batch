import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser } from '@playwright/test';
import { OrangeHRMWorld } from './world';

let browser: Browser | undefined;

setDefaultTimeout(60_000);

BeforeAll(async () => {
    browser = await chromium.launch({ headless: false });
});

Before(async function (this: OrangeHRMWorld) {
    if (!browser) {
        throw new Error('Playwright browser was not initialized');
    }

    this.context = await browser.newContext();
    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(10_000);
    this.page.setDefaultNavigationTimeout(30_000);
});

After(async function (this: OrangeHRMWorld) {
    if (this.context) {
        await this.context.close();
    }
});

AfterAll(async () => {
    if (browser) {
        await browser.close();
    }
});

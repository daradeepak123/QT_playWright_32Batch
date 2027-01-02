import { expect, Locator, Page } from '@playwright/test';

const baseUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php';

export type PageElement =
    | { role: 'heading' | 'button' | 'textbox' | 'tab' | 'link'; name: string }
    | { role: 'text'; name: string }
    | { role: 'textPattern'; pattern: RegExp };

export class OrangeHRMModulePage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async open(route: string): Promise<void> {
        await this.page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' });
    }

    async verifyVisible(element: PageElement): Promise<void> {
        let locator: Locator;

        switch (element.role) {
            case 'heading':
                locator = this.page.getByRole('heading', { name: element.name, exact: true });
                break;
            case 'button':
                locator = this.page.getByRole('button', { name: element.name, exact: true });
                break;
            case 'textbox':
                locator = this.page.getByRole('textbox', { name: element.name, exact: true });
                break;
            case 'tab':
                locator = this.page.getByRole('tab', { name: element.name, exact: true });
                break;
            case 'link':
                locator = this.page.getByRole('link', { name: element.name, exact: true });
                break;
            case 'text':
                locator = this.page.getByText(element.name, { exact: true });
                break;
            case 'textPattern':
                locator = this.page.getByText(element.pattern);
                break;
        }

        await expect(locator.first()).toBeVisible();
    }
}

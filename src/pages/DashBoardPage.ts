import { expect, Locator, Page } from "@playwright/test";
import { UIHelper } from "../utils/uiHelpers";

export class DashBoardPage {
    private page: Page;
    private dashboardHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    }

    async verifyDashboard(): Promise<void> {
        await expect(this.page).toHaveURL(/\/dashboard\/index$/);
        await UIHelper.verifyHeading(this.dashboardHeading, 'Dashboard');
    }
}
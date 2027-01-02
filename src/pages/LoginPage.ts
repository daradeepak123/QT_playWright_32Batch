import { expect, Locator, Page } from '@playwright/test';
import { UIHelper } from '../utils/uiHelpers';

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

export class LoginPage {
    private page: Page;
    private loginHeading: Locator;
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private demoUsernameText: Locator;
    private demoPasswordText: Locator;
    private loginErrorAlert: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginHeading = page.getByRole('heading', { name: 'Login' });
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.demoUsernameText = page.getByText('Username : Admin');
        this.demoPasswordText = page.getByText('Password : admin123');
        this.loginErrorAlert = page.getByRole('alert');
    }

    async open() {
        await this.page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
    }

    async verifyLoginForm(): Promise<void> {
        await expect(this.loginHeading).toBeVisible();
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.demoUsernameText).toBeVisible();
        await expect(this.demoPasswordText).toBeVisible();
    }

    async login(username: string, password: string) {
        await UIHelper.fillTextBox(this.usernameInput, username);
        await UIHelper.fillTextBox(this.passwordInput, password);
        await UIHelper.clickElement(this.loginButton);
    }

    async submitLogin(): Promise<void> {
        await UIHelper.clickElement(this.loginButton);
    }

    async verifyInvalidCredentials(): Promise<void> {
        await expect(this.loginErrorAlert).toHaveText('Invalid credentials');
        await expect(this.page).toHaveURL(loginUrl);
    }

    async verifyLoginFieldsAreEmpty(): Promise<void> {
        await expect(this.page).toHaveURL(loginUrl);
        await expect(this.usernameInput).toBeEmpty();
        await expect(this.passwordInput).toBeEmpty();
    }
}

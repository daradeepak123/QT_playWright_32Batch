import { test } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { DashBoardPage } from '../src/pages/DashBoardPage';

const loginUsername = 'Admin';
const loginPassword = 'admin123';

test.describe('OrangeHRM login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test('shows the login form and demo credentials', async () => {
    await loginPage.verifyLoginForm();
  });

  test('logs in with valid credentials', async ({ page }) => {
    await loginPage.login(loginUsername, loginPassword);
    const dashboardPage = new DashBoardPage(page);
    await dashboardPage.verifyDashboard();
  });

  test('shows an error for invalid credentials', async () => {
    await loginPage.login(loginUsername, 'wrong-password');
    await loginPage.verifyInvalidCredentials();
  });

  test('does not submit when required fields are empty', async () => {
    await loginPage.submitLogin();
    await loginPage.verifyLoginFieldsAreEmpty();
  });
});

import { Given, Then, When } from '@cucumber/cucumber';
import { OrangeHRMModulePage } from '../../src/pages/OrangeHRMModulePage';
import type { PageElement } from '../../src/pages/OrangeHRMModulePage';
import { DashBoardPage } from '../../src/pages/DashBoardPage';
import { LoginPage } from '../../src/pages/LoginPage';
import { OrangeHRMWorld } from '../support/world';

const demoUsername = 'Admin';
const demoPassword = 'admin123';

const moduleRoutes: Record<string, string> = {
    Admin: '/admin/viewSystemUsers',
    PIM: '/pim/viewEmployeeList',
    Leave: '/leave/viewLeaveList',
    Time: '/time/viewEmployeeTimesheet',
    Recruitment: '/recruitment/viewCandidates',
    'My Info': '/pim/viewMyDetails',
    Performance: '/performance/viewPerformanceModule',
    Dashboard: '/dashboard/index',
    Directory: '/directory/viewDirectory',
    Maintenance: '/maintenance/viewMaintenanceModule',
    Claim: '/claim/viewClaimModule',
    Buzz: '/buzz/viewBuzz',
};

Given('hello user', function () {
    console.log('Hello user');
});
When('sample step', function () {
   console.log('Sample step executed');
});
Given('I am logged in as the demo administrator', async function (this: OrangeHRMWorld) {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.open();
    await this.loginPage.login(demoUsername, demoPassword);
    const dashboardPage = new DashBoardPage(this.page);
    await dashboardPage.verifyDashboard();
});

When('I open the {string} module', async function (this: OrangeHRMWorld, module: string) {
    const route = moduleRoutes[module];
    if (!route) {
        throw new Error(`Unknown OrangeHRM module: ${module}`);
    }

    this.modulePage = new OrangeHRMModulePage(this.page);
    await this.modulePage.open(route);
});

Then('the {string} module heading is visible', async function (this: OrangeHRMWorld, heading: string) {
    await this.modulePage.verifyVisible({ role: 'heading', name: heading });
});

Then(
    'the {string} {string} is visible on the module page',
    async function (this: OrangeHRMWorld, role: string, name: string) {
        let element: PageElement;
        switch (role) {
            case 'heading':
            case 'button':
            case 'textbox':
            case 'tab':
            case 'link':
            case 'text':
                element = { role, name };
                break;
            case 'textPattern':
                element = { role, pattern: new RegExp(name, 'i') };
                break;
            default:
                throw new Error(`Unsupported page element type: ${role}`);
        }

        await this.modulePage.verifyVisible(element);
    },
);

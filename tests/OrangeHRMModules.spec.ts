import { test } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { OrangeHRMModulePage, PageElement } from '../src/pages/OrangeHRMModulePage';

const username = 'Admin';
const password = 'admin123';

type ModuleDefinition = {
  name: string;
  route: string;
  title: PageElement;
  content: PageElement;
  primaryControl: PageElement;
};

const modules: ModuleDefinition[] = [
  {
    name: 'Admin',
    route: '/admin/viewSystemUsers',
    title: { role: 'heading', name: 'Admin' },
    content: { role: 'heading', name: 'System Users' },
    primaryControl: { role: 'button', name: 'Add' },
  },
  {
    name: 'PIM',
    route: '/pim/viewEmployeeList',
    title: { role: 'heading', name: 'PIM' },
    content: { role: 'heading', name: 'Employee Information' },
    primaryControl: { role: 'button', name: 'Add' },
  },
  {
    name: 'Leave',
    route: '/leave/viewLeaveList',
    title: { role: 'heading', name: 'Leave' },
    content: { role: 'heading', name: 'Leave List' },
    primaryControl: { role: 'link', name: 'Apply' },
  },
  {
    name: 'Time',
    route: '/time/viewEmployeeTimesheet',
    title: { role: 'heading', name: 'Time' },
    content: { role: 'heading', name: 'Select Employee' },
    primaryControl: { role: 'textbox', name: 'Type for hints...' },
  },
  {
    name: 'Recruitment',
    route: '/recruitment/viewCandidates',
    title: { role: 'heading', name: 'Recruitment' },
    content: { role: 'heading', name: 'Candidates' },
    primaryControl: { role: 'button', name: 'Add' },
  },
  {
    name: 'My Info',
    route: '/pim/viewMyDetails',
    title: { role: 'heading', name: 'PIM' },
    content: { role: 'heading', name: 'Personal Details' },
    primaryControl: { role: 'tab', name: 'Contact Details' },
  },
  {
    name: 'Performance',
    route: '/performance/viewPerformanceModule',
    title: { role: 'heading', name: 'Performance' },
    content: { role: 'heading', name: 'Employee Reviews' },
    primaryControl: { role: 'link', name: 'My Trackers' },
  },
  {
    name: 'Dashboard',
    route: '/dashboard/index',
    title: { role: 'heading', name: 'Dashboard' },
    content: { role: 'text', name: 'Time at Work' },
    primaryControl: { role: 'button', name: 'Assign Leave' },
  },
  {
    name: 'Directory',
    route: '/directory/viewDirectory',
    title: { role: 'heading', name: 'Directory' },
    content: { role: 'textPattern', pattern: /\(\d+\) Records Found/ },
    primaryControl: { role: 'text', name: 'Ranga Akunuri' },
  },
  {
    name: 'Maintenance',
    route: '/maintenance/viewMaintenanceModule',
    title: { role: 'heading', name: 'Administrator Access' },
    content: { role: 'textPattern', pattern: /validate your credentials below/ },
    primaryControl: { role: 'button', name: 'Confirm' },
  },
  {
    name: 'Claim',
    route: '/claim/viewClaimModule',
    title: { role: 'heading', name: 'Claim' },
    content: { role: 'heading', name: 'Employee Claims' },
    primaryControl: { role: 'button', name: 'Assign Claim' },
  },
  {
    name: 'Buzz',
    route: '/buzz/viewBuzz',
    title: { role: 'heading', name: 'Buzz' },
    content: { role: 'link', name: 'Buzz Newsfeed' },
    primaryControl: { role: 'textbox', name: "What's on your mind?" },
  },
];

function defineModuleTests(module: ModuleDefinition): void {
  test.describe(module.name, () => {
    let modulePage: OrangeHRMModulePage;

    test.beforeEach(async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.open();
      await loginPage.login(username, password);

      modulePage = new OrangeHRMModulePage(page);
      await modulePage.open(module.route);
    });

    test('shows the module page heading', async () => {
      await modulePage.verifyVisible(module.title);
    });

    test('shows the module content', async () => {
      await modulePage.verifyVisible(module.content);
    });

    test('shows the primary module control', async () => {
      await modulePage.verifyVisible(module.primaryControl);
    });
  });
}

for (const module of modules) {
  defineModuleTests(module);
}

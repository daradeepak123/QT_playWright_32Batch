import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { OrangeHRMModulePage } from '../../src/pages/OrangeHRMModulePage';

export class OrangeHRMWorld extends World {
    context!: BrowserContext;
    page!: Page;
    loginPage!: LoginPage;
    modulePage!: OrangeHRMModulePage;

    constructor(options: IWorldOptions) {
        super(options);
    }
}

setWorldConstructor(OrangeHRMWorld);

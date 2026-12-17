import { test as base, type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { BasePage } from '../shared/BasePage.js';

type AuthFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<AuthFixtures>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const basePage = new BasePage(page);

    await page.goto('/');
    await loginPage.login('admin', '123456');
    await basePage.getToastText('Login realizado com sucesso!');
    await basePage.dismissToast();

    await use(page);
  },
});

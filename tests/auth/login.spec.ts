import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { BasePage } from '../../shared/BasePage.js';

test.describe('Login EstoqueLab', { tag: '@auth' }, () => {
  let loginPage: LoginPage;
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    basePage = new BasePage(page);
    await page.goto('/');
  });

  test('deve autenticar o administrador com credenciais válidas', async () => {
    await loginPage.login('admin', '123456');
    await basePage.getToastText('Login realizado com sucesso!');
    await loginPage.expectSuccessfulLogin();
  });

  test('deve rejeitar o acesso com credenciais inválidas', async () => {
    await loginPage.login('usuario-invalido', 'senha-invalida');
    await loginPage.expectInvalidCredentialsError();
  });
});

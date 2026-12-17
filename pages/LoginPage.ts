import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async login(username: string, password: string) {
    await this.page.getByPlaceholder('Digite seu usuário').fill(username);
    await this.page.getByPlaceholder('Digite sua senha').fill(password);
    await this.page.getByRole('button', { name: 'Entrar' }).click();
  }

  async expectSuccessfulLogin() {
    await expect(this.page.getByRole('heading', { name: 'EstoqueLab' })).toBeVisible();
    await expect(this.page.getByRole('button', { name: /admin/i })).toBeVisible();
  }

  async expectInvalidCredentialsError() {
    await expect(this.page.getByText(/inválid|incorret|não encontrado/i)).toBeVisible();
  }
}

import { expect, type Page } from '@playwright/test';

export class ReportPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page
      .getByRole('navigation', { name: 'Navegação principal' })
      .getByRole('link', { name: 'Relatório', exact: true })
      .click();
  }

  async expectGenerateButtonVisible() {
    await expect(this.page.getByRole('button', { name: 'Gerar relatório' })).toBeVisible();
  }

  async generate() {
    await this.page.getByRole('button', { name: 'Gerar relatório' }).click();
  }

  async expectReportGenerated() {
    await expect(this.page.locator('#lblTotalProdutos')).toBeVisible();
  }
}

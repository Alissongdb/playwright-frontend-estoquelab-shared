import { test } from '../../fixtures/authenticatedTest.js';
import { ReportPage } from '../../pages/ReportPage.js';
import { BasePage } from '../../shared/BasePage.js';

test.describe('Relatório de produtos', { tag: '@report' }, () => {
  test('gera o relatório e exibe os resultados', async ({ loggedInPage }) => {
    const basePage = new BasePage(loggedInPage);
    const reportPage = new ReportPage(loggedInPage);

    await reportPage.open();
    await reportPage.expectGenerateButtonVisible();
    await reportPage.generate();
    await reportPage.expectReportGenerated();
    await basePage.dismissToast();
  });
});

import { expect, type Page } from '@playwright/test';

export class BasePage {
  constructor(private readonly page: Page) {}

  async getToastText(description: string) {
    await expect(this.page.getByTestId('toast-success')).toContainText(description);
  }

  async dismissToast() {
    const toast = this.page.getByTestId('toast-success');

    if (await toast.isVisible()) {
      await toast.evaluate((element) => element.remove());
    }

    await expect(toast).toBeHidden();
  }
}

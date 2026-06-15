import { expect } from '@playwright/test';

export class OrderFlowPage {
  constructor(page) {
    this.page = page;
    this.userNameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.userRadio = page.locator('input[type="radio"][value="user"]');
    this.okayButton = page.locator('#okayBtn');
    this.modal = page.locator('#myModal');
    this.termsCheckbox = page.locator('#terms');
    this.signInButton = page.locator('#signInBtn');
    this.checkoutLink = page.locator('a:has-text("Checkout")').first();
    this.checkoutButton = page.locator('button:has-text("Checkout")').first();
    this.countryInput = page.locator('#country');
    this.countrySuggestion = page.locator('.suggestions li >> text=India');
    this.agreeCheckbox = page.locator('#checkbox2');
    this.placeOrderButton = page.locator('input[type="submit"]');
    this.successAlert = page.locator('.alert-success');
    this.ordersLink = page.locator('a:has-text("Orders")').first();
    this.ordersTable = page.locator('table');
  }

  async gotoLoginPage() {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async login(username, password) {
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.userRadio.check();
    await this.handleLoginModal();
    await this.acceptTerms();
    await this.signInButton.click();
    await this.page.waitForURL(/.*shop/, { timeout: 15000 });
  }

  async handleLoginModal() {
    if (await this.okayButton.isVisible({ timeout: 5000 }).catch(() => false)) {
      await this.okayButton.click({ force: true });
      await this.modal.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => null);
      await this.page.waitForSelector('.modal-backdrop', { state: 'hidden', timeout: 5000 }).catch(() => null);
    }
  }

  async acceptTerms() {
    await this.termsCheckbox.waitFor({ state: 'attached', timeout: 5000 });
    await this.page.evaluate(() => {
      const checkbox = document.querySelector('#terms');
      if (checkbox && !checkbox.checked) {
        checkbox.checked = true;
        checkbox.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    await expect(this.termsCheckbox).toBeChecked({ timeout: 5000 });
  }

  async addProductToCart(productName) {
    const productCard = this.page.locator('div.card').filter({ hasText: productName }).first();
    await expect(productCard).toBeVisible({ timeout: 15000 });

    const addButton = productCard.locator('button:has-text("Add")').first();
    await expect(addButton).toBeVisible({ timeout: 15000 });
    await addButton.click();
  }

  async openCheckout() {
    await expect(this.checkoutLink).toBeVisible({ timeout: 15000 });
    await this.checkoutLink.click();
    await expect(this.checkoutButton).toBeVisible({ timeout: 15000 });
  }

  async completeCheckout(country = 'India') {
    await expect(this.page.locator('h3')).toContainText('Delivery Address');
    await this.countryInput.fill(country);
    await this.page.waitForSelector('.suggestions', { timeout: 10000 });
    await this.countrySuggestion.click();
    await this.agreeCheckbox.check();
    await this.placeOrderButton.click();
  }

  async getOrderId() {
    const successMessage = await this.successAlert.textContent();
    await expect(successMessage).toBeTruthy();
    const match = successMessage.match(/Order\s*ID\s*[:\-]?\s*([A-Za-z0-9]+)/i);
    expect(match).not.toBeNull();
    return match ? match[1] : '';
  }

  async verifyOrderInOrdersPage(orderId) {
    await this.ordersLink.click();
    await expect(this.page).toHaveURL(/.*orders/);
    await expect(this.ordersTable).toContainText(orderId);
  }
}

import { test, expect } from '@playwright/test';
import { OrderFlowPage } from './pageObjects/order-flow-page.js';

test.describe('Order flow', () => {
  let flowPage;

  test.beforeEach(async ({ page }) => {
    flowPage = new OrderFlowPage(page);
    await flowPage.gotoLoginPage();
  });

  test('should login, purchase iPhone X, and verify order ID on orders page', async () => {
    await flowPage.login('rahulshettyacademy', 'Learning@830$3mK2');
    await flowPage.addProductToCart('iphone X');
    await flowPage.openCheckout();
    await flowPage.completeCheckout('India');

    const orderId = await flowPage.getOrderId();
    await flowPage.verifyOrderInOrdersPage(orderId);
  });
});

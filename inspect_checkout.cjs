const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.click('input[type="radio"][value="user"]');
  await page.evaluate(() => document.querySelector('#okayBtn')?.click());
  await page.waitForSelector('#myModal', { state: 'hidden', timeout: 5000 }).catch(() => null);
  await page.evaluate(() => {
    const checkbox = document.querySelector('#terms');
    if (checkbox && !checkbox.checked) {
      checkbox.checked = true;
      checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  await page.click('#signInBtn');
  await page.waitForURL(/.*shop/, { timeout: 20000 });

  const iphoneCard = await page.locator('div.card', { hasText: 'iphone X' }).first();
  await iphoneCard.locator('button:has-text("Add")').click();
  await page.waitForTimeout(1000);

  const checkoutLink = page.locator('a:has-text("Checkout")').first();
  console.log('checkoutLink count', await checkoutLink.count());
  console.log('checkoutLink text', await checkoutLink.textContent());
  console.log('checkoutLink href', await checkoutLink.getAttribute('href'));
  await checkoutLink.click();
  await page.waitForTimeout(1000);
  console.log('after click URL', page.url());
  const checkoutButtonCount = await page.locator('button:has-text("Checkout")').count();
  console.log('checkoutButtonCount', checkoutButtonCount);
  if (checkoutButtonCount > 0) {
    console.log('checkout button text', await page.locator('button:has-text("Checkout")').first().textContent());
  }

  const cartCount = await page.$eval('a:has-text("Checkout")', el => el.textContent.trim());
  console.log('checkout link text final', cartCount);

  await browser.close();
})();
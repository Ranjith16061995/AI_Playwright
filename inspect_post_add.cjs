const { chromium } = require('playwright');
( async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.click('input[type="radio"][value="user"]');
  const modal = await page.$('#okayBtn');
  if (modal && await modal.isVisible()) { await page.click('#okayBtn'); await page.waitForSelector('#myModal', { state: 'hidden', timeout: 5000 }).catch(() => null); }
  await page.evaluate(() => { const checkbox = document.querySelector('#terms'); if (checkbox && !checkbox.checked) { checkbox.checked = true; checkbox.dispatchEvent(new Event('change', { bubbles: true })); }});
  await page.click('#signInBtn');
  await page.waitForURL(/.*shop/, { timeout: 20000 });
  const iphoneCard = await page.locator('div.card', { hasText: 'iphone X' }).first();
  await iphoneCard.locator('button:has-text("Add")').click();
  console.log('after add URL', page.url());
  console.log('checkout link text', await page.locator('a:has-text("Checkout")').allTextContents());
  console.log('checkout buttons count', await page.locator('button:has-text("Checkout")').count());
  if ((await page.locator('a:has-text("Checkout")').count()) > 0) {
    await page.locator('a:has-text("Checkout")').first().click();
    console.log('clicked checkout link, URL', page.url());
  }
  if ((await page.locator('button:has-text("Checkout")').count()) > 0) {
    console.log('checkout button present');
    const el = page.locator('button:has-text("Checkout")').first();
    console.log('checkout button visible', await el.isVisible().catch(() => false));
  }
  await browser.close();
})();
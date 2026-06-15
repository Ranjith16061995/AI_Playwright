const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.check('input[type="radio"][value="user"]');

  const okayButton = page.locator('#okayBtn');
  if (await okayButton.isVisible({ timeout: 5000 }).catch(() => false)) {
    await okayButton.click({ force: true });
    await page.waitForSelector('#myModal', { state: 'hidden', timeout: 5000 }).catch(() => null);
  }

  await page.evaluate(() => {
    const checkbox = document.querySelector('#terms');
    if (checkbox && !checkbox.checked) {
      checkbox.checked = true;
      checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });

  await page.click('#signInBtn');
  await page.waitForURL(/.*shop/, { timeout: 20000 });
  console.log('shop URL', page.url());

  const addButtons = await page.$$eval('.card', cards => cards.map(card => {
    return {
      title: card.querySelector('h4')?.textContent?.trim(),
      buttonText: card.querySelector('button')?.textContent?.trim(),
      buttonHtml: card.querySelector('button')?.outerHTML
    };
  }));
  console.log('card buttons', JSON.stringify(addButtons, null, 2));

  const iphoneCard = await page.locator('div.card', { hasText: 'iPhone X' }).first();
  console.log('iphone card visible', await iphoneCard.isVisible().catch(() => false));
  const button = iphoneCard.locator('button:has-text("Add")');
  console.log('button count', await button.count());
  if ((await button.count()) > 0) {
    console.log('button html', await button.first().evaluate(node => node.outerHTML));
    await button.first().click();
  }

  const checkoutLink = page.locator('a:has-text("Checkout")');
  console.log('checkout link count', await checkoutLink.count());
  if ((await checkoutLink.count()) > 0) {
    console.log('checkout hrefs', await checkoutLink.evaluateAll(nodes => nodes.map(n => n.href)));
    await checkoutLink.first().click();
    await page.waitForTimeout(2000);
  }
  console.log('after checkout click URL', page.url());

  await browser.close();
})();

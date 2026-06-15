const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.click('input[type="radio"][value="user"]');

  const modal = await page.waitForSelector('#myModal', { state: 'visible', timeout: 5000 }).catch(() => null);
  console.log('modal visible', !!modal);
  if (modal) {
    await page.click('#okayBtn');
    await page.waitForSelector('#myModal', { state: 'hidden', timeout: 5000 }).catch(() => null);
  }

  await page.evaluate(() => {
    const checkbox = document.querySelector('#terms');
    if (checkbox && !checkbox.checked) {
      checkbox.checked = true;
      checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  console.log('terms checked', await page.$eval('#terms', el => el.checked));

  await page.click('#signInBtn');
  await page.waitForURL(/.*shop/, { timeout: 20000 });
  console.log('shop url', page.url());

  const cards = await page.$$eval('div.card', cards => cards.map(card => ({
    title: card.querySelector('h4')?.textContent.trim(),
    buttonText: card.querySelector('button')?.textContent.trim(),
    buttonHtml: card.querySelector('button')?.outerHTML,
    visibility: card.offsetParent !== null
  })));
  console.log('cards', JSON.stringify(cards, null, 2));

  const checkoutLinks = await page.$$eval('a, button', els => els
    .filter(el => /checkout/i.test(el.textContent || ''))
    .map(el => ({ tag: el.tagName, text: el.textContent.trim(), href: el.href || null })));
  console.log('checkout controls', JSON.stringify(checkoutLinks, null, 2));

  const orderButtons = await page.$$eval('button, a', els => els
    .filter(el => /add/i.test(el.textContent || '') || /cart/i.test(el.textContent || ''))
    .map(el => ({ tag: el.tagName, text: el.textContent.trim(), outerHTML: el.outerHTML })));
  console.log('add/cart buttons', JSON.stringify(orderButtons, null, 2));

  await browser.close();
})();

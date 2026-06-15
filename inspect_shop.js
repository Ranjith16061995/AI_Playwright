const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.check('input[type="radio"][value="user"]');
  const okayButton = await page.$('#okayBtn');
  if (okayButton && await okayButton.isVisible()) {
    await okayButton.click();
  }
  await page.check('#terms');
  await page.click('#signInBtn');
  await page.waitForURL(/.*shop/, { timeout: 20000 });
  console.log('URL', page.url());
  const cards = await page.$$eval('.card', els => els.map(card => ({
    text: card.textContent.replace(/\s+/g, ' ').trim(),
    html: card.outerHTML.slice(0, 300)
  })));
  console.log('cards', JSON.stringify(cards, null, 2));
  const button = await page.$('.card:has-text("iPhone X") button:has-text("Add To Cart")');
  console.log('button exists', !!button);
  await browser.close();
})();

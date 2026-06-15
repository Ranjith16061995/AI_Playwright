import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const data = {
    title: await page.title(),
    url: page.url(),
    inputs: await page.$$eval('input', els => els.map(el => ({type: el.type, name: el.name, id: el.id, placeholder: el.placeholder, value: el.value, outerHTML: el.outerHTML}))),
    buttons: await page.$$eval('button', els => els.map(el => ({text: el.textContent?.trim(), id: el.id, className: el.className, type: el.type, outerHTML: el.outerHTML}))),
    selects: await page.$$eval('select', els => els.map(el => ({name: el.name, id: el.id, options: Array.from(el.options).map(o => ({value: o.value, text: o.text}))}))),
    labels: await page.$$eval('label', els => els.map(el => ({text: el.textContent?.trim(), htmlFor: el.htmlFor, outerHTML: el.outerHTML})))
  };
  console.log(JSON.stringify(data, null, 2));
  await browser.close();
})();

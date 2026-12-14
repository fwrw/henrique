import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';

const browser = await chromium.launch();
const pages = [
  ['home', '/'],
  ['work', '/work'],
  ['project', '/work/neon-glow'],
  ['about', '/about'],
  ['contact', '/contact'],
];
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await desktop.newPage();
for (const [name, path] of pages) {
  await p.goto('http://localhost:8080' + path, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/${name}.png`, fullPage: false });
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/${name}-full.png`, fullPage: true });
}
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const m = await mobile.newPage();
await m.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await m.waitForTimeout(1200);
await m.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/home-mobile.png` });
await browser.close();
console.log('done');

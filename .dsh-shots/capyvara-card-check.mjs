import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const issues = [];
p.on('console', m => { if (m.type() === 'error') issues.push('console: ' + m.text()); });
p.on('pageerror', e => issues.push('pageerror: ' + e.message));

await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/capyvara-card-home.png' });
await p.evaluate(() => window.scrollTo(0, window.innerHeight));
await p.waitForTimeout(800);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/capyvara-card-section.png' });

const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const m = await mctx.newPage();
m.on('pageerror', e => issues.push('mobile pageerror: ' + e.message));
await m.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await m.waitForTimeout(1200);
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/capyvara-card-mobile.png' });
await m.evaluate(() => window.scrollTo(0, window.innerHeight));
await m.waitForTimeout(800);
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/capyvara-card-mobile-section.png' });

console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
await browser.close();

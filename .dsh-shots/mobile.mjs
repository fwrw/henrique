import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage();
const issues = [];
p.on('console', m => { if (m.type() === 'error') issues.push('console: ' + m.text()); });
p.on('pageerror', e => issues.push('pageerror: ' + e.message));

const pages = [
  ['home', '/'],
  ['agenda', '/agenda'],
  ['projects', '/projetos'],
  ['about', '/sobre'],
  ['contact', '/contato'],
  ['project', '/projetos/capyvara'],
];
for (const [name, path] of pages) {
  await p.goto('http://localhost:8080' + path, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/m-${name}.png` });
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/m-${name}-full.png`, fullPage: true });
}
// mobile agenda accordion open
await p.goto('http://localhost:8080/agenda', { waitUntil: 'networkidle' });
await p.waitForTimeout(600);
await p.getByText('Já aconteceram').click();
await p.waitForTimeout(700);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-agenda-open.png' });

// desktop 1280 + light mode check
const dctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const d = await dctx.newPage();
await d.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await d.waitForTimeout(1000);
await d.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/home-1280.png' });
await d.evaluate(() => localStorage.setItem('theme', 'light'));
await d.reload({ waitUntil: 'networkidle' });
await d.waitForTimeout(900);
await d.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/home-light-v2.png' });

console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
await browser.close();

import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const issues = [];
p.on('console', m => { if (m.type() === 'error') issues.push('console: ' + m.text()); });
p.on('pageerror', e => issues.push('pageerror: ' + e.message));

await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1200);

const capyvaraLinks = await p.locator('a[href="/projetos/capyvara"]').count();
const titles = await p.locator('a[aria-label^="Ver projeto"]').evaluateAll(
  els => [...new Set(els.map(el => el.getAttribute('aria-label')))],
);

await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/capyvara-slide-home.png' });
console.log('Capyvara links:', capyvaraLinks);
console.log('Projects in marquee:', titles.join(' | '));
console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
await browser.close();

import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage();
const issues = [];
p.on('console', m => { if (m.type() === 'error') issues.push('console: ' + m.text()); });
p.on('pageerror', e => issues.push('pageerror: ' + e.message));

await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await p.waitForTimeout(900);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-home.png' });

await p.goto('http://localhost:8080/projetos', { waitUntil: 'networkidle' });
await p.waitForTimeout(500);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-projects.png' });

for (const id of ['capyvara', 'ranggo', 'capyvara-academy', 'hub-canoa-grande']) {
  await p.goto(`http://localhost:8080/projetos/${id}`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/m-project-${id}.png`, fullPage: false });
}

await p.goto('http://localhost:8080/agenda', { waitUntil: 'networkidle' });
await p.waitForTimeout(700);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-agenda.png', fullPage: true });

await p.goto('http://localhost:8080/contato', { waitUntil: 'networkidle' });
await p.waitForTimeout(700);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-contact.png' });

console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
await browser.close();

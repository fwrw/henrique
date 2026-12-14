import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const issues = [];
p.on('console', m => { if (m.type() === 'error') issues.push('console: ' + m.text()); });
p.on('pageerror', e => issues.push('pageerror: ' + e.message));

await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1400);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/photos-home.png' });

await p.goto('http://localhost:8080/projetos', { waitUntil: 'networkidle' });
await p.waitForTimeout(700);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/photos-projects.png' });
await p.hover('a[href="/projetos/ranggo"]');
await p.waitForTimeout(500);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/photos-projects-hover.png' });

for (const id of ['capyvara', 'ranggo', 'capyvara-academy', 'hub-canoa-grande']) {
  await p.goto(`http://localhost:8080/projetos/${id}`, { waitUntil: 'networkidle' });
  await p.waitForTimeout(900);
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/photos-project-${id}.png` });
  await p.evaluate(() => window.scrollTo(0, window.innerHeight * 1.1));
  await p.waitForTimeout(700);
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/photos-project-${id}-gallery.png` });
}

await p.goto('http://localhost:8080/agenda', { waitUntil: 'networkidle' });
await p.waitForTimeout(900);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/photos-agenda.png', fullPage: true });

await p.goto('http://localhost:8080/contato', { waitUntil: 'networkidle' });
await p.waitForTimeout(800);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/photos-contact.png' });

const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const m = await mctx.newPage();
m.on('pageerror', e => issues.push('mobile pageerror: ' + e.message));
await m.goto('http://localhost:8080/agenda', { waitUntil: 'networkidle' });
await m.waitForTimeout(900);
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/photos-agenda-mobile.png', fullPage: true });

console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
await browser.close();

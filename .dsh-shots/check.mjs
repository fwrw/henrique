import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
const browser = await chromium.launch();
const issues = [];

for (const [name, w, h] of [['1024', 1024, 800], ['768', 768, 1024], ['1440', 1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const p = await ctx.newPage();
  p.on('console', m => { if (m.type() === 'error') issues.push(name + ' console: ' + m.text()); });
  p.on('pageerror', e => issues.push(name + ' pageerror: ' + e.message));
  await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/home-${name}-v3.png` });
  if (name === '1440') {
    await p.goto('http://localhost:8080/nao-existe', { waitUntil: 'networkidle' });
    await p.waitForTimeout(500);
    await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/404.png' });
    await p.goto('http://localhost:8080/contato', { waitUntil: 'networkidle' });
    await p.waitForTimeout(500);
    await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/contact-full-v3.png', fullPage: true });
    await p.goto('http://localhost:8080/projetos/capyvara', { waitUntil: 'networkidle' });
    await p.waitForTimeout(800);
    await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/project-full-v3.png', fullPage: true });
  }
  await ctx.close();
}

const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const m = await mctx.newPage();
await m.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await m.waitForTimeout(800);
await m.getByLabel('Abrir menu').click();
await m.waitForTimeout(600);
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-menu.png' });

await m.goto('http://localhost:8080/agenda', { waitUntil: 'networkidle' });
await m.waitForTimeout(600);
await m.getByText('Já aconteceram').click();
await m.waitForTimeout(700);
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-agenda-open-v3.png' });
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-agenda-open-v3-full.png', fullPage: true });

await m.goto('http://localhost:8080/contato', { waitUntil: 'networkidle' });
await m.waitForTimeout(600);
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/m-contact-full-v3.png', fullPage: true });

console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
await browser.close();

import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const issues = [];
p.on('console', m => { if (m.type() === 'error') issues.push('console: ' + m.text()); });
p.on('pageerror', e => issues.push('pageerror: ' + e.message));

const shots = [
  ['home', '/'],
  ['agenda', '/agenda'],
  ['projects', '/projetos'],
  ['project', '/projetos/capyvara'],
  ['about', '/sobre'],
  ['contact', '/contato'],
];
for (const [name, path] of shots) {
  await p.goto('http://localhost:8080' + path, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/${name}-new.png` });
  await p.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/${name}-new-full.png`, fullPage: true });
}

// Home hover state
await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1200);
const card = p.locator('a[aria-label="Ver projeto Ranggo"]').first();
await card.hover();
await p.waitForTimeout(900);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/home-hover.png' });

// Agenda accordion open
await p.goto('http://localhost:8080/agenda', { waitUntil: 'networkidle' });
await p.waitForTimeout(800);
await p.getByText('Já aconteceram').click();
await p.waitForTimeout(700);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/agenda-open.png' });

// Projects hover
await p.goto('http://localhost:8080/projetos', { waitUntil: 'networkidle' });
await p.waitForTimeout(600);
await p.hover('a[href="/projetos/ranggo"]');
await p.waitForTimeout(500);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/projects-hover.png' });

// Mobile
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const m = await mctx.newPage();
m.on('pageerror', e => issues.push('mobile pageerror: ' + e.message));
for (const [name, path] of [['home-mobile', '/'], ['agenda-mobile', '/agenda'], ['projects-mobile', '/projetos'], ['about-mobile', '/sobre'], ['contact-mobile', '/contato']]) {
  await m.goto('http://localhost:8080' + path, { waitUntil: 'networkidle' });
  await m.waitForTimeout(1200);
  await m.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/${name}-new.png` });
  await m.screenshot({ path: `/Users/rafs/henrique/.dsh-shots/${name}-new-full.png`, fullPage: true });
}

console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
await browser.close();

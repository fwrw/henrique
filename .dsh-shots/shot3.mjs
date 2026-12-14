import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
const browser = await chromium.launch();
const issues = [];
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
p.on('console', m => { if (m.type() === 'error') issues.push('console: ' + m.text()); });
p.on('pageerror', e => issues.push('pageerror: ' + e.message));

await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/home-v2.png' });
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/home-v2-full.png', fullPage: true });

// pick a visible Ranggo card and move the mouse onto it
const boxes = await p.locator('a[aria-label="Ver projeto Ranggo"]').evaluateAll(els =>
  els.map(e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })
);
const box = boxes.find(b => b.x > 250 && b.x + b.w < 850) ?? boxes[0];
console.log('hover box', box);
await p.mouse.move(box.x + box.w / 2, box.y + box.h / 2);
await p.waitForTimeout(1000);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/home-v2-hover.png' });

// mobile
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const m = await mctx.newPage();
m.on('pageerror', e => issues.push('mobile pageerror: ' + e.message));
await m.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await m.waitForTimeout(1500);
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/home-v2-mobile.png' });
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/home-v2-mobile-full.png', fullPage: true });
await m.goto('http://localhost:8080/agenda', { waitUntil: 'networkidle' });
await m.waitForTimeout(800);
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/agenda-v2-mobile.png' });
await m.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/agenda-v2-mobile-full.png', fullPage: true });

console.log('ISSUES:', issues.length ? issues.join('\n') : 'none');
await browser.close();

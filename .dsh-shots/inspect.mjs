import { chromium } from '/Users/rafs/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto('http://localhost:8080/', { waitUntil: 'networkidle' });
await p.waitForTimeout(1000);
const cards = await p.locator('a[aria-label^="Ver projeto"]').evaluateAll(els =>
  els.filter(e => e.offsetParent !== null).slice(0, 8).map(e => {
    const r = e.getBoundingClientRect();
    return { label: e.getAttribute('aria-label'), src: (e.querySelector('img')?.getAttribute('src') || '').split('/').pop(), x: Math.round(r.x), w: Math.round(r.width), op: getComputedStyle(e).opacity };
  })
);
console.log(JSON.stringify(cards, null, 2));

// projects hover with mouse move
await p.goto('http://localhost:8080/projetos', { waitUntil: 'networkidle' });
await p.waitForTimeout(500);
const row = await p.locator('a[href="/projetos/ranggo"]').boundingBox();
if (row) {
  await p.mouse.move(row.x + 200, row.y + row.height / 2);
  await p.waitForTimeout(700);
  await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/projects-hover.png' });
}

// agenda accordion open
await p.goto('http://localhost:8080/agenda', { waitUntil: 'networkidle' });
await p.waitForTimeout(500);
await p.getByText('Já aconteceram').click();
await p.waitForTimeout(700);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/agenda-open.png' });

// about full
await p.goto('http://localhost:8080/sobre', { waitUntil: 'networkidle' });
await p.waitForTimeout(700);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/about-full-v2.png', fullPage: true });

// contact full
await p.goto('http://localhost:8080/contato', { waitUntil: 'networkidle' });
await p.waitForTimeout(700);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/contact-full-v2.png', fullPage: true });

// project page
await p.goto('http://localhost:8080/projetos/capyvara', { waitUntil: 'networkidle' });
await p.waitForTimeout(900);
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/project-v2.png' });
await p.screenshot({ path: '/Users/rafs/henrique/.dsh-shots/project-v2-full.png', fullPage: true });

await browser.close();

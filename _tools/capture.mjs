// Playwright captures + OG image + apple-touch-icon + sanity checks. Run: node site/_tools/capture.mjs
import { chromium } from '../../games/N10-001/node_modules/@playwright/test/index.mjs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { mkdirSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const url = (p) => pathToFileURL(join(ROOT, p)).href;
const OUT = join(ROOT, '_captures');
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const report = [];

async function check(page, name) {
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('requestfailed', (r) => errs.push('failed ' + r.url()));
  page.on('request', (r) => { const u = r.url(); if (!u.startsWith('file:') && !u.startsWith('data:')) errs.push('EXTERNAL ' + u); });
  return errs;
}

// OG + touch icon
{
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto(url('_tools/og.html'));
  await p.waitForLoadState('load');
  await p.screenshot({ path: join(ROOT, 'assets/img/og.png') });
  const q = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await q.setContent(`<body style="margin:0;background:#15171b"><img src="${url('assets/logo/logo-mark.svg')}" style="width:180px;height:180px;display:block;transform:scale(1.0)"></body>`);
  await q.waitForTimeout(200);
  await q.screenshot({ path: join(ROOT, 'apple-touch-icon.png') });
}

for (const lang of ['en', 'ko']) {
  for (const [vp, w, h, mobile] of [['desktop', 1440, 900, false], ['mobile', 390, 844, true]]) {
    for (const scheme of ['light', 'dark']) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, isMobile: mobile, deviceScaleFactor: mobile ? 2 : 1 });
      const page = await ctx.newPage();
      const errs = await check(page, 'x');
      await page.goto(url(`${lang}/index.html`));
      await page.waitForLoadState('load');
      const full = lang === 'en';
      // above the fold
      await page.screenshot({ path: join(OUT, `${lang}_${vp}_${scheme}_fold.png`) });
      // scroll through for reveals, then full page
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += h * 0.6) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(120); }
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(500);
      if (full) await page.screenshot({ path: join(OUT, `${lang}_${vp}_${scheme}_full.png`), fullPage: true });
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      report.push({ lang, vp, scheme, overflowPx: ov, errs });
      await ctx.close();
    }
  }
}
// press + privacy (desktop light/dark en, mobile ko)
for (const [pg, lang, scheme, w, h, mob] of [['press', 'en', 'light', 1440, 900, false], ['press', 'ko', 'dark', 390, 844, true], ['privacy', 'en', 'dark', 1440, 900, false], ['privacy', 'ko', 'light', 390, 844, true]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, isMobile: mob });
  const page = await ctx.newPage();
  const errs = await check(page, 'x');
  await page.goto(url(`${lang}/${pg}/index.html`));
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, `${lang}_${pg}_${mob ? 'mobile' : 'desktop'}_${scheme}_full.png`), fullPage: true });
  const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  report.push({ pg, lang, scheme, overflowPx: ov, errs });
  await ctx.close();
}
console.log(JSON.stringify(report, null, 1));
await browser.close();

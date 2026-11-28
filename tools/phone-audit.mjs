// Phone audit: the gate before any handover. Every page at four real phone sizes.
//
//   node phone-audit.mjs <url | built-folder> [--pages /,/about/] [--max 40] [--out dir]
//
// Fails: sideways scroll; tap targets under 44px (links inside running text are exempt); text under
// 11.5px; sideways swipe rows (people skip them: pin and stack the cards instead); two live 3D canvases
// on screen at once; content hidden under a fixed bar; upscaled images; console errors.
import path from 'node:path';
import fs from 'node:fs';
import { args, launch, openTarget, listPages, outDir, slug, settle, writeReport } from './lib/pw.mjs';
import { contactSheet } from './lib/sheet.mjs';

const PHONES = [[360, 640], [375, 667], [390, 844], [430, 932]];
const a = args();
if (!a._[0]) { console.log('usage: node phone-audit.mjs <url|folder> [--pages ..] [--max N]'); process.exit(1); }
const OUT = outDir('phone-audit', a.out);

function audit() {
  const vw = innerWidth, vh = innerHeight;
  const vis = e => {
    const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05 || r.width <= 1 || r.height <= 1) return false;
    return !/inset\(50%/.test(s.clipPath);
  };
  const desc = e => {
    const cls = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const t = (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 32);
    return `${e.tagName.toLowerCase()}${cls}${t ? ` "${t}"` : ''}`;
  };
  const o = { overflowX: Math.max(0, document.documentElement.scrollWidth - vw), taps: [], tiny: [], sliders: [], upscaled: [] };
  for (const e of document.querySelectorAll('a,button,input,select,textarea,summary,[role="button"],[role="tab"]')) {
    if (!vis(e)) continue;
    if (e.tagName === 'A' && e.closest('p,li p,td,figcaption,blockquote') && !e.matches('.btn,[class*="button"]')) continue;
    const r = e.getBoundingClientRect();
    if (r.height < 43.5 || r.width < 43.5) { if (o.taps.length < 10) o.taps.push(`${Math.round(r.width)}×${Math.round(r.height)} ${desc(e)}`); }
  }
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; const seen = new Set();
  while ((n = tw.nextNode())) {
    const e = n.parentElement; if (!e || seen.has(e) || n.textContent.trim().length < 2) continue; seen.add(e);
    if (e.closest('script,style,svg,noscript') || !vis(e)) continue;
    const fs = parseFloat(getComputedStyle(e).fontSize);
    if (fs < 11.5 && o.tiny.length < 8) o.tiny.push(`${fs}px ${desc(e)}`);
  }
  for (const e of document.querySelectorAll('body *')) {
    const s = getComputedStyle(e);
    if (!/(auto|scroll)/.test(s.overflowX) || e.scrollWidth <= e.clientWidth + 8 || !vis(e)) continue;
    if (e.tagName === 'PRE' || e.closest('pre,table')) continue;
    const kids = [...e.children].filter(vis);
    const track = kids.length === 1 ? [...kids[0].children].filter(vis) : kids;
    if (track.length >= 3) o.sliders.push(`${desc(e)} (${track.length} items, ${Math.round(e.scrollWidth / e.clientWidth * 10) / 10}× wide)`);
  }
  for (const img of document.images) {
    if (!img.complete || !img.naturalWidth || !vis(img) || /\.svg/i.test(img.currentSrc)) continue;
    const r = img.getBoundingClientRect();
    if (r.width >= 120 && img.naturalWidth < r.width * 2 * 0.75 && o.upscaled.length < 6) o.upscaled.push(`${img.currentSrc.split('/').pop().slice(0, 40)} ${img.naturalWidth}px at ${Math.round(r.width)}css×2`);
  }
  return o;
}

// At one scroll position: live canvases on screen, and content covered by fixed bars.
function atStop() {
  const vh = innerHeight;
  const canv = [...document.querySelectorAll('canvas')].filter(c => {
    const r = c.getBoundingClientRect(); const s = getComputedStyle(c);
    return r.width > 120 && r.height > 120 && r.bottom > vh * 0.15 && r.top < vh * 0.85 && s.visibility !== 'hidden' && +s.opacity > 0.1;
  }).length;
  const bars = [...document.querySelectorAll('body *')].filter(e => {
    const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    return s.position === 'fixed' && r.top > vh * 0.6 && r.height > 30 && r.height < vh * 0.3 && r.width > innerWidth * 0.5 && +s.opacity > 0.5 && s.visibility !== 'hidden';
  });
  const covered = [];
  for (const bar of bars) {
    const br = bar.getBoundingClientRect();
    const x = innerWidth / 2, y = br.top + br.height / 2;
    const under = document.elementsFromPoint(x, y).filter(el => !bar.contains(el) && el.matches('a,button,input,select,textarea'));
    if (under.length) covered.push((under[0].innerText || under[0].name || under[0].tagName).trim().slice(0, 30));
  }
  return { canv, covered };
}

const t = await openTarget(a._[0]);
const browser = await launch();
const pages = await listPages(t, { pages: a.pages, max: +(a.max || 40), browser });
const rows = [];
for (const p of pages) {
  const shots = [];
  for (const [W, H] of PHONES) {
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const page = await ctx.newPage(); const errors = [];
    page.on('pageerror', e => errors.push(e.message.slice(0, 160)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
    const row = { page: p, size: `${W}x${H}` };
    try {
      await page.goto(t.base + p, { waitUntil: 'load', timeout: 60000 });
      await settle(page); await page.waitForTimeout(1000);
      const f = path.join(OUT, `${slug(p)}-${W}x${H}.png`);
      await page.screenshot({ path: f }); shots.push(f);
      Object.assign(row, await page.evaluate(audit));
      const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      let maxCanv = 0; const covered = new Set();
      for (let y = 0; y <= total; y += Math.round(H * 0.8)) {
        await page.evaluate(v => scrollTo(0, v), y); await page.waitForTimeout(250);
        const s = await page.evaluate(atStop); maxCanv = Math.max(maxCanv, s.canv);
      }
      // Content under a fixed bar only matters at the very end, where it can never scroll clear.
      await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await page.waitForTimeout(400);
      (await page.evaluate(atStop)).covered.forEach(c => covered.add(c));
      row.canvasesAtOnce = maxCanv; row.coveredByBar = [...covered].slice(0, 5); row.errors = [...new Set(errors)].slice(0, 4);
      row.screens = +(total / H + 1).toFixed(1);
    } catch (e) { row.failed = e.message.slice(0, 160); }
    rows.push(row); await ctx.close(); process.stdout.write('.');
  }
  await contactSheet(browser, shots, path.join(OUT, `_sheet-${slug(p)}.png`), { cols: 4, cellW: 300, title: `${p} first screen on phones`, labels: PHONES.map(s => s.join('×')) });
}
const fails = r => (r.failed ? 1 : 0) + (r.overflowX ? 1 : 0) + (r.taps?.length || 0) + (r.tiny?.length || 0) + (r.sliders?.length || 0) + (r.canvasesAtOnce > 1 ? 1 : 0) + (r.coveredByBar?.length || 0);
let md = `# Phone audit\n\nTarget: ${a._[0]} · ${pages.length} pages × ${PHONES.length} phones\n\n| Page | Phone | Fails | Screens | Detail |\n|---|---|---|---|---|\n`;
for (const r of rows) {
  const d = [];
  if (r.failed) d.push('load failed: ' + r.failed);
  if (r.overflowX) d.push(`sideways scroll +${r.overflowX}px`);
  if (r.sliders?.length) d.push('swipe rows (pin and stack instead): ' + r.sliders.slice(0, 3).join('; '));
  if (r.canvasesAtOnce > 1) d.push(`${r.canvasesAtOnce} live 3D canvases on screen together (one at a time on phones)`);
  if (r.taps?.length) d.push('small tap targets: ' + r.taps.slice(0, 4).join('; '));
  if (r.tiny?.length) d.push('text under 11.5px: ' + r.tiny.slice(0, 3).join('; '));
  if (r.coveredByBar?.length) d.push('stuck under a fixed bar at the page end: ' + r.coveredByBar.join('; '));
  if (r.upscaled?.length) d.push('(warning) upscaled: ' + r.upscaled.slice(0, 2).join('; '));
  if (r.errors?.length) d.push('(warning) errors: ' + r.errors.slice(0, 2).join('; '));
  if (d.length) md += `| ${r.page} | ${r.size} | ${fails(r)} | ${r.screens ?? ''} | ${d.join('<br>').replace(/\|/g, '/')} |\n`;
}
const total = rows.reduce((s, r) => s + fails(r), 0);
md += `\n**${total} fails.** Then scroll-capture every page at 375×667 (walk.mjs --sizes 375x667) and look at each frame, plus the states: menu open, forms filled, success panels. Home should stay under ~16 screens on a phone.\n`;
writeReport(OUT, 'phone-audit', rows, md);
await browser.close(); await t.close();
console.log(`\n${total} fails → ${path.join(OUT, 'phone-audit.md')}`);

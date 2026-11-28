// Size matrix: every page at every screen size people really use (including short laptop windows),
// with layout checks and a contact sheet per page to look at by eye.
//
//   node matrix.mjs <url | built-folder> [--pages /,/about/] [--max 40] [--quick] [--sizes 1440x626,390x664]
//                   [--stops 3] [--gpu real] [--motion full] [--out dir]
//
// Checks per page and size: sideways scroll, elements running off the screen edge, text under 13px
// (under 11.5px is a fail), text boxes overlapping other text, first-screen content under a fixed
// header, H1 missing from the first screen, clipped text, blurry (upscaled) images, console errors.
import path from 'node:path';
import fs from 'node:fs';
import { args, launch, openTarget, listPages, outDir, slug, settle, writeReport } from './lib/pw.mjs';
import { contactSheet } from './lib/sheet.mjs';

export const MATRIX = [
  '1440x626', '1280x620', '1366x640', '1536x730', '1600x700', '1920x600', '1920x950', '1920x1080', '1280x720', '2560x1300',
  '1024x700', '900x640', '768x1000', '430x800', '390x664', '360x600', '320x540',
];
const QUICK = ['1440x626', '1920x1080', '1024x700', '768x1000', '390x664', '360x600'];

const a = args();
if (!a._[0]) { console.log('usage: node matrix.mjs <url|folder> [--pages ..] [--quick] [--sizes WxH,..] [--stops N] [--gpu real] [--motion full]'); process.exit(1); }
const sizes = (a.sizes ? a.sizes.split(',') : a.quick ? QUICK : MATRIX).map(s => s.split('x').map(Number));
const stops = a.stops === undefined ? 2 : +a.stops;
const OUT = outDir('matrix', a.out);

// Runs inside the page. Returns the problems visible at the current scroll position.
function check({ first }) {
  const vw = innerWidth, vh = innerHeight;
  const vis = e => {
    const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity <= 0.05 || r.width <= 1 || r.height <= 1) return false;
    if (/inset\(50%/.test(s.clipPath) || /rect\(0/.test(s.clip)) return false; // screen-reader-only text
    let o = 1; for (let p = e; p && p !== document.documentElement; p = p.parentElement) { // faded or slid away by an ancestor
      const ps = getComputedStyle(p); o *= +ps.opacity; if (o <= 0.05) return false;
      if (/inset\(100%|inset\(50%/.test(ps.clipPath)) return false;
    }
    return true;
  };
  const DISPLAY_INLINE = /^(inline|contents)$/;
  const inFixed = e => { for (let p = e; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).position === 'fixed') return true; return false; };
  const blockOf = e => { while (e && DISPLAY_INLINE.test(getComputedStyle(e).display)) e = e.parentElement; return e; };
  const desc = e => {
    const id = e.id ? '#' + e.id : '';
    const cls = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const t = (e.innerText || e.alt || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${e.tagName.toLowerCase()}${id}${cls}${t ? ` "${t}"` : ''}`;
  };
  const out = { overflowX: Math.max(0, document.documentElement.scrollWidth - vw), offEdge: [], small: [], tiny: [], overlaps: [], underHeader: [], clipped: [], upscaled: [] };

  // Elements running past the screen edge that no ancestor clips.
  for (const el of document.body.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > vh) continue;
    if (r.right <= vw + 1 && r.left >= -1) continue;
    if (!(el.children.length === 0 || el.tagName === 'IMG' || el.tagName === 'svg')) continue;
    if (!vis(el)) continue;
    let p = el.parentElement, clipped = false;
    while (p && p !== document.documentElement) {
      const s = getComputedStyle(p);
      if (s.position === 'fixed' && (s.overflow !== 'visible')) { clipped = true; break; }
      if (/(hidden|clip|auto|scroll)/.test(s.overflowX + s.overflow)) {
        const pr = p.getBoundingClientRect();
        if (pr.right <= vw + 1 && pr.left >= -1) { clipped = true; break; }
      }
      p = p.parentElement;
    }
    if (!clipped && out.offEdge.length < 12) out.offEdge.push(`${desc(el)} ${Math.round(r.left)}..${Math.round(r.right)}`);
  }

  // Text size floor and text blocks overlapping each other.
  const boxes = [];
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set(); let n;
  while ((n = tw.nextNode())) {
    const t = n.textContent.trim(); if (t.length < 2) continue;
    const e = n.parentElement; if (!e || seen.has(e)) continue; seen.add(e);
    if (e.closest('script,style,noscript,svg,[aria-hidden="true"],.sr-only,.visually-hidden')) continue;
    if (!vis(e)) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh || !r.width) continue;
    const fs = parseFloat(getComputedStyle(e).fontSize);
    if (fs < 11.5) out.tiny.length < 8 && out.tiny.push(`${fs.toFixed(1)}px ${desc(e)}`);
    else if (fs < 13) out.small.length < 8 && out.small.push(`${fs.toFixed(1)}px ${desc(e)}`);
    const lead = Math.max(0, (r.height - fs * 1.0) / 2) * 0.8; // ignore line-height leading
    if (inFixed(e)) continue; // header and action bars pass over content while scrolling; the first screen is checked separately
    boxes.push({ e, b: blockOf(e), r: { left: r.left, right: r.right, top: r.top + lead, bottom: r.bottom - lead, width: r.width, height: Math.max(1, r.height - 2 * lead) } });
  }
  for (let i = 0; i < boxes.length && out.overlaps.length < 10; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const A = boxes[i], B = boxes[j];
      if (A.e.contains(B.e) || B.e.contains(A.e) || A.b === B.b) continue; // words inside one text block
      const x = Math.min(A.r.right, B.r.right) - Math.max(A.r.left, B.r.left);
      const y = Math.min(A.r.bottom, B.r.bottom) - Math.max(A.r.top, B.r.top);
      if (x <= 2 || y <= 2) continue;
      const small = Math.min(A.r.width * A.r.height, B.r.width * B.r.height);
      if ((x * y) / small <= 0.15) continue;
      // Is one of them really covered by a solid layer (a sticky card, a header bar)? Then nothing collides.
      const cx = (Math.max(A.r.left, B.r.left) + Math.min(A.r.right, B.r.right)) / 2;
      const cy = (Math.max(A.r.top, B.r.top) + Math.min(A.r.bottom, B.r.bottom)) / 2;
      if (cx < 0 || cy < 0 || cx > vw || cy > vh) continue;
      const stack = document.elementsFromPoint(cx, cy);
      const ia = stack.findIndex(el => A.e.contains(el) || el === A.e), ib = stack.findIndex(el => B.e.contains(el) || el === B.e);
      if (ia === -1 || ib === -1) continue; // one of them is not painted here
      const [top, low] = ia < ib ? [ia, ib] : [ib, ia];
      const solid = stack.slice(top + 1, low).some(el => {
        if (/^(IMG|VIDEO|CANVAS|PICTURE)$/.test(el.tagName)) return true;
        const s = getComputedStyle(el); const m = s.backgroundColor.match(/rgba?\(([^)]+)\)/);
        const alpha = m ? (m[1].split(',')[3] === undefined ? 1 : +m[1].split(',')[3]) : 0;
        return alpha > 0.85 || (s.backgroundImage !== 'none' && !/gradient/.test(s.backgroundImage));
      });
      if (solid) continue;
      out.overlaps.push(`${desc(A.e)} × ${desc(B.e)}`); break;
    }
  }

  // Content under a fixed or sticky header (first screen only).
  const header = [...document.querySelectorAll('header, [class*="header"], nav')].find(h => {
    const s = getComputedStyle(h); const r = h.getBoundingClientRect();
    return (s.position === 'fixed' || s.position === 'sticky') && r.top <= 1 && r.width > vw * 0.6 && r.height < 220 && vis(h);
  });
  if (first && header) {
    const hb = header.getBoundingClientRect().bottom;
    for (const el of document.querySelectorAll('h1, h2, h3, p, li, .eyebrow, [class*="eyebrow"], a.btn, button')) {
      if (header.contains(el) || !vis(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.top < hb - 2 && r.bottom > 0 && r.top >= -2) { out.underHeader.push(desc(el)); if (out.underHeader.length > 3) break; }
    }
  }
  if (first) {
    const h1 = [...document.querySelectorAll('h1')].find(vis);
    out.h1 = h1 ? (h1.getBoundingClientRect().top < vh ? 'first screen' : 'below the fold') : 'missing or hidden';
  }

  // Text cut by its own box.
  for (const el of document.querySelectorAll('h1,h2,h3,h4,p,a,button,li,label,span')) {
    if (!vis(el) || el.querySelector('img,video,canvas,svg,picture')) continue;
    if (![...el.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) continue; // only boxes that hold text themselves
    const s = getComputedStyle(el);
    if (!/(hidden|clip)/.test(s.overflow + s.overflowX)) continue;
    if (el.scrollWidth > el.clientWidth + 2 && s.textOverflow !== 'ellipsis') { out.clipped.push(desc(el)); if (out.clipped.length > 5) break; }
  }

  // Images shown larger than their pixels allow.
  const dpr = Math.min(devicePixelRatio, 2);
  for (const img of document.images) {
    if (!img.complete || !img.naturalWidth || !vis(img)) continue;
    const r = img.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh || r.width < 160) continue;
    if (/\.svg($|\?)/i.test(img.currentSrc)) continue;
    if (img.naturalWidth < r.width * dpr * 0.9) out.upscaled.length < 6 && out.upscaled.push(`${(img.currentSrc || '').split('/').pop().slice(0, 50)} ${img.naturalWidth}px shown at ${Math.round(r.width)}×${dpr}`);
  }
  return out;
}

const t = await openTarget(a._[0]);
const browser = await launch({ gpu: a.gpu === 'real' ? 'real' : 'soft' });
const pages = await listPages(t, { pages: a.pages, max: +(a.max || 40), browser });
console.log(`${pages.length} pages × ${sizes.length} sizes → ${OUT}`);
const report = [];

for (const p of pages) {
  const shots = [], labels = [];
  const dir = path.join(OUT, slug(p)); fs.mkdirSync(dir, { recursive: true });
  for (const [W, H] of sizes) {
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: W < 700, hasTouch: W < 1024 });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message.slice(0, 160)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
    const url = t.base + p + (a.motion ? (p.includes('?') ? '&' : '?') + 'motion=' + a.motion : '');
    const row = { page: p, size: `${W}x${H}` };
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 60000 });
      await settle(page);
      await page.waitForTimeout(1200);
      // Let entrance screens and heading reveals finish before judging the first screen.
      await page.waitForFunction(() => [...document.querySelectorAll('h1')].some(h => {
        const r = h.getBoundingClientRect(); let o = 1;
        for (let p = h; p && p !== document.documentElement; p = p.parentElement) o *= +getComputedStyle(p).opacity;
        return o > 0.9 && r.height > 0;
      }), null, { timeout: 6000 }).catch(() => {});
      await page.waitForTimeout(400);
      const first = await page.evaluate(check, { first: true });
      const f = path.join(dir, `${W}x${H}.png`);
      await page.screenshot({ path: f });
      shots.push(f); labels.push(`${W}×${H}`);
      const later = [];
      const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      // Check every screen of the page; keep screenshots only at the chosen stops.
      const shotAt = new Set(Array.from({ length: stops }, (_, i) => Math.round((total * (i + 1)) / (stops + 1))));
      const ys = [...new Set([...Array.from({ length: Math.ceil(total / (H * 0.85)) }, (_, i) => Math.round((i + 1) * H * 0.85)).filter(y => y < total), total, ...shotAt])].sort((x, y) => x - y);
      let s = 0;
      for (const y of ys) {
        await page.evaluate(v => scrollTo(0, v), y);
        await page.waitForTimeout(shotAt.has(y) ? 900 : 350);
        later.push(await page.evaluate(check, { first: false }));
        if (shotAt.has(y)) await page.screenshot({ path: path.join(dir, `${W}x${H}-s${++s}.png`) });
      }
      const merge = k => [...new Set([first, ...later].flatMap(x => x[k]))];
      Object.assign(row, {
        overflowX: Math.max(first.overflowX, ...later.map(x => x.overflowX)), h1: first.h1, underHeader: first.underHeader,
        offEdge: merge('offEdge'), tiny: merge('tiny'), small: merge('small'), overlaps: merge('overlaps'), clipped: merge('clipped'), upscaled: merge('upscaled'),
        errors: [...new Set(errors)].slice(0, 5),
      });
    } catch (e) { row.failed = e.message.slice(0, 200); }
    report.push(row);
    await ctx.close();
    process.stdout.write('.');
  }
  await contactSheet(browser, shots, path.join(OUT, `_sheet-${slug(p)}.png`), { cols: 4, cellW: 380, title: `${p} — first screen at every size`, labels });
}

const fails = r => (r.failed ? 1 : 0) + (r.overflowX > 0 ? 1 : 0) + r.offEdge?.length + r.tiny?.length + r.overlaps?.length + r.underHeader?.length + r.clipped?.length + (r.h1 && r.h1 !== 'first screen' ? 1 : 0);
const warns = r => (r.small?.length || 0) + (r.upscaled?.length || 0) + (r.errors?.length || 0);
let md = `# Size matrix\n\nTarget: ${a._[0]}\nPages: ${pages.length} · sizes: ${sizes.map(s => s.join('×')).join(', ')}\n\n`;
md += `Fails = sideways scroll, off-edge, text under 11.5px, overlapping text, under the header, clipped text, H1 not on the first screen.\nWarnings = text 11.5–13px, upscaled images, console errors.\n\n`;
md += '| Page | Size | Fails | Warnings | Detail |\n|---|---|---|---|---|\n';
for (const r of report) {
  const F = fails(r), W = warns(r);
  if (!F && !W) continue;
  const d = [];
  if (r.failed) d.push('load failed: ' + r.failed);
  if (r.overflowX) d.push(`sideways scroll +${r.overflowX}px`);
  if (r.h1 && r.h1 !== 'first screen') d.push('H1 ' + r.h1);
  for (const k of ['underHeader', 'offEdge', 'overlaps', 'tiny', 'clipped', 'small', 'upscaled', 'errors']) if (r[k]?.length) d.push(`${k}: ${r[k].slice(0, 3).join('; ')}`);
  md += `| ${r.page} | ${r.size} | ${F} | ${W} | ${d.join('<br>').replace(/\|/g, '/')} |\n`;
}
const totalF = report.reduce((s, r) => s + fails(r), 0), totalW = report.reduce((s, r) => s + warns(r), 0);
md += `\n**Total: ${totalF} fails, ${totalW} warnings.** Contact sheets: \`_sheet-*.png\`. Passing checks are not enough: look at every sheet by eye.\n`;
writeReport(OUT, 'matrix', report, md);
await browser.close(); await t.close();
console.log(`\n${totalF} fails, ${totalW} warnings → ${path.join(OUT, 'matrix.md')}`);

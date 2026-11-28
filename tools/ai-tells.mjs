// Human-made check: finds the signs that make a site look template-built or machine-made, in the
// design (V), the copy (C) and the code (K). Every finding names its catalogue ID, so the fix can be
// looked up in skills/human-made/references/tells-catalogue.md.
//
//   node ai-tells.mjs <url | built-folder> [--pages /,/about/] [--max 25] [--width 1440] [--out dir]
//
// Score: 100 = nothing found. Ship at 90+, with every remaining finding explained by the brand.
import path from 'node:path';
import { args, launch, openTarget, listPages, outDir, settle, writeReport } from './lib/pw.mjs';
import { copyProfile, PLACEHOLDER, STAT_CLAIM } from './lib/tells.mjs';

const a = args();
if (!a._[0]) { console.log('usage: node ai-tells.mjs <url|folder> [--pages ..] [--max N] [--width 1440]'); process.exit(1); }
const OUT = outDir('ai-tells', a.out);
const W = +(a.width || 1440);

function scan() {
  const vis = e => {
    const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05 && r.width > 1 && r.height > 1;
  };
  const desc = e => {
    const cls = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const t = (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 36);
    return `${e.tagName.toLowerCase()}${cls}${t ? ` "${t}"` : ''}`;
  };
  const rgb = str => (str.match(/rgba?\([^)]+\)/g) || []).map(c => c.match(/[\d.]+/g).map(Number));
  const hsl = ([r, g, b]) => {
    r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx === mn) return [0, 0, l]; const d = mx - mn; const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    const h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  };
  const hex = ([r, g, b]) => '#' + [r, g, b].map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
  // Tailwind's default palette: the colours generated sites fall back to.
  const TW = new Set(['#6366f1', '#4f46e5', '#4338ca', '#818cf8', '#8b5cf6', '#7c3aed', '#a78bfa', '#a855f7', '#9333ea', '#c084fc',
    '#3b82f6', '#2563eb', '#60a5fa', '#0ea5e9', '#06b6d4', '#14b8a6', '#10b981', '#22c55e', '#ec4899', '#d946ef', '#f43f5e',
    '#0f172a', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#f1f5f9', '#f8fafc', '#111827', '#1f2937', '#374151',
    '#6b7280', '#9ca3af', '#d1d5db', '#e5e7eb', '#f3f4f6', '#f9fafb', '#18181b', '#27272a', '#09090b', '#fafafa']);
  const TW_SHADOW = /0px 10px 15px -3px|0px 20px 25px -5px|0px 25px 50px -12px|0px 4px 6px -1px/;
  const DEFAULT_SANS = /^(inter|roboto|poppins|montserrat|open sans|lato|geist|plus jakarta sans|dm sans|manrope|outfit|space grotesk|system-ui|-apple-system|segoe ui|arial|helvetica|helvetica neue|sans-serif)$/i;
  const TREND_SERIF = /^(instrument serif|playfair display|fraunces|dm serif display|cormorant( garamond)?|editorial new|pp editorial new)$/i;

  const f = {};
  const add = (id, ev) => { f[id] = f[id] || []; if (f[id].length < 6 && !f[id].includes(ev)) f[id].push(ev); f[id].n = (f[id].n || 0) + 1; };
  const all = [...document.body.querySelectorAll('*')].filter(vis);

  // V1/V2 type: which families carry the text.
  const fam = {}; let italicSerifInHeads = 0;
  for (const e of all) {
    const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (!own) continue;
    const s = getComputedStyle(e); const name = s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    fam[name] = (fam[name] || 0) + own.length;
    if (TREND_SERIF.test(name) && s.fontStyle === 'italic' && e.closest('h1,h2,h3')) italicSerifInHeads++;
  }
  const fams = Object.entries(fam).sort((x, y) => y[1] - x[1]);
  const total = fams.reduce((s, [, n]) => s + n, 0) || 1;
  const nonDefault = fams.filter(([n, c]) => !DEFAULT_SANS.test(n) && c / total > 0.02);
  if (fams.length && !nonDefault.length) add('V1', `all text set in ${fams.slice(0, 2).map(([n]) => n).join(' / ')}`);
  if (italicSerifInHeads) add('V2', `${italicSerifInHeads} italic ${fams.find(([n]) => TREND_SERIF.test(n))?.[0] || 'display serif'} accent word(s) in headings`);

  for (const e of all) {
    const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    // V3 purple/indigo gradients, V4 gradient text
    if (/gradient/.test(s.backgroundImage)) {
      const cols = rgb(s.backgroundImage).map(hsl);
      if (cols.some(([h, sat, l]) => h >= 235 && h <= 300 && sat > 0.35 && l > 0.2 && l < 0.85)) add('V3', desc(e));
      if (/text/.test(s.webkitBackgroundClip + s.backgroundClip)) add('V4', desc(e));
    }
    // V5 framework default colours
    for (const c of [s.color, s.backgroundColor, s.borderTopColor]) {
      const v = rgb(c)[0]; if (!v || (v[3] !== undefined && v[3] < 0.3)) continue;
      if (TW.has(hex(v))) { add('V5', hex(v)); break; }
    }
    // V6 frosted glass cards (not the header bar)
    if (/blur/.test(s.backdropFilter || s.webkitBackdropFilter || '') && s.position !== 'fixed' && s.position !== 'sticky' && r.width < innerWidth * 0.9) add('V6', desc(e));
    // V7 glow blobs
    const blur = (s.filter.match(/blur\(([\d.]+)px\)/) || [])[1];
    if (blur && +blur >= 40 && r.width > 120) add('V7', `${desc(e)} blur ${blur}px`);
    // V13 radius, V14 shadows
    if (TW_SHADOW.test(s.boxShadow)) add('V14', desc(e));
  }

  // V8 emoji used as icons or decoration
  // Colour emoji only (not typographic arrows, hearts or ©), in places where they act as icons.
  const EMOJI = /\p{Emoji_Presentation}|\p{Extended_Pictographic}️/u;
  for (const e of document.querySelectorAll('h1,h2,h3,h4,h5,button,nav a,.btn,[class*="badge"],[class*="pill"],[class*="chip"],[class*="eyebrow"],li')) {
    if (!vis(e)) continue;
    const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (!EMOJI.test(own)) continue;
    if (e.tagName === 'LI' && !EMOJI.test(own.slice(0, 3))) continue; // only emoji used as list bullets
    add('V8', desc(e));
  }

  // V9 the icon + title + one-line card grid
  for (const p of document.querySelectorAll('section, div, ul')) {
    const kids = [...p.children].filter(vis);
    if (![3, 4, 6, 8].includes(kids.length)) continue;
    const sig = k => [...k.children].map(c => c.tagName).join(',');
    if (new Set(kids.map(sig)).size !== 1) continue;
    const iconCard = kids.every(k => {
      const ic = k.querySelector('svg, img, i, [class*="icon"]'); const h = k.querySelector('h3,h4,h5,strong'); const t = k.querySelector('p');
      if (!ic || !h || !t) return false; const r = ic.getBoundingClientRect(); return r.width <= 72 && r.height <= 72;
    });
    if (iconCard) add('V9', `${kids.length} × ${desc(kids[0])}`);
  }

  // V10 pill badge right above the headline, V11 centred hero stack
  const h1 = [...document.querySelectorAll('h1')].find(vis);
  if (h1) {
    const hr = h1.getBoundingClientRect();
    for (const e of all) {
      const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
      if (r.bottom <= hr.top && hr.top - r.bottom < 60 && r.height < 44 && r.width < 420 && (e.innerText || '').trim().length > 3
        && parseFloat(s.borderTopLeftRadius) >= r.height / 2 - 1 && (s.borderTopWidth !== '0px' || s.backgroundColor !== 'rgba(0, 0, 0, 0)')) { add('V10', desc(e)); break; }
    }
    if (getComputedStyle(h1).textAlign === 'center' && hr.top < innerHeight) {
      const ctas = [...document.querySelectorAll('a,button')].filter(b => { const r = b.getBoundingClientRect(); return vis(b) && r.top > hr.bottom && r.top < hr.bottom + 260; });
      if (ctas.length >= 2) add('V11', 'centred H1 with a centred pair of buttons under it');
    }
  }

  // V12 stock icon sets
  const lib = [['lucide', '[class*="lucide"]'], ['feather', '[class*="feather"]'], ['font awesome', '[class*="fa-"], .fa'], ['material icons', '.material-icons, .material-symbols-outlined'], ['heroicons', 'svg[data-slot="icon"]']];
  for (const [name, sel] of lib) { const n = document.querySelectorAll(sel).length; if (n >= 3) add('V12', `${n} ${name} icons`); }

  // V13 one radius on everything
  const radii = {}; let rc = 0;
  for (const e of all) { const v = getComputedStyle(e).borderTopLeftRadius; if (v !== '0px' && !v.includes('%') && parseFloat(v) < 100) { radii[v] = (radii[v] || 0) + 1; rc++; } }
  const topR = Object.entries(radii).sort((x, y) => y[1] - x[1])[0];
  if (topR && rc >= 12 && topR[1] / rc > 0.7 && ['12px', '16px', '24px'].includes(topR[0])) add('V13', `${Math.round(topR[1] / rc * 100)}% of rounded boxes use ${topR[0]}`);

  // K1–K4 code leftovers
  const gen = document.querySelector('meta[name="generator"]');
  if (gen && !/^(astro|hugo|eleventy|jekyll|wordpress|next\.js|gatsby|docusaurus|vitepress)/i.test(gen.content)) add('K1', gen.content);
  const tw = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_COMMENT); let c;
  while ((c = tw.nextNode())) if (/\b(generated|ai[- ]generated|claude|chatgpt|gpt-?\d|copilot|cursor|v0\.dev|lovable|bolt\.new|placeholder|todo)\b/i.test(c.textContent)) add('K2', c.textContent.trim().slice(0, 60));
  if (/^(vite \+ react|react app|create next app|astro|my app|document|untitled)$/i.test(document.title.trim())) add('K3', `title "${document.title}"`);
  const icon = document.querySelector('link[rel~="icon"]');
  if (icon && /(vite\.svg|next\.svg|react\.svg|astro\.svg|favicon\.ico$)/.test(icon.getAttribute('href') || '') && /(vite|next|react|astro)\.svg/.test(icon.getAttribute('href'))) add('K3', `starter favicon ${icon.getAttribute('href')}`);
  const classes = new Set(); document.querySelectorAll('[class]').forEach(e => typeof e.className === 'string' && e.className.split(/\s+/).forEach(k => classes.add(k)));
  const trendy = [...classes].filter(k => /^(glass|glassmorphism|glow|neon|gradient-text|text-gradient|bento|aurora|shimmer|sparkle)(-|$)/i.test(k));
  if (trendy.length) add('K4', trendy.slice(0, 6).join(' '));

  const main = document.querySelector('main') || document.body;
  const clone = main.cloneNode(true);
  clone.querySelectorAll('script,style,noscript,svg,[aria-hidden="true"]').forEach(n => n.remove());
  return { findings: Object.fromEntries(Object.entries(f).map(([k, v]) => [k, { n: v.n, examples: [...v] }])), text: clone.innerText || clone.textContent || '', title: document.title };
}

const WEIGHT = { V1: 6, V2: 4, V3: 10, V4: 8, V5: 6, V6: 6, V7: 6, V8: 8, V9: 8, V10: 6, V11: 3, V12: 5, V13: 3, V14: 3, K1: 6, K2: 6, K3: 8, K4: 3, C1: 12, C2: 6, C3: 6, C4: 6, C5: 6, C6: 10, C7: 3, C8: 4 };
const NAMES = {
  V1: 'Only a default sans (no type voice)', V2: 'Trend italic serif accent word', V3: 'Purple/indigo gradient', V4: 'Gradient text',
  V5: 'Framework default colours', V6: 'Frosted-glass cards', V7: 'Blurred glow blobs', V8: 'Emoji as icons/decoration',
  V9: 'Icon + title + line card grid', V10: 'Pill badge over the headline', V11: 'Centred hero stack', V12: 'Stock icon set',
  V13: 'One radius on everything', V14: 'Framework default shadows',
  C1: 'Machine words', C2: 'Em dashes', C3: '"Not just X, but Y" contrasts', C4: 'Template openers', C5: 'Unsourced round-number stats',
  C6: 'Placeholder people or brands', C7: 'Exclamation marks', C8: 'Even sentence rhythm',
  K1: 'Builder generator tag', K2: 'Tell-tale HTML comments', K3: 'Starter-template leftovers', K4: 'Trend class names',
};

const t = await openTarget(a._[0]);
const browser = await launch();
const pages = await listPages(t, { pages: a.pages, max: +(a.max || 25), browser });
const rows = [];
const site = {};
for (const p of pages) {
  const page = await browser.newPage({ viewport: { width: W, height: 900 } });
  try {
    await page.goto(t.base + p, { waitUntil: 'load', timeout: 60000 });
    await settle(page);
    await page.waitForTimeout(1500);
    const { findings, text } = await page.evaluate(scan);
    const cp = copyProfile(text);
    const F = { ...findings };
    const put = (id, n, ex) => { if (n) F[id] = { n, examples: ex }; };
    put('C1', Object.values(cp.machineWords).reduce((x, y) => x + y, 0), Object.keys(cp.machineWords).slice(0, 8));
    put('C2', cp.emDashes, [`${cp.emDashes} em dashes`]);
    const xny = [...new Set((text.match(/[^.,;]{0,30},\s+not\s+(a|an|the|to|just|only)?\s*\w+/gi) || []).map(s => s.trim()))];
    put('C3', Object.values(cp.contrasts).reduce((x, y) => x + y, 0) + cp.xNotY, [...Object.keys(cp.contrasts), ...xny].slice(0, 4));
    put('C4', Object.values(cp.openers).reduce((x, y) => x + y, 0), Object.keys(cp.openers).slice(0, 4));
    const stats = [...new Set((text.match(STAT_CLAIM) || []).map(s => s.trim()))];
    put('C5', stats.length, stats.slice(0, 5));
    const ph = [...new Set((text.match(PLACEHOLDER) || []).map(s => s.toLowerCase()))];
    put('C6', ph.length, ph.slice(0, 5));
    put('C7', cp.exclaims > 2 ? cp.exclaims : 0, [`${cp.exclaims} exclamation marks`]);
    if (cp.sentences >= 12 && cp.sdLen < 4.5) put('C8', 1, [`sentence length ${cp.meanLen}±${cp.sdLen} words`]);
    let score = 100;
    for (const [id, v] of Object.entries(F)) {
      const w = WEIGHT[id] || 3;
      const scale = id === 'C1' ? Math.min(1, cp.per1000 / 8 + 0.25) : id === 'C2' ? Math.min(1, v.n / 6) : Math.min(1, 0.6 + v.n * 0.1);
      score -= w * scale;
      site[id] = (site[id] || 0) + v.n;
    }
    rows.push({ page: p, score: Math.max(0, Math.round(score)), words: cp.words, tellsPer1000: cp.per1000, findings: F });
  } catch (e) { rows.push({ page: p, failed: e.message.slice(0, 160) }); }
  await page.close();
  process.stdout.write('.');
}

const ok = rows.filter(r => !r.failed);
const avg = ok.length ? Math.round(ok.reduce((s, r) => s + r.score, 0) / ok.length) : 0;
let md = `# Human-made check\n\nTarget: ${a._[0]} · ${ok.length} pages · **site score ${avg}/100** (ship at 90+, every remaining finding explained by the brand)\n\n`;
md += `IDs link to \`skills/human-made/references/tells-catalogue.md\`, which says why each one reads as machine-made and what to do instead.\n\n`;
md += '## Across the site\n\n| ID | Tell | Count |\n|---|---|---|\n';
for (const [id, n] of Object.entries(site).sort((x, y) => (WEIGHT[y[0]] || 0) * Math.min(y[1], 5) - (WEIGHT[x[0]] || 0) * Math.min(x[1], 5))) md += `| ${id} | ${NAMES[id]} | ${n} |\n`;
md += '\n## Per page\n\n';
for (const r of rows.sort((x, y) => (x.score ?? -1) - (y.score ?? -1))) {
  if (r.failed) { md += `### ${r.page}: load failed\n${r.failed}\n\n`; continue; }
  md += `### ${r.page}: ${r.score}/100 · ${r.words} words · ${r.tellsPer1000} copy tells per 1000 words\n`;
  for (const [id, v] of Object.entries(r.findings)) md += `- **${id} ${NAMES[id]}** (${v.n}): ${v.examples.map(x => String(x).replace(/\|/g, '/')).join('; ')}\n`;
  if (!Object.keys(r.findings).length) md += '- nothing found\n';
  md += '\n';
}
writeReport(OUT, 'ai-tells', { score: avg, site, pages: rows }, md);
await browser.close(); await t.close();
console.log(`\nsite score ${avg}/100 → ${path.join(OUT, 'ai-tells.md')}`);

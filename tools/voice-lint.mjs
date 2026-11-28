// Copy check: counts the patterns that make writing read as machine-made, per page or per file.
// Works on a built site folder (reads the visible text of <main>), Markdown/MDX, or plain text.
// Fast, no browser. Run it on copy drafts before they go into the site, and on every build.
//
//   node voice-lint.mjs <folder | file> [--filter regex] [-v] [--max-per1000 4] [--out report.md]
//
// Exit code 1 when any page goes over --max-per1000 (default 4 tells per 1000 words), so it can gate a build.
import fs from 'node:fs';
import path from 'node:path';
import { copyProfile } from './lib/tells.mjs';
import { args } from './lib/pw.mjs';

const a = args();
const verbose = a.v || process.argv.includes('-v');
const target = a._[0];
if (!target) { console.log('usage: node voice-lint.mjs <folder|file> [--filter re] [-v] [--max-per1000 4]'); process.exit(1); }
const LIMIT = +(a['max-per1000'] || 4);

const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&rsquo;/g, '’').replace(/&mdash;/g, '—');

function textOf(file) {
  const raw = fs.readFileSync(file, 'utf8');
  if (/\.html?$/i.test(file)) {
    const m = raw.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    let b = m ? m[1] : raw;
    b = b.replace(/<(script|style|svg|noscript|template)[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/[a-z0-9]+>/gi, ' ');
    b = b.replace(/<\/(p|h[1-6]|li|div|section|blockquote|figcaption|td|th|dd|dt)>/gi, '. ').replace(/<br\s*\/?>/gi, ' ');
    return decode(b.replace(/<[^>]+>/g, ' ')).replace(/\s*\.\s*\.(\s*\.)*/g, '. ').replace(/\s+/g, ' ').trim();
  }
  // Markdown / MDX / text: drop frontmatter, code, links' URLs, HTML tags and import lines.
  return raw.replace(/^---[\s\S]*?\n---\n/, '').replace(/```[\s\S]*?```/g, ' ').replace(/^import .*$/gm, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, ' ')
    .replace(/^#+\s*(.*)$/gm, '$1.').replace(/[*_`>]/g, '').replace(/\s+/g, ' ').trim();
}

function files(p) {
  const st = fs.statSync(p);
  if (st.isFile()) return [p];
  const out = [];
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    if (/^(node_modules|\.git|_astro|assets|\.vercel)$/.test(e.name)) continue;
    const f = path.join(p, e.name);
    if (e.isDirectory()) out.push(...files(f));
    else if (/\.(html?|mdx?|txt)$/i.test(e.name) && !/^(404|google[\w]*)\.html$/i.test(e.name)) out.push(f);
  }
  return out;
}

const root = fs.statSync(target).isDirectory() ? target : path.dirname(target);
const rows = [];
for (const f of files(target)) {
  const rel = '/' + path.relative(root, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '');
  if (a.filter && !new RegExp(a.filter).test(rel)) continue;
  const t = textOf(f); if (t.split(/\s+/).length < 30) continue;
  rows.push({ page: rel, ...copyProfile(t) });
}
rows.sort((x, y) => y.per1000 - x.per1000);

let md = `# Voice check\n\nTarget: ${target} · ${rows.length} pages · limit ${LIMIT} tells per 1000 words\n\n`;
md += '| Tells | Words | Per 1000 | Em dashes | X, not Y | Sentence length | Page |\n|---|---|---|---|---|---|---|\n';
for (const r of rows) {
  md += `| ${r.tells} | ${r.words} | ${r.per1000 > LIMIT ? '**' + r.per1000 + '**' : r.per1000} | ${r.emDashes} | ${r.xNotY} | ${r.meanLen} ± ${r.sdLen} | ${r.page} |\n`;
  if (verbose && r.tells) {
    const all = { ...r.machineWords, ...r.openers, ...r.contrasts };
    md += `|  |  |  |  |  |  | ${Object.entries(all).map(([k, v]) => `${k} ×${v}`).join(', ').replace(/\|/g, '/')} |\n`;
  }
}
const over = rows.filter(r => r.per1000 > LIMIT);
const total = rows.reduce((s, r) => s + r.tells, 0);
md += `\nTotal tells: ${total}. Pages over the limit: ${over.length}.\n`;
md += `\nSentence length ± spread: a spread under ~5 words across a long page reads machine-even. Mix short and long sentences.\n`;
if (a.out) fs.writeFileSync(a.out, md);
console.log(md);
process.exit(over.length ? 1 : 0);

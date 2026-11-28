// Shared helpers for the studio QA tools: find Playwright and a Chromium build, open a target
// (a URL or a built folder), list its pages, and write reports.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { serveDir } from './serve.mjs';

// Playwright is not bundled. Looked up in this order: $WS_PLAYWRIGHT, the current project,
// the studio folder, then a global install.
const CANDIDATES = [
  process.env.WS_PLAYWRIGHT,
  path.join(process.cwd(), 'node_modules', 'playwright'),
  path.join(process.cwd(), 'node_modules', '@playwright', 'test'),
  path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', '..', 'node_modules', 'playwright'),
].filter(Boolean);

export function loadPlaywright() {
  const req = createRequire(import.meta.url);
  for (const c of CANDIDATES) {
    try { if (fs.existsSync(c)) return req(c); } catch { /* try next */ }
  }
  try { return req('playwright'); } catch { /* fall through */ }
  console.error('Playwright not found. Run `npm i -D playwright` in the project, or set WS_PLAYWRIGHT to its folder.');
  process.exit(2);
}

// Newest Chromium in the Playwright cache, used when the bundled one doesn't match.
function cachedChromium() {
  const base = process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'ms-playwright')
    : path.join(process.env.HOME || '', '.cache', 'ms-playwright');
  if (!fs.existsSync(base)) return undefined;
  const dirs = fs.readdirSync(base).filter(d => /^chromium-\d+$/.test(d)).sort((a, b) => +b.split('-')[1] - +a.split('-')[1]);
  for (const d of dirs) {
    for (const rel of ['chrome-win64/chrome.exe', 'chrome-win/chrome.exe', 'chrome-linux/chrome', 'chrome-linux64/chrome',
      'chrome-mac/Chromium.app/Contents/MacOS/Chromium']) {
      const p = path.join(base, d, rel);
      if (fs.existsSync(p)) return p;
    }
  }
  return undefined;
}

// gpu: 'real' uses the machine's graphics chip (d3d11 on Windows); 'soft' uses SwiftShader.
// headed: a real window placed off screen, so it never catches the user's own mouse wheel.
export async function launch({ gpu = 'soft', headed = false, width = 1440, height = 900, extraArgs = [] } = {}) {
  const { chromium } = loadPlaywright();
  const args = ['--ignore-gpu-blocklist', '--enable-webgl', ...extraArgs];
  if (gpu === 'real') args.push(process.platform === 'win32' ? '--use-angle=d3d11' : '--use-angle=default', '--enable-gpu');
  else args.push('--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader');
  if (headed) args.push('--window-position=-3200,0', `--window-size=${width + 16},${height + 140}`);
  const opts = { headless: !headed, args };
  try { return await chromium.launch(opts); }
  catch (e) {
    const exe = cachedChromium();
    if (!exe) throw e;
    return chromium.launch({ ...opts, executablePath: exe });
  }
}

// A target is a URL, or a built folder (dist/, public/) that gets served on a local port.
export async function openTarget(target) {
  if (/^https?:\/\//i.test(target)) return { base: target.replace(/\/$/, ''), dir: null, close: async () => {} };
  const dir = path.resolve(target);
  if (!fs.existsSync(dir)) { console.error('Not a URL or folder: ' + target); process.exit(2); }
  const srv = await serveDir(dir);
  return { base: srv.url, dir, close: srv.close };
}

// Pages to check: --pages wins; else the sitemap in a built folder; else a crawl from the home page.
export async function listPages(t, { pages, max = 40, browser } = {}) {
  if (pages) return pages.split(',').map(s => s.trim()).filter(Boolean);
  if (t.dir) {
    const maps = fs.readdirSync(t.dir).filter(f => /^sitemap.*\.xml$/i.test(f));
    const locs = new Set();
    for (const m of maps) {
      const xml = fs.readFileSync(path.join(t.dir, m), 'utf8');
      for (const [, loc] of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
        if (/sitemap.*\.xml$/i.test(loc)) continue;
        try { locs.add(new URL(loc).pathname); } catch { /* skip */ }
      }
    }
    if (locs.size) return [...locs].slice(0, max);
  }
  return crawl(t.base, max, browser);
}

async function crawl(base, max, browser) {
  const own = !browser; const b = browser || await launch();
  const page = await b.newPage();
  const seen = new Set(['/']); const queue = ['/'];
  while (queue.length && seen.size < max) {
    const p = queue.shift();
    try {
      await page.goto(base + p, { waitUntil: 'domcontentloaded', timeout: 30000 });
      const links = await page.$$eval('a[href]', (as, origin) => as.map(a => a.href).filter(h => h.startsWith(origin)).map(h => new URL(h).pathname), new URL(base).origin);
      for (const l of links) {
        if (seen.size >= max) break;
        if (/\.(pdf|jpe?g|png|webp|avif|svg|zip|mp4|xml|txt)$/i.test(l) || seen.has(l)) continue;
        seen.add(l); queue.push(l);
      }
    } catch { /* unreachable page: skip */ }
  }
  await page.close(); if (own) await b.close();
  return [...seen];
}

export function args(argv = process.argv.slice(2)) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const [k, v] = a.slice(2).split('=');
      if (v !== undefined) out[k] = v;
      else if (argv[i + 1] && !argv[i + 1].startsWith('--')) out[k] = argv[++i];
      else out[k] = true;
    } else out._.push(a);
  }
  return out;
}

export function outDir(tool, given) {
  const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
  const dir = path.resolve(given || path.join(process.cwd(), 'qa', `${tool}-${stamp}`));
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export const slug = p => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/[^\w.-]+/g, '_')) || 'home';

// Let fonts settle and lazy content load: wait for webfonts, then walk the page once.
export async function settle(page, { walk = true } = {}) {
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  if (walk) {
    await page.evaluate(async () => {
      const h = document.documentElement.scrollHeight;
      for (let y = 0; y < h; y += innerHeight * 0.6) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
      scrollTo(0, 0);
    }).catch(() => {});
  }
  await page.waitForTimeout(700);
}

export function writeReport(dir, name, data, md) {
  fs.writeFileSync(path.join(dir, name + '.json'), JSON.stringify(data, null, 1));
  if (md) fs.writeFileSync(path.join(dir, name + '.md'), md);
}

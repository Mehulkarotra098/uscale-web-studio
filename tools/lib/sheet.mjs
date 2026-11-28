// Contact sheets: lay screenshots out on one image so a whole run can be checked by eye at once.
// Built with the browser itself, so no image library is needed.
import fs from 'node:fs';
import path from 'node:path';

export async function contactSheet(browser, files, out, { cols = 4, cellW = 420, title = '', labels } = {}) {
  if (!files.length) return null;
  const cells = files.map((f, i) => {
    const data = fs.readFileSync(f).toString('base64');
    const label = (labels && labels[i]) || path.basename(f, path.extname(f));
    return `<figure><img src="data:image/png;base64,${data}"><figcaption>${label.replace(/</g, '&lt;')}</figcaption></figure>`;
  }).join('');
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:24px;background:#1d1d1b;color:#eee;font:14px/1.3 system-ui,sans-serif}
    h1{font-size:16px;font-weight:600;margin:0 0 16px}
    .g{display:grid;grid-template-columns:repeat(${cols},${cellW}px);gap:16px;align-items:start}
    figure{margin:0}img{display:block;width:100%;height:auto;outline:1px solid #444}
    figcaption{padding:6px 0 0;color:#bbb;font-size:13px}</style>
    <h1>${title.replace(/</g, '&lt;')}</h1><div class="g">${cells}</div>`;
  const page = await browser.newPage({ viewport: { width: cols * (cellW + 16) + 48, height: 800 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: out, fullPage: true });
  await page.close();
  return out;
}

// Run directly: node sheet.mjs <folder-of-png> [out.png] [cols]
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('/sheet.mjs')) {
  const { launch } = await import('./pw.mjs');
  const [dir, out = path.join(dir, '_sheet.png'), cols = '4'] = process.argv.slice(2);
  const files = fs.readdirSync(dir).filter(f => /\.png$/i.test(f) && !f.startsWith('_')).sort().map(f => path.join(dir, f));
  const b = await launch();
  await contactSheet(b, files, out, { cols: +cols, title: dir });
  await b.close();
  console.log(out);
}

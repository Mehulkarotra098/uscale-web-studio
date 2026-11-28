// Motion walk: scroll a page the way a visitor does (mouse wheel, real window placed off screen, real
// graphics chip) and keep what a still screenshot hides: frames every part-screen, frame rate per
// stretch, near-empty screens, stalled videos, blocks still invisible after scrolling past them,
// and megabytes downloaded. Optional screen recording.
//
//   node walk.mjs <url | built-folder> [--page /] [--sizes 1440x626,390x664] [--every 0.5]
//                 [--reduced] [--motion full] [--gpu soft] [--headless] [--lowmem] [--video] [--out dir]
//
// --reduced    emulate Windows "Animation effects: off" (prefers-reduced-motion). The site must stay calm, not dead.
// --lowmem     squeeze GPU memory (--force-gpu-mem-available-mb=16) to catch missing tiles; use with --video,
//              because screenshots force a redraw and hide the problem.
import path from 'node:path';
import fs from 'node:fs';
import { args, launch, openTarget, outDir, slug, writeReport } from './lib/pw.mjs';
import { contactSheet } from './lib/sheet.mjs';

const a = args();
if (!a._[0]) { console.log('usage: node walk.mjs <url|folder> [--page /] [--sizes WxH,..] [--every 0.5] [--reduced] [--motion full] [--video]'); process.exit(1); }
const OUT = outDir('walk', a.out);
const sizes = (a.sizes || '1440x626,390x664').split(',').map(s => s.split('x').map(Number));
const every = +(a.every || 0.5);
const pagesArg = (a.page || a.pages || '/').split(',');

const t = await openTarget(a._[0]);
const report = [];
for (const p of pagesArg) for (const [W, H] of sizes) {
  const tag = `${slug(p)}-${W}x${H}${a.reduced ? '-reduced' : ''}`;
  const dir = path.join(OUT, tag); fs.mkdirSync(dir, { recursive: true });
  const browser = await launch({ gpu: a.gpu === 'soft' ? 'soft' : 'real', headed: !a.headless, width: W, height: H, extraArgs: a.lowmem ? ['--force-gpu-mem-available-mb=16'] : [] });
  const phone = W < 700;
  const ctx = await browser.newContext({
    viewport: { width: W, height: H }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: W < 1024,
    reducedMotion: a.reduced ? 'reduce' : 'no-preference',
    ...(a.video ? { recordVideo: { dir, size: { width: Math.min(W, 1280), height: Math.round(Math.min(W, 1280) * H / W) } } } : {}),
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message.slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  const url = t.base + p + (a.motion ? (p.includes('?') ? '&' : '?') + 'motion=' + a.motion : '');
  const row = { page: p, size: `${W}x${H}`, reduced: !!a.reduced, frames: [], fps: [], nearlyEmpty: [], stalledVideos: [], errors };
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 90000 });
    await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
    await page.waitForTimeout(3000);
    await page.mouse.move(W * 0.6, H * 0.55);
    await page.evaluate(() => {
      window.__ws = { d: [], last: performance.now() };
      const loop = t => { window.__ws.d.push(t - window.__ws.last); window.__ws.last = t; requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    });
    const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const step = Math.max(120, Math.round(H * every));
    let next = 0, k = 0, guard = 0;
    while (guard++ < 4000) {
      const y = await page.evaluate(() => scrollY);
      if (y >= next - 2 || y >= total - 2) {
        await page.waitForTimeout(650);
        const yy = await page.evaluate(() => Math.round(scrollY));
        const stats = await page.evaluate(() => {
          const d = window.__ws.d.splice(0).filter(x => x > 0 && x < 1000);
          if (!d.length) return { fps: 0, slow: 0 };
          const avg = d.reduce((s, x) => s + x, 0) / d.length;
          return { fps: Math.round(1000 / avg), slow: d.filter(x => x > 34).length, worst: Math.round(Math.max(...d)) };
        });
        // Remember which blocks were on screen and whether each one was ever really visible.
        await page.evaluate(() => {
          const eff = e => { let o = 1; for (let p = e; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p); if (s.visibility === 'hidden') return 0; o *= +s.opacity; } return o; };
          for (const e of document.querySelectorAll('body *')) {
            const r = e.getBoundingClientRect();
            if (r.width < 40 || r.height < 20 || r.bottom < innerHeight * 0.1 || r.top > innerHeight * 0.9) continue;
            if ((e.innerText || '').trim().length < 3) continue; // text blocks only: hidden posters and fallbacks are fine
            if (e.closest('[aria-hidden="true"],dialog,[hidden],.sr-only,header,footer,nav')) continue;
            e.__wsIn = true; if (eff(e) > 0.3) e.__wsSeen = true;
          }
        });
        const f = path.join(dir, `${String(k++).padStart(3, '0')}-${yy}.png`);
        await page.screenshot({ path: f });
        const jpg = await page.screenshot({ type: 'jpeg', quality: 30 });
        if (jpg.length / (W * H) < 0.012) row.nearlyEmpty.push(`${path.basename(f)} (${Math.round(jpg.length / 1024)} KB)`);
        const vids = await page.evaluate(async () => {
          const on = [...document.querySelectorAll('video')].filter(v => { const r = v.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 60; });
          const t0 = on.map(v => v.currentTime); await new Promise(r => setTimeout(r, 700));
          return on.map((v, i) => ({ src: (v.currentSrc || '').split('/').pop().slice(0, 40), paused: v.paused, ready: v.readyState, moved: v.currentTime - t0[i] })).filter(v => !v.paused && (v.moved < 0.05 || v.ready < 2));
        });
        for (const v of vids) row.stalledVideos.push(`${path.basename(f)}: ${v.src} ready=${v.ready}`);
        row.frames.push(f); row.fps.push({ y: yy, ...stats });
        next = yy + step;
        if (yy >= total - 2) break;
        await page.evaluate(() => window.__ws.d.splice(0));
      }
      if (phone) { await page.evaluate(() => scrollBy(0, 90)); await page.waitForTimeout(40); }
      else { await page.mouse.wheel(0, 100); await page.waitForTimeout(55); }
    }
    // Blocks that were on screen but never became visible: a reveal that never fired (or a class the framework wiped).
    row.stuckHidden = await page.evaluate(() => {
      const out = [];
      for (const e of document.querySelectorAll('body *')) {
        if (!e.__wsIn || e.__wsSeen) continue;
        if (out.some(o => o.el.contains(e))) continue;
        out.push({ el: e, d: `${e.tagName.toLowerCase()}.${String(e.className).split(' ').slice(0, 2).join('.')} "${(e.innerText || '').trim().slice(0, 30)}"` });
      }
      return out.slice(0, 10).map(o => o.d);
    });
    row.mbDownloaded = await page.evaluate(() => +(performance.getEntriesByType('resource').reduce((s, r) => s + (r.transferSize || 0), 0) / 1048576).toFixed(1));
    row.gpu = await page.evaluate(() => { const c = document.createElement('canvas').getContext('webgl'); const e = c && c.getExtension('WEBGL_debug_renderer_info'); return e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'no webgl'; });  } catch (e) { row.failed = e.message.slice(0, 200); }
  await ctx.close(); // finishes the video file
  if (row.frames.length) await contactSheet(browser, row.frames, path.join(OUT, `_sheet-${tag}.png`), { cols: W < 700 ? 6 : 4, cellW: W < 700 ? 200 : 380, title: `${p} at ${W}×${H}${a.reduced ? ' (reduced motion)' : ''}` });
  await browser.close();
  const fpsVals = row.fps.map(f => f.fps).filter(Boolean);
  row.fpsMin = fpsVals.length ? Math.min(...fpsVals) : null;
  row.fpsMedian = fpsVals.length ? fpsVals.sort((x, y) => x - y)[Math.floor(fpsVals.length / 2)] : null;
  report.push(row);
  console.log(`${tag}: ${row.frames.length} frames, fps median ${row.fpsMedian} min ${row.fpsMin}, ${row.mbDownloaded} MB, ${row.nearlyEmpty.length} near-empty, ${row.stalledVideos.length} stalled video, ${row.stuckHidden?.length || 0} stuck hidden, ${errors.length} errors`);
}

let md = '# Motion walk\n\n| Page | Size | Frames | FPS median / min | MB | Near-empty | Stalled video | Still hidden | Errors |\n|---|---|---|---|---|---|---|---|---|\n';
for (const r of report) md += `| ${r.page} | ${r.size}${r.reduced ? ' reduced' : ''} | ${r.frames.length} | ${r.fpsMedian} / ${r.fpsMin} | ${r.mbDownloaded} | ${r.nearlyEmpty.length} | ${r.stalledVideos.length} | ${r.stuckHidden?.length || 0} | ${r.errors.length} |\n`;
md += '\nThe first stretch includes page start-up, so it is left out of the slow list.\nTargets: 60 fps desktop on the real chip, 50+ on a mid-range phone; under ~15–25 MB per full scroll; no near-empty screens; nothing still hidden.\n';
for (const r of report) {
  const d = [...r.nearlyEmpty.map(x => 'near-empty ' + x), ...r.stalledVideos.map(x => 'stalled ' + x), ...(r.stuckHidden || []).map(x => 'still hidden ' + x), ...r.errors.map(x => 'error ' + x)];
  const slow = r.fps.slice(1).filter(f => f.fps && f.fps < 50).map(f => `y=${f.y}: ${f.fps} fps (worst frame ${f.worst} ms)`);
  if (d.length || slow.length || r.failed) md += `\n## ${r.page} ${r.size}${r.reduced ? ' reduced' : ''} (GPU: ${r.gpu})\n${r.failed ? '- failed: ' + r.failed + '\n' : ''}${[...slow, ...d].map(x => '- ' + x).join('\n')}\n`;
}
md += '\nLook at every `_sheet-*.png` (and the video when recorded) by eye: collisions during motion only show up there.\n';
writeReport(OUT, 'walk', report.map(r => ({ ...r, frames: r.frames.length })), md);
await t.close();
console.log('→ ' + path.join(OUT, 'walk.md'));

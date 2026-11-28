// The QA gate: runs every check in order and writes one summary. Nothing is shown to the client
// (or to the studio owner) until this passes AND every contact sheet has been looked at by eye.
//
//   node gate.mjs <url | built-folder> [--pages /,/about/] [--max 30] [--full] [--out dir]
//
// Default is the quick matrix (6 sizes). --full runs all 17 sizes and the motion walk at 1440×626,
// 390×664 and reduced motion on the home page.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { args, outDir } from './lib/pw.mjs';

const a = args();
if (!a._[0]) { console.log('usage: node gate.mjs <url|folder> [--pages ..] [--max N] [--full]'); process.exit(1); }
const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = outDir('gate', a.out);
const target = a._[0];
const common = [...(a.pages ? ['--pages', a.pages] : []), ...(a.max ? ['--max', a.max] : [])];

const steps = [
  ['voice', 'voice-lint.mjs', [target, '-v', '--out', path.join(OUT, 'voice.md')], /^https?:/.test(target)],
  ['human-made', 'ai-tells.mjs', [target, ...common, '--out', path.join(OUT, 'ai-tells')]],
  ['phone', 'phone-audit.mjs', [target, ...common, '--out', path.join(OUT, 'phone')]],
  ['sizes', 'matrix.mjs', [target, ...common, ...(a.full ? [] : ['--quick']), '--out', path.join(OUT, 'matrix')]],
  ...(a.full ? [
    ['motion', 'walk.mjs', [target, '--page', (a.pages || '/').split(',')[0], '--sizes', '1440x626,390x664', '--out', path.join(OUT, 'walk')]],
    ['reduced motion', 'walk.mjs', [target, '--page', (a.pages || '/').split(',')[0], '--sizes', '1440x626', '--reduced', '--out', path.join(OUT, 'walk-reduced')]],
  ] : []),
];

const summary = [];
for (const [name, file, argv, skip] of steps) {
  if (skip) { summary.push(`- ${name}: skipped (needs a built folder)`); continue; }
  console.log(`\n== ${name}`);
  const r = spawnSync(process.execPath, [path.join(here, file), ...argv], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const tail = (r.stdout || '').trim().split('\n').slice(-1)[0] + (r.status && name !== 'voice' ? ` (exit ${r.status})` : '');
  console.log(tail);
  if (r.stderr && r.status) console.log(r.stderr.split('\n').slice(0, 5).join('\n'));
  summary.push(`- ${name}: ${name === 'voice' ? (r.status ? 'pages over the limit, see voice.md' : 'within the limit') : tail}`);
}
const md = `# QA gate\n\nTarget: ${target}\n\n${summary.join('\n')}\n\nThen, by eye: every \`_sheet-*.png\`, every walk frame, the menu/forms/success states, and a side-by-side with the old site. Tick docs/CHECKLIST.md with the evidence paths.\n`;
fs.writeFileSync(path.join(OUT, 'GATE.md'), md);
console.log('\n' + md + '\n→ ' + path.join(OUT, 'GATE.md'));

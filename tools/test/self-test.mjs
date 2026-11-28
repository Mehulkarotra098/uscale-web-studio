// Self-test for the QA tools: each one must catch the bugs planted in test/bad-site.
// Run after changing any tool:  node tools/test/self-test.mjs
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const tools = path.resolve(here, '..');
const bad = path.join(here, 'bad-site');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ws-selftest-'));
const run = (file, argv) => spawnSync(process.execPath, [path.join(tools, file), ...argv], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const results = [];
const expect = (name, ok) => { results.push([name, ok]); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`); };

run('matrix.mjs', [bad, '--pages', '/', '--sizes', '1440x626,390x664', '--stops', '1', '--out', path.join(tmp, 'm')]);
const m = JSON.parse(fs.readFileSync(path.join(tmp, 'm', 'matrix.json'), 'utf8'));
const d = m.find(r => r.size === '1440x626');
expect('matrix: sideways scroll', d.overflowX > 0);
expect('matrix: overlapping text', d.overlaps.length > 0);
expect('matrix: tiny text', d.tiny.length > 0);
expect('matrix: under the header', d.underHeader.length > 0);
expect('matrix: clipped label', d.clipped.length > 0);
expect('matrix: H1 not on the first screen', d.h1 !== 'first screen');

run('ai-tells.mjs', [bad, '--pages', '/', '--out', path.join(tmp, 't')]);
const t = JSON.parse(fs.readFileSync(path.join(tmp, 't', 'ai-tells.json'), 'utf8'));
const f = t.pages[0].findings;
for (const id of ['V1', 'V3', 'V4', 'V6', 'V7', 'V8', 'V9', 'V12', 'K1', 'K2', 'C1', 'C2', 'C3', 'C5', 'C6']) expect(`ai-tells: ${id}`, !!f[id]);
expect('ai-tells: score under 30', t.score < 30);

const v = run('voice-lint.mjs', [bad]);
expect('voice-lint: flags the page and exits 1', v.status === 1 && /\*\*\d/.test(v.stdout));

run('walk.mjs', [bad, '--sizes', '1440x626', '--every', '0.8', '--headless', '--gpu', 'soft', '--out', path.join(tmp, 'w')]);
const w = JSON.parse(fs.readFileSync(path.join(tmp, 'w', 'walk.json'), 'utf8'))[0];
expect('walk: block that never appears', w.stuckHidden.some(s => s.includes('reveal')));
expect('walk: near-empty screen', w.nearlyEmpty.length > 0);

run('phone-audit.mjs', [bad, '--pages', '/', '--out', path.join(tmp, 'p')]);
const p = JSON.parse(fs.readFileSync(path.join(tmp, 'p', 'phone-audit.json'), 'utf8'))[0];
expect('phone: sideways scroll', p.overflowX > 0);
expect('phone: tiny text', p.tiny.length > 0);

const failed = results.filter(r => !r[1]).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(failed ? 1 : 0);

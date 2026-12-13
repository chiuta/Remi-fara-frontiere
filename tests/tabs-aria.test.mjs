// 2026-12: filele Atlas/Joacă expun starea curentă prin aria-current (nu doar prin clasa .active).
// Rulare: node tests/tabs-aria.test.mjs   (Playwright; rețea blocată)
import {createRequire} from 'module'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1000, height: 800}}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(800);
const st = () => p.evaluate(() => [...document.querySelectorAll('.tab')].map(x => x.dataset.tab + '=' + x.getAttribute('aria-current') + '/' + x.getAttribute('aria-controls')).join(' '));
t('inițial: Atlas curent', (await st()) === 'atlas=page/tab-atlas play=false/tab-play', await st());
await p.click('[data-tab="play"]');
t('după clic: Joacă curent', (await st()) === 'atlas=false/tab-atlas play=page/tab-play', await st());
await p.click('[data-tab="atlas"]');
t('înapoi pe Atlas', (await st()).startsWith('atlas=page'), await st());
const btn = p.locator('[data-play]').first();
if (await btn.count()) { await btn.click(); t('lansarea unui joc comută pe Joacă', (await st()).includes('play=page'), await st()); }
t('fără erori', errs.length === 0, errs);
await b.close(); console.log(`${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);

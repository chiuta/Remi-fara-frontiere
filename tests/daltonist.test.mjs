// Mod daltonist Remi: forme ● ▲ ■ ◆ pe piesele colorate. Rulare: node tests/daltonist.test.mjs
import {createRequire} from 'module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
let ok = 0, bad = 0;
const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? ' :: ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1000, height: 800}});
await ctx.route(/^https?:/, (r) => r.abort());
const p = await ctx.newPage(); const errs = [], net = [];
p.on('pageerror', (e) => errs.push(e.message)); p.on('request', r => { if (/^https?:/.test(r.url())) net.push(r.url()); });
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('file://' + path.join(HERE, '..', 'index.html')); await p.waitForTimeout(1200);
const shapes = () => p.evaluate(() => { const host = document.createElement('div'); host.id = 'cbhost'; document.body.appendChild(host); GS.cfg = {}; [0,1,2,3].forEach(c => host.appendChild(mkTileEl({num: 5, color: c, joker: false}, null, true))); const r = [...host.querySelectorAll('.tcb')].map(e => [e.textContent, getComputedStyle(e).display, e.getAttribute('aria-hidden')]); host.remove(); return r; }).catch(e => ['ERR ' + e.message]);
t('butonul există, aria-pressed=false', (await p.getAttribute('#btnCb', 'aria-pressed')) === 'false');
let r = await shapes();
t('4 culori → 4 forme diferite', new Set(r.map(x => x[0])).size === 4 && r.map(x => x[0]).join('') === '●▲■◆', r);
t('ascunse implicit', r.every(x => x[1] === 'none'), r);
await p.focus('#btnCb'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
r = await shapes();
t('după activare (tastatură): vizibile', r.every(x => x[1] === 'block') && (await p.getAttribute('#btnCb', 'aria-pressed')) === 'true', r);
await p.reload(); await p.waitForTimeout(1000);
t('persistă după reîncărcare', (await p.getAttribute('#btnCb', 'aria-pressed')) === 'true' && await p.evaluate(() => document.body.classList.contains('cb')));
for (const l of ['ro','en','fr','it','es','pt','de','hu']) { await p.selectOption('#uiLang', l); await p.waitForTimeout(100); const tx = await p.textContent('#btnCb'); t('etichetă ' + l, tx && tx.trim().length > 3 && !/cb\./.test(tx), tx); }
t('0 erori/rețea', errs.length === 0 && net.length === 0, [errs, net]);
await b.close(); console.log(`\n${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);

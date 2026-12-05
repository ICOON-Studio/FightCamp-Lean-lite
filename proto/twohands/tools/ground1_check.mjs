// GROUND1 (S601): the web page's boot shadows hold to the .exe's. node proto/twohands/tools/ground1_check.mjs
// 1. TWIN - f4_feet_data.js (tools/pics2d_life_feet.py --js, from proto/twohands/img) and scripts/ui/fight4/Fight4FeetDataM.gd (the same
//    tool, from assets/fight4/men) give the SAME row for every picture both have (the pictures are the same files), and every picture
//    of img/anim/frames.json and img/layers/frames.json has its row (a picture with none floats).
// 2. SHAPE - f4_shadows.js's shadow numbers are Fight4Shadows.gd's and the tool's.
// 3. DRAW - shadowOf / rowOf: a planted boot's shadow is centred on its sole line and its x; a lifted one shrinks and fades.
// The page itself (the boots, the HUD at both sizes, the 6 s film): python docs/ground1/ground1_page.py and docs/ground1/ground1_sweep.py.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), tw = path.join(here, '..'), root = path.join(tw, '..', '..');
let ok = 0, bad = 0; const t = (name, v, info) => { if (v) ok++; else { bad++; console.log('FAIL ' + name + (info ? ' - ' + info : '')); } };
const { FEET } = await import(pathToFileURL(path.join(tw, 'f4_feet_data.js')).href);
const gd = {}; for (const f of ['Fight4FeetDataM.gd']) for (const m of fs.readFileSync(path.join(root, 'scripts/ui/fight4', f), 'utf8').matchAll(/"([^"]+)": \[([^\]]*)\],/g)) gd[m[1]] = [...m[2].matchAll(/"([^"]*)"/g)].map((x) => x[1]);
import crypto from 'node:crypto';
const md5 = (p) => (fs.existsSync(p) ? crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex') : null);
const pic = (k, i, web) => { const lay = k.startsWith('layers/'), run = lay ? k.slice(7) : k; return web ? path.join(tw, 'img', lay ? 'layers' : 'anim', `${run}_${i}.webp`) : path.join(root, 'assets/fight4/men', lay ? 'layers' : '', `${run}_${i}.webp`); };
let both = 0, same = 0, frames2 = 0; const diff = [], partial = [];
for (const [k, rows] of Object.entries(gd)) { if (!FEET[k] || k.startsWith('life/')) continue; both++; let eq = true;   /* frame by frame, where both homes hold the SAME picture file (the page keeps a few frames the .exe's copy left out) */
  const n = Math.min(rows.length, FEET[k].length), held = [...Array(n).keys()].filter((i) => rows[i] !== '');
  /* a lift is read against the run's own lowest sole: only a run whose frames the .exe holds whole compares (the .exe keeps frame 6 alone of
     the short rear uppercut r2 - its pictures, not this task's) */
  if (held.length < n) { partial.push(k); both--; continue; }
  for (let i = 0; i < n; i++) { const a = md5(pic(k, i, true)); if (!a || a !== md5(pic(k, i, false))) continue; frames2++; if (FEET[k][i] !== rows[i]) eq = false; }
  if (eq) same++; else diff.push(k); }
console.log(`GROUND_TWIN runs in both=${both} equal=${same} same-picture frames compared=${frames2} web runs=${Object.keys(FEET).length} skipped (the .exe holds part of the run)=${partial.join(',') || 0} exe runs=${Object.keys(gd).length}`);
t('TWIN: every run both homes have gives the same rows', both > 100 && same === both, diff.slice(0, 5).join(', '));
const frames = (f) => JSON.parse(fs.readFileSync(path.join(tw, 'img', f), 'utf8')).runs;
const miss = [];
for (const [run, r] of Object.entries(frames('anim/frames.json'))) { if (r.same_as) continue; (r.files || []).forEach((f, i) => { const m = /^(.+)_(\d+)\.webp$/.exec(f); if (m && !(FEET[m[1]] && FEET[m[1]][+m[2]] != null)) miss.push(f); }); }
for (const [, r] of Object.entries(frames('layers/frames.json'))) (r.files || []).forEach((f) => { const m = /^(.+)_(\d+)\.webp$/.exec(f); if (m && !(FEET['layers/' + m[1]] && FEET['layers/' + m[1]][+m[2]] != null)) miss.push('layers/' + f); });
console.log(`GROUND_ROWS pictures without a row=${miss.length}`);
t('ROWS: every picture the page draws has its row', miss.length === 0, miss.slice(0, 5).join(', '));
const num = (txt, k) => { const m = new RegExp(k + '\\s*(?::=|=)\\s*([0-9.]+)').exec(txt); return m ? +m[1] : NaN; };
const js = fs.readFileSync(path.join(tw, 'f4_shadows.js'), 'utf8'), g = fs.readFileSync(path.join(root, 'scripts/ui/fight4/Fight4Shadows.gd'), 'utf8'), py = fs.readFileSync(path.join(root, 'tools/pics2d_life_feet.py'), 'utf8');
for (const k of ['CORE_PAD', 'CORE_H', 'CORE_UP', 'CORE_A', 'CORE_SPLIT']) t(`SHAPE ${k} (the core shadow) is the same in the page and the .exe`, num(js, k) === num(g, k), `js ${num(js, k)} gd ${num(g, k)}`);
for (const k of ['SH_W', 'SH_H', 'SH_MIN', 'SH_UP']) t(`SHAPE ${k} is the same in the page, the .exe and the tool`, num(js, k) === num(g, k) && num(g, k) === num(py, k), `js ${num(js, k)} gd ${num(g, k)} py ${num(py, k)}`);
globalThis.document = { getElementById: () => null, createElement: () => ({ textContent: '' }), head: { appendChild() {} } }; globalThis.location = { search: '' }; globalThis.window = {};
const S = await import(pathToFileURL(path.join(tw, 'f4_shadows.js')).href);
const [cx, top, hh, hw, a] = S.shadowOf(200, 50, 350, 0);
t('DRAW: a planted boot - centred on its x and on its sole line', cx === 200 && Math.abs(top + hh / 2 - 350) < 1e-9 && Math.abs(hw - 31) < 1e-9 && a > 0.6);
const L = S.shadowOf(200, 50, 350, 28); t('DRAW: a lifted boot - its shadow stays on the line, smaller and fainter', Math.abs(L[1] + L[2] / 2 - 350) < 1e-9 && L[3] < hw && L[4] < a);
const r = S.rowOf('img/anim/blue_guard_bob_2.webp', FEET), rl = S.rowOf('http://x/img/layers/blue_cross_landed_r1_red_3.webp?v=1', FEET);
t('DRAW: rowOf reads a pair picture and a layer', Array.isArray(r) && r.length > 0 && r[0].length === 4 && Array.isArray(rl));
const co = S.coresOf([[100, 40, 350, 0], [160, 40, 355, 0], [300, 40, 340, 0], [360, 40, 345, 0], [200, 30, 300, 20]], false);
t('DRAW: a pair picture gives one core shadow a man, under his planted boots only', co.length === 2 && co[0][0] === 66 && Math.abs(co[0][1] + co[0][2] * 0.7 - 355) < 1e-9 && co[1][0] === 266);
console.log(`GROUND1_CHECK ok=${ok} bad=${bad}`); process.exit(bad ? 1 : 0);

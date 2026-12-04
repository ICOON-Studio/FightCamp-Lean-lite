/* HOLOFIX1 (S597): the web holo check - every card face and the badge carry OUR holo picture (img/holo/), never a drawn body
   (a <circle> head, the old torso path, a blur filter); both sexes; every picture / mask the pages ask for is on disk.
     node proto/twohands/holo_check.mjs      -> HOLO_CHECK ok=<n> failures=0 */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { CARDS } from './core/fight4_rules.mjs';
import { face, setCardSex } from './cardface.js';
import { holoFig, PARTS } from './f4_holo.js';
import { holo } from './fight4_hud.js';
import { holoC } from './f4_strip.js';
const HERE = dirname(fileURLToPath(import.meta.url));
let ok = 0, bad = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };
const TUBE = [/<circle[^>]*r="27"/, /M24 72 Q60 60 96 72/, /feGaussianBlur/, /drop-shadow/];
function check(tag, html, sex) {
  if (!html.includes('img/holo/holo_' + sex + '.webp')) return fail(tag + ': no holo_' + sex + ' picture');
  for (const re of TUBE) if (re.test(html)) return fail(tag + ': a drawn tube figure / glow (' + re + ')');
  for (const m of html.matchAll(/img\/holo\/[\w]+\.(?:webp|png)/g)) if (!existsSync(join(HERE, m[0]))) return fail(tag + ': missing ' + m[0]);
  ok++; }
const IDS = [...Object.keys(CARDS), 'guard', 'blockhigh', 'blocklow', 'slip', 'roll', 'clinch', 'takeit', 'feint', 'in', 'back', 'circle'];
for (const sex of ['m', 'f']) {
  setCardSex(sex);
  for (const id of IDS) { const f = face(id); if (!f) { fail(id + ': no face'); continue; } check(sex + ' card ' + id, f.svg, sex); }
  for (const p of PARTS) check(sex + ' part ' + p, holoFig({ sex, lit: { [p]: 'red' }, flash: p }), sex);
  check(sex + ' badge', holo(0, '#6fd3ff', 50, 100, 20, 60, true, false, 3, 0, sex), sex);
  check(sex + ' plate', holoC(0, '#4da3ff', 50, 100, 20, 60, false, true, 0, 4, sex), sex); }
setCardSex('m');
const punch = face('hook').svg;
if (!/data-part="templeL"/.test(punch)) fail('the left hook does not light the temple');
if (!/data-part="gut"/.test(face('bjab').svg)) fail('the body jab does not light the gut');
console.log('HOLO_CHECK ok=' + ok + ' failures=' + bad);
if (bad) process.exitCode = 1;

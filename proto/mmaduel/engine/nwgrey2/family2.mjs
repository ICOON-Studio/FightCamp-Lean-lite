// NWGREY2 step 2 helper: search mapping families for the one where today's four (engine-equivalent) cost the same bar total.
// node nwgrey2/family2.mjs   prints the families ranked by the spread of the four cheapest totals.
import { readFileSync } from 'node:fs';
import { BARS, ARTS, CAP, engineKey, total } from './build2.mjs';
const C = JSON.parse(readFileSync(new URL('../content_v19.json', import.meta.url), 'utf8'));
const half = (x) => Math.max(1, Math.min(5, Math.ceil(x / 2)));
const ar = (p, s, d) => (b) => Math.max(1, Math.min(5, Math.floor((2 * b[p] + b[s]) / d)));
const mx = (f, g) => (b) => Math.max(f(b), g(b));
export const OPT = {
  speed: { h: (b) => half(b.SPD), box6: ar('SPD', 'POW', 6) },
  power: { h: (b) => half(b.POW), str6: mx(ar('SPD', 'POW', 6), ar('POW', 'SPD', 6)), kick6: ar('POW', 'SPD', 6) },
  accuracy: { str6: mx(ar('SPD', 'POW', 6), ar('POW', 'SPD', 6)), str5: mx(ar('SPD', 'POW', 5), ar('POW', 'SPD', 5)), box6: ar('SPD', 'POW', 6) },
  wrestling: { h: (b) => half(b.WRS), ar6: ar('WRS', 'POW', 6), ar5: ar('WRS', 'POW', 5) },
  grappling: { h: (b) => half(b.GND), ar6: ar('GND', 'IQ', 6), ar5: ar('GND', 'IQ', 5) },
  defense: { h: (b) => half(b.IQ), iqspd: (b) => Math.max(1, Math.min(5, Math.ceil((b.IQ + b.SPD) / 4))) },
  composure: { h: (b) => half(b.IQ), gnd: (b) => half(b.GND) },
  cardio: { h: (b) => half(b.CAR) },
};
const KEYS = Object.keys(OPT);
function* combos(i = 0, cur = {}) { if (i === KEYS.length) { yield { ...cur }; return; } for (const o of Object.keys(OPT[KEYS[i]])) { cur[KEYS[i]] = o; yield* combos(i + 1, cur); } }
// fast: every bar vector once a fighter; per stat the options that hit the target; every family those options span gets the total
export function allMins(start) {
  const opts = KEYS.map((k) => Object.keys(OPT[k])), out = {};
  for (const [art, A] of Object.entries(ARTS)) {
    const t = C.fighters[A.base].stats, fl = (k) => start + (k === A.p ? 3 : 0) + (k === A.s ? 1 : 0), mins = new Map();
    const want = { speed: (v) => v === t.speed, accuracy: (v) => v === t.accuracy, wrestling: (v) => v === t.wrestling, grappling: (v) => v === t.grappling, defense: (v) => v === t.defense,
      power: (v) => Math.floor((v - 3) / 2) === Math.floor((t.power - 3) / 2), composure: (v) => Math.floor((v - 3) / 2) === Math.floor((t.composure - 3) / 2), cardio: (v) => (v >= 5) === (t.cardio >= 5) };
    const rec = (i, b) => {
      if (i === BARS.length) {
        const ok = KEYS.map((k, j) => opts[j].filter((o) => want[k](OPT[k][o](b))));
        if (ok.some((l) => !l.length)) return;
        const tot = total(b);
        const walk = (j, key) => { if (j === KEYS.length) { const m = mins.get(key); if (m === undefined || tot < m.min) mins.set(key, { min: tot, tots: (m ? m.tots : new Set()).add(tot) }); else m.tots.add(tot); return; } for (const o of ok[j]) walk(j + 1, key + ' ' + KEYS[j].slice(0, 3) + ':' + o); };
        walk(0, '');
        return;
      }
      const k = BARS[i]; for (let v = fl(k); v <= CAP; v++) { b[k] = v; rec(i + 1, b); }
    };
    rec(0, {});
    out[art] = mins;
  }
  return out;
}
export function minTotals(fam, start) {
  const m = Object.fromEntries(KEYS.map((k) => [k, OPT[k][fam[k]]])), res = {};
  for (const [art, A] of Object.entries(ARTS)) {
    const key = engineKey(C.fighters[A.base].stats), tots = new Set(), fl = (k) => start + (k === A.p ? 3 : 0) + (k === A.s ? 1 : 0);
    const rec = (i, b) => { if (i === BARS.length) { const s = {}; for (const k of KEYS) s[k] = m[k](b); if (engineKey(s) === key) tots.add(total(b)); return; } const k = BARS[i]; for (let v = fl(k); v <= CAP; v++) { b[k] = v; rec(i + 1, b); } };
    rec(0, {});
    res[art] = [...tots].sort((p, q) => p - q);
  }
  return res;
}
if (process.argv[1] && process.argv[1].endsWith('family2.mjs')) {
  const rows = [];
  for (const start of [2, 3]) {
    const M = allMins(start), arts = Object.keys(ARTS);
    for (const [key] of M.BOXING) {
      if (!arts.every((a) => M[a].has(key))) continue;
      const mins = arts.map((a) => M[a].get(key).min), common = [...M.BOXING.get(key).tots].filter((T) => arts.every((a) => M[a].get(key).tots.has(T))).sort((p, q) => p - q);
      rows.push({ start, fam: key.trim(), mins: mins.join('/'), spread: Math.max(...mins) - Math.min(...mins), common: common.length ? common[0] + '-' + common[common.length - 1] : '-' });
    }
  }
  rows.sort((a, b) => a.spread - b.spread);
  console.log(rows.length + ' families fit exactly');
  for (const r of rows.slice(0, 40)) console.log('start ' + r.start + ' spread ' + r.spread + ' mins B/K/W/J ' + r.mins + ' common ' + r.common + ' | ' + r.fam);
}

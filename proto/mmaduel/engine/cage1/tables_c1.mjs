// CAGE1 cage table: MMA_ROWS=E:/FightCamp/wt_tmp/CAGE1/rows node cage1/tables_c1.mjs c1_CTL,c1_OFF,...
// From the LOOKAHEAD v LOOKAHEAD pairs rows (pairs_<label>.jsonl, cg = cage1/cg_c1.mjs): what the cage does to a bout.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const DIR = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/CAGE1/rows';
const pct = (x) => (100 * x).toFixed(1);
const rows = (nm) => { const f = join(DIR, 'pairs_' + nm + '.jsonl'); return existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []; };
const S = (f) => f.replace('fighter_', '');
export function cageOf(nm) {
  const P = rows(nm);
  if (!P.length) return null;
  const n = P.length, o = { nm, n, ev: 0, pres: 0, acts: 0, pin: 0, piv: 0, eps: 0, esc: 0, r3: 0, runMax: 0, runSum: 0, bite: 0, end: {}, pw: [0, 0], kb: {}, mir: [0, 0] };
  for (const r of P) {
    const c = r.cg;
    o.ev += c.ev; o.pres += c.pres[0] + c.pres[1]; o.acts += c.acts; o.pin += c.pin[0] + c.pin[1]; o.piv += c.piv[0] + c.piv[1]; o.eps += c.eps;
    o.esc += (c.end.pivot || 0) + (c.end.step || 0); o.r3 += c.reach3; o.runMax = Math.max(o.runMax, c.runMax); o.runSum += c.runMax; o.bite += c.bite;
    for (const [k, v] of Object.entries(c.end)) o.end[k] = (o.end[k] || 0) + v;
    // the pressured man: the one with more of his own turns under pressure (bouts where they differ, a winner)
    if (c.pres[0] !== c.pres[1] && r.winner >= 0) { const pm = c.pres[0] > c.pres[1] ? 0 : 1; o.pw[0]++; if (r.winner === pm) o.pw[1]++; }
    // the Kickboxer v Boxer / Wrestler (his win share, both seats)
    const fs = [S(r.fa), S(r.fb)];
    for (const [me, vs] of [['kickboxer', 'pressure_boxer'], ['kickboxer', 'chain_wrestler']]) {
      const i = fs.indexOf(me);
      if (i >= 0 && fs[1 - i] === vs) { const k = me + ' v ' + vs, x = o.kb[k] || (o.kb[k] = [0, 0]); x[0]++; if (r.winner === i) x[1]++; else if (r.winner < 0) x[1] += 0.5; }
    }
    // the striker mirror (Boxer v Kickboxer): no-attack turns (EMPTY + NOATK) of the designer's split
    if (fs.includes('kickboxer') && fs.includes('pressure_boxer')) for (const v of Object.values(r.t2.k)) { o.mir[0] += v[0] + v[1]; o.mir[1] += v.reduce((a, b) => a + b, 0); }
  }
  return { nm, bouts: n, 'cage events / bout': (o.ev / n).toFixed(2), 'turns starting under pressure': pct(o.pres / o.acts), 'turns pinned (3)': pct(o.pin / o.acts),
    'Pivot Outs / bout': (o.piv / n).toFixed(2), 'episodes / bout': (o.eps / n).toFixed(2), 'escaped (pivot or step)': pct(o.esc / Math.max(1, o.eps)), 'reached the pin': pct(o.r3 / Math.max(1, o.eps)),
    ends: Object.entries(o.end).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + pct(v / Math.max(1, o.eps))).join(', '),
    'longest pressured run (max / mean)': o.runMax + ' / ' + (o.runSum / n).toFixed(2), 'breath the cage took / bout': (o.bite / n).toFixed(2),
    'pressured man wins': pct(o.pw[1] / Math.max(1, o.pw[0])) + ' (' + o.pw[0] + ')', ...Object.fromEntries(Object.entries(o.kb).map(([k, x]) => [k, pct(x[1] / x[0])])), 'striker mirror no-attack': pct(o.mir[0] / Math.max(1, o.mir[1])) };
}
if (process.argv[1] && process.argv[1].endsWith('tables_c1.mjs')) {
  const ms = process.argv[2].split(',').map(cageOf).filter(Boolean);
  const keys = Object.keys(ms[0]).filter((k) => k !== 'nm');
  console.log('| | ' + ms.map((m) => m.nm.replace('c1_', '')).join(' | ') + ' |\n|---|' + ms.map(() => '---:').join('|') + '|');
  for (const k of keys) console.log('| ' + k + ' | ' + ms.map((m) => m[k]).join(' | ') + ' |');
}

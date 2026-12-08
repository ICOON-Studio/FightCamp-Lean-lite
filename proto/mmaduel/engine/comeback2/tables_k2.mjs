// COMEBACK2 tables: MMA_ROWS=E:/FightCamp/wt_tmp/COMEBACK2 node comeback2/tables_k2.mjs v15_CTL,v15_B,... [--screen]
// READCARD1's measure() (the release gates, the READCARD1 bar, plans, policies) + the knockdown's own numbers and the chance's numbers
// from the LOOKAHEAD v LOOKAHEAD pairs. --screen: pair rows only (spairs_), the 7 gates the pairs decide.
import { measure, gateTable, leverTable, fighterLine, planBlock, rowsOf } from '../v14/tables14.mjs';
import { gates, pct, FIGHTERS, SHORT } from '../v11/report.mjs';
import { policyTable } from '../answer2/tables_a2.mjs';
import { hasCB } from './arms_k2.mjs';

const TA = 9;
export function k2Numbers(P, live) {
  const n = P.length;
  let kd = 0, kdBouts = 0, firstWon = 0, behind = [0, 0], behindWon = [0, 0], deep = 0, deepWon = 0, ko = 0, tkokd = 0, maxDown = 0, rattle = 0, places = 0;
  let armF = 0, armWon = 0, armB = 0, fireB = 0, fireF = 0, fireWon = 0, kdF = 0, robbed = 0, landF = 0, swing = 0, cbTurned = 0;
  for (const r of P) {
    const k = r.k2;
    kd += k.kd[0] + k.kd[1]; maxDown = Math.max(maxDown, k.maxDown); rattle += k.cost.rattleDmg; places += k.cost.places;
    if (r.method === 'KO' || r.method === 'TKO_KD') ko++;
    if (r.method === 'TKO_KD') tkokd++;
    if (k.first >= 0) { kdBouts++; if (r.winner === k.first) firstWon++; }
    // a swing: the winner scored a knockdown while 5+ points behind on the bars (the knockdown turned the bout)
    if (r.winner >= 0 && k.kds.some(([p, , g]) => p === r.winner && g >= 5)) swing++;
    if (live && r.winner >= 0 && r.cb.cbkd[r.winner] > 0) cbTurned++;
    for (const s of [0, 1]) {
      const won = r.winner === s;
      // a trailer's knockdown: he scored one while behind on the bars (1+ points; 5+ points)
      if (k.kds.some(([p, , g]) => p === s && g >= 1)) { behind[0]++; if (won) behindWon[0]++; }
      if (k.kds.some(([p, , g]) => p === s && g >= 5)) { behind[1]++; if (won) behindWon[1]++; }
      // the comeback baseline: a fighter 9+ points behind at a turn start (COMEBACK1's CBKA line), chance or not
      const at = r.cb.v[TA][s];
      if (at >= 0) { deep++; if (won) deepWon++; }
      if (!live) continue;
      if (r.cb.arm[s] >= 0) { armF++; if (won) armWon++; }
      if (r.cb.fire[s] > 0) {
        fireF++; if (won) fireWon++; if (r.cb.land[s] > 0) landF++;
        if (r.cb.cbkd[s] > 0) { kdF++; const clear = r.cb.v[TA][s] >= 0 && r.cb.v[TA][s] <= r.cb.fireAct[s]; if (won && clear) robbed++; }
      }
    }
    if (live && (r.cb.arm[0] >= 0 || r.cb.arm[1] >= 0)) armB++;
    if (live && (r.cb.fire[0] > 0 || r.cb.fire[1] > 0)) fireB++;
  }
  return { n, kdPerBout: kd / n, kdBouts: kdBouts / n, firstWon: firstWon / Math.max(1, kdBouts), trailWon: behindWon[0] / Math.max(1, behind[0]), trailN: behind[0],
    trail5Won: behindWon[1] / Math.max(1, behind[1]), trail5N: behind[1], deepWon: deepWon / Math.max(1, deep), deepN: deep, ko: ko / n, tkokd: tkokd / n, maxDown,
    rattlePerBout: rattle / n, swing: swing / n, cbTurned: cbTurned / n, placesPerBout: places / n, live, armB: armB / n, fireB: fireB / n, fireOfArmed: fireF / Math.max(1, armF), turns: fireWon / Math.max(1, fireF),
    landOfFired: landF / Math.max(1, fireF), kdOfFired: kdF / Math.max(1, fireF), robbed: robbed / n, armWon: armWon / Math.max(1, armF), fireF };
}
export function k2Measure(nm, screen) {
  const R = rowsOf(nm);
  if (!R.pairs.length) return null;
  const live = hasCB(nm.replace(/^v1[45]_/, ''));
  if (screen) {
    const g = gates(R.pairs, [], [], true), pg = g.G.slice(0, 7);
    return { nm, R, g, pairGates: pg.filter((x) => x[2]).length, k: k2Numbers(R.pairs, live), fighters: FIGHTERS.map((f) => g.ft.win[f]), screen: true };
  }
  const m = measure(nm);
  m.k = k2Numbers(R.pairs, live);
  m.pairGates = m.g.G.slice(0, 7).filter((x) => x[2]).length;
  m.fighters = FIGHTERS.map((f) => m.g.ft.win[f]);
  return m;
}
const f2 = (x) => (x == null || isNaN(x) ? '-' : x.toFixed(2));
export function kdTable(ms) {
  const o = ['| arm | gates | pair gates /7 | finishes | KO share (of which TKO_KD) | decisions | first-activator | KD a bout | bouts with a KD | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | Boxer / Kick / Wrestler / BJJ | swing bouts (the winners KD from 5+ behind) | chance arms / fires (bouts) | chance turns (firer wins) | KD of fired | bouts won by a chance KD | robbed |',
    '|---|---:|---:|---:|---|---:|---:|---:|---:|---:|---|---|---|---|---:|---|---:|---:|---:|---:|'];
  for (const m of ms) {
    const k = m.k, fin = m.g.fin;
    o.push('| ' + m.nm + ' | ' + (m.screen ? '-' : m.g.nPass + '/' + m.g.nGates) + ' | ' + m.pairGates + ' | ' + pct(fin.finish) + ' | ' + pct(k.ko) + ' (' + pct(k.tkokd) + ') | ' + pct(fin.share.DECISION) + ' | ' + pct(fin.firstDecisive)
      + ' | ' + f2(k.kdPerBout) + ' | ' + pct(k.kdBouts) + ' | ' + pct(k.firstWon) + ' | ' + pct(k.trailWon) + ' (' + k.trailN + ') | ' + pct(k.trail5Won) + ' (' + k.trail5N + ') | ' + pct(k.deepWon) + ' (' + k.deepN + ') | '
      + m.fighters.map(pct).join(' / ') + ' | ' + pct(k.swing) + ' | ' + (k.live ? pct(k.armB) + ' / ' + pct(k.fireB) : '-') + ' | ' + (k.live ? pct(k.turns) : '-') + ' | ' + (k.live ? pct(k.kdOfFired) : '-') + ' | ' + (k.live ? pct(k.cbTurned) : '-') + ' | ' + (k.live ? pct(k.robbed) : '-') + ' |');
  }
  return o.join('\n');
}
export const resultLine = (m) => 'RESULT: ' + m.nm + ' -> gates ' + (m.screen ? m.pairGates + '/7 (pairs)' : m.g.nPass + '/' + m.g.nGates) + ', KD/bout ' + f2(m.k.kdPerBout) + ', first-KD wins ' + pct(m.k.firstWon) + '%, trailer-KD wins ' + pct(m.k.trailWon) + '%, chance turns ' + (m.k.live ? pct(m.k.turns) + '%' : '-') + ', robbed ' + (m.k.live ? pct(m.k.robbed) + '%' : '-') + ', finishes ' + pct(m.g.fin.finish) + '%';
if (process.argv[1] && process.argv[1].endsWith('tables_k2.mjs')) {
  const screen = process.argv.includes('--screen');
  const ms = process.argv[2].split(',').map((nm) => k2Measure(nm, screen)).filter(Boolean);
  const out = ['### The knockdown and the chance (LOOKAHEAD v LOOKAHEAD pairs, n = ' + ms.map((m) => m.k.n).join(' / ') + ')\n', kdTable(ms)];
  if (!screen) {
    out.push('\n### The release gates side by side\n', gateTable(ms));
    out.push('\n### The READCARD1 bar\n', leverTable(ms));
    out.push('\n### Policies\n', policyTable(ms));
    out.push('\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
    for (const m of ms) if (m.R.top.length) out.push('\n#### Fixed plans on ' + m.nm + ' (picked plans re-run on fresh seeds, v LOOKAHEAD)\n', planBlock(m, m.R.top));
  }
  out.push('');
  for (const m of ms) out.push(resultLine(m));
  console.log(out.join('\n'));
}

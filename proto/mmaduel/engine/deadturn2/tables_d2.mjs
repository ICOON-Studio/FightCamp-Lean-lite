// DEADTURN2 tables: MMA_ROWS=E:/FightCamp/wt_tmp/DEADTURN2/rows node deadturn2/tables_d2.mjs d2_CTL,d2_MRH,... [--detail] > docs/deadturn2/tables.md
// READCARD1's measure() (release gates, bar, plans) + TOURNEY1's old dead-turn count + the designer's split (taxo_d2.mjs) from the
// LOOKAHEAD v LOOKAHEAD pairs, by fighter / opponent / place / round, the bots of the premium rows, illegal reasons, useful reasons.
import { measure, gateTable, leverTable, fighterLine } from '../v14/tables14.mjs';
import { deadOf } from '../tourney1/tables_t1.mjs';
import { pct, SHORT, FIGHTERS } from '../v11/report.mjs';
import { BUCKETS } from './taxo_d2.mjs';
const F = ['pressure_boxer', 'kickboxer', 'chain_wrestler', 'bjj_technician'], S = { pressure_boxer: 'Boxer', kickboxer: 'Kickboxer', chain_wrestler: 'Wrestler', bjj_technician: 'BJJ' };
const add = (o, k, v) => { const x = o[k] || (o[k] = BUCKETS.map(() => 0)); v.forEach((n, i) => { x[i] += n; }); };
export function splitOf(rows) {
  const by = { all: {}, f: {}, o: {}, place: {}, round: {}, bot: {}, seat: {}, fplace: {} }, why = {}, use = {}, hand = {};
  let chg = 0, moves = 0, swaps = 0, swapped = 0, pass = [0, 0], acts = 0;
  for (const r of rows) {
    const t = r.t2;
    for (const [k, v] of Object.entries(t.k)) {
      const [f, o, pl, rd, bot, seat] = k.split('|');
      add(by.all, 'all', v); add(by.f, f, v); add(by.o, o, v); add(by.round, rd, v); add(by.bot, bot, v); add(by.seat, seat, v);
      const pp = /^STANDING_|CLINCH|KNOCK/.test(pl) ? pl : 'GROUND'; add(by.place, pp, v); add(by.fplace, f + ' ' + pp, v);
    }
    for (const [k, n] of Object.entries(t.why)) why[k] = (why[k] || 0) + n;
    for (const [k, n] of Object.entries(t.use)) use[k] = (use[k] || 0) + n;
    for (const [b, h] of Object.entries(t.hand)) { const x = hand[b] || (hand[b] = [0, 0, 0, 0, 0]); h.forEach((n, i) => { x[i] += n; }); }
    chg += t.chg; moves += t.moves; swaps += t.swap[0]; swapped += t.swap[1]; pass[0] += t.pass[0]; pass[1] += t.pass[1]; acts += t.acts;
  }
  const sh = (v) => { const n = v.reduce((a, b) => a + b, 0); return { n, p: v.map((x) => x / n), es: (v[0] + v[2]) / n, noatk: (v[0] + v[1]) / n, strictS: (v[0] + v[2] + v[3]) / n }; };
  const shares = {};
  for (const [g, o] of Object.entries(by)) { shares[g] = {}; for (const [k, v] of Object.entries(o)) shares[g][k] = sh(v); }
  const n = rows.length;
  return { shares, why, use, hand, chg: chg / n, moves: moves / n, swaps: swaps / n, swapped: swapped / n, pass, acts, bouts: n };
}
const row = (nm, s) => '| ' + nm + ' | ' + s.p.map(pct).join(' | ') + ' | **' + pct(s.es) + '** | ' + pct(s.strictS) + ' | ' + pct(s.noatk) + ' | ' + s.n + ' |';
const HEAD = '| | ' + BUCKETS.join(' | ') + ' | EMPTY+SINGLE | + CHOICE1 (strict) | no attack (EMPTY+NOATK) | turns |\n|---|' + BUCKETS.map(() => '---:').join('|') + '|---:|---:|---:|---:|';
export function splitTable(ms) {
  const o = [HEAD];
  for (const m of ms) o.push(row(m.nm, m.sp.shares.all.all));
  return o.join('\n');
}
export function fighterSplit(ms) {
  const o = ['| arm | ' + F.map((f) => S[f] + ' E+S / no attack').join(' | ') + ' | range changes a bout | moves played a bout | swaps a bout (cards) |', '|---|' + F.map(() => '---:').join('|') + '|---:|---:|---:|'];
  for (const m of ms) o.push('| ' + m.nm + ' | ' + F.map((f) => { const s = m.sp.shares.f[f]; return s ? pct(s.es) + ' / ' + pct(s.noatk) : '-'; }).join(' | ') + ' | ' + m.sp.chg.toFixed(2) + ' | ' + m.sp.moves.toFixed(2) + ' | ' + m.sp.swaps.toFixed(2) + ' (' + m.sp.swapped.toFixed(2) + ') |');
  return o.join('\n');
}
export function detail(m) {
  const o = ['#### ' + m.nm + ': the split by group (pairs, LOOKAHEAD v LOOKAHEAD)', HEAD];
  for (const g of ['f', 'o', 'place', 'round', 'seat', 'fplace']) for (const [k, s] of Object.entries(m.sp.shares[g]).sort()) o.push(row(g + ' ' + (S[k] || k), s));
  const top = (obj, n) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => k + ' ' + v).join('; ');
  o.push('', 'Why hand cards could not be played (fighter|card|reason, count of turns): ' + top(m.sp.why, 24));
  o.push('', 'Useful non-attacks counted (fighter|card|reason): ' + top(m.sp.use, 24));
  o.push('', 'Hand at the turn start by bucket (hand / draw pile / discard / legal basics): ' + Object.entries(m.sp.hand).map(([b, h]) => b + ' ' + [1, 2, 3, 4].map((i) => (h[i] / h[0]).toFixed(1)).join('/')).join('; '));
  o.push('', 'Passes: forced ' + m.sp.pass[0] + ', voluntary ' + m.sp.pass[1] + ' of ' + m.sp.acts + ' turns.');
  return o.join('\n');
}
export function readTable(ms) {
  const o = ['| arm | Read premium | reads a bout | answers after a Read a bout | answered (any) a bout | feints baited a bout | answer fit share | KO / TKO / SUB / decision | finishes |', '|---|---:|---:|---:|---:|---:|---:|---|---:|'];
  for (const m of ms) {
    const P = m.R.pairs, n = P.length, s = (fn) => P.reduce((a, r) => a + fn(r), 0) / n, fin = m.g.fin;
    const fit = P.reduce((a, r) => a + r.rxFit[0] + r.rxFit[1], 0) / Math.max(1, P.reduce((a, r) => a + r.rxOpp[0] + r.rxOpp[1], 0));
    o.push('| ' + m.nm + ' | ' + (100 * m.rp - 50).toFixed(1) + ' | ' + s((r) => r.reads[0] + r.reads[1]).toFixed(2) + ' | ' + s((r) => r.readReacts[0] + r.readReacts[1]).toFixed(2) + ' | ' + s((r) => r.reacts[0] + r.reacts[1]).toFixed(2)
      + ' | ' + s((r) => r.baited[0] + r.baited[1]).toFixed(2) + ' | ' + pct(fit) + ' | ' + [fin.share.KO, fin.share.TKO, fin.share.SUB, fin.share.DECISION].map(pct).join(' / ') + ' | ' + pct(fin.finish) + ' |');
  }
  return o.join('\n');
}
export function balTable(ms) {
  const o = ['| arm | release gates | Boxer / Kickboxer / Wrestler / BJJ | beats all three | worst pairing | best fixed plan (worst deck) | L v GREEDY | old dead turns (0-1 attacks) |', '|---|---:|---|---|---|---|---:|---:|'];
  for (const m of ms) {
    const ft = m.g.ft, bp = m.R.top.length ? Object.entries(m.g.bp.best).sort((a, b) => b[1][1] - a[1][1])[0] : null;
    o.push('| ' + m.nm + ' | ' + m.g.nPass + '/' + m.g.nGates + ' | ' + FIGHTERS.map((f) => pct(ft.win[f])).join(' / ') + ' | ' + (ft.beatsAll.length ? 'FAIL ' + ft.beatsAll.map((f) => SHORT[f]).join(',') : 'none') + ' | ' + ft.maxPair + ' ' + pct(ft.maxSide)
      + ' | ' + (bp ? bp[1][0] + ' ' + SHORT[bp[0]] + ' ' + pct(bp[1][1]) : '(screen: no grid)') + ' | ' + pct(m.lg) + ' | ' + pct(m.dead.rate) + ' |');
  }
  return o.join('\n');
}
export function measureD2(nm) { const m = measure(nm); if (!m) return null; m.dead = deadOf(m.R.pairs); m.sp = splitOf(m.R.pairs); m.spPrem = splitOf(m.R.prem); return m; }
if (process.argv[1] && process.argv[1].endsWith('tables_d2.mjs')) {
  const ms = process.argv[2].split(',').map(measureD2).filter(Boolean);
  const out = ['### The split (all turns of the LOOKAHEAD v LOOKAHEAD pairs; E+S = forced empty + single option)\n', splitTable(ms),
    '\n### By fighter (E+S / no attack) and positioning\n', fighterSplit(ms), '\n### Balance\n', balTable(ms), '\n### Reads and finishes\n', readTable(ms),
    '\n### Release gates side by side\n', gateTable(ms), '\n### The READCARD1 bar\n', leverTable(ms), '\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n')];
  if (process.argv.includes('--detail')) for (const m of ms) { out.push('\n' + detail(m)); out.push('\nThe same split on the premium rows by bot: ' + Object.entries(m.spPrem.shares.bot).map(([k, s]) => k + ' E+S ' + pct(s.es) + ' no attack ' + pct(s.noatk)).join('; ')); }
  for (const m of ms) { const a = m.sp.shares.all.all; out.push('RESULT_ROW ' + m.nm + ' E+S ' + pct(a.es) + ' noattack ' + pct(a.noatk) + ' worstF_ES ' + pct(Math.max(...F.map((f) => m.sp.shares.f[f].es))) + ' gates ' + m.g.nPass + '/' + m.g.nGates + ' finishes ' + pct(m.g.fin.finish) + ' premium ' + (100 * m.rp - 50).toFixed(1) + ' beatsAll ' + (m.g.ft.beatsAll.map((f) => SHORT[f]).join(',') || 'none') + ' chg ' + m.sp.chg.toFixed(2)); }
  console.log(out.join('\n'));
}

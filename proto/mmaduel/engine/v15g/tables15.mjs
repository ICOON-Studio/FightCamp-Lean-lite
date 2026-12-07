// GUARDPOOL1 tables: MMA_ROWS=E:/FightCamp/wt_tmp/GUARDPOOL1 node v15g/tables15.mjs <label,label,...> [--plans]
// = READCARD1's bar and release gates (v14/tables14.mjs measure) + the Guard rows: the answer mix (no kind above 60%), the best answer
// for a many-hits turn v a one-shot turn, the zone guess, the pools, Reads earned / spent, round 3, always Guard / always Basic Cover.
import { measure, leverTable, gateTable, planBlock, fighterLine } from '../v14/tables14.mjs';
import { pct, planTable, premium, FIGHTERS, SHORT } from '../v11/report.mjs';

const sum = (rows, fn) => rows.reduce((a, r) => a + fn(r), 0);
const KINDS = ['COVER', 'GUARD', 'GUARD_ZONE', 'GUARD_COVER', 'SPEC'];
export const KNAME = { COVER: 'Basic Cover', GUARD: 'Guard', GUARD_ZONE: 'zone Guard', GUARD_COVER: 'Basic Cover (a Guard)', SPEC: 'specialist card', NONE: 'no answer' };
export function guardMeasure(m) {
  const P = m.R.pairs, n = P.length, ans = {}, tt = {};
  for (const r of P) {
    for (const [k, v] of Object.entries(r.ans || {})) ans[k] = (ans[k] || 0) + v;
    for (const [k, v] of Object.entries(r.tt || {})) { const t = tt[k] || (tt[k] = [0, 0, 0]); t[0] += v[0]; t[1] += v[1]; t[2] += v[2]; }
  }
  const tot = Object.values(ans).reduce((a, b) => a + b, 0) || 1;
  const mix = Object.fromEntries(KINDS.filter((k) => ans[k]).map((k) => [k, ans[k] / tot]));
  const top = Object.entries(mix).sort((a, b) => b[1] - a[1])[0] || ['-', 0];
  // per turn type: each answer's share of that type's turns and the damage taken / hit back a turn
  const types = {};
  for (const [k, v] of Object.entries(tt)) { const [ty, a] = k.split('|'); (types[ty] = types[ty] || {})[a] = { n: v[0], taken: v[1] / v[0], back: v[2] / v[0] }; }
  const pick = (ty) => {
    const T = types[ty] || {}, ansd = Object.entries(T).filter(([a]) => a !== 'NONE'), all = Object.values(T).reduce((a, b) => a + b.n, 0);
    const chosen = ansd.sort((a, b) => b[1].n - a[1].n)[0];
    const best = Object.entries(T).filter(([, v]) => v.n >= 30).sort((a, b) => (a[1].taken - a[1].back) - (b[1].taken - b[1].back))[0];
    return { all, chosen: chosen ? chosen[0] : '-', chosenShare: chosen ? chosen[1].n / Math.max(1, all - (T.NONE ? T.NONE.n : 0)) : 0, best: best ? best[0] : '-', T };
  };
  const many = pick('MANY'), one = pick('ONE'), big = pick('ONEBIG');
  const zt = sum(P, (r) => r.zoneTurns || 0), zo = sum(P, (r) => r.zoneOff || 0);
  const planMax = (k) => (m.pt[k] ? Math.max(...Object.values(m.pt[k])) : NaN);
  const best = (pref) => { const ks = Object.keys(m.pt).filter((k) => k.split('/')[1] === pref); return ks.length ? Math.max(...ks.map(planMax)) : NaN; };
  return {
    mix, top, maxOk: top[1] <= 0.6, many, one, big, differ: many.chosen !== big.chosen && big.all >= 30 ? true : many.chosen !== one.chosen,
    zoneOff: zt ? zo / zt : NaN, zoneTurns: zt / n, soakG: sum(P, (r) => (r.soak ? r.soak.guard : 0)) / n, soakP: sum(P, (r) => (r.soak ? r.soak.passive : 0)) / n,
    gset: sum(P, (r) => r.gset || 0) / n, breath: sum(P, (r) => r.rxBreath || 0) / n, answers: tot / n,
    alwaysGuard: best('GUARD'), alwaysCover: best('COVER'), alwaysRead: Math.max(...Object.keys(m.pt).filter((k) => k.endsWith('/READ') && k.split('/')[1] === 'FIRST').map(planMax)),
  };
}
const f1 = (x) => (x == null || isNaN(x) ? '-' : x.toFixed(1)), f2 = (x) => (x == null || isNaN(x) ? '-' : x.toFixed(2));
export function guardTable(ms) {
  const o = ['| arm | answer mix (share of answers) | max kind <= 60 | many-hits turn: most chosen / least damage | one-shot turn (one strike; dmg 5+) : most chosen / least damage | answers differ | zone guessed wrong | Guard soaked a bout | passive soaked | breath on answers | always Guard (best deck) | always Basic Cover | always Read first |',
    '|---|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|'];
  for (const m of ms) {
    const g = m.gm;
    o.push('| ' + m.nm + ' | ' + Object.entries(g.mix).sort((a, b) => b[1] - a[1]).map(([k, v]) => KNAME[k] + ' ' + pct(v)).join(', ') + ' | ' + (g.maxOk ? 'ok ' : 'X ') + pct(g.top[1])
      + ' | ' + KNAME[g.many.chosen] + ' / ' + (KNAME[g.many.best] || '-') + ' | ' + KNAME[g.one.chosen] + ' / ' + (KNAME[g.one.best] || '-') + ' (big: ' + (KNAME[g.big.chosen] || '-') + ' / ' + (KNAME[g.big.best] || '-') + ')'
      + ' | ' + (g.differ ? 'yes' : 'no') + ' | ' + (isNaN(g.zoneOff) ? '-' : pct(g.zoneOff) + '%') + ' | ' + f2(g.soakG) + ' | ' + f2(g.soakP) + ' | ' + f2(g.breath) + ' | ' + pct(g.alwaysGuard) + ' | ' + pct(g.alwaysCover) + ' | ' + pct(g.alwaysRead) + ' |');
  }
  return o.join('\n');
}
export function loopTable(ms) {
  const o = ['| arm | Reads earned a bout | Reads spent a bout | round 3 reached | finishes | Guard set a bout | answers a bout |', '|---|---:|---:|---:|---:|---:|---:|'];
  for (const m of ms) o.push('| ' + m.nm + ' | ' + f2(m.reads.earned) + ' | ' + f2(m.reads.spent) + ' | ' + pct(m.g.fin.round3) + ' | ' + pct(m.g.fin.finish) + ' | ' + f2(m.gm.gset) + ' | ' + f2(m.gm.answers) + ' |');
  return o.join('\n');
}
export function turnTable(m) {
  const o = ['| turn type | answer | turns | damage taken a turn | hit back a turn |', '|---|---|---:|---:|---:|'];
  for (const [ty, G] of [['many hits (2+ strikes)', m.gm.many], ['one strike (dmg 2-4)', m.gm.one], ['one big shot (dmg 5+)', m.gm.big]])
    for (const [a, v] of Object.entries(G.T).sort((x, y) => y[1].n - x[1].n)) o.push('| ' + ty + ' | ' + KNAME[a] + ' | ' + v.n + ' | ' + f2(v.taken) + ' | ' + f2(v.back) + ' |');
  return o.join('\n');
}
export function measure15(nm) { const m = measure(nm); if (!m) return null; m.gm = guardMeasure(m); m.newBar = m.gm.maxOk && m.gm.differ; return m; }
// the final report: node v15g/tables15.mjs --final  (V14F = v14 at the same scale and bots; FINAL15 = rules_v15g.json)
function finalReport() {
  const ms = ['V14F', 'FINAL15'].map(measure15).filter(Boolean), out = [], F3 = String.fromCharCode(96).repeat(3);
  out.push('## Release gates and the bar: v14 / v15g candidate (full instrument)\n', gateTable(ms));
  out.push('\n## The bar row\n', leverTable(ms));
  out.push('\n## The answer as a choice\n', guardTable(ms));
  out.push('\n## Loops: Reads, round 3, finishes\n', loopTable(ms));
  out.push('\n## Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
  for (const m of ms) out.push('\n## Turn types on ' + m.nm + ' (LOOKAHEAD v LOOKAHEAD; damage taken / hit back by the defender in that turn)\n', turnTable(m));
  const fin = ms.find((m) => m.nm === 'FINAL15');
  if (fin && fin.R.grid.length) {
    const gt = planTable(fin.R.grid), mx = (v) => Math.max(...Object.values(v));
    out.push('\n## The whole fixed grid on FINAL15 (' + Object.keys(gt).length + ' plans, n=100 a deck v LOOKAHEAD; the 20 best by their best deck)\n', F3);
    for (const [name, v] of Object.entries(gt).sort((a, b) => mx(b[1]) - mx(a[1])).slice(0, 20)) out.push(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(mx(v)));
    out.push(F3);
    const cls = (p) => Object.entries(gt).filter(([k]) => p(k)).map(([k, v]) => [k, mx(v)]).sort((a, b) => b[1] - a[1])[0];
    for (const [lab, p] of [['always Guard', (k) => k.split('/')[1] === 'GUARD'], ['always Basic Cover', (k) => k.split('/')[1] === 'COVER'], ['always Read the first attack', (k) => k.endsWith('/READ') && k.split('/')[1] === 'FIRST'], ['never answer', (k) => k.split('/')[1] === 'NEVER']]) { const b = cls(p); if (b) out.push('- best ' + lab + ' plan on the grid: ' + b[0] + ' ' + pct(b[1])); }
  }
  for (const m of ms) if (m.R.top.length) {
    out.push('\n## The picked plans re-run on fresh seeds on ' + m.nm + ' (v LOOKAHEAD, n=400 a deck)\n', planBlock(m, m.R.top));
    const L = m.pt.LOOKAHEAD;
    if (L) out.push('\nBest plan minus LOOKAHEAD with the same deck: ' + FIGHTERS.map((f) => SHORT[f] + ' ' + m.g.bp.best[f][0] + ' ' + ((m.g.bp.best[f][1] - L[f]) * 100).toFixed(1)).join('; '));
  }
  for (const m of ms) if (m.R.pol.length) {
    const byPol = {};
    for (const r of m.R.pol) (byPol[r.pol] = byPol[r.pol] || []).push(r);
    out.push('\n## Policies on ' + m.nm + ' (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy\'s seat)\n');
    out.push('| policy | score v LOOKAHEAD | Reads earned | Reads spent | answers a bout | Basic Cover | Guard or specialist |\n|---|---:|---:|---:|---:|---:|---:|');
    for (const [name, rows] of Object.entries(byPol)) {
      const S = (r) => r.strongSeat, n = rows.length, a = (fn) => rows.reduce((x, r) => x + fn(r), 0) / n;
      out.push('| ' + name + ' | ' + pct(a((r) => (r.winner === S(r) ? 1 : r.winner < 0 ? 0.5 : 0))) + ' | ' + a((r) => (r.earned ? r.earned[S(r)] : 0)).toFixed(2) + ' | ' + a((r) => r.reads[S(r)]).toFixed(2)
        + ' | ' + a((r) => r.reacts[S(r)]).toFixed(2) + ' | ' + a((r) => r.coverUsed[S(r)]).toFixed(2) + ' | ' + a((r) => r.specReacts[S(r)]).toFixed(2) + ' |');
    }
  }
  out.push('\n## Skill rows (seats swapped, 16 pairings x n=50)\n', '| row (first bot\'s score) | ' + ms.map((m) => m.nm).join(' | ') + ' |', '|---|' + ms.map(() => '---:').join('|') + '|');
  const keys = [...new Set(ms.flatMap((m) => Object.keys(premium(m.R.prem))))];
  for (const k of keys) out.push('| ' + k + ' | ' + ms.map((m) => pct(premium(m.R.prem)[k])).join(' | ') + ' |');
  for (const m of ms) out.push('RESULT_ROW ' + m.nm + ' bar ' + m.nBar + '/7 gates ' + m.g.nPass + '/' + m.g.nGates + ' answer max ' + m.gm.top[0] + ' ' + pct(m.gm.top[1]) + ' differ ' + m.gm.differ);
  return out.join('\n');
}
if (process.argv[1] && process.argv[1].endsWith('tables15.mjs') && process.argv[2] === '--final') console.log(finalReport());
else if (process.argv[1] && process.argv[1].endsWith('tables15.mjs')) {
  const ms = process.argv[2].split(',').map(measure15).filter(Boolean);
  const out = [];
  out.push('### The bar (READCARD1 bar + release gates)\n', leverTable(ms));
  out.push('\n### The answer as a choice (LOOKAHEAD v LOOKAHEAD pairs)\n', guardTable(ms));
  out.push('\n### Loops: Reads, round 3, finishes\n', loopTable(ms));
  out.push('\n### Release gates side by side\n', gateTable(ms));
  out.push('\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
  if (process.argv.includes('--turns')) for (const m of ms) out.push('\n#### Turn types on ' + m.nm + '\n', turnTable(m));
  if (process.argv.includes('--plans')) for (const m of ms) if (m.R.top.length) out.push('\n#### Fixed plans on ' + m.nm + ' (v LOOKAHEAD)\n', planBlock(m, m.R.top));
  for (const m of ms) out.push('RESULT_ROW ' + m.nm + ' bar ' + m.nBar + '/7 gates ' + m.g.nPass + '/' + m.g.nGates + ' answer max ' + m.gm.top[0] + ' ' + pct(m.gm.top[1]) + ' differ ' + m.gm.differ);
  console.log(out.join('\n'));
}

// DECKPICK1 table: node run/table.mjs <runs.jsonl>... -> the picker table (run wins, win rate by bout, per fighter, card
// pick shares: taken / shown for every card shown at least 20 times), as text and as JSON (--json f).
import { readFileSync, writeFileSync } from 'node:fs';
const args = process.argv.slice(2), files = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--json');
const ji = args.indexOf('--json'), jout = ji >= 0 ? args[ji + 1] : null;
const rows = files.flatMap((f) => readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
const pct = (a, b) => (b ? (100 * a / b) : NaN);
const f1 = (x) => (Number.isFinite(x) ? x.toFixed(1) : '-');
const out = {}, lines = [];
const pickers = [...new Set(rows.map((r) => r.picker))], fighters = [...new Set(rows.map((r) => r.fid))];
const B = Math.max(...rows.map((r) => r.results.length));
for (const k of pickers) {
  const R = rows.filter((r) => r.picker === k);
  const wins = R.reduce((a, r) => a + r.wins, 0), bouts = R.reduce((a, r) => a + r.results.length, 0);
  const byBout = Array.from({ length: B }, (_, i) => pct(R.reduce((a, r) => a + (r.results[i] || 0), 0), R.length));
  const byF = Object.fromEntries(fighters.map((f) => { const S = R.filter((r) => r.fid === f); return [f, pct(S.reduce((a, r) => a + r.wins, 0), S.reduce((a, r) => a + r.results.length, 0))]; }));
  const shown = {}, taken = {};
  let skips = 0, stops = 0;
  for (const r of R) for (const p of r.picks) { stops++; if (!p.took) skips++; for (const id of new Set(p.cards)) shown[id] = (shown[id] || 0) + 1; if (p.took) taken[p.took] = (taken[p.took] || 0) + 1; }
  const share = Object.keys(shown).filter((id) => shown[id] >= 20).map((id) => [id, pct(taken[id] || 0, shown[id]), shown[id]]).sort((a, b) => b[1] - a[1]);
  const removes = R.reduce((a, r) => a + r.removed.length, 0) / R.length, deck = R.reduce((a, r) => a + r.deck, 0) / R.length;
  out[k] = { runs: R.length, runWins: pct(wins, bouts), byBout, byFighter: byF, spreadFighters: Math.max(...Object.values(byF)) - Math.min(...Object.values(byF)), skips: pct(skips, stops), topShare: share[0] || null, shares: share, removesPerRun: removes, deckEnd: deck };
  lines.push(k.padEnd(7) + ' runs ' + R.length + ' | run wins ' + f1(out[k].runWins) + '% | by bout ' + byBout.map(f1).join(' ') + ' | bout8-bout1 ' + f1(byBout[B - 1] - byBout[0])
    + ' | fighters ' + fighters.map((f) => f.replace('fighter_', '').split('_')[0] + ' ' + f1(byF[f])).join(', ') + ' (spread ' + f1(out[k].spreadFighters) + ')'
    + ' | skips ' + f1(out[k].skips) + '% | removals/run ' + removes.toFixed(2) + ' | deck at end ' + deck.toFixed(1)
    + ' | top pick share ' + (share[0] ? share[0][0] + ' ' + f1(share[0][1]) + '% of ' + share[0][2] : '-'));
}
if (out.GREEDY && out.NEVER) lines.push('GREEDY v NEVER: ' + f1(out.GREEDY.runWins - out.NEVER.runWins) + ' points of run wins');
if (out.THIN && out.NEVER) lines.push('THIN v NEVER: ' + f1(out.THIN.runWins - out.NEVER.runWins) + ' points');
if (out.RANDOM && out.NEVER) lines.push('RANDOM v NEVER: ' + f1(out.RANDOM.runWins - out.NEVER.runWins) + ' points');
console.log(lines.join('\n'));
if (jout) writeFileSync(jout, JSON.stringify(out, null, 1) + '\n');

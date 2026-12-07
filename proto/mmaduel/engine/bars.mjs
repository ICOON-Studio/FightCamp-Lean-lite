// The verdict bars (TASK_MMACORE1). node bars.mjs <pairs.jsonl> <premium.jsonl> <top.jsonl> | node bars.mjs arms
import { load, fighterTable, finishTable, firstActivator, planTable, premium, FIGHTERS, SHORT } from './report.mjs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const DIR = process.env.MMA_ROWS || join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'docs', 'mmacore1');
const pct = (x) => (100 * x).toFixed(1);

export function bars(pairs, prem, top) {
  const ft = fighterTable(pairs), fin = finishTable(pairs), fa = firstActivator(pairs);
  const pt = planTable(top), pr = premium(prem);
  const wins = FIGHTERS.map((f) => ft.win[f]);
  const best = {}, rel = {};
  for (const f of FIGHTERS) {
    let bp = null, bv = -1;
    for (const [p, v] of Object.entries(pt)) if (p !== 'LOOKAHEAD' && p !== 'GREEDY' && v[f] > bv) { bv = v[f]; bp = p; }
    best[f] = [bp, bv]; rel[f] = bv - (pt.LOOKAHEAD ? pt.LOOKAHEAD[f] : NaN);
  }
  const strike = (ft.win.fighter_pressure_boxer + ft.win.fighter_kickboxer) / 2, grap = (ft.win.fighter_chain_wrestler + ft.win.fighter_bjj_technician) / 2;
  const worstPlan = Math.max(...FIGHTERS.map((f) => best[f][1]));
  const out = [
    ['Each fighter 45-55%', FIGHTERS.map((f) => SHORT[f] + ' ' + pct(ft.win[f])).join(', '), wins.every((w) => w >= 0.45 && w <= 0.55)],
    ['No fighter beats all three', ft.beatsAll.map((f) => SHORT[f]).join(', ') || 'none', ft.beatsAll.length === 0],
    ['Best fixed plan <= 60% v LOOKAHEAD, every deck', FIGHTERS.map((f) => SHORT[f] + ' ' + best[f][0] + ' ' + pct(best[f][1])).join('; '), worstPlan <= 0.6],
    ['(read) best plan minus LOOKAHEAD with the same deck', FIGHTERS.map((f) => SHORT[f] + ' ' + (rel[f] >= 0 ? '+' : '') + pct(rel[f])).join(', '), null],
    ['Finish rate 25-60%', pct(fin.finish), fin.finish >= 0.25 && fin.finish <= 0.6],
    ['Most finishes in rounds 2-3', pct(fin.late) + '% of finishes', fin.late > 0.5 && fin.finish > 0],
    ['Draws < 5% (decision share ' + pct(fin.share.DECISION) + ')', pct(fin.share.DRAW), fin.share.DRAW < 0.05],
    ['First activator 47-53%', pct(fa), fa >= 0.47 && fa <= 0.53],
    ['Skill premium LOOKAHEAD >= 65% v GREEDY', pct(pr['LOOKAHEAD v GREEDY']) + ' (GREEDY v RANDOM ' + pct(pr['GREEDY v RANDOM']) + ', LOOKAHEAD v RANDOM ' + pct(pr['LOOKAHEAD v RANDOM']) + ')', pr['LOOKAHEAD v GREEDY'] >= 0.65],
    ['Striking-first and grappling-first decks >= 40%', 'striking ' + pct(strike) + ', grappling ' + pct(grap), strike >= 0.4 && grap >= 0.4],
  ];
  return { rows: out, best, rel, nPass: out.filter((r) => r[2] === true).length, nBars: out.filter((r) => r[2] !== null).length,
    key: { fighterSpread: Math.max(...wins) - Math.min(...wins), worstPlan, finish: fin.finish, draw: fin.share.DRAW, first: fa, prem: pr['LOOKAHEAD v GREEDY'], grap, strike } };
}
export const md = (b) => '| bar | number | verdict |\n|---|---|---|\n' + b.rows.map(([k, v, ok]) => '| ' + k + ' | ' + v + ' | ' + (ok === null ? 'read' : ok ? 'PASS' : 'FAIL') + ' |').join('\n') + '\n';

const a = process.argv.slice(2);
if (a[0] === 'arms') {
  let t = '| ruleset | arm | bars passed | fighter spread (max-min) | best fixed plan (worst deck) | finish | draws | first activator | LOOKAHEAD v GREEDY | striking / grappling |\n|---|---|---:|---:|---:|---:|---:|---:|---:|---|\n';
  for (const rs of ['literal', 'exitsplus']) for (const arm of ['BASE', 'A3', 'H22', 'REC1', 'TOK2', 'JTD4', 'MOM2']) {
    const f = (k) => join(DIR, 'arm_' + k + '_' + rs + '_' + arm + '.jsonl');
    const b = bars(load(f('pairs')), load(f('premium')), load(f('top')));
    const k = b.key;
    t += '| ' + rs + ' | ' + arm + ' | ' + b.nPass + '/' + b.nBars + ' | ' + pct(k.fighterSpread) + ' | ' + pct(k.worstPlan) + ' | ' + pct(k.finish) + ' | ' + pct(k.draw) + ' | ' + pct(k.first) + ' | ' + pct(k.prem) + ' | ' + pct(k.strike) + ' / ' + pct(k.grap) + ' |\n';
  }
  console.log(t);
} else if (a.length === 3) {
  const b = bars(load(a[0]), load(a[1]), load(a[2]));
  console.log(md(b)); console.log('passed ' + b.nPass + '/' + b.nBars);
}

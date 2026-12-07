// MMACORE2 diagnostic arms table (v11x + one change each; NOT spec rules). node v11/diag.mjs
import { join } from 'node:path';
import { load, fighterTable, finishTable, strikerVsGrappler, premium, FIGHTERS, pct } from './report.mjs';
const D = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE2';
const ARMS = [['BASE', 'pairs_v11x', 'premium_v11x'], ['DRAW2', 'diag_pairs_DRAW2', 'diag_prem_DRAW2'], ['HP67', 'diag_pairs_HP67', 'diag_prem_HP67'],
  ['READ2', 'diag_pairs_READ2', 'diag_prem_READ2'], ['D2HP', 'diag_pairs_D2HP', 'diag_prem_D2HP'], ['D2HPR', 'diag_pairs_D2HPR', 'diag_prem_D2HPR'],
  ['STALLBOTH', 'diag_pairs_STALLBOTH', 'diag_prem_STALLBOTH'], ['SUB3', 'diag_pairs_SUB3', 'diag_prem_SUB3'], ['D2HPS', 'diag_pairs_D2HPS', 'diag_prem_D2HPS'], ['D2HPS3', 'diag_pairs_D2HPS3', 'diag_prem_D2HPS3']];
const extra = load(join(D, 'controls_v11x.jsonl'));
console.log('| arm | Boxer / Kickboxer / Wrestler / BJJ | spread | finish (KO / TKO / SUB) | round 3 reached | decision | draws | idle activations | first-act. decisive | strikers v grapplers | Read premium (L v NOREAD) | oracle v NOREAD | L v GREEDY |');
console.log('|---|---|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const [nm, pf, mf] of ARMS) {
  let rows = load(join(D, pf + '.jsonl'));
  if (nm === 'BASE') rows = rows.filter((r) => r.seedSet === 1);
  const pr = { ...premium(load(join(D, mf + '.jsonl'))), ...(nm === 'BASE' ? premium(extra) : {}) };
  const ft = fighterTable(rows), fin = finishTable(rows), w = FIGHTERS.map((f) => ft.win[f]);
  const idle = rows.reduce((a, r) => a + r.idle[0] + r.idle[1], 0) / rows.length / 24;
  console.log('| ' + nm + ' | ' + w.map(pct).join(' / ') + ' | ' + pct(Math.max(...w) - Math.min(...w)) + ' | ' + pct(fin.finish) + ' (' + [fin.share.KO, fin.share.TKO, fin.share.SUB].map(pct).join(' / ') + ') | ' + pct(fin.round3) + ' | ' + pct(fin.share.DECISION) + ' | ' + pct(fin.share.DRAW) + ' | ' + pct(idle) + ' | ' + pct(fin.firstDecisive) + ' | ' + pct(strikerVsGrappler(rows)) + ' | ' + pct(pr['LOOKAHEAD v LOOKAHEAD_NOREAD']) + ' | ' + pct(pr['LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD']) + ' | ' + pct(pr['LOOKAHEAD v GREEDY']) + ' |');
}

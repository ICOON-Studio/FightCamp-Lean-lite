// MMACORE4 screening rows (combinations, n=150 pairs x 16 + Read rows n=50 x 16): node v13/screen13.mjs > docs/mmacore4/screening.md
import { join } from 'node:path';
import { load, fighterTable, finishTable, strikerVsGrappler, premium, FIGHTERS, SHORT, pct } from '../v11/report.mjs';
const D = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE4';
const ROWS = [
  ['TELLHIDE+SPECCOUNTER', null, 'TELLHIDE_SPECCOUNTER'], ['TELLHIDE+SPECCOUNTER+READS2', null, 'TELLHIDE_SPECCOUNTER_READS2'],
  ['TELLHIDE+SPECCOUNTER+READS2+COVERWEAK', null, 'TELLHIDE_SPECCOUNTER_READS2_COVERWEAK'], ['TELLHIDE+READS2', null, 'TELLHIDE_READS2'],
  ['TELLHIDE+SPECCOUNTER+READS2+SPECX', null, 'TELLHIDE_SPECCOUNTER_READS2_SPECX'], ['TELLHIDE+SPECCOUNTER+READS2+MISFIT', null, 'TELLHIDE_SPECCOUNTER_READS2_MISFIT'],
  ['STRIP = TELLHIDE+SPECCOUNTER+READS2+STAKE3', 'pairs_STRIP', 'STRIP'], ['TELLHIDE+SPECCOUNTER+SPECX', null, 'TELLHIDE_SPECCOUNTER_SPECX'],
  ['TELLHIDE+SPECCOUNTER3+READS2', null, 'TELLHIDE_SPECCOUNTER3_READS2'], ['TELLHIDE+SPECCOUNTER+READS2+SPECX+MISFIT', null, 'TELLHIDE_SPECCOUNTER_READS2_SPECX_MISFIT'],
  ['STRIP1 (counter 1)', 'spairs_STRIP1', null], ['STRIP + decks NOFRAME', 'spairs_STRIP_NOFRAME', null], ['STRIP + decks BJJGUARD', 'spairs_STRIP_BJJGUARD', null],
  ['STRIP + decks MIX1', 'spairs_STRIP_MIX1', null], ['STRIP + decks MIX2', 'spairs_STRIP_MIX2', null], ['ALL3_SPEC + decks MIX2', 'spairs_ALL3_MIX2', null],
  ['TELLHIDE+READS2+STAKE3 (no counter)', 'spairs_TELLHIDE_READS2_STAKE3', 'TELLHIDE_READS2_STAKE3'], ['TELLHIDE+READS2+STAKE3+MISFIT', 'spairs_TELLHIDE_READS2_STAKE3_MISFIT', 'TELLHIDE_READS2_STAKE3_MISFIT'],
  ['TELLHIDE+READS2+STAKE4 (no counter)', 'spairs_TELLHIDE_READS2_STAKE4', 'TELLHIDE_READS2_STAKE4'],
  ['FA2 = STRIP+MUSTSCORE_TB, decks MIX2', 'spairs_FA2', 'FA2'], ['FA3 = same, decks MIX3', 'spairs_FA3', 'FA3'],
  ['FB2 = TELLHIDE+READS2+STAKE4+MUSTSCORE_TB, MIX2', 'spairs_FB2', 'FB2'], ['FB3 = same, MIX3', 'spairs_FB3', 'FB3'],
  ['FA4 = FA, decks MIX4', 'spairs_FA4', 'FA4'], ['FA5 = FA, decks MIX5', 'spairs_FA5', 'FA5'], ['FA6 = FA, decks MIX6', 'spairs_FA6', 'FA6'], ['FA7 = FA, decks MIX7', 'spairs_FA7', 'FA7'],
  ['FA8 = FA, MIX6 + BJJ Power 3 + Boxer Accuracy 3', 'spairs_FA8', 'FA8'], ['FA9 = FA, MIX6 + BJJ Power 3', 'spairs_FA9', 'FA9'],
  ['FA8W = FA8 + COVERWEAK', 'spairs_FA8W', 'FA8W'], ['FA8S = FA8 + STAKE4', 'spairs_FA8S', 'FA8S'], ['FA9S = FA9 + STAKE4', 'spairs_FA9S', 'FA9S'],
  ['FA9S1 = FA9S with counter 1', 'spairs_FA9S1', 'FA9S1'], ['FA10S = FA9S + Wrestler Step-Out', 'spairs_FA10S', 'FA10S'],
  ['FINAL = FA10S with counter 1 (n=500 pairs)', 'pairs_FINAL', 'FINAL'], ['FINAL2 = FINAL + Kickboxer SBK out (n=500)', 'pairs_FINAL2', 'FINAL2'],
  ['FINAL3 = FINAL + A-B-B-A order (n=500)', 'pairs_FINAL3', 'FINAL3'],
];
const out = ['| combination | oracle v NOREAD | Read premium | L v GREEDY | Boxer / Kickboxer / Wrestler / BJJ | strikers v grapplers | max side | beats all three | finish | round 3 | decision | draws |', '|---|---:|---:|---:|---|---:|---|---|---:|---:|---:|---:|'];
for (const [name, pf, pr] of ROWS) {
  const P = pr ? premium(load(join(D, 'prem_' + pr + '.jsonl'))) : {};
  const rows = pf ? load(join(D, pf + '.jsonl')) : [];
  const ft = rows.length ? fighterTable(rows) : null, fin = rows.length ? finishTable(rows) : null;
  out.push('| ' + name + ' | ' + pct(P['LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD']) + ' | ' + (P['LOOKAHEAD v LOOKAHEAD_NOREAD'] != null ? (100 * P['LOOKAHEAD v LOOKAHEAD_NOREAD'] - 50).toFixed(1) : '-') + ' | ' + pct(P['LOOKAHEAD v GREEDY'])
    + ' | ' + (ft ? FIGHTERS.map((f) => pct(ft.win[f])).join(' / ') + ' | ' + pct(strikerVsGrappler(rows)) + ' | ' + ft.maxPair + ' ' + pct(ft.maxSide) + ' | ' + (ft.beatsAll.map((f) => SHORT[f]).join(',') || 'none') + ' | ' + pct(fin.finish) + ' | ' + pct(fin.round3) + ' | ' + pct(fin.share.DECISION) + ' | ' + pct(fin.share.DRAW) : '- | - | - | - | - | - | - | -') + ' |');
}
console.log(out.join('\n'));

// GRAPPLEMAP5 (MMACRIT5 A4): CUT_GRAPH's ways table, generated from WAYS (fight4m_map.mjs) with round 5's switches on. One source.
//   node ops/research/s596_grapplemap/gen_table.mjs [--write]   (--write replaces the text between the GEN:WAYS markers in CUT_GRAPH.md)
import fs from 'node:fs';
import { CARDS, TUNE } from '../../../proto/twohands/core/fight4m_data.mjs';
import { WAYS, NODES, MAP_TUNE, MAP_R5, PTS, CW_N, counterOf } from '../../../proto/twohands/core/fight4m_map.mjs';
Object.assign(TUNE, MAP_TUNE, MAP_R5);
const SK = { bjj: 'jiu-jitsu', wrestle: 'wrestling', any: 'wrestling or jiu-jitsu' };
const CUT5 = ['esc/back/B', 'esc/kob/B', 'esc/half/B', 'tback/side/T', 'atri/mount/T'];
const WMOD = { 'gsub/guard/B': 'mapTriMod', 'kim/guard/B': 'mapKimMod', 'tback/mount/T': 'mapMtbMod', 'kob/side/T': 'mapKobMod' }, XC = { 'mnt/side/T': 'mapMntSideCost', 'tsub/side/T': 'mapTsubSideCost' };
const place = (n) => (n === 'stand' ? 'on the feet' : n === 'hold' ? 'a hold' : NODES[n].n);
const rows = [], cut = [];
for (const w of WAYS) {
  const [id, from, who, to, flip, mod, need, crit, key] = w, k = id + '/' + from + '/' + who, c = CARDS[id];
  if (from === 'turtle' || to === 'turtle') continue; // the Turtle is cut (round 4)
  if (key && !TUNE[key]) { cut.push(c.n + ' from ' + NODES[from].n + ' (switch ' + key + ' off)'); continue; }
  if (TUNE.mapCut5 && CUT5.includes(k)) { cut.push(c.n + ' from ' + NODES[from].n + ' (' + (who === 'T' ? 'top' : 'bottom') + ', round 5)'); continue; }
  const up2 = TUNE.mapNoTurtle && (k === 'esc/side/B' || k === 'esc/kob/B');
  const m = mod + (up2 ? TUNE.mapUpMod : 0) + (TUNE[WMOD[k]] || 0);
  const odds = c.base + (m ? (m > 0 ? ' +' : ' ') + m : '') + (up2 ? ', then ' + TUNE.mapUp2 + ' + 5 x wrestling gap (a miss: he gives his back)' : '');
  const cost = c.cost + (TUNE[XC[k]] || 0) + (id === 'rise' ? TUNE.mapRiseCost || 0 : 0);
  const ends = id === 'grips' ? 'Guard (his Triangle / Kimura ' + TUNE.mapGripsSub + ', your Pass +' + TUNE.mapGripsPass + ' next exchange)' : place(to) + (flip ? ' (he ends on top)' : '') + (crit ? ' (crit: ' + place(crit) + ')' : '');
  const G = { pos: 'ground', node: from, rung: NODES[from].rung, top: 0 }, cw = counterOf(G, who === 'T' ? 0 : 1, id);
  const pts = TUNE.mapDomPts0 && ['mount', 'back'].includes(from) && ['mount', 'back'].includes(to) ? 0 : PTS[id] || 0;
  rows.push('| ' + NODES[from].n + ' | ' + (who === 'T' ? 'top' : 'bottom') + ' | ' + c.n + ' | ' + ends + ' | ' + odds + ' | ' + cost + ' | ' + (up2 ? 'every man' : need ? SK[need[0]] + ' ' + need[1] + '+' : '-') + ' | ' + pts + ' | ' + (cw ? cw.n + (cw.to ? ' -> ' + place(cw.to) : ' (stays)') : '-') + ' |');
}
const head = '| place | who | card | ends in | odds (card + place) | stamina | in the hand from | points | his counter (where it lands) |\n|---|---|---|---|---|---|---|---|---|';
const notes = ['', 'Generated ' + new Date().toISOString().slice(0, 10) + ' by ops/research/s596_grapplemap/gen_table.mjs from WAYS with round 5 on (' + rows.length + ' ways). Not in any hand: ' + (cut.join('; ') || 'none') + '.',
  'A counter costs 1 + its stop chance / ' + TUNE.mapCwPay + ' stamina (' + (TUNE.mapCwRound ? 'rounded' : 'rounded down') + '); a counter that fails gives the way +' + TUNE.mapCwMiss + (TUNE.mapCwCrit > 1 ? ' and a way that moves lands as a crit (a hold does not)' : ' and it lands as a crit') + '. Beside the counter he may Defend (1 stamina, ' + TUNE.mapCwDef + ' weaker v a shown way that moves, no move, no crit on a miss). Odds add 5 x the skill gap of the card\'s skill.',
  'Break Grips is in the hand only over a guard player (jiu-jitsu ' + (TUNE.mapGuardGP + 1) + '+); a won Pass out of the Guard throws a free Ground Punch only when the man underneath has a guard game (jiu-jitsu ' + TUNE.mapGuardGP + '+). Two quiet exchanges in Guard (the top man works, the man underneath leads nothing) score the top man 1.',
  'A way that works may be followed by one strike: the strike must be legal in the place you START (it is checked before the way is rolled) and counts against that place\'s limit; it is thrown from the new place.',
  'A way that fails on its own dice keeps the lead only if it is a way that moves you (not a hold, Frame, Stand Up or Get Up); one stopped by his counter gives him the lead.',
  'The Arm Drag\'s miss gives the leader\'s GRAPPLE card +' + TUNE.mapDragMiss + ' (a strike gets nothing).'].join('\n');
const table = head + '\n' + rows.join('\n') + '\n' + notes;
if (process.argv.includes('--write')) { const f = new URL('./CUT_GRAPH.md', import.meta.url), t = fs.readFileSync(f, 'utf8'), a = t.indexOf('<!-- GEN:WAYS -->'), b = t.indexOf('<!-- /GEN:WAYS -->');
  if (a < 0 || b < 0) throw new Error('markers missing'); fs.writeFileSync(f, t.slice(0, a + 17) + '\n' + table + '\n' + t.slice(b)); console.log('GEN_TABLE written ' + rows.length + ' ways'); } else console.log(table);

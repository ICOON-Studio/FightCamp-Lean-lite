// Partial SYNERGY2A check: seed-for-seed complete-bout hashes, no Godot.
import assert from 'node:assert/strict';
import { TUNE, newGame, odds, setLead, setAnswer, react, setCorner, cornerAuto, rngOf } from '../../core/fight4_rules.mjs';
import { quickBot, fingerprint } from '../synergy1b_zero.mjs';

const keys = ['stance', 'stOpen', 'stLiver', 'stSparred'];
const saved = Object.fromEntries(keys.map(k => [k, TUNE[k]]));
function bout(a, b, seed, stance, on) {
  Object.assign(TUNE, { stance: on, stOpen: on ? 10 : 0, stLiver: on ? 10 : 0, stSparred: on });
  const G = newGame(a, b, seed), r = [rngOf(seed * 7 + 3), rngOf(seed * 11 + 5)];
  if (stance) for (const f of G.f) f.stance = stance;
  let n = 0;
  while (!G.over && n++ < 6000) {
    if (G.phase === 'lead') setLead(G, quickBot.lead(G, r[G.lead]));
    else if (G.phase === 'answer') setAnswer(G, quickBot.answer(G, r[1 - G.cur.k]));
    else if (G.phase === 'react') react(G, quickBot.react(G, r[G.win.who]));
    else if (G.phase === 'corner') { for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
    else throw Error('unexpected phase ' + G.phase);
  }
  assert(G.over, 'bout ends');
  return fingerprint(G);
}
try {
  let n = 0;
  for (const a of ['silk', 'iron', 'ghost']) for (const b of ['silk', 'iron', 'ghost']) if (a !== b)
    for (const stance of [null, 'orthodox', 'southpaw']) for (const seed of [101, 202]) {
      assert.equal(bout(a, b, seed, stance, 1), bout(a, b, seed, stance, 0), `${a}/${b}/${stance}/${seed}`); n++;
    }
  Object.assign(TUNE, { stance: 0, stOpen: 10, stLiver: 10, stSparred: 1 });
  const G = newGame('silk', 'ghost', 1); G.f[1].stance = 'southpaw';
  const off = JSON.stringify(odds(G, 0, 'jab'));
  Object.assign(TUNE, { stOpen: 0, stLiver: 0, stSparred: 0 });
  assert.equal(JSON.stringify(odds(G, 0, 'jab')), off, 'master switch disables all stance odds');
  console.log(`SYNERGY2A_STANCE_CHECK ok=${n + 1} bad=0`);
} finally { Object.assign(TUNE, saved); }

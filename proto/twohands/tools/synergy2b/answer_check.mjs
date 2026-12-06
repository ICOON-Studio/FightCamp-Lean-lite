// SYNERGY2B answer checks: each answer switch does what its card says, and nothing with the switch 0.   node proto/twohands/tools/synergy2b/answer_check.mjs
import { newGame, setLead, setAnswer, react, answers, odds, clinchP, planLegal, dist, onRopes, RING, TUNE } from '../../core/fight4_rules.mjs';
import { applySpec } from './sim.mjs';
let ok = 0, bad = 0; const t = (name, v) => { if (v) ok++; else { bad++; console.log('BAD ' + name); } };
const ex = (G) => G.round * 1000 + G.ex;
const game = (spec, fx, x) => { applySpec(spec); const G = newGame('silk', 'iron', 1); G.lead = 0; G.x = x; G.f[0].fxOn = fx; G.f[0].fxAt = ex(G); return G; };
const miss = (G) => { G.flipAt = G.rolls + 1; G.flipTo = 100; };
// CUT OFF -> SIDE STEP (a read, rolled on the first punch)
const stopOf = (G, k, id, a) => odds(G, k, id, { def: a, first: true }).stop;
for (const sz of [0, 50]) { const G = game('C@coSide=' + sz, 'cutOff', [6, 8]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); const A = answers(G), has = A.some((a) => a.t === 'side');
  t('side step offered only with coSide (' + sz + ')', has === !!sz); t('no step back while cut off', !A.some((a) => a.t === 'back'));
  if (sz) { t('side step: stop = coSide + 3 x (speed - 5) on the first punch', stopOf(G, 0, 'jab', { t: 'side' }) === sz + 3 * (G.f[1].a.speed - 5));
    t('side step: nothing on the later punches', odds(G, 0, 'cross', { def: { t: 'side' }, first: false }).stop === 0);
    t('side step: caught = +cWrong crit', odds(G, 0, 'jab', { def: { t: 'side' }, first: true }).crit - odds(G, 0, 'jab', { def: { t: 'none' }, first: true }).crit === Math.min(TUNE.cWrong, 60));
    G.f[0].fxCo = 2; G.flipAt = G.rolls + 1; G.flipTo = 1; setAnswer(G, { t: 'side' });
    t('side step made: the counter window opens', G.phase === 'react' && G.win.who === 1 && G.win.kind === 'counter');
    t('side step made: the leader has the ropes behind him', onRopes(G, 0) && dist(G) === 2); t('side step made: the meter resets', !G.f[0].fxCo);
    react(G, { t: 'stay' }); t('side step made: the lead is his', G.lead === 1); } }
{ const G = game('C@coSide=50', 'cutOff', [5, 8]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); miss(G); setAnswer(G, { t: 'side' }); t('side step caught: still on the ropes', onRopes(G, 1)); }
{ const G = game('C@coSide=25', 'cutOff', [5, 8]); G.fxDeny = [0, 1]; setLead(G, { step: 'none', combo: ['jab'] }); t('deny: no side step', !answers(G).some((a) => a.t === 'side')); }
{ const G = game('C@coSide=25', '', [5, 8]); setLead(G, { step: 'none', combo: ['jab'] }); t('no side step when not cut off', !answers(G).some((a) => a.t === 'side')); }
// PICKED APART -> STEP IN
for (const sz of [0, 50]) { const G = game('P@pkIn=' + sz, 'picked', [3, 5]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); t('bitten lead', !!G.cur.fxPk); const has = answers(G).some((a) => a.t === 'jam');
  t('step in offered only with pkIn (' + sz + ')', has === !!sz);
  if (sz) { t('step in: stop = pkIn + 3 x (speed - 5)', stopOf(G, 0, 'jab', { t: 'jam' }) === sz + 3 * (G.f[1].a.speed - 5));
    G.flipAt = G.rolls + 1; G.flipTo = 1; setAnswer(G, { t: 'jam' }); t('step in: one step closer', dist(G) === 1); t('step in made: counter window', G.phase === 'react' && G.win.who === 1);
    react(G, { t: 'stay' }); t('step in made: the lead is his', G.lead === 1); } }
{ const G = game('P@pkIn=20', 'picked', [3, 4]); setLead(G, { step: 'none', combo: ['jab'] }); t('no step in at Close', !answers(G).some((a) => a.t === 'jam')); }
// ROUND 3: the tables turn, the stake
{ const G = game('C@coSide=50,coTurn=1', 'cutOff', [6, 8]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); G.flipAt = G.rolls + 1; G.flipTo = 1; setAnswer(G, { t: 'side' }); react(G, { t: 'stay' });
  t('coTurn: the leader cannot step back next exchange', G.lead === 1 && G.f[1].fxOn === 'cutOff' && G.f[1].fxAt === ex(G)); }
{ const G = game('P@pkIn=50,pkTurn=1', 'picked', [3, 5]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); G.flipAt = G.rolls + 1; G.flipTo = 1; setAnswer(G, { t: 'jam' }); react(G, { t: 'stay' });
  G.lead = 0; t('pkTurn: his jab cards are gone next exchange', !planLegal(G, { step: 'none', combo: ['jab'] }) && !planLegal(G, { step: 'none', combo: ['bjab'] }) && planLegal(G, { step: 'none', combo: ['hook'] })); }
for (const sz of [0, 15]) { const G = game('C@coCrit=' + sz, 'cutOff', [6, 8]); const H = game('C', 'cutOff', [6, 8]); applySpec('C@coCrit=' + sz); t('coCrit: +N crit while it bites (' + sz + ')', odds(G, 0, 'cross').crit - (applySpec('C'), odds(H, 0, 'cross').crit) === sz); }
applySpec('C@coCrit=15'); { const G = game('C@coCrit=15', '', [6, 8]); const v = odds(G, 0, 'cross').crit; applySpec('C'); t('coCrit: nothing when not cut off', v === odds(G, 0, 'cross').crit); }
// ROUND 4: fxDur - the effect lasts until answered
{ const G = game('C@fxDur=3', 'cutOff', [5, 7]); G.ex = 1; t('fxDur: cut off still bites 1 exchange later', !answers((setLead(G, { step: 'none', combo: ['jab'] }), G)).some((a) => a.t === 'back')); }
{ const G = game('C@fxDur=3', 'cutOff', [5, 7]); G.ex = 3; setLead(G, { step: 'none', combo: ['jab'] }); t('fxDur: not after N exchanges', answers(G).some((a) => a.t === 'back')); }
{ const G = game('C@fxDur=3,coSide=50', 'cutOff', [6, 8]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); G.flipAt = G.rolls + 1; G.flipTo = 1; setAnswer(G, { t: 'side' }); if (G.phase === 'react') react(G, { t: 'stay' }); t('fxDur: a made side step ends it', G.f[0].fxOn === ''); }
{ const G = game('P@fxDur=3', 'picked', [3, 5]); setLead(G, { step: 'none', combo: ['jab'] }); t('fxDur: picked apart is not used up by one lead', G.f[0].fxOn === 'picked' && G.cur.fxPk === 1); }
{ const G = game('D@fxDur=3', 'deadArm', [4, 5]); G.lead = 0; setLead(G, { step: 'none', combo: ['jab', 'cross'] }); G.flipAt = G.rolls + 1; G.flipTo = 1; setAnswer(G, { t: 'clinch' }); t('fxDur: a hold that holds ends the dead arm', G.f[0].fxOn === ''); }
{ const G = game('D@fxDur=3', 'deadArm', [4, 5]); G.fxDeny = [0, 1]; G.lead = 0; setLead(G, { step: 'none', combo: ['jab', 'cross'] }); G.flipAt = G.rolls + 1; G.flipTo = 1; setAnswer(G, { t: 'clinch' }); t('fxDur deny: the hold does not end it', G.f[0].fxOn === 'deadArm'); }
// PICKED APART -> COVER UP
for (const on of [0, 1]) { const G = game('P@pkCover=' + on, '', [3, 5]); G.f[0].fxPk = 1; setLead(G, { step: 'none', combo: ['jab'] }); G.flipAt = G.rolls + 1; G.flipTo = 1; setAnswer(G, { t: 'block', zone: 'head' });
  t('cover up wipes the meter only with pkCover (' + on + ')', on ? (G.f[0].fxPk || 0) === 0 : G.f[0].fxPk === 1); }
// DEAD ARM -> ONE-HANDED
for (const sz of [0, 15]) { const G = game('D@daLead=' + sz + ',daCrit=' + sz + ',daClinch=' + sz, 'deadArm', [3, 5]); G.lead = 1;
  const base = (() => { applySpec('D'); const H = game('D', 'deadArm', [3, 5]); H.lead = 1; return [odds(H, 1, 'jab').hit, odds(H, 1, 'jab').crit, clinchP(H.f[1], H)]; })();
  applySpec('D@daLead=' + sz + ',daCrit=' + sz + ',daClinch=' + sz);
  t('dead arm: lead hand +daLead (' + sz + ')', odds(G, 1, 'jab').hit - base[0] === Math.min(sz, 95 - base[0]));
  t('dead arm: lead hand +daCrit (' + sz + ')', odds(G, 1, 'jab').crit - base[1] === sz);
  t('dead arm: clinch +daClinch (' + sz + ')', clinchP(G.f[1], G) - base[2] === sz);
  t('dead arm: not the earner', odds(G, 0, 'jab').hit === (() => { applySpec('D'); const H = game('D', 'deadArm', [3, 5]); const v = odds(H, 0, 'jab').hit; applySpec('D@daLead=' + sz); return v; })());
  if (sz) { applySpec('D@daLead=15,daCrit=15,daClinch=15'); G.fxDeny = [0, 1]; t('deny: no lead-hand bonus', odds(G, 1, 'jab').hit === base[0] && clinchP(G.f[1], G) === base[2]); } }
applySpec('off'); console.log(`SYNERGY2B_ANSWER_CHECK ok=${ok} bad=${bad}`); if (bad) process.exitCode = 1;

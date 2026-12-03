// FIGHT4M check (S594, TASK FIGHT4MMA1): the rules of the open exchange with kicks, clinch ties, ground frame/rungs and hold race, one fact a line.
//   node proto/twohands/core/fight4m_check.mjs   -> FIGHT4M_CHECK ok=<n> bad=0
// Dice are forced where a rule is checked (G.r returns the roll wanted), so a line fails on the rule and never on luck.
import { shootP, stackP, tiesFor, cardCost, newGame, setLead, setAnswer, react, answers, planLegal, odds, godds, dist, CARDS, POOL, TUNE, rngOf, checkP, catchP, blockP, stepP, posOf, setRange, escP, canPlay } from './fight4m_rules.mjs';
import { plansOf, chooseLead, chooseAnswer, randomBot, oddsBot, HABITS, LINES, BOT, planBonus, makeHabits } from './fight4m_bots.mjs';
import { seenKey, hurtLegs } from './fight4m_rules.mjs';
import { teepHabit } from './fight4m_bots.mjs';
// S596 REVISION 4 (FIGHT4MMA4): its switches at their revision-3 values for every older line; the REV4 block at the end turns the defaults back on
const REV4_OFF = { oneTrade: 0, holdSlip: 0, defNoFree: 0, holdHide: 0, ctrlWork: 0, gBody: 0, bodyKickHigh: 0, kneeHidden: 0, lockNeed: 1, outAgainst: 0, riseGuard: 0, riseLead: 0, skillGate: 0, kickOpen: 0, rollAns: 1, scrLet: 1, pullBackAny: 0, fakeShot: 0, tieStart: 0, clinchMax: 2, outLead: 0, riseCard: 0, tapAt: 3, escHold0: 50, escHoldD: 5 }, DEF4 = { ...TUNE }, CARD4 = { squeeze: CARDS.squeeze.base, gsub: CARDS.gsub.base };
Object.assign(TUNE, REV4_OFF); CARDS.squeeze.base = 75; CARDS.gsub.base = 46;
// S596 REVISION 3 (FIGHT4MMA3): its switches at their revision-2 values for the revision-1 and revision-2 lines; the REV3 block at the end turns the defaults back on
const REV3_OFF = { pullSure: 0, pullClinch: 1, tieStart: 1, clinchMax: 3, escHold0: 45, holdGrd0: 35, pullWho: 0, shootAnsBase: 45, triMiss: 1, botTry: 0, legCatch: 0, botBusy: 0, kneeShot0: 60 }, ESC3 = CARDS.esc.base, DEF3 = { ...TUNE };
Object.assign(TUNE, REV3_OFF); CARDS.esc.base = 45;
// S596: lines 1-? test revision 1 with the revision-2 switches OFF; the S596 block at the end tests revision 2 with the defaults ON
const DEF = { ...TUNE }, REV2 = ['teepPushMid', 'teepNoLead', 'legCount', 'checkCounts', 'tieStart', 'pummelFirst', 'bodyLock', 'kneeShot', 'kickHide', 'scramble', 'frameBusy', 'mountBusy', 'sweepFramed'];
for (const k of [...REV2, 'frameUp']) TUNE[k] = 0; TUNE.teepDrain = 1; TUNE.pummelAns0 = 50; TUNE.outLead = 1; TUNE.riseCard = 1; TUNE.ctrlRung = [0, 1, 2]; TUNE.stack0 = 38; /* revision-1 numbers the old lines were written for */ const PLAN0 = BOT.plan; BOT.plan = 0;
let ok = 0, bad = 0;
const await_shoot = (G, id) => shootP(G, 1, id);
const t = (name, cond, extra = '') => { if (cond) ok++; else { bad++; console.log('FAIL ' + name + ' ' + extra); } };
const dice = (G, rolls) => { let i = 0; G.r = () => ((i < rolls.length ? rolls[i++] : 50) - 1) / 100 + 0.001; };
const sw = (o, fn) => { const was = {}; for (const k of Object.keys(o)) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
const at = (d, a = 'blade', b = 'anvil') => { const G = newGame(a, b, 5); G.lead = 0; setRange(G, d); return G; };
const ground = (top, rung, a = 'anvil', b = 'vine') => { const G = newGame(a, b, 5); G.pos = 'ground'; G.top = top; G.rung = rung; setRange(G, 1); return G; };
const clinch = (ties = 0, a = 'anvil', b = 'blade') => { const G = newGame(a, b, 5); G.pos = 'clinch'; G.ties = ties; G.lead = 0; setRange(G, 1); return G; };
const P = (combo, pre = [], extra = {}) => ({ step: pre[0] || 'none', combo, mv: [pre, ...combo.map(() => [])], ...extra });
const snap = (G) => JSON.stringify({ ...G, r: 0 });
const keep = { ...TUNE };
const play = (a, b, s, bots) => { const G = newGame(a, b, s), r = [rngOf(s), rngOf(s + 1)]; let n = 0;
  while (!G.over && n++ < 3000) { if (G.phase === 'lead') setLead(G, bots[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, bots[1 - G.cur.k].answer(G, r[1 - G.cur.k])); else react(G, bots[G.win.who].react(G, r[G.win.who])); } return G; };

// 1 the same seed plays the same bout; random bouts end, in every pairing
{ const A = play('anvil', 'vine', 77, [randomBot, randomBot]), B = play('anvil', 'vine', 77, [randomBot, randomBot]); t('same seed, same bout', A.winner === B.winner && A.log.length === B.log.length);
  let all = true, places = new Set(); for (const a of Object.keys(POOL)) for (const b of Object.keys(POOL)) if (a !== b) for (let s = 1; s <= 3; s++) { const G = play(a, b, s * 13, [randomBot, randomBot]); all = all && G.over; G.log.forEach((l) => places.add(l.pos)); }
  t('random bouts end in every pairing', all); t('random bouts visit all three places', places.has('stand') && places.has('clinch') && places.has('ground')); }
// 2 the cards a place allows
{ let G = at(3); t('a body or head kick reaches Long; the low kick does not', planLegal(G, P(['bodyk'])) && planLegal(G, P(['headk'])) && !planLegal(G, P(['lowk'])) && planLegal(at(2), P(['lowk']))); t('no hook from Long', !planLegal(G, P(['hook'])));
  G = at(1); t('no kick from Close', !planLegal(G, P(['lowk']))); t('a knee from Close', planLegal(G, P(['knee'])));
  G = at(2); t('a kick ends the combination', !planLegal(G, P(['lowk', 'jab'])) && planLegal(G, P(['jab', 'lowk'])));
  t('a grapple card ends the combination', !planLegal(G, P(['shot', 'jab'])) && planLegal(G, P(['jab', 'shot'])));
  t('a shot from Mid, not from Long', planLegal(G, P(['shot'])) && !planLegal(at(3), P(['shot'])));
  t('the clinch cards need the clinch', !planLegal(G, P(['trip'])) && !planLegal(at(1), P(['hknee'])));
  t('the ground cards need the ground', !planLegal(G, P(['gpunch'])) && !planLegal(G, P(['sweep'])));
  TUNE.grapple = 0; t('grapple 0: no shot, no Defend', !planLegal(at(2), P(['shot'])) && !answers((() => { const H = at(2); setLead(H, P(['jab'])); return H; })()).some((a) => a.t === 'grd')); TUNE.grapple = keep.grapple;
  TUNE.kicks = 0; t('kicks 0: no kick, no check', !planLegal(at(2), P(['lowk'])) && !answers((() => { const H = at(2); setLead(H, P(['jab'])); return H; })()).some((a) => a.t === 'block' && a.zone === 'legs')); TUNE.kicks = keep.kicks;
  G = ground(0, 0); G.lead = 0; t('top in Guard: punch, pass; no arm lock, no elbow', planLegal(G, P(['gpunch'])) && planLegal(G, P(['pass'])) && !planLegal(G, P(['tsub'])) && !planLegal(G, P(['elbow'])));
  G = ground(0, 1); G.lead = 0; t('top in Side: arm lock and elbow', planLegal(G, P(['tsub'])) && planLegal(G, P(['elbow'])));
  G = ground(0, 0); G.lead = 1; t('bottom in Guard: sweep, triangle, get up; no ground punch', planLegal(G, P(['sweep'])) && planLegal(G, P(['gsub'])) && planLegal(G, P(['esc'])) && !planLegal(G, P(['gpunch'])));
  G = ground(0, 1); G.lead = 1; t('bottom in Side: no sweep, no triangle', !planLegal(G, P(['sweep'])) && !planLegal(G, P(['gsub'])) && planLegal(G, P(['esc'])));
  t('two cards at most on the ground', !planLegal(ground(0, 1), { step: 'none', combo: ['gpunch', 'elbow', 'tsub'] }));
  t('no movement card on the ground', !planLegal(ground(0, 0), P(['gpunch'], ['back']))); }
// 3 the numbers
{ let good = true, n = 0; for (const a of Object.keys(POOL)) for (const b of Object.keys(POOL)) { if (a === b) continue; for (const d of [1, 2, 3]) { const G = at(d, a, b);
      for (const id of G.f[0].list.filter((x) => !CARDS[x].g && canPlay(G, 0, x, d))) { const o = odds(G, 0, id), h = o.parts.hit.reduce((x, p) => x + p[1], 0), c = o.parts.crit.reduce((x, p) => x + p[1], 0); n++;
        if (o.hit !== Math.max(5, Math.min(95, h)) || o.crit !== Math.max(0, Math.min(60, o.hit, c)) || o.crit > o.hit) good = false; } } }
  t('hit and crit are the sum of their named parts', good && n > 50);
  t('kick skill moves a kick', odds(at(2, 'blade', 'anvil'), 0, 'lowk').hit - odds(at(2, 'hands', 'anvil'), 0, 'lowk').hit === TUNE.kickSk * (POOL.blade.a.kick - POOL.hands.a.kick) + TUNE.spdHit * (POOL.blade.a.speed - POOL.hands.a.speed));
  let G = at(2); t('Check stops a low kick at the check chance', odds(G, 0, 'lowk', { def: { t: 'block', zone: 'legs' } }).stop === checkP(G.f[1]) && odds(G, 0, 'bodyk', { def: { t: 'block', zone: 'legs' } }).stop === 0);
  t('Catch stops a body kick, not a low kick', odds(G, 0, 'bodyk', { def: { t: 'catch' } }).stop === catchP(G.f[1]) && odds(G, 0, 'lowk', { def: { t: 'catch' } }).stop === 0);
  t('reaching for a head kick: he moved into it', odds(G, 0, 'headk', { def: { t: 'catch' } }).wrong);
  t('a kick at Close is jammed', odds(at(1), 0, 'bodyk').jam && odds(at(1), 0, 'bodyk').dmg === TUNE.jamDmg && odds(at(1), 0, 'bodyk').crit === 0);
  G = at(2); G.f[0].legs = 1; t('hurt legs: his kicks hit worse', odds(at(2), 0, 'lowk').hit - odds(G, 0, 'lowk').hit === TUNE.legHit);
  G = at(2); G.f[1].legs = 1; t('hurt legs: his steps are worse, never under the floor', stepP(G.f[1]) === Math.max(TUNE.stepFloor, stepP(at(2).f[1]) - TUNE.legStep));
  G = at(2); t('a shot into a high block: his hands are up', godds(G, 1, 'shot', { def: { t: 'block', zone: 'head' } }).p - godds(G, 1, 'shot').p === TUNE.hiGuard);
  t('wrestling moves a shot', godds(at(2, 'anvil', 'hands'), 0, 'shot').p - godds(at(2, 'vine', 'hands'), 0, 'shot').p === TUNE.gSk * (POOL.anvil.a.wrestle - POOL.vine.a.wrestle));
  t('a Defend shows its chance', godds(G, 1, 'shot', { def: { t: 'grd' } }).stop === Math.max(5, Math.min(90, TUNE.grd0 + TUNE.grdD * POOL.blade.a.wrestle - TUNE.grdA * (POOL.anvil.a.wrestle - 5))));
  G = ground(0, 0); const g0 = odds(G, 0, 'gpunch'); G.rung = 2; t('the top man hits harder from Mount', odds(G, 0, 'gpunch').hit - g0.hit === TUNE.rungHit[2] - TUNE.rungHit[0] && odds(G, 0, 'gpunch').dmg > g0.dmg); }
// 4 legs
{ let G = at(2); dice(G, [50]); const l0 = G.f[1].legs; setLead(G, P(['lowk'])); setAnswer(G, { t: 'none' }); t('a low kick hurts the legs', G.f[1].legs < l0 && G.f[1].head === G.f[1].headMax);
  sw({ mergeCheck: 0 }, () => { G = at(2); dice(G, [1]); const k0 = G.f[0].legs; setLead(G, P(['lowk'])); setAnswer(G, { t: 'block', zone: 'legs' }); t('a checked kick hurts the kicker', G.f[0].legs === k0 - TUNE.checkBack); });
  G = at(2); G.f[1].legs = 2; dice(G, [50]); setLead(G, P(['lowk'])); setAnswer(G, { t: 'none' }); t('legs at 0: stopped on his legs', G.over && G.winner === 0 && G.how === 'legs');
  sw({ catchAns: 1 }, () => { G = at(2); dice(G, [1, 50]); setLead(G, P(['bodyk'])); setAnswer(G, { t: 'catch' }); t('a caught kick opens a window for the catcher', G.phase === 'react' && G.win.kind === 'caught' && G.win.who === 1 && G.win.opts.some((o) => o.t === 'dump'));
    react(G, { t: 'dump' }); t('dumped off a caught kick: he is on top', G.pos === 'ground' && G.top === 1); });
  G = at(2); dice(G, [1]); setLead(G, P(['bodyk'])); setAnswer(G, { t: 'in' }); t('he steps in: the kick is jammed', dist(G) === 1 && G.log.some((l) => l.res === 'jammed'));
  t('a jammed kick opens his counter', G.phase === 'react' && G.win.kind === 'counter' && G.win.who === 1); react(G, { t: 'stay' }); t('and the lead goes to him', G.lead === 1);
  sw({ shootKickFirst: 0 }, () => { G = at(2, 'blade', 'anvil'); dice(G, [99, 1]); setLead(G, P(['lowk'])); t('the takedown is an answer to a strike', answers(G).some((a) => a.t === 'shoot')); setAnswer(G, { t: 'shoot' }); t('he shoots under the kick: a takedown', G.pos === 'ground' && G.top === 1); });
  sw({ shootUncommit: 0 }, () => { G = at(2, 'blade', 'anvil'); t('a kick makes the shot under it easier', (await_shoot(G, 'lowk') - await_shoot(G, 'jab')) === TUNE.shootKick); }); }
// 5 wrestling
{ let G = at(2, 'anvil', 'hands'); dice(G, [50]); setLead(G, P(['shot'])); setAnswer(G, { t: 'none' }); t('a takedown: he is on top in Guard', G.pos === 'ground' && G.top === 0 && G.rung === 0 && G.pts[0] === TUNE.tdPt && G.lead === 0);
  G = at(2, 'anvil', 'hands'); dice(G, [1]); setLead(G, P(['shot'])); setAnswer(G, { t: 'none' }); t('a crit takedown lands past the guard', G.pos === 'ground' && G.rung === 1);
  G = at(2, 'anvil', 'vine'); const s0 = G.f[0].st; dice(G, [1]); setLead(G, P(['shot'])); setAnswer(G, { t: 'grd' }); t('a sprawl stuffs the shot: the sprawler picks what follows', G.phase === 'react' && G.win.kind === 'stuffed' && G.win.who === 1 && G.f[0].st === s0 - CARDS.shot.cost - TUNE.stuffCost);
  dice(G, [1]); react(G, { t: 'choke' }); t('the guillotine: a hold from underneath', G.hold && G.hold.k === 1 && G.pos === 'ground' && G.top === 0 && G.lead === 1);
  G = at(2, 'anvil', 'hands'); dice(G, [99]); setLead(G, P(['shot'])); setAnswer(G, { t: 'none' }); t('a failed shot hands the lead over', G.pos === 'stand' && G.lead === 1);
  sw({ pullClinch: 0, pullLead: 1 }, () => { G = at(2, 'vine', 'anvil'); dice(G, [50]); setLead(G, P(['pull'])); setAnswer(G, { t: 'none' }); t('Pull Guard: he is underneath, in Guard, and the top man leads', G.pos === 'ground' && G.top === 1 && G.rung === 0 && G.lead === 1);
    G = at(2, 'vine', 'anvil'); dice(G, [1]); setLead(G, P(['pull'])); setAnswer(G, { t: 'back' }); t('a man who steps off will not go down with him', G.pos === 'stand'); });
  G = at(2); dice(G, [1]); setLead(G, P(['jab'])); setAnswer(G, { t: 'clinch' }); t('the clinch is a place', G.pos === 'clinch' && dist(G) === 1);
  t('clinch answers: no slip, no step', !answers((() => { const H = at(2); H.pos = 'clinch'; setRange(H, 1); setLead(H, P(['knee'])); return H; })()).some((a) => a.t === 'slip' || a.t === 'back'));
  G = at(1); G.pos = 'clinch'; dice(G, [20]); setLead(G, P(['trip'])); setAnswer(G, { t: 'none' }); t('a trip from the clinch', G.pos === 'ground' && G.top === 0);
  G = at(1); G.pos = 'clinch'; for (let i = 0; i < TUNE.clinchMax; i++) { dice(G, [99, 99]); if (G.lead !== 0) G.lead = 0; setLead(G, P(['knee'])); setAnswer(G, { t: 'none' }); }
  t('the referee breaks the clinch', G.pos === 'stand' && dist(G) === 2); }
// 6 the ground
{ let G = ground(0, 0); G.lead = 0; dice(G, [20]); setLead(G, P(['pass'])); setAnswer(G, { t: 'none' }); t('a pass: Guard to Side, a point', G.rung === 1 && G.pts[0] === TUNE.passPt + TUNE.ctrlPt);
  G = ground(0, 0); G.lead = 1; dice(G, [50]); setLead(G, P(['sweep'])); setAnswer(G, { t: 'none' }); t('a sweep: he is on top', G.top === 1 && G.lead === 1);
  G = ground(0, 0, 'vine', 'anvil'); G.lead = 1; dice(G, [1]); setLead(G, P(['esc'])); setAnswer(G, { t: 'none' }); t('Get Up from Guard: on his feet', G.pos === 'stand');
  G = ground(0, 1, 'vine', 'anvil'); G.lead = 1; dice(G, [1]); setLead(G, P(['esc'])); setAnswer(G, { t: 'none' }); t('Get Up from Side: back to Guard first', G.pos === 'ground' && G.rung === 0);
  sw({ ctrlByRung: 0 }, () => { G = ground(0, 0); const st0 = G.f[0].st; G.lead = 1; setLead(G, { step: 'none', combo: [] }); t('the top man pays to hold the top', G.f[0].st === Math.min(G.f[0].stMax, st0 - TUNE.topCost + TUNE.stBack) && G.pts[0] === TUNE.ctrlPt + TUNE.stallPt);
    t('leading nothing on the ground: no breath, a point to the other man', G.f[1].st <= G.f[1].stMax && G.stats.stall === 1 && !G.stats.breath); });
  G = ground(0, 0); for (let i = 0; i < TUNE.standQ; i++) { G.lead = 1; setLead(G, { step: 'none', combo: [] }); } t('quiet on the ground: the referee stands them up', G.pos === 'stand');
  G = ground(0, 0); G.lead = 0; setLead(G, P(['gpunch'])); t('ground answers: no slip, no step, no catch', !answers(G).some((a) => ['slip', 'roll', 'back', 'in', 'catch', 'clinch'].includes(a.t)) && answers(G).some((a) => a.t === 'grd')); }
// 7 the hold
{ sw({ holdHit: 0, stackAns: 0 }, () => { let G = ground(0, 1, 'vine', 'anvil'); G.lead = 0; dice(G, [50]); setLead(G, P(['tsub'])); setAnswer(G, { t: 'none' }); t('an arm lock that works: a hold at lock 1', G.hold && G.hold.k === 0 && G.hold.lock === TUNE.lock0 && G.lead === 0);
    t('in a hold: Squeeze or let go, nothing else', plansOf(G).every((p) => !p.combo.length || (p.combo.length === 1 && p.combo[0] === 'squeeze')));
    setLead(G, P(['squeeze'])); t('the man caught: Defend, Escape or nothing', answers(G).map((a) => a.t).sort().join() === 'esc,grd,none');
    const c0 = G.f[1].st; dice(G, [50]); setAnswer(G, { t: 'none' }); t('a squeeze tightens and drains him', G.hold && G.hold.lock === TUNE.lock0 + 1 && G.f[1].st <= c0 - TUNE.squeezeDrain + TUNE.stBack);
    G.lead = 0; dice(G, [50]); setLead(G, P(['squeeze'])); setAnswer(G, { t: 'none' }); t('at the tap line: the submission', G.over && G.winner === 0 && G.how === 'submission'); });
  let G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 1, from: 'top' }; G.lead = 0; dice(G, [1]); setLead(G, P(['squeeze'])); setAnswer(G, { t: 'esc' }); t('an escape: the hold is gone and the attacker gives up his rung', !G.hold && G.rung === 0 && G.lead === 1);
  G = ground(0, 0, 'vine', 'anvil'); G.lead = 0; dice(G, [99]); setLead(G, P(['pass'])); t('no hold, no escape answer', !answers(G).some((a) => a.t === 'esc'));
  G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 1, from: 'top' }; const e1 = escP(G, 1); G.hold.lock = 2; t('a tighter hold is harder to escape', escP(G, 1) === e1 - TUNE.escHoldL || escP(G, 1) === 5);
  G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 1, from: 'top' }; G.lead = 0; setLead(G, { step: 'none', combo: [] }); t('he lets the hold go', !G.hold && G.pos === 'ground');
  G = ground(1, 0, 'vine', 'anvil'); G.lead = 0; dice(G, [99, 99]); setLead(G, P(['gsub'])); setAnswer(G, { t: 'none' }); t('a failed triangle gives up the guard: he is passed', G.rung === 1); }
// 8 the round, the bots
{ const G = ground(0, 1); G.ex = TUNE.exch - 1; G.lead = 1; setLead(G, { step: 'none', combo: [] }); t('the bell: they start the next round standing', G.round === 2 && G.pos === 'stand' && !G.hold);
  let legal = true; for (const mk of [() => at(2), () => at(1), () => ground(0, 0), () => ground(1, 1), () => clinch(1), () => { const H = ground(0, 1); H.hold = { k: 0, lock: 1, from: 'top' }; H.lead = 0; return H; }]) {
    const G2 = mk(); legal = legal && plansOf(G2).every((p) => planLegal(G2, p)); const p = chooseLead(G2, rngOf(3), 1); legal = legal && planLegal(G2, p); setLead(G2, p); if (G2.phase === 'answer') { const a = chooseAnswer(G2, rngOf(4), 1); legal = legal && answers(G2).some((x) => x.t === a.t); } }
  t('the bot plays a legal plan and answer in every place', legal);
  let lines = true; for (const L of Object.keys(LINES)) { try { play('blade', 'vine', 9, [LINES[L], randomBot]); play('anvil', 'hands', 9, [randomBot, LINES[L]]); } catch (e) { lines = false; console.log(L, e.message); } } t('every fixed line plays a whole bout', lines); }

// 9 REVISION 1 (S594, TASK FIGHT4MMA1): every new rule and every map-v-code fix, checked with forced dice
{
  // A1: Leader's Hips back beside Guard
  let G = at(2, 'hands', 'anvil');
  t('hipsBack: legal with a strike, mutually exclusive with Guard, not legal with a grapple card',
    planLegal(G, P(['jab'], [], { hips: 1 })) && !planLegal(G, P(['jab'], [], { guard: 1, hips: 1 })) && !planLegal(G, P(['shot'], [], { hips: 1 })));
  setLead(G, P(['jab'], [], { hips: 1 }));
  const pHips = shootP(G, 1, 'jab');
  const Gnh = at(2, 'hands', 'anvil'); setLead(Gnh, P(['jab']));
  t('hipsBack: drops Shoot under it by hipsPen', Gnh.f[0].st - G.f[0].st === TUNE.hipsCost && shootP(Gnh, 1, 'jab') - pHips === TUNE.hipsPen);
  const stAnv = G.f[1].st; dice(G, [50, 99]); setAnswer(G, { t: 'shoot' });
  t('hipsBack: a missed Shoot under it is stuffed, costs stuffCost, and opens the sprawler window',
    G.phase === 'react' && G.win.kind === 'stuffed' && G.win.who === 0 && G.f[1].st === stAnv - CARDS.shot.cost - TUNE.stuffCost);
  const stHands = G.f[0].st; dice(G, [50]); react(G, { t: 'knee' });
  t('gap 5 (freeStuffKnee): sprawler knee in stuffed window costs 0 stamina', G.f[0].st === Math.min(G.f[0].stMax, stHands + TUNE.stBack) && G.lead === 0);

  // A2 + B1: Shoot committed strikes only, and resolved FIRST under a kick
  G = at(2, 'blade', 'anvil'); dice(G, [1]); const hAnv = G.f[1].head; setLead(G, P(['headk'])); setAnswer(G, { t: 'shoot' });
  t('shootKickFirst: a working shot under a kick takes him down BEFORE the kick is thrown',
    G.pos === 'ground' && G.top === 1 && G.f[1].head === hAnv && !G.log.some((l) => l.p && l.id === 'headk'));
  G = at(2, 'blade', 'anvil'); dice(G, [99, 1]); setLead(G, P(['headk'])); setAnswer(G, { t: 'shoot' });
  const hk = G.log.find((l) => l.p && l.id === 'headk');
  t('shootKickFirst: a failed shot under a kick eats the kick with wrong-read crit',
    G.pos === 'stand' && hk && hk.res === 'crit' && hk.dmg > odds(at(2, 'blade', 'anvil'), 0, 'headk').critDmg - 1);
  G = at(2, 'hands', 'anvil'); const Gc = at(1, 'hands', 'anvil');
  t('shootUncommit: Jab/Cross at Mid gets -shootUncommit; Close, heavy Overhand and kicks do not',
    shootP(Gc, 1, 'jab') - shootP(G, 1, 'jab') === TUNE.shootUncommit && shootP(G, 1, 'over') - shootP(G, 1, 'jab') === TUNE.shootHeavy + TUNE.shootUncommit);

  // A3 + B3: Merge Check into Block low, cut Catch, gate standing Sprawl & Tie Up
  G = at(2, 'blade', 'hands'); dice(G, [1]); const kLegs = G.f[0].legs; setLead(G, P(['lowk']));
  t('mergeCheck + catchAns 0: Block low is shown, separate block:legs and catch are not',
    answers(G).some((a) => a.t === 'block' && a.zone === 'body') && !answers(G).some((a) => a.t === 'block' && a.zone === 'legs') && !answers(G).some((a) => a.t === 'catch'));
  setAnswer(G, { t: 'block', zone: 'body' });
  t('mergeCheck: Block low checks a Low Kick and hurts the kicker checkBack legs', G.f[0].legs === kLegs - TUNE.checkBack);
  G = at(2, 'hands', 'anvil'); setLead(G, P(['jab']));
  const G2 = at(2, 'hands', 'anvil'); setLead(G2, P(['jab', 'cross']));
  const G3 = at(2, 'anvil', 'hands'); setLead(G3, P(['shot']));
  t('gateAns: standing Sprawl hidden on a single shown strike, shown when hidden cards follow or grapple is shown',
    !answers(G).some((a) => a.t === 'grd') && answers(G2).some((a) => a.t === 'grd') && answers(G3).some((a) => a.t === 'grd'));
  t('tieLead 0: standing Tie Up lead is cut by default', !planLegal(at(1, 'anvil', 'hands'), P(['tie'])) && sw({ tieLead: 1 }, () => planLegal(at(1, 'anvil', 'hands'), P(['tie']))));

  // A7 + B4 + A8: Clinch Ties (0..2), Pummel lead & answer, Step Out free with ties, clinchClean, Pull Guard clinch-only
  G = clinch(0, 'anvil', 'blade'); dice(G, [20]); setLead(G, P(['pummel'])); setAnswer(G, { t: 'none' });
  t('clinchTies: Pummel lead wins a tie and keeps the lead', tiesFor(G, 0) === 1 && G.lead === 0);
  const kNo = odds(clinch(0, 'anvil', 'blade'), 0, 'knee').hit, kYes = odds(clinch(2, 'anvil', 'blade'), 0, 'knee').hit, kAgainst = odds(clinch(-2, 'anvil', 'blade'), 0, 'knee').hit;
  const trYes = godds(clinch(2, 'anvil', 'blade'), 0, 'trip').p, trAgainst = godds(clinch(-2, 'anvil', 'blade'), 0, 'trip').p;
  t('clinchTies: ties boost knees and Trip and penalise the man without them; capped at 2',
    kYes - kNo === 2 * TUNE.tieKnee && kNo - kAgainst === 2 * TUNE.tieKnee && trYes > trAgainst && !canPlay(clinch(2, 'anvil', 'blade'), 0, 'pummel'));
  G = clinch(1, 'anvil', 'blade'); const stOut = G.f[0].st; dice(G, [20]); setLead(G, P(['out'])); setAnswer(G, { t: 'none' });
  t('clinchTies: Step Out is free (0 stamina) when holding ties', cardCost(clinch(1, 'anvil', 'blade'), 0, 'out') === 0 && G.pos === 'stand' && G.f[0].st === Math.min(G.f[0].stMax, stOut + TUNE.stBack));
  G = clinch(0, 'blade', 'anvil'); dice(G, [99, 10]); setLead(G, P(['knee', 'hknee'])); setAnswer(G, { t: 'pummel' });
  t('clinchTies: Pummel answer swims inside after card 1, wins a tie, smothers card 2 and takes the lead',
    tiesFor(G, 1) === 1 && G.lead === 1 && G.log.filter((l) => l.p).length === 1);
  G = clinch(1, 'anvil', 'blade'); const stHolder = G.f[0].st; dice(G, [99]); setLead(G, P(['knee'])); setAnswer(G, { t: 'none' });
  t('clinchTies cap: tie-holder pays tieHoldCost stamina at end of clinch exchange', G.f[0].st === stHolder - CARDS.knee.cost - TUNE.tieHoldCost + TUNE.stBack);
  t('clinchClean: Body Hook and Uppercut are cut in the clinch', !canPlay(clinch(0, 'hands', 'anvil'), 0, 'bhook') && !canPlay(clinch(0, 'hands', 'anvil'), 0, 'upper') && canPlay(clinch(0, 'hands', 'anvil'), 0, 'hook'));
  G = clinch(0, 'vine', 'anvil'); dice(G, [20]); setLead(G, P(['pull'])); setAnswer(G, { t: 'none' });
  t('pullClinch + pullLead 0: Pull Guard is clinch-only and the puller leads once in Guard',
    !planLegal(at(2, 'vine', 'anvil'), P(['pull'])) && G.pos === 'ground' && G.top === 1 && G.rung === 0 && G.lead === 0);

  // A4 + A5 + B5 + B7: Control points by rung, guardQuiet, bpunch answer-only, Frame, tradeTax
  const rPts = [0, 1, 2].map((rg) => { const H = ground(0, rg); H.lead = 0; dice(H, [99]); setLead(H, P(['gpunch'])); setAnswer(H, { t: 'none' }); return H.pts[0]; });
  t('ctrlByRung: Guard scores 0 control points, Side 1, Mount 2', rPts[0] === 0 && rPts[1] === 1 && rPts[2] === 2);
  G = ground(0, 2); for (let i = 0; i < TUNE.standQ; i++) { G.lead = 0; dice(G, [99]); setLead(G, P(['gpunch'])); setAnswer(G, { t: 'none' }); }
  t('ctrlByRung cap: 3 quiet exchanges in Mount still trigger referee stand-up', G.pos === 'stand');
  G = ground(0, 0); for (let i = 0; i < TUNE.standQ; i++) { G.lead = 0; dice(G, [60]); setLead(G, P(['gpunch'])); setAnswer(G, { t: 'none' }); }
  t('guardQuiet: non-crit Ground Punches in Guard do not reset the referee quiet count', G.pos === 'stand');
  G = ground(0, 1); for (let i = 0; i < TUNE.standQ; i++) { G.lead = 0; dice(G, [60]); setLead(G, P(['gpunch'])); setAnswer(G, { t: 'none' }); }
  t('guardQuiet: landed Ground Punches in Side DO reset the quiet count', G.pos === 'ground');
  G = ground(0, 0); G.lead = 1;
  t('bpunchAnsOnly: Punch from Below cannot be led, but is offered as a Trade answer',
    !planLegal(G, P(['bpunch'])) && (() => { const H = ground(0, 0); H.lead = 0; setLead(H, P(['gpunch'])); return answers(H).some((a) => a.t === 'trade' && a.id === 'bpunch'); })());
  G = ground(0, 0, 'anvil', 'hands'); G.lead = 1; dice(G, [30]); setLead(G, P(['frame'])); setAnswer(G, { t: 'none' });
  t('botFrame: Frame wins space (G.framed=1 next exchange), keeps the lead, and cannot be spammed twice in a row',
    G.framed === 1 && G.lead === 1 && !planLegal(G, P(['frame'])) && godds(G, 1, 'esc').p - godds(ground(0, 0, 'anvil', 'hands'), 1, 'esc').p === TUNE.frameEsc && godds(ground(0, 0, 'anvil', 'hands'), 0, 'pass').p - godds(G, 0, 'pass').p === TUNE.framePass && odds(ground(0, 0, 'anvil', 'hands'), 0, 'gpunch').hit - odds(G, 0, 'gpunch').hit === TUNE.frameHit);
  const trStand = (() => { const H = at(1, 'hands', 'anvil'); setLead(H, P(['jab'])); return answers(H).find((a) => a.t === 'trade' && a.id === 'jab').cost; })();
  const trGround = (() => { const H = ground(0, 0, 'anvil', 'hands'); H.lead = 0; setLead(H, P(['gpunch'])); return answers(H).find((a) => a.t === 'trade' && a.id === 'bpunch').cost; })();
  const trClinch = (() => { const H = clinch(0, 'anvil', 'blade'); setLead(H, P(['knee'])); return answers(H).find((a) => a.t === 'trade' && a.id === 'knee').cost; })();
  t('tradeTax: Trade costs +1 stamina in clinch and ground, +0 standing',
    trStand === CARDS.jab.cost && trGround === CARDS.bpunch.cost + TUNE.tradeTax && trClinch === CARDS.knee.cost + TUNE.tradeTax);

  // A6 + B2 + B6: Hold race (3 squeezes, crit drains stamina, failed squeeze loosens lock, Stack, Hold and Hit)
  G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 1, from: 'top' }; G.lead = 0; const stV = G.f[1].st;
  dice(G, [1]); setLead(G, P(['squeeze'])); setAnswer(G, { t: 'none' });
  t('squeezeOne: a CRIT Squeeze adds 1 lock (not 2) and drains extra stamina',
    !G.over && G.hold.lock === 2 && G.f[1].st === stV - TUNE.squeezeDrain - TUNE.squeezeCritDrain + TUNE.stBack);
  G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 2, from: 'top' }; G.lead = 0;
  dice(G, [1]); setLead(G, P(['squeeze'])); setAnswer(G, { t: 'grd' });
  t('failLoosen + gap 1 (holdGrd0=40): stopping Squeeze loosens 1 lock, and Defend uses holdGrd0',
    G.hold && G.hold.lock === 1 && godds(G, 0, 'squeeze', { def: { t: 'grd' } }).stop === Math.max(5, Math.min(90, TUNE.holdGrd0 + TUNE.grdD * POOL.anvil.a.bjj - TUNE.grdA * (POOL.vine.a.bjj - 5))));
  G.lead = 0; dice(G, [1]); setLead(G, P(['squeeze'])); setAnswer(G, { t: 'grd' });
  t('failLoosen: loosening lock 1 frees the caught man and drops rung', !G.hold && G.rung === 0 && G.lead === 1);
  G = ground(0, 0, 'anvil', 'vine'); G.hold = { k: 1, lock: 1, from: 'bot' }; G.lead = 1; const hVine = G.f[1].head;
  dice(G, [1]); setLead(G, P(['squeeze'])); setAnswer(G, { t: 'stack' });
  t('stackAns: Wrestler stacks out of a bottom hold to Side, deals smash damage and takes the lead',
    !G.hold && G.top === 0 && G.rung === 1 && G.f[1].head === hVine - 3 && G.lead === 0 && stackP({ ...G, hold: { k: 1, lock: 1, from: 'bot' } }, 0) > escP({ ...G, hold: { k: 1, lock: 1, from: 'bot' } }, 0));
  G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 1, from: 'top' }; G.lead = 0; const hAnv2 = G.f[1].head;
  dice(G, [40]); setLead(G, P(['hhit'])); setAnswer(G, { t: 'grd' });
  t('holdHit: Hold and Hit lands through Defend, deals damage and keeps the lock and lead',
    G.hold && G.hold.lock === 1 && G.f[1].head < hAnv2 && G.lead === 0);

  // Remaining map-v-code fixes + B8 + Both bots
  sw({ catchAns: 1 }, () => { G = at(2, 'blade', 'anvil'); const stBl = G.f[0].st; dice(G, [1]); setLead(G, P(['bodyk'])); setAnswer(G, { t: 'catch' }); react(G, { t: 'push' });
    t('gap 2 (caught push): Push shoves him to Long, drains 1 stamina and takes the lead', dist(G) === 3 && G.lead === 1 && G.f[0].st < stBl); });
  G = at(3, 'hands', 'blade'); G.f[0].legs = 1;
  t('gap 3 (legSlowLead): hurt legs cap the leader to 1 movement card', !planLegal(G, P(['jab'], ['in', 'in'])) && planLegal(G, P([], ['in'])));
  G = at(2); dice(G, [1, 50]); const h1 = G.f[1].head, b1 = G.f[1].body; setLead(G, P(['bodyk'])); setAnswer(G, { t: 'in' }); if (G.phase === 'react') react(G, { t: 'stay' });
  t('gap 6 (jamDmg=0): a jammed kick deals 0 damage, matching odds()', G.f[1].body === b1 && G.f[1].head === h1 && odds(at(1), 0, 'bodyk').dmg === 0);
  sw({ pullClinch: 0 }, () => { G = at(1, 'vine', 'anvil'); dice(G, [1, 1]); setLead(G, P(['pull'])); setAnswer(G, { t: 'back' });
    t('gap 10 (pull step-off): Step back from Close refuses Pull Guard in one roll, not two', G.pos === 'stand' && G.rolls === 1); });
  G = ground(0, 0, 'hands', 'vine'); G.lead = 0; dice(G, [50]); setLead(G, P(['rise'])); setAnswer(G, { t: 'none' });
  t('gap 11 (topStood): Stand Up writes topStood stat', G.pos === 'stand' && G.stats.topStood === 1);
  G = at(2, 'blade', 'anvil'); dice(G, [50, 50, 1]); setLead(G, P(['bjab', 'cross', 'headk'])); setAnswer(G, { t: 'none' });
  t('B8 (noKickAfterKick): after Head Kick CRIT, press window offers no second kick', G.phase === 'react' && G.win.kind === 'press' && !G.win.opts.some((o) => o.id && CARDS[o.id].line === 'kick'));
  G = at(1, 'hands', 'vine'); dice(G, [1]); setLead(G, P(['jab'])); setAnswer(G, { t: 'clinch' });
  t('clinchWinnerLeads: the man who ties him up leads in the clinch even against the faster boxer', G.pos === 'clinch' && G.lead === 1);
  G = at(2, 'hands', 'blade'); dice(G, [1]); setLead(G, P(['jab'])); setAnswer(G, { t: 'slip' });
  t('noKickSlipCounter: slipping a punch counters with hands, not kicks', G.phase === 'react' && G.win.kind === 'counter' && !G.win.opts.some((o) => o.id && CARDS[o.id].line === 'kick'));
  G = at(2, 'blade', 'hands'); dice(G, [1]); setLead(G, P(['headk'])); setAnswer(G, { t: 'roll' });
  t('roll ducks Head Kick with rollBonus and opens a hand counter', G.phase === 'react' && G.win.kind === 'counter' && odds(at(2, 'blade', 'hands'), 0, 'headk', { def: { t: 'roll' } }).stop - odds(at(2, 'blade', 'hands'), 0, 'jab', { def: { t: 'slip' } }).stop === TUNE.rollBonus);
  G = clinch(1, 'hands', 'anvil'); G.clRun = 3; dice(G, [1, 1]); setLead(G, P(['out'])); setAnswer(G, { t: 'grd' });
  t('outGrdPen: Break Off with ties ignores Defend, clears ties and resets clRun; neutral out penalizes Defend by outGrdPen',
    G.pos === 'stand' && G.ties === 0 && G.clRun === 0 && godds(clinch(1, 'hands', 'anvil'), 0, 'out', { def: { t: 'grd' } }).stop === 0 && sw({ outGrdPen: 0 }, () => godds(clinch(0, 'hands', 'anvil'), 0, 'out', { def: { t: 'grd' } }).stop) - godds(clinch(0, 'hands', 'anvil'), 0, 'out', { def: { t: 'grd' } }).stop === TUNE.outGrdPen);
  G = ground(0, 0, 'anvil', 'hands'); G.lead = 1; dice(G, [1, 1]); setLead(G, P(['frame'])); setAnswer(G, { t: 'grd' });
  const Gfr = ground(0, 0, 'anvil', 'hands'); Gfr.framed = 1;
  t('frameGrdPen + frameStop: Defend vs Frame loses frameGrdPen, and active Frame cuts top Defend vs bottom esc by frameStop',
    !G.framed && godds(ground(0, 0, 'anvil', 'hands'), 1, 'esc', { def: { t: 'grd' } }).stop - godds(Gfr, 1, 'esc', { def: { t: 'grd' } }).stop === TUNE.frameStop && sw({ frameGrdPen: 0 }, () => godds(ground(0, 0, 'anvil', 'hands'), 1, 'frame', { def: { t: 'grd' } }).stop) - godds(ground(0, 0, 'anvil', 'hands'), 1, 'frame', { def: { t: 'grd' } }).stop === TUNE.frameGrdPen);
  t('novice sub penalty: bjj < 5 loses 6% per point below 5 on sub attempts',
    godds(ground(0, 1, 'hands', 'anvil'), 0, 'tsub').p === Math.max(5, CARDS.tsub.base + TUNE.gSk * (POOL.hands.a.bjj - POOL.anvil.a.bjj) + 6 * (POOL.hands.a.bjj - 5)));
  G = ground(0, 1, 'anvil', 'hands'); G.lead = 1; dice(G, [1]); setLead(G, P(['esc'])); setAnswer(G, { t: 'none' });
  const regOk = G.pos === 'ground' && G.rung === 0 && G.stats.reguard === 1;
  G.lead = 1; dice(G, [1]); setLead(G, P(['esc'])); setAnswer(G, { t: 'none' });
  t('esc ladder: Side -> Guard increments reguard; Guard -> Stand increments gotUp', regOk && G.pos === 'stand' && G.stats.gotUp === 1);

  // Both bots (level 1 and level 2), Critic A habits & new fixed lines
  G = at(2, 'hands', 'anvil'); const before = snap(G); chooseLead(G, rngOf(9), 1); chooseLead(G, rngOf(9), 2);
  t('both bots: look-ahead leaves bout state untouched (leader L1 & L2)', snap(G) === before);
  setLead(G, P(['jab', 'cross', 'over'])); const mid = snap(G);
  const a1 = chooseAnswer(G, rngOf(4), 1), a2 = chooseAnswer(G, rngOf(4), 2);
  const untouched = snap(G) === mid;
  G.cur.combo = ['jab', 'bjab', 'shot'];
  const ca1 = chooseAnswer(G, rngOf(4), 1), ca2 = chooseAnswer(G, rngOf(4), 2);
  t('both bots: defender look-ahead leaves bout untouched and never reads hidden cards (L1 & L2)', untouched && JSON.stringify([a1, a2]) === JSON.stringify([ca1, ca2]));
  let habOk = true; for (const h of Object.keys(HABITS)) { const H1 = play('anvil', 'hands', 17, [HABITS[h], oddsBot(1)]); habOk = habOk && H1.over; }
  for (const l of ['headkick', 'underhook']) { const H2 = play('blade', 'anvil', 17, [LINES[l], oddsBot(1)]); habOk = habOk && H2.over; }
  t('Critic A habits and S594 fixed lines play full legal bouts', habOk);
}
// S596 REVISION 2 (MMACRIT2 A + B), defaults ON (revision-3 switches at their revision-2 values)
Object.assign(TUNE, DEF, REV3_OFF); BOT.plan = PLAN0;
{ let G = at(3, 'blade', 'anvil'); dice(G, [50]); setLead(G, P(['teep'])); setAnswer(G, { t: 'none' });
  t('A2 teep: a landed Teep from Long pushes nothing, drains nothing and does not keep the lead', dist(G) === 3 && G.lead === 1 && G.f[1].st === G.f[1].stMax);
  G = at(2, 'blade', 'anvil'); dice(G, [50]); setLead(G, P(['teep'])); setAnswer(G, { t: 'none' }); t('A2 teep: from Mid it still pushes him to Long, and only then keeps the lead (teepNoLead 1)', dist(G) === 3 && G.lead === 0 && sw({ teepNoLead: 2 }, () => { const H3 = at(2, 'blade', 'anvil'); dice(H3, [50]); setLead(H3, P(['teep'])); setAnswer(H3, { t: 'none' }); return H3.lead === 1; }));
  G = at(2, 'blade', 'anvil'); G.f[1].lowN = TUNE.legCount - 1; dice(G, [50]); setLead(G, P(['lowk'])); setAnswer(G, { t: 'none' });
  t('A4 legs: the last landed low kick of the count (legCount) hurts the legs while the bar is over half', hurtLegs(G.f[1]) && G.f[1].legs > G.f[1].legsMax / 2 && G.stats.legsHurt1 === 1);
  G = at(2, 'blade', 'hands'); dice(G, [1]); setLead(G, P(['lowk'])); setAnswer(G, { t: 'block', zone: 'body' }); t('A4 legs: a checked low kick counts against the kicker', G.f[0].lowN === 1 && !G.f[1].lowN);
  G = at(2, 'hands', 'anvil'); dice(G, [99, 1]); setLead(G, P(['jab'])); setAnswer(G, { t: 'clinch' }); t('A5 the man who ties up starts at +1 tie', G.pos === 'clinch' && tiesFor(G, 1) === 1);
  G = clinch(0, 'anvil', 'blade'); dice(G, [1]); setLead(G, P(['knee'])); setAnswer(G, { t: 'pummel' });
  t('A5 a Pummel answer goes before his card: won, his knee never comes and the ties are mine', tiesFor(G, 1) === 1 && G.lead === 1 && !G.stats.thrownL);
  t('B5 Body Lock needs a tie and the wrestler; +10 a tie', !planLegal(clinch(0, 'anvil', 'blade'), P(['lock'])) && planLegal(clinch(1, 'anvil', 'blade'), P(['lock'])) && !planLegal(clinch(1, 'hands', 'blade'), P(['lock'])) && godds(clinch(2, 'anvil', 'blade'), 0, 'lock').p - godds(clinch(1, 'anvil', 'blade'), 0, 'lock').p === TUNE.lockTie);
  G = clinch(1, 'anvil', 'blade'); dice(G, [50]); setLead(G, P(['lock'])); setAnswer(G, { t: 'none' }); t('B5 a Body Lock takes him down into Side', G.pos === 'ground' && G.top === 0 && G.rung === 1 && G.stats.lockTd === 1);
  G = ground(0, 0); G.lead = 0; t('B5 + B6: Step Out and Stand Up are not leads any more', !planLegal(clinch(1), P(['out'])) && !planLegal(G, P(['rise'])));
  G = ground(0, 1); G.lead = 1; const rv0 = planLegal(G, P(['sweep'])); G.framed = 1; t('B6 Reverse only after a won Frame, from any rung', !rv0 && planLegal(G, P(['sweep'])) && CARDS.sweep.n === 'Reverse');
  G = at(2, 'anvil', 'blade'); setLead(G, P(['shot'])); const kOff = answers(G).some((a) => a.t === 'kneeshot'); const H = at(2, 'blade', 'anvil'); setLead(H, P(['shot']));
  t('B3 Knee the Shot: the kicker has it against a shot, the wrestler does not', kOff && !answers(H).some((a) => a.t === 'kneeshot'));
  dice(G, [1]); setAnswer(G, { t: 'kneeshot' }); t('B3 a landed knee stops the shot: 8 to the head, the kicker leads', G.pos === 'stand' && G.lead === 1 && G.f[0].head === G.f[0].headMax - TUNE.kneeShotDmg);
  G = at(2, 'anvil', 'blade'); setLead(G, P(['shot'])); t('B3 a missed knee: the shot gets +15 (he is on one leg)', godds(G, 0, 'shot', { def: { t: 'kneeshot', missed: 1 } }).p - godds(G, 0, 'shot', { def: { t: 'kneeshot' } }).p === TUNE.kneeShotMiss);
  G = at(2); t('B4 a shown kick says only KICK', seenKey(G, 'headk') === seenKey(G, 'lowk') && seenKey(G, 'jab') !== seenKey(G, 'lowk') && sw({ kickHide: 0 }, () => seenKey(G, 'headk') !== seenKey(G, 'lowk')));
  G = ground(0, 0, 'anvil', 'vine'); G.lead = 0; dice(G, [99]); setLead(G, P(['pass'])); setAnswer(G, { t: 'none' }); const scr = G.phase === 'react' && G.win.kind === 'scramble' && G.win.who === 1;
  dice(G, [1]); react(G, { t: 'sub' }); t('A3 + B1 a failed Pass opens the bottom man\'s hold window; he catches it', scr && G.hold && G.hold.k === 1 && G.hold.from === 'bot' && G.lead === 1);
  G = ground(0, 0, 'vine', 'anvil'); G.lead = 1; dice(G, [99]); setLead(G, P(['esc'])); setAnswer(G, { t: 'none' }); const scr2 = G.phase === 'react' && G.win.who === 0;
  react(G, { t: 'let' }); t('A3 + B1 a failed Get Up opens the top man\'s window; let go = no hold, he leads', scr2 && !G.hold && G.lead === 0 && G.pos === 'ground');
  const fq = (o) => sw(o, () => { const F = ground(0, 0, 'anvil', 'hands'); F.lead = 1; dice(F, [1]); setLead(F, P(['frame'])); setAnswer(F, { t: 'none' }); return F.quiet; });
  t('A3 a won Frame is not quiet', fq({}) === 0 && fq({ frameBusy: 0 }) === 1);
  const mq = (o) => sw(o, () => { const M = ground(0, 2, 'anvil', 'hands'); M.lead = 0; setLead(M, { step: 'none', combo: [] }); return M.quiet; });
  t('A6 Mount is never quiet', mq({}) === 0 && mq({ mountBusy: 0 }) === 1);
  G = at(2, 'hands', 'blade'); dice(G, [50]); setLead(G, P(['jab'])); setAnswer(G, { t: 'none' }); t('B2 time in his own place: boxer standing, kicker standing at Mid/Long', G.stats.own0 === 1 && G.stats.own1 === 1);
  G = at(2, 'anvil', 'hands'); const pb0 = planBonus(G, 0, P(['shot'])); G.plan = [{ r: 1, shots: 1 }, {}];
  t('B2 the wrestler\'s plan: a takedown try a round is worth planW until he has tried one', pb0 === BOT.planW && planBonus(G, 0, P(['shot'])) === 0 && planBonus(at(2, 'hands', 'anvil'), 0, P(['jab'])) === 0);
  BOT.trace = 1; BOT.traceRows.length = 0; chooseLead(at(2, 'hands', 'anvil'), rngOf(9), 1); const tr = BOT.traceRows[0]; BOT.trace = 0;
  t('S596 sampler: every plan the bot tries is a different one, more than N of them', tr && tr[3] === tr[2] && tr[2] > BOT.N, JSON.stringify(tr));
  let all2 = true; for (const a of Object.keys(POOL)) for (const b of Object.keys(POOL)) if (a !== b) for (let s = 1; s <= 3; s++) all2 = all2 && play(a, b, s * 17, [randomBot, randomBot]).over;
  const HB = makeHabits(1); for (const h of ['teep']) all2 = all2 && play('blade', 'anvil', 19, [HB[h], oddsBot(1)]).over; for (const l of ['kicklow', 'locker']) all2 = all2 && play('anvil', 'blade', 19, [LINES[l], oddsBot(1)]).over;
  G = at(2, 'blade', 'anvil'); dice(G, [50]); setLead(G, P(['lowk'])); setAnswer(G, { t: 'shoot' }); const kw = G.phase === 'react' && G.win.kind === 'kneeshot' && G.win.who === 0;
  dice(G, [1]); react(G, { t: 'knee' }); t('B3 the kicker knees a Shoot under his kick: the shot and the kick both stop, he leads', kw && G.pos === 'stand' && G.lead === 0 && G.f[1].head === G.f[1].headMax - TUNE.kneeShotDmg);
  G = ground(0, 1, 'anvil', 'hands'); G.lead = 1; G.framed = 1; dice(G, [1]); setLead(G, P(['esc'])); setAnswer(G, { t: 'none' }); t('A3 framed, a won Get Up stands him up from Side', G.pos === 'stand' && sw({ frameUp: 0 }, () => { const H2 = ground(0, 1, 'anvil', 'hands'); H2.lead = 1; H2.framed = 1; dice(H2, [1]); setLead(H2, P(['esc'])); setAnswer(H2, { t: 'none' }); return H2.pos === 'ground' && H2.rung === 0; }));
  t('revision 2: random bouts end in every pairing; the teep habit and the kicklow / locker lines play full legal bouts', all2); }

// S596 REVISION 3 (FIGHT4MMA3), defaults ON - forced dice, one fact a line
Object.assign(TUNE, DEF3); CARDS.esc.base = ESC3;
{ let G = at(2, 'vine', 'hands'); dice(G, [100, 100, 100]); setLead(G, P(['pull'])); setAnswer(G, { t: 'grd' });
  t('R3 pullSure: a guard player\'s Pull Guard at Mid lands with no roll, Defend or not: he is on his back', G.pos === 'ground' && G.top === 1 && G.rung === 0);
  G = at(2, 'hands', 'vine'); dice(G, [100, 100]); setLead(G, P(['pull'])); setAnswer(G, { t: 'none' });
  t('R3 pullWho: a striker (jiu-jitsu under wrestling) who pulls still rolls - a 100 fails', G.pos === 'stand');
  G = at(2, 'vine', 'hands'); dice(G, [1]); setLead(G, P(['pull'])); setAnswer(G, { t: 'back' });
  t('R3 stepping out of reach still makes the sure pull short', G.pos === 'stand' && dist(G) === 3);
  t('R3 pullClinch 0: Pull Guard from Close or Mid standing, never from Long', planLegal(at(2, 'vine', 'hands'), P(['pull'])) && planLegal(at(1, 'vine', 'hands'), P(['pull'])) && !planLegal(at(3, 'vine', 'hands'), P(['pull'])) && !sw({ pullClinch: 1 }, () => planLegal(at(2, 'vine', 'hands'), P(['pull']))));
  const pp = sw({ pullPunch: 1 }, () => { const H = at(2, 'vine', 'hands'); dice(H, [1]); setLead(H, P(['pull'])); setAnswer(H, { t: 'none' }); return H; });
  t('R3 pullPunch (dropped, 0): when on, the top man throws one free Ground Punch as the pull lands', pp.stats.pullPunch === 1 && pp.f[0].head < pp.f[0].headMax && TUNE.pullPunch === 0);
  const pt = sw({ pullTop: 1 }, () => { const H = at(2, 'vine', 'hands'); dice(H, [50]); setLead(H, P(['pull'])); setAnswer(H, { t: 'none' }); return H; });
  t('R3 pullTop (dropped, 0): when on, the top man leads after the pull; off, the puller leads', pt.lead === 1 && G.lead !== undefined && (() => { const H = at(2, 'vine', 'hands'); dice(H, [50]); setLead(H, P(['pull'])); setAnswer(H, { t: 'none' }); return H.lead === 0; })()); }
{ const leg = (d, a = 'blade', b = 'vine', card = 'bodyk') => { const G = at(d, a, b); setLead(G, P([card])); return answers(G).some((x) => x.t === 'legcatch'); };
  t('R3 legCatch 2: offered to a guard player against a shown kick at Mid or Long, never against a punch or to a striker', leg(2) && leg(3) && !leg(2, 'blade', 'vine', 'cross') && !leg(2, 'vine', 'hands') && !sw({ legCatch: 1 }, () => leg(3)));
  let G = at(2, 'blade', 'vine'); dice(G, [1]); setLead(G, P(['bodyk'])); setAnswer(G, { t: 'legcatch' });
  t('R3 a caught leg: he sits to his back with it - the kicker on top in Guard, the catcher leads, the kick does not land', G.pos === 'ground' && G.top === 0 && G.rung === 0 && G.lead === 1 && G.f[1].body === G.f[1].bodyMax);
  G = at(2, 'blade', 'vine'); dice(G, [100, 1]); setLead(G, P(['bodyk'])); setAnswer(G, { t: 'legcatch' });
  t('R3 a missed leg catch eats the kick as a wrong read', G.pos === 'stand' && G.stats.legCatchTry === 1 && !G.stats.legCatch && G.f[1].body < G.f[1].bodyMax); }
{ const tri = (o) => sw(o, () => { const G = ground(0, 0, 'hands', 'vine'); G.lead = 1; dice(G, [100]); setLead(G, P(['gsub'])); setAnswer(G, { t: 'none' }); return G; });
  const A = tri({}), B = tri({ triMiss: 1, botTry: 0, botBusy: 0 });
  t('R3 triMiss 0: a missed Triangle keeps his Guard (revision 2: Side)', A.pos === 'ground' && A.rung === 0 && B.rung === 1);
  t('R3 botTry: a missed Triangle from the bottom still scores 1 for him', A.pts[1] === 1 && B.pts[1] === 0);
  t('R3 botBusy: a Triangle try from the bottom is not a quiet exchange for the referee', A.quiet === 0 && B.quiet === 1); }
{ const cl = (o) => sw(o, () => { const G = at(1, 'hands', 'anvil'); dice(G, [50, 1]); setLead(G, P(['jab'])); setAnswer(G, { t: 'clinch' }); return G; });
  const A = cl({}), B = cl({ tieStart: 1 });
  t('R3 tieStart 0: the man who ties up starts at no ties (revision 2: +1)', A.pos === 'clinch' && A.ties === 0 && B.ties === -1);
  const G = clinch(0, 'anvil', 'blade'); setLead(G, { step: 'none', combo: [] }); const one = G.pos; setLead(G, { step: 'none', combo: [] });
  t('R3 clinchMax 2: the referee breaks the clinch after 2 exchanges', one === 'clinch' && G.pos === 'stand'); }
{ const G = at(2, 'hands', 'anvil'); setLead(G, P(['over']));
  t('R3 shootAnsBase 40: Shoot under an Overhand, wrestler 8 v boxer 4, is 40 + 20 + 5 = 65', shootP(G, 1, 'over') === 65);
  t('R3 numbers: Escape 50, Defend v Squeeze 50, Get Up 55, Knee the Shot 50', TUNE.escHold0 === 50 && TUNE.holdGrd0 === 50 && CARDS.esc.base === 55 && TUNE.kneeShot0 === 50);
  const H = at(2, 'blade', 'hands'); dice(H, [50]); setLead(H, P(['teep'])); H.f[0].leads4 = ['teep', 'jab', 'teep'];
  t('R3 the teep read (BOT.teepRead, dropped, 0): 2 Teeps in his last 4 standing leads is a habit, 1 is not; setLead records his leads', teepHabit(H, 0) && !teepHabit({ f: [{ leads4: ['teep', 'jab', 'cross', 'hook'] }] }, 0) && BOT.teepRead === 0 && (() => { const K = at(2, 'blade', 'hands'); setLead(K, P(['teep'])); return K.f[0].leads4.join() === 'teep'; })()); }
// S596 REVISION 4 (FIGHT4MMA4), defaults ON - forced dice, one fact a line
Object.assign(TUNE, DEF4); CARDS.squeeze.base = CARD4.squeeze; CARDS.gsub.base = CARD4.gsub;
{ const G = at(2, 'hands', 'blade'); setLead(G, P(['jab'])); const tr = answers(G).filter((a) => a.t === 'trade'), all = sw({ oneTrade: 0 }, () => answers(G).filter((a) => a.t === 'trade'));
  t('R4 oneTrade: ONE Trade answer, the strike the rules rate best; off, one a strike', tr.length === 1 && all.length > 2 && all.some((a) => a.id === tr[0].id));
  t('R4 rollAns 0: Roll is not a standing answer any more', !answers(G).some((a) => a.t === 'roll') && sw({ rollAns: 1 }, () => answers(G).some((a) => a.t === 'roll'))); }
{ const hold = (lock, card, ans, rolls, o = {}) => sw(o, () => { const G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock, from: 'top' }; G.lead = 0; dice(G, rolls); setLead(G, P([card])); setAnswer(G, { t: ans }); return G; });
  let G = hold(2, 'hhit', 'none', [50]); t('R4 holdSlip: Hold and Hit at lock 2 - the hold slips to lock 1, he keeps it', G.hold && G.hold.lock === 1 && G.lead === 0);
  G = hold(1, 'hhit', 'none', [50]); t('R4 holdSlip: Hold and Hit at lock 1 - the hold is gone and the caught man leads', !G.hold && G.lead === 1 && G.pos === 'ground');
  G = hold(1, 'squeeze', 'grd', [1]); t('R4 defNoFree: Defend stops the Squeeze at lock 1 but the hold stays (revision 3: freed)', G.hold && G.hold.lock === 1 && !hold(1, 'squeeze', 'grd', [1], { defNoFree: 0 }).hold);
  G = hold(1, 'squeeze', 'none', [100]); t('R4 defNoFree: a failed Squeeze never takes the hold under lock 1', G.hold && G.hold.lock === 1);
  G = hold(1, 'squeeze', 'none', [1]); t('R4 a won Squeeze is not a slip: lock 2', G.hold && G.hold.lock === 2);
  G = hold(3, 'squeeze', 'none', [1]); t('R4 tapAt 4: the third won Squeeze (lock 3 -> 4) is the tap', G.over && G.how === 'submission' && hold(2, 'squeeze', 'none', [1]).hold.lock === 3);
  const E = ground(0, 1, 'vine', 'anvil'); E.hold = { k: 0, lock: 1, from: 'top' }; E.f[1].st = E.f[0].st;
  t('R4 numbers: Escape 60 - 3 x jiu-jitsu gap - 5 a lock (Wrestler 5 v Sub man 8 at lock 1 = 46); Squeeze 60, Triangle 51', escP(E, 1) === 46 && CARDS.squeeze.base === 60 && CARDS.gsub.base === 51);
  const H = ground(0, 1, 'vine', 'anvil'); H.hold = { k: 0, lock: 1, from: 'top' }; H.lead = 0;
  t('R4 holdHide: Squeeze and Hold and Hit both show as HOLD', seenKey(H, 'squeeze') === 'hold:HOLD' && seenKey(H, 'hhit') === 'hold:HOLD'); }
{ const gp = (rolls, o = {}) => sw(o, () => { const G = ground(0, 1, 'anvil', 'vine'); G.lead = 0; dice(G, rolls); setLead(G, P(['gpunch'])); setAnswer(G, { t: 'block', zone: 'head' }); return G; });
  t('R4 ctrlWork: a blocked Ground Punch from Side scores no control point (revision 3: 1)', gp([1]).pts[0] === 0 && gp([1], { ctrlWork: 0 }).pts[0] === 1);
  t('R4 ctrlWork: a landed one scores it with the punch', gp([100, 50]).pts[0] >= 3);
  const G = ground(0, 1, 'anvil', 'vine'); G.lead = 0;
  t('R4 gBody: the Body Shot on top; Block high does not stop it', planLegal(G, P(['gbody'])) && odds(G, 0, 'gbody', { def: { t: 'block', zone: 'head' } }).stop === 0 && !sw({ gBody: 0 }, () => planLegal(G, P(['gbody'])))); }
{ const G = at(2, 'blade', 'hands');
  t('R4 bodyKickHigh: Body Kick +10 to hit against Block high', odds(G, 0, 'bodyk', { def: { t: 'block', zone: 'head' } }).hit - odds(G, 0, 'bodyk', {}).hit === 10);
  const K2 = at(2, 'anvil', 'blade'); setLead(K2, P(['jab', 'cross']));
  t('R4 kneeHidden: Knee the Shot offered against hidden cards at Mid', answers(K2).some((a) => a.t === 'kneeshot') && !sw({ kneeHidden: 0 }, () => answers(K2).some((a) => a.t === 'kneeshot'))); }
{ t('R4 lockNeed 2: Body Lock needs 2 ties', !planLegal(clinch(1), P(['lock'])) && planLegal(clinch(2), P(['lock'])));
  t('R4 Frame Off: a lead again in the clinch, 15 harder for each tie against him', planLegal(clinch(0), P(['out'])) && godds(clinch(0), 0, 'out').p - godds(clinch(-1), 0, 'out').p === 15);
  const cl = at(1, 'hands', 'anvil'); dice(cl, [50, 1]); setLead(cl, P(['jab'])); setAnswer(cl, { t: 'clinch' });
  const G = clinch(0); for (let i = 0; i < 2; i++) setLead(G, { step: 'none', combo: [] }); const two = G.pos; setLead(G, { step: 'none', combo: [] });
  t('R4 tieStart 1 + clinchMax 3: the man who ties up starts +1 tie; the referee breaks after 3 exchanges', cl.pos === 'clinch' && cl.ties === -1 && two === 'clinch' && G.pos === 'stand'); }
{ const G = ground(0, 0, 'hands', 'vine'); G.lead = 0;
  t('R4 riseGuard: Stand Up from Guard only', planLegal(G, P(['rise'])) && !planLegal(ground(0, 1, 'hands', 'vine'), P(['rise'])));
  dice(G, [1]); setLead(G, P(['rise'])); setAnswer(G, { t: 'none' }); t('R4 riseLead: a Stand Up stands them up and gives the lead to the man underneath', G.pos === 'stand' && G.lead === 1); }
{ t('R4 skillGate: a striker leads no Pull Guard or Takedown; the guard player pulls but leads no Takedown; the wrestler leads the Takedown', !planLegal(at(2, 'hands', 'vine'), P(['pull'])) && !planLegal(at(2, 'hands', 'vine'), P(['shot'])) && planLegal(at(2, 'vine', 'hands'), P(['pull'])) && !planLegal(at(2, 'vine', 'hands'), P(['shot'])) && planLegal(at(2, 'anvil', 'hands'), P(['shot'])));
  const W = ground(1, 0, 'hands', 'vine'); W.lead = 0; const V = ground(0, 0, 'anvil', 'vine'); V.lead = 1;
  t('R4 skillGate 5: no Triangle from the bottom for a striker (jiu-jitsu 3); the guard player has it', !planLegal(W, P(['gsub'])) && planLegal(V, P(['gsub'])));
  t('R4 skillGate: the Takedown stays an ANSWER for everyone who has it (Shoot under)', (() => { const G = at(2, 'hands', 'vine'); setLead(G, P(['cross'])); return answers(G).some((a) => a.t === 'shoot'); })()); }
{ t('R4 kickOpen: a kicker opens with Low Kick or Teep and punches after; one kick a combination; a boxer cannot', planLegal(at(2, 'blade', 'hands'), P(['lowk', 'jab'])) && planLegal(at(2, 'blade', 'hands'), P(['teep', 'cross'])) && !planLegal(at(2, 'blade', 'hands'), P(['lowk', 'bodyk'])) && !planLegal(at(2, 'hands', 'blade'), P(['lowk', 'jab'])) && !planLegal(at(2, 'blade', 'hands'), P(['bodyk', 'jab']))); }
{ const sc = (b) => { const G = ground(0, 0, 'anvil', b); G.lead = 0; dice(G, [100, 100]); setLead(G, P(['pass'])); setAnswer(G, { t: 'none' }); return G; };
  const V = sc('vine'), H = sc('hands');
  t('R4 scrLet 0 + skill gate: a failed Pass opens the guard player\'s one hold try; a striker underneath gets no scramble', V.phase === 'react' && V.win.kind === 'scramble' && V.win.opts.length === 1 && H.phase !== 'react'); }
{ const pb = (o = {}) => sw(o, () => { const G = at(1, 'vine', 'hands'); dice(G, [1]); setLead(G, P(['pull'])); setAnswer(G, { t: 'back' }); return G; });
  t('R4 pullBackAny: stepping back at Close makes even the sure Pull Guard short', pb().pos === 'stand' && pb({ pullBackAny: 0 }).pos === 'ground'); }
{ const G = at(2, 'anvil', 'blade'), st0 = G.f[0].st;
  t('R4 fakeShot: the wrestler fakes a one-card strike; nobody else, never a shot or kick', planLegal(G, { ...P(['cross']), fake: 1 }) && !planLegal(G, { ...P(['shot']), fake: 1 }) && !planLegal(G, { ...P(['jab', 'cross']), fake: 1 }) && !planLegal(at(2, 'hands', 'blade'), { ...P(['cross']), fake: 1 }));
  setLead(G, { ...P(['cross']), fake: 1 }); const A = answers(G);
  t('R4 fakeShot: he sees GRAPPLE - Sprawl and Knee the Shot offered, no Shoot under; it costs 1', seenKey(G, 'cross') === 'stand:g:shot' && A.some((a) => a.t === 'grd') && A.some((a) => a.t === 'kneeshot') && !A.some((a) => a.t === 'shoot') && G.f[0].st === st0 - 1);
  dice(G, [50]); setAnswer(G, { t: 'grd' }); t('R4 fakeShot: a Sprawl against the faked Cross is a wrong read (the cross lands harder)', G.f[1].head < G.f[1].headMax - 5); }
{ let all4 = true; for (const a of Object.keys(POOL)) for (const b of Object.keys(POOL)) if (a !== b) { const G = play(a, b, 31, [randomBot, randomBot]); all4 = all4 && G.over; }
  const T1 = play('anvil', 'blade', 5, [LINES.toprider, oddsBot(1)]), T2 = play('vine', 'anvil', 6, [oddsBot(1), oddsBot(1)]);
  t('R4: random bouts end in every pairing; the toprider line and the bot play full legal bouts', all4 && T1.over && T2.over); }
console.log('FIGHT4M_CHECK ok=' + ok + ' bad=' + bad);
process.exit(bad ? 1 : 0);

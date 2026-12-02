// FIGHT4M check (S591, TASK FIGHT4MMA0): the rules of the open exchange with kicks, the clinch, the ground and the holds, one fact a line.
//   node proto/twohands/core/fight4m_check.mjs   -> FIGHT4M_CHECK ok=<n> bad=0
// Dice are forced where a rule is checked (G.r returns the roll wanted), so a line fails on the rule and never on luck.
import { shootP, newGame, setLead, setAnswer, react, answers, planLegal, odds, godds, dist, CARDS, POOL, TUNE, rngOf, checkP, catchP, blockP, stepP, posOf, setRange, escP, canPlay } from './fight4m_rules.mjs';
import { plansOf, chooseLead, chooseAnswer, randomBot, oddsBot, LINES, BOT } from './fight4m_bots.mjs';
let ok = 0, bad = 0;
const await_shoot = (G, id) => shootP(G, 1, id);
const t = (name, cond, extra = '') => { if (cond) ok++; else { bad++; console.log('FAIL ' + name + ' ' + extra); } };
const dice = (G, rolls) => { let i = 0; G.r = () => ((i < rolls.length ? rolls[i++] : 50) - 1) / 100 + 0.001; };
const at = (d, a = 'blade', b = 'anvil') => { const G = newGame(a, b, 5); G.lead = 0; setRange(G, d); return G; };
const ground = (top, rung, a = 'anvil', b = 'vine') => { const G = newGame(a, b, 5); G.pos = 'ground'; G.top = top; G.rung = rung; setRange(G, 1); return G; };
const P = (combo, pre = []) => ({ step: pre[0] || 'none', combo, mv: [pre, ...combo.map(() => [])] });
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
  G = at(2); dice(G, [1]); const k0 = G.f[0].legs; setLead(G, P(['lowk'])); setAnswer(G, { t: 'block', zone: 'legs' }); t('a checked kick hurts the kicker', G.f[0].legs === k0 - TUNE.checkBack);
  G = at(2); G.f[1].legs = 2; dice(G, [50]); setLead(G, P(['lowk'])); setAnswer(G, { t: 'none' }); t('legs at 0: stopped on his legs', G.over && G.winner === 0 && G.how === 'legs');
  G = at(2); dice(G, [1, 50]); setLead(G, P(['bodyk'])); setAnswer(G, { t: 'catch' }); t('a caught kick opens a window for the catcher', G.phase === 'react' && G.win.kind === 'caught' && G.win.who === 1 && G.win.opts.some((o) => o.t === 'dump'));
  react(G, { t: 'dump' }); t('dumped off a caught kick: he is on top', G.pos === 'ground' && G.top === 1);
  G = at(2); dice(G, [1]); setLead(G, P(['bodyk'])); setAnswer(G, { t: 'in' }); t('he steps in: the kick is jammed', dist(G) === 1 && G.log.some((l) => l.res === 'jammed'));
  t('a jammed kick opens his counter', G.phase === 'react' && G.win.kind === 'counter' && G.win.who === 1); react(G, { t: 'stay' }); t('and the lead goes to him', G.lead === 1);
  G = at(2, 'blade', 'anvil'); dice(G, [99, 1]); setLead(G, P(['lowk'])); t('the takedown is an answer to a strike', answers(G).some((a) => a.t === 'shoot')); setAnswer(G, { t: 'shoot' }); t('he shoots under the kick: a takedown', G.pos === 'ground' && G.top === 1);
  G = at(2, 'blade', 'anvil'); t('a kick makes the shot under it easier', (await_shoot(G, 'lowk') - await_shoot(G, 'jab')) === TUNE.shootKick); }
// 5 wrestling
{ let G = at(2, 'anvil', 'hands'); dice(G, [50]); setLead(G, P(['shot'])); setAnswer(G, { t: 'none' }); t('a takedown: he is on top in Guard', G.pos === 'ground' && G.top === 0 && G.rung === 0 && G.pts[0] === TUNE.tdPt && G.lead === 0);
  G = at(2, 'anvil', 'hands'); dice(G, [1]); setLead(G, P(['shot'])); setAnswer(G, { t: 'none' }); t('a crit takedown lands past the guard', G.pos === 'ground' && G.rung === 1);
  G = at(2, 'anvil', 'vine'); const s0 = G.f[0].st; dice(G, [1]); setLead(G, P(['shot'])); setAnswer(G, { t: 'grd' }); t('a sprawl stuffs the shot: the sprawler picks what follows', G.phase === 'react' && G.win.kind === 'stuffed' && G.win.who === 1 && G.f[0].st === s0 - CARDS.shot.cost - TUNE.stuffCost);
  dice(G, [1]); react(G, { t: 'choke' }); t('the guillotine: a hold from underneath', G.hold && G.hold.k === 1 && G.pos === 'ground' && G.top === 0 && G.lead === 1);
  G = at(2, 'anvil', 'hands'); dice(G, [99]); setLead(G, P(['shot'])); setAnswer(G, { t: 'none' }); t('a failed shot hands the lead over', G.pos === 'stand' && G.lead === 1);
  G = at(2, 'vine', 'anvil'); dice(G, [50]); setLead(G, P(['pull'])); setAnswer(G, { t: 'none' }); t('Pull Guard: he is underneath, in Guard, and the top man leads', G.pos === 'ground' && G.top === 1 && G.rung === 0 && G.lead === 1);
  G = at(2, 'vine', 'anvil'); dice(G, [1]); setLead(G, P(['pull'])); setAnswer(G, { t: 'back' }); t('a man who steps off will not go down with him', G.pos === 'stand');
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
  G = ground(0, 0); const st0 = G.f[0].st; G.lead = 1; setLead(G, { step: 'none', combo: [] }); t('the top man pays to hold the top', G.f[0].st === Math.min(G.f[0].stMax, st0 - TUNE.topCost + TUNE.stBack) && G.pts[0] === TUNE.ctrlPt + TUNE.stallPt);
  t('leading nothing on the ground: no breath, a point to the other man', G.f[1].st <= G.f[1].stMax && G.stats.stall === 1 && !G.stats.breath);
  G = ground(0, 0); for (let i = 0; i < TUNE.standQ; i++) { G.lead = 1; setLead(G, { step: 'none', combo: [] }); } t('quiet on the ground: the referee stands them up', G.pos === 'stand');
  G = ground(0, 0); G.lead = 0; setLead(G, P(['gpunch'])); t('ground answers: no slip, no step, no catch', !answers(G).some((a) => ['slip', 'roll', 'back', 'in', 'catch', 'clinch'].includes(a.t)) && answers(G).some((a) => a.t === 'grd')); }
// 7 the hold
{ let G = ground(0, 1, 'vine', 'anvil'); G.lead = 0; dice(G, [50]); setLead(G, P(['tsub'])); setAnswer(G, { t: 'none' }); t('an arm lock that works: a hold at lock 1', G.hold && G.hold.k === 0 && G.hold.lock === TUNE.lock0 && G.lead === 0);
  t('in a hold: Squeeze or let go, nothing else', plansOf(G).every((p) => !p.combo.length || (p.combo.length === 1 && p.combo[0] === 'squeeze')));
  setLead(G, P(['squeeze'])); t('the man caught: Defend, Escape or nothing', answers(G).map((a) => a.t).sort().join() === 'esc,grd,none');
  const c0 = G.f[1].st; dice(G, [50]); setAnswer(G, { t: 'none' }); t('a squeeze tightens and drains him', G.hold && G.hold.lock === TUNE.lock0 + 1 && G.f[1].st <= c0 - TUNE.squeezeDrain + TUNE.stBack);
  G.lead = 0; dice(G, [50]); setLead(G, P(['squeeze'])); setAnswer(G, { t: 'none' }); t('at the tap line: the submission', G.over && G.winner === 0 && G.how === 'submission');
  G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 1, from: 'top' }; G.lead = 0; dice(G, [1]); setLead(G, P(['squeeze'])); setAnswer(G, { t: 'esc' }); t('an escape: the hold is gone and the attacker gives up his rung', !G.hold && G.rung === 0 && G.lead === 1);
  G = ground(0, 0, 'vine', 'anvil'); G.lead = 0; dice(G, [99]); setLead(G, P(['pass'])); t('no hold, no escape answer', !answers(G).some((a) => a.t === 'esc'));
  G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 1, from: 'top' }; const e1 = escP(G, 1); G.hold.lock = 2; t('a tighter hold is harder to escape', escP(G, 1) === e1 - TUNE.escHoldL || escP(G, 1) === 5);
  G = ground(0, 1, 'vine', 'anvil'); G.hold = { k: 0, lock: 1, from: 'top' }; G.lead = 0; setLead(G, { step: 'none', combo: [] }); t('he lets the hold go', !G.hold && G.pos === 'ground');
  G = ground(1, 0, 'vine', 'anvil'); G.lead = 0; dice(G, [99, 99]); setLead(G, P(['gsub'])); setAnswer(G, { t: 'none' }); t('a failed triangle gives up the guard: he is passed', G.rung === 1); }
// 8 the round, the bots
{ const G = ground(0, 1); G.ex = TUNE.exch - 1; G.lead = 1; setLead(G, { step: 'none', combo: [] }); t('the bell: they start the next round standing', G.round === 2 && G.pos === 'stand' && !G.hold);
  let legal = true, n = 0; for (const [a, b] of [['hands', 'blade'], ['anvil', 'vine'], ['blade', 'anvil']]) { const H = play(a, b, 31, [randomBot, randomBot]); for (const s of [1, 2]) { const Gx = play(a, b, s, [randomBot, randomBot]); n++; } }
  for (const mk of [() => at(2), () => at(1), () => ground(0, 0), () => ground(1, 1), () => { const H = at(1); H.pos = 'clinch'; return H; }, () => { const H = ground(0, 1); H.hold = { k: 0, lock: 1, from: 'top' }; H.lead = 0; return H; }]) {
    const G2 = mk(); legal = legal && plansOf(G2).every((p) => planLegal(G2, p)); const p = chooseLead(G2, rngOf(3)); legal = legal && planLegal(G2, p); setLead(G2, p); if (G2.phase === 'answer') { const a = chooseAnswer(G2, rngOf(4)); legal = legal && answers(G2).some((x) => x.t === a.t); } }
  t('the bot plays a legal plan and answer in every place', legal);
  let lines = true; for (const L of Object.keys(LINES)) { try { play('blade', 'vine', 9, [LINES[L], randomBot]); play('anvil', 'hands', 9, [randomBot, LINES[L]]); } catch (e) { lines = false; console.log(L, e.message); } } t('every fixed line plays a whole bout', lines); }
console.log('FIGHT4M_CHECK ok=' + ok + ' bad=' + bad);

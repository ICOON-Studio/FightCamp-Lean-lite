// FIGHT4 check (S587): the rules of the open exchange, one fact a line.   node proto/twohands/core/fight4_check.mjs
// Dice are forced where a rule is checked (G.r returns the roll wanted), so a line fails on the rule and never on luck.
import { drainOf, cornerAuto, breathNow, setCorner, cornerGives, CORNER, newGame, setLead, setAnswer, react, answers, planLegal, odds, dist, CARDS, POOL, TUNE, RING, rngOf, blockP, slipP, feintPrice, clinchP } from './fight4_rules.mjs';
import { plansOf, chooseLead, chooseAnswer, randomBot, oddsBot, BOT, pattern, habitAnswer, trustOf, cloneG } from './fight4_bots.mjs';
let ok = 0, bad = 0;
const t = (name, cond, extra = '') => { if (cond) ok++; else { bad++; console.log(`FAIL ${name} ${extra}`); } };
const dice = (G, rolls) => { let i = 0; G.r = () => ((i < rolls.length ? rolls[i++] : 50) - 1) / 100 + 0.001; };
// a bout set at a range with fighter 0 leading: at(1) Close, at(2) Mid, at(3) Long
const clampTest = (v) => Math.max(5, Math.min(95, v));
const at = (d, a = 'silk', b = 'ghost') => { const G = newGame(a, b, 5); G.lead = 0; G.x = [3, 3 + d]; return G; };
const snap = (G) => JSON.stringify({ ...G, r: 0 });

// 1 the same seed plays the same bout
{ const play = () => { const G = newGame('silk', 'iron', 77), r = [rngOf(1), rngOf(2)]; let n = 0;
    while (!G.over && n++ < 3000) { if (G.phase === 'lead') setLead(G, randomBot.lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, randomBot.answer(G, r[1 - G.cur.k])); else react(G, randomBot.react(G, r[G.win.who])); } return G; };
  const A = play(), B = play(); t('same seed, same bout', A.winner === B.winner && A.log.length === B.log.length && A.log[A.log.length - 1].t === B.log[B.log.length - 1].t); t('a random bout ends', A.over); }
// 2 plans
{ const G = at(3); t('every listed plan is legal', plansOf(G).every((p) => planLegal(G, p))); t('the breath is a plan', planLegal(G, { step: 'none', combo: [] }));
  t('a hook does not reach from Long', !planLegal(G, { step: 'none', combo: ['hook'] })); t('long arms: his jab reaches from Long', planLegal(G, { step: 'none', combo: ['jab'] }));
  t('short arms: no jab from Long', !planLegal(at(3, 'iron', 'silk'), { step: 'none', combo: ['jab'] })); t('a punch only once', !planLegal(at(2), { step: 'none', combo: ['jab', 'jab'] }));
  const H = at(2); H.f[0].st = 2; t('he must be able to pay', !planLegal(H, { step: 'none', combo: ['jab', 'cross'] }) && planLegal(H, { step: 'none', combo: ['cross'] })); }
// 3 the numbers on a card are the sum of their parts
{ let good = true, n = 0; for (const a of Object.keys(POOL)) for (const b of Object.keys(POOL)) { if (a === b) continue; const G = at(1, a, b);
    for (const id of G.f[0].list) { const o = odds(G, 0, id, {}), h = o.parts.hit.reduce((x, p) => x + p[1], 0), c = o.parts.crit.reduce((x, p) => x + p[1], 0); n++;
      if (o.hit !== Math.max(5, Math.min(95, h)) || o.crit !== Math.max(0, Math.min(60, o.hit, c)) || o.crit > o.hit || o.critDmg <= o.dmg) good = false; } }
  t('hit and crit are the sum of their named parts', good && n > 20); const G = at(2);
  t('the one-two: +cJab behind a landed jab', odds(G, 0, 'cross', { prevJab: 1 }).crit - odds(G, 0, 'cross', {}).crit === TUNE.cJab);
  t('head after body: +cBody', odds(G, 0, 'cross', { bodyHit: 1 }).crit - odds(G, 0, 'cross', {}).crit === TUNE.cBody);
  t('a counter-puncher counters harder', odds(at(2, 'ghost', 'silk'), 0, 'cross', { counter: 1 }).crit - odds(at(2, 'ghost', 'silk'), 0, 'cross', {}).crit === TUNE.cCounter + TUNE.cCounterTrait);
  t('block shows its chance on the right target only', odds(G, 0, 'jab', { def: { t: 'block', zone: 'head' } }).stop === blockP(G.f[1]) && odds(G, 0, 'bjab', { def: { t: 'block', zone: 'head' } }).stop === 0);
  t('the uppercut is neither slipped nor rolled', odds(at(1, 'iron', 'silk'), 0, 'upper', { def: { t: 'slip' } }).stop === 0 && odds(at(1, 'iron', 'silk'), 0, 'upper', { def: { t: 'roll' } }).stop === 0);
  t('slipping into a hook: more damage and crit', odds(at(1), 0, 'hook', { def: { t: 'slip' } }).dmg === odds(at(1), 0, 'hook', {}).dmg + TUNE.wrongDmg); }
// 4 the lead
{ let G = at(2); dice(G, [1, 1]); const st0 = G.f[0].st; setLead(G, { step: 'none', combo: ['jab', 'cross'] }); t('the defender is asked', G.phase === 'answer'); setAnswer(G, { t: 'block', zone: 'head' });
  t('all blocked: the lead goes over', G.lead === 1); t('blocks wear the guard', G.f[1].gm === TUNE.gmax - 3 + TUNE.regen); t('a blocked punch costs him one more', G.f[0].st === st0 - 3 - 2 * TUNE.blockTax + TUNE.stBack);
  G = at(2); dice(G, [50]); const h0 = G.f[1].head; setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' }); t('a clean punch keeps the lead', G.lead === 0 && G.f[1].head === h0 - 3); t('the judges count the clean punch', G.pts[0] === 1);
  G = at(2); setLead(G, { step: 'none', combo: [] }); t('a breath hands the lead over', G.lead === 1 && G.phase === 'lead');
  G = at(2); dice(G, [1, 1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' }); t('a slipped punch opens COUNTER', G.phase === 'react' && G.win.kind === 'counter' && G.win.who === 1);
  t('no heavy punch as a counter', G.win.opts.every((o) => o.t !== 'counter' || CARDS[o.id].w <= TUNE.counterW)); react(G, G.win.opts[0]); t('the counter takes the lead', G.lead === 1 && G.pts[1] === 3);   /* a crit with a medium punch: 2 + 1 with the judges */
  G = at(2); dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' }); react(G, { t: 'stay' }); t('staying covered: all stopped, the lead goes over', G.lead === 1 && G.pts[1] === 0);
  G = at(2, 'iron', 'silk'); dice(G, [99]); setLead(G, { step: 'none', combo: ['over'] }); setAnswer(G, { t: 'none' }); t('a missed heavy punch hands the lead over', G.lead === 1); }
// 5 the answers
{ let G = at(1); dice(G, [1]); setLead(G, { step: 'none', combo: ['hook'] }); setAnswer(G, { t: 'back' }); t('step back: he falls short - nothing landed, nothing stopped: level, so the lead changes hands (leadMore 2, LOCK2; it stayed with him before)', dist(G) === 2 && G.lead === 1 && G.pts[0] === 0);
  G = at(1); dice(G, [99, 50]); const h = G.f[1].head; setLead(G, { step: 'none', combo: ['hook'] }); setAnswer(G, { t: 'back' }); t('a failed step back has no defence', G.f[1].head < h);
  G = at(2); dice(G, [50, 1]); const s0 = G.f[0].st, s1 = G.f[1].st; setLead(G, { step: 'none', combo: ['jab', 'cross'] }); setAnswer(G, { t: 'clinch' });
  t('clinch at Mid: the first punch comes, the rest never', G.pts[0] === 1 && G.f[0].st === Math.min(G.f[0].stMax, s0 - 1 + TUNE.clinchBack + TUNE.stBack)); t('the clinch costs him and gives both some back', G.f[1].st === Math.min(G.f[1].stMax, s1 - TUNE.clinchCost + TUNE.clinchBack + TUNE.stBack)); t('the faster man leads after the break', G.lead === 0 && dist(G) === 2);
  G = at(1); dice(G, [1]); setLead(G, { step: 'none', combo: ['hook', 'cross'] }); setAnswer(G, { t: 'clinch' }); t('clinch at Close smothers the first punch too', G.pts[0] === 0 && dist(G) === 2);
  G = at(1); dice(G, [50, 50]); setLead(G, { step: 'none', combo: ['jab', 'cross', 'hook'] }); setAnswer(G, { t: 'trade', id: 'jab' }); t('a landed trade stops the combination', G.pts[0] === 1 && G.pts[1] === 1 && G.log.some((l) => l.t.includes('stops')));
  G = at(1, 'ghost', 'silk'); dice(G, [50, 50]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); setAnswer(G, { t: 'trade', id: 'jab' }); t('the out-fighter’s jab in a trade wins the lead', G.lead === 1);
  G = at(1, 'iron', 'ghost'); dice(G, [1, 1]); setLead(G, { step: 'none', combo: ['over', 'cross'] }); setAnswer(G, { t: 'block', zone: 'head' }); t('the guard breaks and opens PRESS', G.phase === 'react' && G.win.kind === 'press' && G.win.who === 0 && G.f[1].broken === 1);
  react(G, { t: 'bank' }); t('a broken guard comes back', G.f[1].broken === 0 && G.f[1].gm === TUNE.breakBack);
  G = at(2, 'silk', 'iron'); dice(G, [1, 1]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'block', zone: 'head' }); t('the pressure fighter walks through a block', dist(G) === 1);
  G = at(2); G.f[1].st = 0; t('no stamina: he can only take it', answers(G.cur ? G : (setLead(G, { step: 'none', combo: ['jab'] }), G)).every((a) => a.t === 'none')); }
// 6 the knockdown
{ let G = at(2); G.f[1].head = 20; dice(G, [1, 100]); setLead(G, { step: 'none', combo: ['cross', 'jab'] }); setAnswer(G, { t: 'none' }); t('a crit on a hurt head is a knockdown', G.kds[0] === 1 && G.f[1].covered === 1 && G.lead === 0); t('the exchange ends on a knockdown', G.pts[0] === 3);   /* only the cross scored: a medium crit, 2 + 1 */
  G = at(2); G.f[1].head = 20; dice(G, [1, 1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); t('his chin can hold', G.kds[0] === 0);
  G = at(2); G.f[1].head = 20; dice(G, [1]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' }); t('a jab does not knock him down', G.kds[0] === 0);
  G = at(2); G.f[1].head = 20; G.kds[0] = TUNE.kdWin - 1; dice(G, [1, 100]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); t('three knockdowns end it', G.over && G.winner === 0 && G.how.includes('knockdowns'));
  G = at(2); G.f[1].head = 3; dice(G, [50]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); t('a head bar at 0 is a knockout', G.over && G.how === 'knockout'); }
// 7 the hurt window
{ const G = at(1, 'iron', 'ghost'); dice(G, [1]); setLead(G, { step: 'none', combo: ['cross', 'hook'] }); setAnswer(G, { t: 'none' }); t('a crit with more coming opens the HURT window', G.phase === 'react' && G.win.kind === 'hurt' && G.win.who === 1);
  t('cover up, clinch, fire back or keep', ['cover', 'clinch', 'fire', 'keep'].every((x) => G.win.opts.some((o) => o.t === x))); dice(G, [1]); react(G, { t: 'cover' }); t('covering up blocks the next punch', G.phase !== 'react' && G.pts[0] === 3); }
// 8 200 random bouts: they end, and nothing leaves its range
{ let fine = true, why = ''; const ids = Object.keys(POOL);
  for (let s = 1; s <= 200 && fine; s++) { const G = newGame(ids[s % 3], ids[(s + 1) % 3], s), r = rngOf(s * 3 + 1); let n = 0;
    while (!G.over && n++ < 3000) { if (G.phase === 'lead') setLead(G, randomBot.lead(G, r)); else if (G.phase === 'answer') setAnswer(G, randomBot.answer(G, r)); else react(G, randomBot.react(G, r));
      for (const f of G.f) if (f.st < 0 || f.st > f.stMax || f.gm < 0 || f.gm > TUNE.gmax) { fine = false; why = `seed ${s}: stamina ${f.st} guard ${f.gm}`; }
      if (G.x[0] < 0 || G.x[1] > RING - 1 || dist(G) < 1 || dist(G) > 4) { fine = false; why = `seed ${s}: x ${G.x}`; } }
    if (!G.over) { fine = false; why = `seed ${s} did not end`; } if (G.round > TUNE.rounds) { fine = false; why = `seed ${s}: round ${G.round}`; } }
  t('200 random bouts stay in range and end', fine, why); }
// 9 the bot looks ahead without touching the bout, and never reads the hidden punches
{ const G = at(2, 'silk', 'iron'), before = snap(G); chooseLead(G, rngOf(9), 1); chooseLead(G, rngOf(9), 2); t('a look-ahead leaves the bout as it was (leader)', snap(G) === before);
  setLead(G, { step: 'none', combo: ['jab', 'cross', 'bjab'] }); const mid = snap(G); const a1 = chooseAnswer(G, rngOf(4), 1), a2 = chooseAnswer(G, rngOf(4), 2); t('a look-ahead leaves the bout as it was (defender)', snap(G) === mid);
  G.cur.combo = ['jab', 'check', 'stiff']; const b1 = chooseAnswer(G, rngOf(4), 1), b2 = chooseAnswer(G, rngOf(4), 2);
  t('the defender’s bot cannot see the hidden punches', JSON.stringify([a1, a2]) === JSON.stringify([b1, b2]));
  t('an odds bot has the three decisions', ['lead', 'answer', 'react'].every((k) => typeof oddsBot(1)[k] === 'function')); t('slip and block chances are in range', slipP(G.f[0]) > 5 && blockP(G.f[0]) < 95); }
// 10 the S588 switches (all OFF by default): each does what its line in TUNE says, and nothing when it is off
{ const sw = (o, fn) => { const keep = {}; for (const k of Object.keys(o)) { keep[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, keep); } };
  const blocked = () => { const G = at(2); dice(G, [1, 1]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); setAnswer(G, { t: 'block', zone: 'head' }); return G.f[1].stMax - G.f[1].st; };
  t('blockPay: stopping a medium punch costs the blocker one more', blocked() === 0 && sw({ blockPay: 1 }, blocked) === 1);
  const landed = () => { const G = at(2); G.f[0].st = 10; dice(G, [50]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' }); return G.f[0].st; };
  t('landBack: landing more gives stamina back', landed() === 10 && sw({ landBack: 2 }, landed) === 12);
  const tied = () => { const G = at(1); G.f[0].st = G.f[1].st = 10; dice(G, [1]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'clinch' }); return [G.f[0].st, G.f[1].st, G]; };
  t('clinchNoBack: the man who clinched gets nothing back (S594: pinned to the old clinch, clinchBack 2)', sw({ clinchBack: 2, clinchNoBack: 0, clinchHead: 0 }, () => tied()[1] === 11) && sw({ clinchBack: 2, clinchNoBack: 1, clinchHead: 0 }, () => { const x = tied(); return x[0] === 13 && x[1] === 9; }) && (() => { const a = sw({ clinchNoBack: 0 }, tied), b = sw({ clinchNoBack: 2 }, tied); return b[0] === a[0] - TUNE.clinchBack && b[1] === a[1]; })());
  const twice = () => { const G = tied()[2]; G.x = [3, 4]; G.lead = 0; dice(G, [70]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'clinch' }); return G.stats.clinch; };
  t('clinch2: his second clinch of the round holds less often', sw({ clinch2: 0 }, twice) === 2 && sw({ clinch2: 60 }, twice) === 1);
  t('slipFirst: the first punch is harder to slip', sw({ slipFirst: 15 }, () => { const G = at(2); return odds(G, 0, 'cross', { def: { t: 'slip' }, first: 1 }).stop === slipP(G.f[1]) - 15 && odds(G, 0, 'cross', { def: { t: 'slip' } }).stop === slipP(G.f[1]); }));
  const countered = () => { const G = at(2); dice(G, [1, 50]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' }); react(G, G.win.opts[0]); return G.lead; };
  t('counterLead 0: a counter that is no crit leaves the lead', countered() === 1 && sw({ counterLead: 0 }, countered) === 0);
  const walked = () => { const G = at(3, 'silk', 'iron'); dice(G, [1, 99, 50]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); setAnswer(G, { t: 'block', zone: 'head' }); return dist(G); };
  t('walkThrough 2: he walks in only when every punch was blocked', walked() === 2 && sw({ walkThrough: 2 }, walked) === 3);
  const OLDL = { leadMore: 0, critKeep: 1, heavyStop: 0, leadCap: 0, leadCapK: 0 };   /* LOCK2 turned the lead switches on: the checks of the older lead switches pin the base they were written on */
  const half = () => { const G = at(2); dice(G, [1, 99, 50]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); setAnswer(G, { t: 'block', zone: 'head' }); return G.lead; };
  t('leadMore: one landed, one stopped - 1 keeps the lead, 2 hands it over', sw(OLDL, () => half() === 0 && sw({ leadMore: 1 }, half) === 0 && sw({ leadMore: 2 }, half) === 1));
  // FIGHT4FIX1 (S597, PLAYTEST1): tired defence, a block alone, a harder trade
  const tiredD = () => { const G = at(2), f = G.f[1], b = blockP(f), s = slipP(f); f.st = TUNE.tired; return [b - blockP(f), s - slipP(f)]; };
  t('tiredDef: a tired man blocks and slips N worse; a fresh man does not (and OFF: no change)', TUNE.tiredDef === 5 && tiredD().join() === '5,5' && sw({ tiredDef: 0 }, () => tiredD().join() === '0,0') && sw({ tiredDef: 15 }, () => tiredD().join() === '15,15' && (() => { const G = at(2), f = G.f[1], b = blockP(f); f.st = TUNE.tired + 1; return blockP(f) === b && b === clampTest(TUNE.block0 + TUNE.blockD * f.a.defence); })()));
  const allBlocked = () => { const G = at(2); dice(G, [1, 1]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); setAnswer(G, { t: 'block', zone: 'head' }); return [G.lead, G.log.filter((l) => l.lead !== undefined).pop().why]; };
  t('blockKeep: a combination stopped only by blocks leaves the lead with the leader', sw(OLDL, () => allBlocked()[0] === 1 && sw({ blockKeep: 1 }, () => { const x = allBlocked(); return x[0] === 0 && x[1] === 'a block does not take the lead'; })));
  const traded = () => { const G = at(2, 'silk', 'iron'); dice(G, [50, 50]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'trade', id: 'cross' }); return [G.lead, G.cur, G.log.filter((l) => l.lead !== undefined).pop().why, G.f[0].dealt, G.f[1].dealt]; };
  t('tradeLead: both land, the harder trade takes the lead (OFF: the leader keeps it)', sw(OLDL, () => (() => { const x = traded(); return x[0] === 0 && x[3] > 0 && x[4] > x[3]; })() && sw({ tradeLead: 1 }, () => { const x = traded(); return x[0] === 1 && x[2] === 'his trade landed harder'; })));
  t('outBody ON (FIGHT4BAL1): only the out-fighter gets the Body Cross; outBody 0 takes it away', newGame('silk', 'iron', 1).f[0].list.includes('bcross') && !newGame('silk', 'iron', 1).f[1].list.includes('bcross') && sw({ outBody: 0 }, () => !newGame('silk', 'iron', 1).f[0].list.includes('bcross')));
  const hurtW = (combo) => { const G = at(2); G.f[1].head = Math.floor(G.f[1].headMax * TUNE.hurt); dice(G, [50]); setLead(G, { step: 'none', combo }); setAnswer(G, { t: 'none' }); return G.phase === 'react' && G.win.kind === 'hurt'; };
  t('hurtWin: a medium punch on a hurt head opens the window, a light one does not', !hurtW(['cross', 'jab']) && sw({ hurtWin: 1 }, () => hurtW(['cross', 'jab']) && !hurtW(['jab', 'cross'])));
  const roundEnd = () => { const G = at(2); G.ex = TUNE.exch - 1; G.roundDealt = [7, 0]; setLead(G, { step: 'none', combo: [] }); return G.score[1]; };
  t('wide: a round won by 6 clean punches is 10-8', roundEnd() === 9 && sw({ wide: 6 }, roundEnd) === 8);
  const level = () => { const G = at(2); G.round = TUNE.rounds; G.ex = TUNE.exch - 1; G.score = [19, 20]; G.roundDealt = [5, 0]; G.pts = [5, 9]; G.f[0].dealt = 50; G.f[1].dealt = 10; setLead(G, { step: 'none', combo: [] }); return G.winner; };
  t('tie 2: level cards go to clean punches before damage', level() === 0 && sw({ tie: 2 }, level) === 1);
  const scored = (id) => { const G = at(2); dice(G, [50]); setLead(G, { step: 'none', combo: [id] }); setAnswer(G, { t: 'none' }); return G.pts[0]; };
  t('judge 2: a clean punch scores its weight (jab 1, cross 2), judge 1 counts it once', sw({ judge: 1 }, () => scored('cross')) === 1 && sw({ judge: 2 }, () => scored('cross') === 2 && scored('jab') === 1));
  t('judge 2: a crit scores one more', sw({ judge: 2 }, () => { const G = at(2); dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); return G.pts[0]; }) === 3);
  const broke = () => { const G = at(2, 'iron', 'silk'); dice(G, [1, 1, 99]); setLead(G, { step: 'none', combo: ['over', 'cross'] }); setAnswer(G, { t: 'block', zone: 'head' }); if (G.phase === 'react') react(G, G.win.opts[G.win.opts.length - 1]); return [G.lead, G.f[1].broken, G.f[1].gm]; };
  t('a broken guard: back at 3 next exchange and the lead goes over (S587); breakLead keeps the lead, breakStay keeps it broken', broke().join() === `1,0,${TUNE.breakBack}` && sw({ breakLead: 1 }, () => broke()[0]) === 0 && sw({ breakStay: 1 }, () => broke()[1]) === 1);
  t('blockW: a heavy punch is harder to block', sw({ blockW: 10 }, () => { const G = at(2, 'iron', 'silk'); return odds(G, 0, 'over', { def: { t: 'block', zone: 'head' } }).stop === blockP(G.f[1]) - 20 && odds(G, 0, 'jab', { def: { t: 'block', zone: 'head' } }).stop === blockP(G.f[1]); }));
  const air = () => { const G = at(2, 'iron', 'silk'); dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'back' }); return [G.lead, dist(G)]; };
  t('shortLead: a combination that only hit air hands the lead over', sw(OLDL, () => air().join() === '0,3' && sw({ shortLead: 1 }, air).join() === '1,3'));
  { const G = at(2); dice(G, [1]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'block', zone: 'head' }); t('his answers are remembered for each kind of first punch', G.hab[1].see['head:straight']['block:head'] === 1 && G.hab[1].ans['block:head'] === 1); } }
// the bot reads a habit across kinds of first punch (S589): "he blocks where I show", "he makes the right read"
{ const see = { 'head:straight': { 'block:head': 3, slip: 1 }, 'head:hook': { 'block:head': 2, roll: 4 }, 'body:straight': { 'block:body': 5 } }, p = pattern(see, 'body:straight');
  t('pattern: blocks of the shown place and right reads are counted over the OTHER kinds of first punch', p[0] === 5 && p[1] === 5);
  const expects = (gen, genR) => { const was = [BOT.gen, BOT.genR]; BOT.gen = gen; BOT.genR = genR; const G = at(2, 'iron', 'ghost'); G.hab[1].see = { 'head:straight': { 'block:head': 3 }, 'head:hook': { 'block:head': 3 } }; G.hab[1].ans = { 'block:head': 6 }; G.hab[1].n = 6;
    const C = cloneG(G, 1); setLead(C, { step: 'none', combo: ['bjab', 'cross'] }); let low = 0, high = 0; for (let i = 0; i < 100; i++) { const a = habitAnswer(C, (i + 0.5) / 100); if (a.t === 'block') { if (a.zone === 'body') low++; else high++; } } [BOT.gen, BOT.genR] = was; return [low, high]; };
  const g0 = expects(0, -1), g8 = expects(8, -1);
  t('gen: a man who blocked high against six head punches is expected to block LOW when shown a body punch', g0[0] < g0[1] && g8[0] > 2 * g8[1] && g8[0] > 60, `gen 0 ${g0} gen 8 ${g8}`);
  const reads = (gen, genR) => { const was = [BOT.gen, BOT.genR]; BOT.gen = gen; BOT.genR = genR; const G = at(1, 'iron', 'ghost'); G.hab[1].see = { 'head:straight': { slip: 6 } }; G.hab[1].ans = { slip: 6 }; G.hab[1].n = 6;
    const C = cloneG(G, 1); setLead(C, { step: 'none', combo: ['hook', 'cross'] }); let n = 0; for (let i = 0; i < 100; i++) if (habitAnswer(C, (i + 0.5) / 100).t === 'roll') n++; [BOT.gen, BOT.genR] = was; return n; };
  t('genR: the right-read pattern has its own weight (0 = only the block pattern is carried over)', reads(8, -1) > 60 && reads(8, 0) === reads(0, -1) && reads(8, 0) < 30, `${reads(8, -1)} ${reads(8, 0)} ${reads(0, -1)}`);
  const G = at(2, 'iron', 'ghost'), tr = trustOf(G, 0); tr.pred = { sk: 'head:straight', key: 'slip', c: 0, tot: 0 }; G.hab[1].n = 1; G.hab[1].see = { 'head:straight': { 'block:head': 1 } }; trustOf(G, 0);
  tr.pred = { sk: 'head:straight', key: 'block:head', c: 1, tot: 1 }; G.hab[1].n = 2; G.hab[1].see['head:straight']['block:head'] = 2; trustOf(G, 0);
  t('trust: the two-step bot counts how often its model called his answer (one miss, one hit)', tr.n === 2 && tr.hit === 1 && tr.pred === null); }
// movement is a card (S589): steps anywhere among the punches, two at most, each 1 stamina; the other man sees the feet
{ const sw2 = (o, fn) => { const was = {}; for (const k in o) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
  const mid = { step: 'none', combo: ['jab', 'hook'], mv: [[], ['in'], []] };
  t('moves: jab, step in, hook is a legal plan from Mid (the hook only reaches Close); with moves 0 it is not', planLegal(at(2), mid) && !sw2({ moves: 0 }, () => planLegal(at(2), mid)) && !planLegal(at(2), { step: 'none', combo: ['jab', 'hook'] }));
  { const G = at(2), st = G.f[0].st; dice(G, [50, 50]); setLead(G, mid); setAnswer(G, { t: 'none' }); const th = G.log.filter((l) => l.p && l.k === 0), stepAt = G.log.findIndex((l) => l.step === 'in' && l.k === 0), p1 = G.log.findIndex((l) => l.p), p2 = G.log.map((l) => !!l.p).lastIndexOf(true);
    t('moves: the step is made between the two punches, the hook lands from Close, the step costs 1', th.length === 2 && th.every((l) => l.res === 'hit') && p1 < stepAt && stepAt < p2 && dist(G) === 1 && G.stats.mv_mid === 1, `${th.map((l) => l.res)} ${p1} ${stepAt} ${p2} d ${dist(G)}`); }
  t('moves: two steps in before the punch from Long; three moves, or in then back, are refused', planLegal(at(3), { step: 'in', combo: ['hook'], mv: [['in', 'in'], []] }) && !planLegal(at(3), { step: 'in', combo: ['jab'], mv: [['in', 'in'], ['back']] }) && !planLegal(at(3), { step: 'in', combo: [], mv: [['in', 'back']] }));
  t('moves: four cards at most (three punches and one step, or two and two)', planLegal(at(2), { step: 'in', combo: ['jab', 'cross', 'hook'], mv: [['in'], [], [], []] }) && !planLegal(at(3), { step: 'in', combo: ['jab', 'cross', 'hook'], mv: [['in', 'in'], [], [], []] }));
  const out = { step: 'none', combo: ['jab'], mv: [[], ['back']] };
  { const G = at(2); dice(G, [50]); setLead(G, out); setAnswer(G, { t: 'none' }); t('moves: the step back after the last punch takes him out to Long', dist(G) === 3 && G.stats.mv_exit === 1, `d ${dist(G)}`); }
  { const G = at(2); dice(G, [1, 50]); setLead(G, out); setAnswer(G, { t: 'slip' }); if (G.phase === 'react') react(G, G.win.opts[0]); t('moves: slipped and countered, the step after the punch is lost', dist(G) === 2 && !G.stats.mv_exit, `d ${dist(G)} phase ${G.phase}`); }
  { const G = at(2); setLead(G, { step: 'in', combo: [], mv: [['in']] }); t('moves: a step alone is still a turn (he threw nothing, the lead goes over)', dist(G) === 1 && G.lead === 1 && G.phase === 'lead'); }
  { const G = at(2); G.f[0].st = 2; t('moves: he must be able to pay every card (2 stamina: a jab and a step, not a cross and a step)', planLegal(G, { step: 'none', combo: ['jab'], mv: [[], ['back']] }) && !planLegal(G, { step: 'none', combo: ['cross'], mv: [[], ['back']] })); }
  { const G = at(2, 'silk', 'iron'), P = plansOf(G); t('moves: the bot is offered plans with a step inside and after, all legal', P.some((p) => p.mv[1] && p.mv[1].length) && P.some((p) => p.combo.length && p.mv[p.combo.length].length) && P.every((p) => planLegal(G, p)), `${P.length} plans`); } }
// the range changes the numbers (S589, owner: 'why the % donot change dependingon theposition')
{ const o = (d, id, a = 'silk', b = 'ghost', ctx = {}) => odds(at(d, a, b), 0, id, ctx), off = (fn) => { const was = [TUNE.sweet, TUNE.smother]; TUNE.sweet = 0; TUNE.smother = 0; try { return fn(); } finally { [TUNE.sweet, TUNE.smother] = was; } };
  t('range: a straight punch at full reach crits more (the long-armed man at Long, the others at Mid)', TUNE.sweet > 0 && o(3, 'jab').crit - o(2, 'jab').crit === TUNE.sweet && o(2, 'jab', 'iron', 'silk').crit - o(1, 'jab', 'iron', 'silk').crit === TUNE.sweet, `${o(3, 'jab').crit} ${o(2, 'jab').crit}`);
  t('range: a straight punch at Close is smothered, a hook is not', TUNE.smother > 0 && o(2, 'cross').hit - o(1, 'cross').hit === TUNE.smother && o(1, 'hook').hit === off(() => o(1, 'hook').hit) && o(1, 'hook').crit === off(() => o(1, 'hook').crit));
  t('range: the card in the hand is read from the range it will be thrown from (ctx.d)', o(3, 'jab', 'silk', 'ghost', { d: 1 }).hit === o(1, 'jab').hit && o(1, 'jab', 'silk', 'ghost', { d: 3 }).crit === o(3, 'jab').crit && o(3, 'hook', 'silk', 'ghost', { d: 1 }).reach && !o(1, 'hook', 'silk', 'ghost', { d: 3 }).reach);
  t('range: with both switches at 0 the range changes nothing but what reaches', off(() => o(3, 'jab').crit === o(2, 'jab').crit && o(1, 'cross').hit === o(2, 'cross').hit)); }
// a defence card for the leader (S589, owner: 'why i do not have any defense cards ?')
{ const on = (fn) => { const was = TUNE.leadGuard; TUNE.leadGuard = 1; try { return fn(); } finally { TUNE.leadGuard = was; } }, off = (fn) => { const was = TUNE.leadGuard; TUNE.leadGuard = 0; try { return fn(); } finally { TUNE.leadGuard = was; } };
  const plan = { step: 'none', combo: ['jab'], mv: [[], []], guard: 1 };
  t('guard: the leader may play it only with the rule on, with a punch, and it is one of his four cards', on(() => planLegal(at(2), plan)) && !off(() => planLegal(at(2), plan)) && on(() => !planLegal(at(2), { step: 'none', combo: [], mv: [[]], guard: 1 }) && !planLegal(at(2), { step: 'in', combo: ['jab', 'cross', 'hook'], mv: [['in'], [], [], []], guard: 1 })));
  on(() => { const G = at(2), h = G.f[0].head, st = G.f[0].st; dice(G, [50, 1]); setLead(G, plan); setAnswer(G, { t: 'trade', id: 'cross' });
    t('guard: his trade is stopped by the leader\'s guard, the guard is worn, the card cost 1', G.f[0].head === h && G.stats.guardStop === 1 && G.f[0].gm < TUNE.gmax + 1 && G.log.some((l) => l.p && l.k === 1 && l.res === 'blocked'), `head ${G.f[0].head}/${h} stop ${G.stats.guardStop}`); });
  on(() => { const G = at(2), h = G.f[0].head; dice(G, [50, 99, 50]); setLead(G, plan); setAnswer(G, { t: 'trade', id: 'cross' }); t('guard: a trade that gets through still lands', G.f[0].head < h, `head ${G.f[0].head}/${h}`); });
  on(() => { const G = at(2), h = G.f[0].head; dice(G, [1, 50]); setLead(G, plan); setAnswer(G, { t: 'slip' }); if (G.phase === 'react') react(G, G.win.opts[0]); t('guard: it does not stop the counter after his punch was slipped', G.f[0].head < h && !G.stats.guardStop, `head ${G.f[0].head}/${h}`); }); }
// S590 switches: the Guard's punch limit, the Step back counter, seeing red, the corner. Each is checked with its switch set here and put back.
{ const withT = (o, fn) => { const was = {}; for (const k in o) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
  const g2 = { step: 'none', combo: ['jab', 'cross'], mv: [[], [], []], guard: 1 }, g3 = { step: 'none', combo: ['jab', 'cross', 'hook'], mv: [[], [], [], []], guard: 1 };
  t('guardP: with the limit at 2 the Guard goes with two punches, not three', withT({ leadGuard: 1, guardP: 2 }, () => planLegal(at(1), g2) && !planLegal(at(1), g3)) && withT({ leadGuard: 1, guardP: 0 }, () => planLegal(at(1), g3)));
  { const tr = (combo, o) => withT({ leadGuard: 1, guardP: 0, ...o }, () => { const G = at(2); G.cur = { k: 0, combo, guard: 1 }; return odds(G, 1, 'cross', { def: { t: 'cover', lead: 1 } }).stop; });   /* GUARD2 (S596) */
    t('guardFade: the Guard stops N less for each punch after the first (a jab alone: as before)', tr(['jab'], { guardFade: 10 }) === tr(['jab'], { guardFade: 0 }) && tr(['jab', 'cross', 'hook'], { guardFade: 10 }) === tr(['jab', 'cross', 'hook'], { guardFade: 0 }) - 20, `${tr(['jab', 'cross', 'hook'], { guardFade: 0 })} -> ${tr(['jab', 'cross', 'hook'], { guardFade: 10 })}`);
    t('guardLead: with the Guard up only lead-hand punches, any number (Jab, Left Hook, Body Jab yes; a Cross no)', withT({ leadGuard: 1, guardP: 0, guardLead: 1 }, () => planLegal(at(1), { step: 'none', combo: ['jab', 'hook', 'bjab'], mv: [[], [], [], []], guard: 1 }) && !planLegal(at(1), g2) && planLegal(at(1), { ...g2, guard: 0 })) && Object.values(CARDS).every((c) => c.hand === 'lead' || c.hand === 'rear') && CARDS.jab.hand === 'lead' && CARDS.cross.hand === 'rear');
    t('GUARD2 defaults: the Guard goes with any number of punches and fades 10 a punch after the first', TUNE.guardP === 0 && TUNE.guardFade === 10 && TUNE.guardLead === 0); }
  const short = (bc) => withT({ backCounter: bc }, () => { const G = at(1, 'iron', 'silk'); dice(G, [1]); setLead(G, { step: 'none', combo: ['hook'], mv: [[], []] }); setAnswer(G, { t: 'back' }); return G; });
  { const A = short(0), B = short(1); t('backCounter: a punch that falls short after his step back opens the counter window (and not with the switch off)', A.log.some((l) => l.res === 'short') && !(A.phase === 'react' && A.win.kind === 'counter') && B.phase === 'react' && B.win.kind === 'counter' && B.win.who === 1 && B.win.opts.some((x) => x.t === 'counter') && B.win.opts.some((x) => x.t === 'stay'), `A ${A.phase} B ${B.phase} ${B.win && B.win.kind}`); }
  { const hurt = (id) => { const G = at(1, id, 'ghost'); G.f[0].head = 10; return G; }, base = withT({ redDmg: 0, redHit: 0 }, () => odds(hurt('iron'), 0, 'hook')), red = withT({ redDmg: 15, redHit: 10 }, () => odds(hurt('iron'), 0, 'hook')), calm = withT({ redDmg: 15, redHit: 10 }, () => odds(at(1, 'iron', 'ghost'), 0, 'hook')), other = withT({ redDmg: 15, redHit: 10 }, () => odds(hurt('silk'), 0, 'hook')), other0 = odds(hurt('silk'), 0, 'hook');
    t('S590 defaults: a hurt pressure fighter sees red (the Guard: GUARD2 below)',  TUNE.redDmg === 15 && TUNE.redHit === 10 && TUNE.corner === 1 && TUNE.cornerHead === 5 && TUNE.backCounter === 0);
    t('seeing red: a hurt pressure fighter hits harder and less often; an unhurt one and another style do not', red.dmg === Math.round(base.dmg * 1.15) && red.hit === base.hit - 10 && calm.dmg === odds(at(1, 'iron', 'ghost'), 0, 'hook').dmg && other.dmg === other0.dmg && other.hit === other0.hit, `dmg ${base.dmg}->${red.dmg} hit ${base.hit}->${red.hit}`); }
  const toBreak = (setup) => { const G = newGame('silk', 'iron', 41), r = [rngOf(3), rngOf(4)]; setup(G); let n = 0; while (!G.over && G.round === 1 && G.phase !== 'corner' && n++ < 3000) { if (G.phase === 'lead') setLead(G, randomBot.lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, randomBot.answer(G, r[1 - G.cur.k])); else react(G, randomBot.react(G, r[G.win.who])); } return G; };
  withT({ corner: 1 }, () => { const G = toBreak((G) => { G.askCorner = [1, 0]; }); if (G.over) { t('corner: the trial bout reached the end of round 1', false); return; }
    t('corner: the asked side gets the corner phase, the other side has already picked', G.phase === 'corner' && G.round === 2 && G.cornerDone[0] === null && G.cornerDone[1] in CORNER);
    const st = G.f[0].st, give = cornerGives(G.f[0], 'legs'); setCorner(G, 0, 'legs'); t('corner: legs gives the stamina its card says and the round starts', G.f[0].st === st + give && G.phase === 'lead' && G.cornerDone[0] === 'legs'); });
  withT({ corner: 1 }, () => { const G = toBreak((G) => { G.cornerOf = [() => 'body', () => 'cut']; }); if (G.over) return; t('corner: a fixed pick is applied with no phase, never asked', G.phase === 'lead' && G.cornerDone[0] === 'body' && G.cornerDone[1] === 'cut' && G.f[0].body <= G.f[0].bodyMax && G.f[1].head <= G.f[1].headMax); });
  /* START1 (S595): the distance at the bell is a switch */
  t('START1: the default bell distance is Mid (2) since S596 (measured: start1_s596)', TUNE.startD === 2 && dist(newGame('silk', 'iron', 41)) === 2);
  withT({ startD: 3 }, () => { t('START1: startD 3 = both men start the bout at Long (the first build)', dist(newGame('silk', 'iron', 41)) === 3); });
  /* CORNER3 (S595): the breath ends inside the round; the house corner weighs its picks */
  { const G = newGame('silk', 'iron', 41), f = G.f[0]; f.breathR = 1; G.ex = TUNE.cornerBreathN; const on = breathNow(G, f); G.ex = TUNE.cornerBreathN + 1; const off = breathNow(G, f);
    t('CORNER3 defaults: the breath runs through exchange 5, the house corner is the smart one', TUNE.cornerBreathN === 5 && TUNE.cornerSmart === 10 && TUNE.cornerLow === 50);
    t('CORNER3: the body pick gives its breath through exchange cornerBreathN and none after', on === 1 && off === 0);
    withT({ cornerBreathN: 0 }, () => { G.ex = 9; t('CORNER3: cornerBreathN 0 = the breath lasts the whole round', breathNow(G, f) === 1); }); G.ex = 0; f.breathR = 0;
    t('CORNER3: a fresh unhurt man takes the body rub (the breath is worth more than nothing back)', cornerAuto(G, 0) === 'body');
    f.st = Math.floor(f.stMax * 0.5); t('CORNER3: under half his tank the house corner takes legs', cornerAuto(G, 0) === 'legs'); f.st = f.stMax;
    f.head = f.headMax - 5; t('CORNER3: five head points down and his body whole, it takes the head', cornerAuto(G, 0) === 'cut'); f.head = f.headMax;
    withT({ cornerSmart: 0 }, () => { t('CORNER3: cornerSmart 0 = the old rule of thumb (a fresh unhurt man: head)', cornerAuto(G, 0) === 'cut'); }); }
  withT({ corner: 0 }, () => { const G = toBreak(() => {}); t('corner: with the switch off there is no corner', G.over || (G.phase === 'lead' && !G.cornerDone)); }); }
// SLIPEND1 (S591): a Slip that works ends the combination; the lead goes to the man who slipped. At Long nothing of Ghost's reaches, so there is no counter window.
{ const withT = (o, fn) => { const old = {}; for (const k in o) { old[k] = TUNE[k]; TUNE[k] = o[k]; } try { fn(); } finally { Object.assign(TUNE, old); } };
  const run = () => { const G = at(3); dice(G, [1, 1, 1, 1, 1, 1, 1, 1]); setLead(G, { step: 'none', combo: ['jab', 'bjab', 'stiff'] }); setAnswer(G, { t: 'slip' }); return G; };
  withT({ slipEnd: 1 }, () => { const G = run(), n = G.log.filter((l) => l.p).length; t('slipEnd: the first slipped punch is the last one thrown', n === 1 && G.phase === 'lead', `punches ${n} phase ${G.phase}`); t('slipEnd: the lead goes to the man who slipped', G.lead === 1 && /made him miss/.test(G.log.at(-1).t), G.log.at(-1).t); });
  withT({ slipEnd: 0 }, () => { const G = run(), n = G.log.filter((l) => l.p).length; t('slipEnd off: every punch is thrown and slipped', n === 3, `punches ${n}`); }); }
// FEINT1 (ON since S594) and FEINT2 (S594, OFF switches): the feint's price, its cap, the bite, and the revision's switches
{ const withT = (o, fn) => { const was = {}; for (const k in o) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
  const fe = (ans, dd = 2) => { const G = at(dd), st0 = G.f[0].st; setLead(G, { step: 'none', combo: ['jab', 'cross'], feint: 1 }); const paid = st0 - G.f[0].st; dice(G, [1, 1, 1, 1]); setAnswer(G, ans); return [G, paid]; };
  withT({ feint: 1, feintHalf: 0, feintPunish: 0 }, () => { const [G, paid] = fe({ t: 'slip' }); const n = G.log.find((l) => l.feint);
    t('feint: it costs feintCost, the shown punch is not thrown, a slip bites', paid === TUNE.feintCost && n && n.bit === 1 && !G.log.some((l) => l.p && l.id === 'jab'), `paid ${paid}`);
    const H = at(2); H.f[0].feintR = TUNE.feintCap || 1; t('feint: once a round (feintCap)', !TUNE.feintCap || !planLegal(H, { step: 'none', combo: ['jab', 'cross'], feint: 1 }));
    t('feint: needs a second punch', !planLegal(at(2), { step: 'none', combo: ['jab'], feint: 1 })); });
  t('feintHalf: half the shown punch, rounded up', withT({ feintHalf: 1 }, () => feintPrice('cross') === Math.ceil(CARDS.cross.cost / 2) && feintPrice('jab') === Math.ceil(CARDS.jab.cost / 2)) && withT({ feintHalf: 0 }, () => feintPrice('cross') === TUNE.feintCost));
  t('feintAgain: the feinted card may come again', withT({ feintAgain: 0 }, () => !planLegal(at(2), { step: 'none', combo: ['jab', 'cross', 'jab'], feint: 1 })) && withT({ feintAgain: 1 }, () => planLegal(at(2), { step: 'none', combo: ['jab', 'cross', 'jab'], feint: 1 })) && withT({ feintAgain: 1 }, () => !planLegal(at(2), { step: 'none', combo: ['jab', 'cross', 'jab'] })));
  t('feintPunish: a feint met by a block opens his counter window, light punches only', withT({ feintPunish: 1 }, () => { const [G] = fe({ t: 'block', zone: 'head' }); return G.phase === 'react' && G.win.who === 1 && G.win.kind === 'counter' && G.win.opts.filter((o) => o.t === 'counter').every((o) => CARDS[o.id].w === 1); }) && withT({ feintPunish: 0 }, () => fe({ t: 'block', zone: 'head' })[0].phase !== 'react'));
  t('feintRefund: a hold at Close that swallows the feint gives back the once-a-round', withT({ feintRefund: 1 }, () => fe({ t: 'clinch' }, 1)[0].f[0].feintR === 0) && withT({ feintRefund: 0 }, () => fe({ t: 'clinch' }, 1)[0].f[0].feintR === 1));
  t('holdAfterWarn: after the warning his next hold holds at P%', withT({ holdAfterWarn: 60, holdWarn: 3, clinch2: 0 }, () => clinchP({ clR: 2 }) === 60 && clinchP({ clR: 1 }) !== 60) && withT({ holdAfterWarn: 0, clinch2: 0 }, () => clinchP({ clR: 2 }) !== 60 || TUNE.clinch === 60));
  t('clinchUp (LOCK1AP): a hold against a lead that opens with an Uppercut or a Left Body Hook is N lower, any other first card or N 0 = as before', withT({ clinchUp: 25, clinch2: 0, holdAfterWarn: 0 }, () => clinchP({ clR: 0 }, { cur: { combo: ['upper', 'jab'] } }) === TUNE.clinch - 25 && clinchP({ clR: 0 }, { cur: { combo: ['bhook'] } }) === TUNE.clinch - 25 && clinchP({ clR: 0 }, { cur: { combo: ['jab', 'upper'] } }) === TUNE.clinch && clinchP({ clR: 0 }) === TUNE.clinch) && withT({ clinchUp: 0 }, () => clinchP({ clR: 0 }, { cur: { combo: ['upper'] } }) === TUNE.clinch)); }
// FEINTANY1 (S596, owner: 'i think you should be able to select fake any punch'): the feint on any card but the last (plan.fi = its index)
{ const withT = (o, fn) => { const was = {}; for (const k in o) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
  const P = (fi) => ({ step: 'none', combo: ['jab', 'cross', 'bjab'], feint: 1, fi });
  t('feintAny 0: only the first card can be the feint', withT({ feint: 1, feintAny: 0 }, () => planLegal(at(2), P(0)) && !planLegal(at(2), P(1))));
  t('feintAny 1: any card but the last', withT({ feint: 1, feintAny: 1 }, () => planLegal(at(2), P(0)) && planLegal(at(2), P(1)) && !planLegal(at(2), P(2)) && !planLegal(at(2), P(-1))));
  withT({ feint: 1, feintAny: 1, feintPunish: 0, feintHalf: 0 }, () => { const G = at(2), st0 = G.f[0].st; setLead(G, P(1)); const paidNow = st0 - G.f[0].st; dice(G, [40, 40, 40, 40, 40, 40, 40, 40]); setAnswer(G, { t: 'roll' });
    const ps = G.log.filter((l) => l.p && l.k === 0).map((l) => l.id), n = G.log.find((l) => l.feint);
    t('feintAny: the card before the fake is thrown, the fake is not, the one after it is', ps[0] === 'jab' && !ps.includes('cross') && (ps.includes('bjab') || G.over || G.cur.ended), 'thrown ' + ps.join(','));
    t('feintAny: a roll bites at the faked card', n && n.id === 'cross' && n.bit === 1, JSON.stringify(n));
    t('feintAny: a later fake is paid when it is shown, not before', paidNow === 0, 'paid at the lead ' + paidNow); });
  withT({ feint: 1, feintAny: 1, feintPunish: 1 }, () => { const G = at(2); setLead(G, P(1)); dice(G, [99, 99, 99, 99, 99, 99]); setAnswer(G, { t: 'block', zone: 'head' });
    t('feintAny: a Block of a later fake opens his counter', G.phase === 'react' && G.win.who === 1 && G.win.kind === 'counter', G.phase); });
  // FEINTANY2 (S596): feintFree 1 = the fake is extra - it does not count against comboMax (3 real punches + the fake)
  const Q = (combo, fi, feint = 1) => ({ step: 'none', combo, ...(feint ? { feint: 1, fi } : {}) }), four = ['jab', 'cross', 'stiff', 'bjab'];
  t('feintFree 0: a fake still counts against the 3-punch limit', withT({ feint: 1, feintAny: 1, feintFree: 0 }, () => !planLegal(at(2), Q(four, 1))));
  t('feintFree 1: 3 real punches + a fake is legal, the fake anywhere but last; 4 real is not; 5 with a fake is not', withT({ feint: 1, feintAny: 1, feintFree: 1 }, () => planLegal(at(2), Q(four, 0)) && planLegal(at(2), Q(four, 1)) && planLegal(at(2), Q(four, 2)) && !planLegal(at(2), Q(four, 3)) && !planLegal(at(2), Q(four, 0, 0)) && !planLegal(at(2), Q([...four, 'check'], 1))));
  withT({ feint: 1, feintAny: 1, feintFree: 1, feintPunish: 0, feintHalf: 0 }, () => { const G = at(2); G.f[0].st = 30; setLead(G, Q(four, 1)); dice(G, Array(30).fill(40)); setAnswer(G, { t: 'roll' });
    const ps = G.log.filter((l) => l.p && l.k === 0).map((l) => l.id), n = G.log.find((l) => l.feint);
    t('feintFree: jab, FAKE cross, stiff, bjab - the fake is not thrown, the three real punches are', n && n.id === 'cross' && !ps.includes('cross') && ps[0] === 'jab' && (ps.includes('stiff') || G.over || G.cur.ended), 'thrown ' + ps.join(',') + ' ' + JSON.stringify(n)); }); }
// BODYDRAIN1 (S596, owner: "shouldnt there be ? or at lkeast as a critical hit effect or something"): what a landed punch takes from his stamina
{ const withT = (o, fn) => { const was = {}; for (const k in o) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
  const S = { style: 'out' }, I = { style: 'press' }, Gh = { style: 'counter' }, off = { bdAll: 0, bdHit: 0, headDrain: 0, bdPress: 1, bdPressHit: 0 };
  t('drain off: only the pressure fighter\'s body crit takes stamina', withT(off, () => drainOf(I, CARDS.bhook, 'crit') === TUNE.bodyDrain && drainOf(S, CARDS.bcross, 'crit') === 0 && drainOf(Gh, CARDS.bjab, 'crit') === 0 && drainOf(I, CARDS.bhook, 'hit') === 0 && drainOf(I, CARDS.hook, 'crit') === 0));
  t('bdAll 2: a body crit takes 2 from anyone, the pressure fighter 3', withT({ ...off, bdAll: 2 }, () => drainOf(S, CARDS.bcross, 'crit') === 2 && drainOf(Gh, CARDS.bjab, 'crit') === 2 && drainOf(I, CARDS.bhook, 'crit') === 3 && drainOf(S, CARDS.bcross, 'hit') === 0));
  t('bdHit 1: light 0, medium 1, a crit doubles; the pressure crit +1, bdPressHit on any of his body punches', withT({ ...off, bdHit: 1 }, () => drainOf(S, CARDS.bjab, 'hit') === 0 && drainOf(S, CARDS.bcross, 'hit') === 1 && drainOf(Gh, CARDS.bcross, 'crit') === 2 && drainOf(I, CARDS.bhook, 'crit') === 3 && drainOf(I, CARDS.bhook, 'hit') === 1)
    && withT({ ...off, bdHit: 1, bdPressHit: 1 }, () => drainOf(I, CARDS.bhook, 'hit') === 2 && drainOf(S, CARDS.bcross, 'hit') === 1));
  t('headDrain 1: a head crit takes 1, a head hit nothing', withT({ ...off, headDrain: 1 }, () => drainOf(S, CARDS.cross, 'crit') === 1 && drainOf(S, CARDS.cross, 'hit') === 0));
  withT({ ...off, bdAll: 2 }, () => { const G = at(1, 'silk', 'ghost'); setLead(G, { step: 'none', combo: ['bcross'] }); const st0 = G.f[1].st; dice(G, [1, 1, 1, 1]); setAnswer(G, { t: 'none' });
    const l = G.log.find((x) => x.p && x.id === 'bcross'); t('bdAll 2: the out-fighter\'s Body Cross crit takes 2 of the counter-puncher\'s stamina, and the beat says so', l && l.res === 'crit' && /takes 2 stamina/.test(l.t) && G.f[1].st <= st0 - 2 + TUNE.stBack + 1, l ? l.t : 'no punch'); }); }
// IRON1 (S596): body work - the pressure fighter's body punches crit +pBodyCrit (ON 30); nobody else's, and not his head punches
{ const G = newGame('iron', 'silk', 1), part = (k, id) => (odds(G, k, id, { d: 1 }).parts.crit.find((p) => p[0] === 'body work') || [0, 0])[1];
  t('pBodyCrit 30 is the default', TUNE.pBodyCrit === 30, String(TUNE.pBodyCrit));
  t('body work: Iron\'s Body Hook and Body Jab crit +30, his Hook nothing, Silk\'s Body Jab nothing', part(0, 'bhook') === 30 && part(0, 'bjab') === 30 && part(0, 'hook') === 0 && part(1, 'bjab') === 0, [part(0, 'bhook'), part(0, 'bjab'), part(0, 'hook'), part(1, 'bjab')].join('/')); }
// CARDS2 (S597): what wins a close round - level on clean punches (or within genClose) goes to ring generalship, then effective
// aggression (less aggrHold a hold), then the closer work; never above clean punching or a knockdown (ON: genTie 1, genClose 1)
{ const withT = (o, fn) => { const was = {}; for (const k in o) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
  const endR = (setup, over = {}) => withT({ ...TUNE, ...over }, () => { const G = at(2); G.ex = TUNE.exch - 1; setup(G); setLead(G, { step: 'none', combo: [] }); return { G, l: G.log.find((x) => x.round) }; });
  t('genTie 1, genClose 1 are the defaults', TUNE.genTie === 1 && TUNE.genClose === 1, TUNE.genTie + '/' + TUNE.genClose);
  let { G, l } = endR((G) => { G.roundDealt = [5, 5]; G.f[0].genR = 2; });
  t('a level round goes to ring generalship, and the line says so', G.score[0] === 10 && G.score[1] === 9 && /10-9 on ring generalship/.test(l.t) && /ring 2-0/.test(l.t), l && l.t);
  ({ G, l } = endR((G) => { G.roundDealt = [5, 6]; G.f[0].aggR = 3; }));
  t('one point down, generalship level: effective aggression takes it', G.score[0] === 10 && /on effective aggression/.test(l.t), l && l.t);
  ({ G, l } = endR((G) => { G.roundDealt = [5, 6]; G.f[0].aggR = 3; G.f[1].aggR = 1; G.f[0].clR = 2; }));
  t('his holds take aggrHold each off his aggression (3 - 4 < 1)', G.score[1] === 10 && /on effective aggression/.test(l.t), l && l.t);
  ({ G, l } = endR((G) => { G.roundDealt = [5, 6]; }));
  t('all else level: the man with more points (the closer work)', G.score[1] === 10 && /on the closer work/.test(l.t), l && l.t);
  ({ G, l } = endR((G) => { G.roundDealt = [5, 7]; G.f[0].genR = 5; G.f[0].aggR = 5; }));
  t('two points clear: clean punching wins whatever the ring says', G.score[1] === 10 && /on points/.test(l.t), l && l.t);
  ({ G, l } = endR((G) => { G.roundDealt = [5, 5]; G.kdR = [0, 1]; G.f[0].genR = 5; }));
  t('a knockdown outranks generalship', G.score[1] === 10 && G.score[0] === 8 && /on the knockdown/.test(l.t), l && l.t);
  ({ G, l } = endR((G) => { G.roundDealt = [5, 5]; G.f[0].genR = 5; }, { genTie: 0 }));
  t('genTie 0: a level round is 10-10, the old line', G.score[0] === 10 && G.score[1] === 10 && !/ring/.test(l.t), l && l.t);
  ({ G, l } = endR((G) => { G.roundDealt = [20, 3]; }, { wide: 16, wideRatio: 40 }));
  t('wideRatio: 20 v 3 is 10-8 by margin', G.score[0] === 10 && G.score[1] === 8, l && l.t);
  ({ G, l } = endR((G) => { G.roundDealt = [30, 13]; }, { wide: 16, wideRatio: 40 }));
  t('wideRatio: 30 v 13 is 10-9 (13 is not under 40% of 30)', G.score[1] === 9, l && l.t);
  { const H = at(3); H.f[0].st = 10; dice(H, [99]); setLead(H, { step: 'in', combo: [] }); t('closing the distance is generalship (genPush)', (H.f[0].genR || 0) === TUNE.genPush, String(H.f[0].genR)); }
  { const H = newGame('iron', 'silk', 5); H.lead = 0; H.x = [RING - 3, RING - 1]; dice(H, [50]); setLead(H, { step: 'none', combo: ['cross'] }); setAnswer(H, { t: 'none' });
    t('landing while leading with him on the ropes: aggrLead + aggrRopes', (H.f[0].aggR || 0) === TUNE.aggrLead + TUNE.aggrRopes && (H.f[0].genR || 0) >= TUNE.genRopes, (H.f[0].aggR || 0) + '/' + (H.f[0].genR || 0)); } }
// LOCK2 item E (cup598 r2, John: a rolled punch was logged "SLIPPED (his roll 58%)"): a rolled hook's log line reads ROLLED, a slipped straight one SLIPPED
{ const H = at(1); dice(H, [1, 1, 1, 1]); setLead(H, { step: 'none', combo: ['hook'] }); setAnswer(H, answers(H).find((a) => a.t === 'roll'));
  const l = H.log.find((x) => x.p && x.id === 'hook'); t('a rolled hook reads ROLLED in the log', !!l && l.res === 'slipped' && /: ROLLED \(his roll/.test(l.t), l && l.t);
  const S = at(1); dice(S, [1, 1, 1, 1]); setLead(S, { step: 'none', combo: ['jab'] }); setAnswer(S, answers(S).find((a) => a.t === 'slip'));
  const m = S.log.find((x) => x.p && x.id === 'jab'); t('a slipped jab still reads SLIPPED', !!m && /: SLIPPED \(his slip/.test(m.t), m && m.t); }
// LOCK2 the lead (cup598 r2: "the lead is too sticky"): critKeep, heavyStop, leadCap - dice forced
{ const withT = (o, fn) => { const was = {}; for (const k in o) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
  const lastLead = (G) => G.log.filter((x) => x.lead !== undefined).at(-1) || {};
  const BASE = { leadMore: 0, critKeep: 1, heavyStop: 0, leadCap: 0, leadCapK: 0 };   /* each line names the switches it turns on, over the old base */
  const play = (over, combo, ans, rolls, setup) => withT({ ...BASE, ...over }, () => { const G = at(1); if (setup) setup(G); dice(G, rolls); setLead(G, { step: 'none', combo }); setAnswer(G, answers(G).find(ans) || { t: 'none' });
    for (let i = 0; i < 6 && G.phase === 'react'; i++) react(G, G.win.opts.find((x) => x.t === 'keep' || x.t === 'stay' || x.t === 'bank') || G.win.opts.at(-1)); return G; });
  const hiB = (a) => a.t === 'block' && a.zone === 'head';
  let G = play({ heavyStop: 0, leadMore: 0 }, ['bjab', 'hook'], hiB, [50, 1, 99]);
  t('heavyStop 0: a body jab lands, the hook is blocked - he keeps the lead', G.lead === 0 && /a clean punch landed/.test(lastLead(G).why), lastLead(G).why);
  G = play({ heavyStop: 1, leadMore: 0 }, ['bjab', 'hook'], hiB, [50, 1, 99]);
  t('heavyStop 1: the heaviest punch was blocked - the lead goes over', G.lead === 1 && lastLead(G).why === 'his heaviest punch was stopped', lastLead(G).why);
  G = play({ heavyStop: 1, leadMore: 0 }, ['bjab', 'hook'], hiB, [50, 99, 50]);
  t('heavyStop 1: both land - he keeps it', G.lead === 0, lastLead(G).why);
  G = play({ critKeep: 1, leadMore: 2 }, ['jab', 'cross'], hiB, [99, 1, 1, 99]);
  t('critKeep 1: his jab crits, the cross is blocked - the crit keeps the lead', G.lead === 0 && lastLead(G).why === 'the critical hit', lastLead(G).why);
  G = play({ critKeep: 0, leadMore: 2 }, ['jab', 'cross'], hiB, [99, 1, 1, 99]);
  t('critKeep 0: the same exchange is level on landed v stopped - the lead changes hands', G.lead === 1 && /level/.test(lastLead(G).why), lastLead(G).why);
  G = play({ leadCap: 3 }, ['jab'], (a) => a.t === 'none', [50, 99], (H) => { H.f[0].ledRun = 2; });
  t('leadCap 3: his third lead in a row, a clean jab - he hands it over', G.lead === 1 && lastLead(G).why === 'he has led long enough', lastLead(G).why);
  G = play({ leadCap: 3 }, ['jab'], (a) => a.t === 'none', [50, 99], (H) => { H.f[0].ledRun = 1; });
  t('leadCap 3: his second lead in a row - he keeps it', G.lead === 0 && G.f[0].ledRun === 2, lastLead(G).why + ' ledRun ' + G.f[0].ledRun);
  G = play({ leadCap: 3 }, ['jab'], (a) => a.t === 'none', [1, 99], (H) => { H.f[0].ledRun = 2; });
  t('leadCap 3: a crit is exempt (leadCapK 0)', G.lead === 0, lastLead(G).why);
  G = play({ leadCap: 3, leadCapK: 1, critKeep: 1 }, ['jab'], (a) => a.t === 'none', [1, 99], (H) => { H.f[0].ledRun = 2; });
  t('leadCap 3 + leadCapK 1: only a knockdown is exempt', G.lead === 1, lastLead(G).why); }
// LOCK2 round 2 (critic A's code check): the run of leads starts again at the bell; an all-short combination says so; a TUNE without critKeep reads the old rule
{ const withT = (o, fn) => { const was = {}; for (const k in o) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
  const G = at(2); G.ex = TUNE.exch - 1; G.f[0].ledRun = 2; G.f[1].ledRun = 0; setLead(G, { step: 'none', combo: [] }); t('leadCap: the run of leads starts again at the bell', !G.f[0].ledRun && !G.f[1].ledRun, G.f[0].ledRun + '/' + G.f[1].ledRun);
  const H = withT({ leadMore: 2 }, () => { const X = at(1); dice(X, [1]); setLead(X, { step: 'none', combo: ['hook'] }); setAnswer(X, { t: 'back' }); return X; });
  const lw = H.log.filter((x) => x.lead !== undefined).at(-1) || {}; t('leadMore 2: a combination that only fell short reads "he hit air"', H.lead === 1 && lw.why === 'he hit air', lw.why);
  const K = withT({ critKeep: undefined, leadMore: 2, heavyStop: 0, leadCap: 0 }, () => { const X = at(1); dice(X, [99, 1, 1, 99]); setLead(X, { step: 'none', combo: ['jab', 'cross'] }); setAnswer(X, answers(X).find((a) => a.t === 'block' && a.zone === 'head'));
    for (let i = 0; i < 6 && X.phase === 'react'; i++) react(X, X.win.opts.find((x) => x.t === 'keep' || x.t === 'stay' || x.t === 'bank') || X.win.opts.at(-1)); return X; });
  t('critKeep missing from a TUNE (an old saved bout): the old rule - his crit keeps the lead', K.lead === 0, (K.log.filter((x) => x.lead !== undefined).at(-1) || {}).why); }
console.log(`FIGHT4_CHECK ok=${ok} bad=${bad}`); process.exit(bad ? 1 : 0);

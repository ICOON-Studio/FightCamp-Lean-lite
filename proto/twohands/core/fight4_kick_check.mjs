// KICKFIGHT1 (S597): the kickboxing deck's checks. node proto/twohands/core/fight4_kick_check.mjs -> KICK_CHECK ok=N bad=0
import { planWhy, KICK_END, newGame, setLead, setAnswer, react, setCorner, cornerAuto, answers, planLegal, odds, rngOf, dist, CARDS, KICKS, TUNE, hurtLegs, checkP } from './fight4_rules.mjs';
import { randomBot, oddsBot } from './fight4_bots.mjs';
let ok = 0, bad = 0; const t = (name, v) => { if (v) ok++; else { bad++; console.log('FAIL ' + name); } };
const at = (d, deck = 'kickboxing', a = 'silk', b = 'iron') => { const G = newGame(a, b, 5, deck); G.lead = 0; G.x = [3, 3 + d]; return G; };
const dice = (G, list) => { let i = 0; G.r = () => (list[Math.min(i++, list.length - 1)] - 1) / 100; };
// 1. the decks
t('a boxing bout deals no kick to anyone', [newGame('silk', 'iron', 1), newGame('ghost', 'silk', 2, 'boxing')].every((G) => !G.kb && G.f.every((f) => !f.list.some((id) => CARDS[id].kb) && f.legs === undefined)));
t('a kickboxing bout deals both men the five kick cards and a legs bar', (() => { const G = newGame('silk', 'iron', 1, 'kickboxing'); return G.kb && G.f.every((f) => KICKS.every((id) => f.list.includes(id)) && f.legsMax > 0); })());
t('boxing deck v kickboxing deck: the boxer has no kick but a legs bar', (() => { const G = newGame('silk', 'iron', 1, ['boxing', 'kickboxing']); return G.kb && !G.f[0].list.some((id) => CARDS[id].kb) && G.f[0].legsMax > 0 && G.f[1].list.includes('lowk') && G.f[0].ks < G.f[1].ks; })());
// 2. every kick resolves at each range (reaches -> a result with dice; out of reach -> short; inside it after a step in -> jammed)
for (const id of KICKS) for (const d of [1, 2, 3, 4]) { const G = at(d), reach = CARDS[id].reach.includes(d), plan = { step: 'none', combo: [id] };
  if (!reach) { t(id + ' cannot be led from ' + d, !planLegal(G, plan)); continue; }
  setLead(G, plan); setAnswer(G, { t: 'none' }); while (G.phase === 'react') react(G, G.win.opts[G.win.opts.length - 1]);
  const e = G.log.find((x) => x.p && x.id === id); t(id + ' at range ' + d + ' resolves (' + (e && e.res) + ')', e && ['hit', 'crit', 'miss'].includes(e.res)); }
{ const G = at(2); setLead(G, { step: 'none', combo: ['bodyk'] }); dice(G, [1]); setAnswer(G, { t: 'in' }); const e = G.log.find((x) => x.p); t('step in under a body kick at Mid: JAMMED, no damage', e && e.res === 'jammed' && e.dmg === 0); t('a jammed kick opens his counter', G.phase === 'react' && G.win.kind === 'counter' && G.win.opts.every((o) => o.t === 'stay' || CARDS[o.id].line !== 'kick')); }
{ const G = at(3); setLead(G, { step: 'none', combo: ['headk'] }); t('step in is offered under a kick at Long', answers(G).some((a) => a.t === 'in')); }
// 3. the check answers a low kick
{ const G = at(2), L0 = G.f[0].legs; setLead(G, { step: 'none', combo: ['lowk'] }); dice(G, [1]); setAnswer(G, { t: 'block', zone: 'body' }); const e = G.log.find((x) => x.p);
  t('Block low CHECKS a low kick', e && e.res === 'checked'); t('a checked low kick costs the kicker ' + TUNE.checkBack + ' legs', G.f[0].legs === L0 - TUNE.checkBack); }
{ const G = at(2), L1 = G.f[1].legs; setLead(G, { step: 'none', combo: ['lowk'] }); dice(G, [1]); setAnswer(G, { t: 'block', zone: 'head' }); const e = G.log.find((x) => x.p); t('Block high does not check a low kick: it lands on the legs', e && (e.res === 'hit' || e.res === 'crit') && G.f[1].legs < L1); }
{ const G = at(2); t('the check chance is the kicking skill: kickboxer 78, a boxer 63', checkP(G.f[1]) === TUNE.check0 + TUNE.checkD * TUNE.kbKick && checkP(newGame('silk', 'iron', 1, ['boxing', 'kickboxing']).f[0]) === TUNE.check0 + TUNE.checkD * TUNE.bxKick); }
// 4. the combination rules
t('a kick ends the combination (body kick, then a jab: illegal)', !planLegal(at(2), { step: 'none', combo: ['bodyk', 'jab'] }));
{ const ko = TUNE.kickOpen; t('KICKUI1 kickOpen 0: a kick ends the combination - low kick, cross is refused with the one wording', !planLegal(at(2), { step: 'none', combo: ['lowk', 'cross'] }) && planWhy(at(2), { step: 'none', combo: ['lowk', 'cross'] }) === KICK_END);
  TUNE.kickOpen = 6; t('kickOpen 6 (the switch): a Low Kick may open one (kicking 6+): low kick, cross', planLegal(at(2), { step: 'none', combo: ['lowk', 'cross'] })); TUNE.kickOpen = ko; }
t('one kick a combination', !planLegal(at(2), { step: 'none', combo: ['lowk', 'bodyk'] }));
t('a jab then a body kick is legal', planLegal(at(2), { step: 'none', combo: ['jab', 'bodyk'] }));
// 5. the legs: hurt legs slow him
{ const G = at(2); G.f[0].lowN = TUNE.legCount; t('two landed low kicks = hurt legs', hurtLegs(G.f[0])); t('hurt legs: one movement card a lead', !planLegal(G, { step: 'in', combo: ['jab'], mv: [['in'], ['back']] }) && planLegal(newGame('silk', 'iron', 5, 'kickboxing').lead === 0 ? at(2) : at(2), { step: 'in', combo: ['jab'], mv: [['in'], ['back']] }));
  t('hurt legs: his kicks hit ' + TUNE.legHit + ' less', odds(G, 0, 'bodyk', { d: 2 }).hit === odds(at(2), 0, 'bodyk', { d: 2 }).hit - TUNE.legHit); }
// 6. whole bouts end, legs logged, nothing stuck (random bot and the house bot)
for (let s = 1; s <= 12; s++) { const G = newGame(['silk', 'iron', 'ghost'][s % 3], ['iron', 'ghost', 'silk'][s % 3], s, s % 4 ? 'kickboxing' : ['boxing', 'kickboxing']), r = rngOf(s * 3 + 1); let n = 0;
  while (!G.over && n++ < 4000) { if (G.phase === 'lead') setLead(G, randomBot.lead(G, r)); else if (G.phase === 'answer') setAnswer(G, randomBot.answer(G, r)); else if (G.phase === 'react') react(G, randomBot.react(G, r)); else for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
  t('random kickboxing bout ' + s + ' ends', G.over && G.log.every((e) => e.s.every((x) => x.length === 5))); if (s % 4 === 0) t('the boxing-deck man threw no kick (bout ' + s + ')', !G.log.some((e) => e.p && e.k === 0 && CARDS[e.id].kb)); }
{ const G = newGame('iron', 'ghost', 3, 'kickboxing'), r = [rngOf(1), rngOf(2)], B = [oddsBot(1), oddsBot(1)]; let n = 0;
  while (!G.over && n++ < 3000) { if (G.phase === 'lead') setLead(G, B[G.lead].lead(G, r[G.lead])); else if (G.phase === 'answer') setAnswer(G, B[1 - G.cur.k].answer(G, r[1 - G.cur.k])); else if (G.phase === 'react') react(G, B[G.win.who].react(G, r[G.win.who])); else for (const k of [0, 1]) if (G.cornerDone[k] === null) setCorner(G, k, cornerAuto(G, k)); }
  t('a house-bot kickboxing bout ends and kicks are thrown', G.over && G.log.some((e) => e.p && CARDS[e.id].kb)); t('the shown lead line hides which kick ("a Kick")', !G.log.some((e) => e.combo && CARDS[e.combo[0]].line === 'kick' && !/leads: a Kick/.test(e.t))); }
console.log('KICK_CHECK ok=' + ok + ' bad=' + bad);

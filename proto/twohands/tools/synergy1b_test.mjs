// SYNERGY1B test (S601): the three synergy switches of the card fight (core/fight4_synergy.mjs).   node proto/twohands/tools/synergy1b_test.mjs
// Prints SYNERGY1B_TEST PASS n=<checks> or every failing line (exit 1). Dice are forced where a rule is checked (G.r returns the roll
// wanted, as fight4_check.mjs does), so a line fails on the rule and never on luck.
import fs from 'node:fs';
import { TUNE, CARDS, RING, newGame, setLead, setAnswer, react, odds, planWhy, dmgOf } from '../core/fight4_rules.mjs';
import { oddsBot, BOT, value, cloneG } from '../core/fight4_bots.mjs';
import { syValue } from '../core/fight4_synergy.mjs';
import { BOUTS, runBout, fingerprint, GOLDEN, play, quickBot } from './synergy1b_zero.mjs';
let ok = 0; const bad = [];
const t = (name, cond, extra = '') => { if (cond) ok++; else bad.push(`FAIL ${name} ${extra}`); };
const SW = ['syMarks', 'syPay', 'syClock'];
const withT = (over, fn) => { const save = {}; for (const k in over) { save[k] = TUNE[k]; TUNE[k] = over[k]; } try { return fn(); } finally { Object.assign(TUNE, save); } };
const dice = (G, rolls) => { let i = 0; G.r = () => ((i < rolls.length ? rolls[i++] : 50) - 1) / 100 + 0.001; };
const at = (d, a = 'silk', b = 'ghost') => { const G = newGame(a, b, 5); G.lead = 0; G.x = [3, 3 + d]; return G; };
const ev = (G, sy) => G.log.filter((e) => e.sy === sy);
const IDS = ['silk', 'iron', 'ghost'];

// 1 ZERO-DIFF: all three switches 0 = today's rules - 228 seeded bouts (216 random-bot over all 9 ordered pairs of the three styles,
//   12 house odds-bot bouts, both levels) give the same log, result and stats, byte for byte, as main did before SYNERGY1B
{ t('the switches default to 0', SW.every((k) => TUNE[k] === 0));
  const gold = JSON.parse(fs.readFileSync(GOLDEN, 'utf8')).bouts; t('the golden file has every bout', gold.length === BOUTS.length && BOUTS.length >= 200);
  const styles = new Set(); let same = 0;
  BOUTS.forEach((B, i) => { const fp = fingerprint(runBout(B)), g = gold[i]; styles.add(B.a).add(B.b); if (g && g.seed === B.seed && g.a === B.a && g.b === B.b && fp === g.fp) same++; else t(`zero-diff bout ${i} (${B.kind} ${B.a} v ${B.b} seed ${B.seed})`, false); });
  t(`zero-diff: ${same} of ${BOUTS.length} bouts byte-identical`, same === BOUTS.length); t('zero-diff covers the three styles', styles.size === 3); ok += same; }

// 2 A THE OPENING: the six flat links pay nothing while the marks are on (no double pay); they still pay with the switch off
{ const cases = [['behind the jab', { prevJab: 1 }, () => {}], ['after the body punch', { bodyHit: 1 }, () => {}], ['he is hurt', {}, (H) => { H.f[1].head = 10; }],
    ['he has no stamina', {}, (H) => { H.f[1].st = 0; }], ['the ropes', {}, (H) => { H.x = [RING - 3, RING - 1]; }], ['guard broken', {}, (H) => { H.f[1].broken = 1; }]];
  for (const [label, ctx, set] of cases) { const H = at(2); set(H); const off = odds(H, 0, 'cross', ctx), on = withT({ syMarks: 1 }, () => odds(H, 0, 'cross', ctx));
    t(`switch off: "${label}" still pays`, off.parts.crit.some((p) => p[0] === label && p[1] > 0));
    t(`syMarks on: "${label}" pays nothing (it is a mark source)`, !on.parts.crit.some((p) => p[0] === label)); } }
// a landed set-up punch puts a mark on him; a body punch is a source too; marks never pass the cap
withT({ syMarks: 1 }, () => { let G = at(2); dice(G, [50]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' });
  t('a landed jab: 1 mark', G.f[0].mk === 1 && ev(G, 'gain').length === 1 && ev(G, 'gain')[0].why === 'the jab');
  G = at(2); G.x = [RING - 3, RING - 1]; G.f[1].broken = 1; G.f[0].mk = 2; dice(G, [50]); setLead(G, { step: 'none', combo: ['bjab'] }); setAnswer(G, { t: 'none' });
  t('sources add up but stop at the cap', G.f[0].mk === TUNE.mkCap && ev(G, 'gain')[0].n === TUNE.mkCap - 2, JSON.stringify(ev(G, 'gain')));
  G = at(2); G.f[0].mk = 2; dice(G, [99]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' });
  t('an exchange he lands nothing: -mkDecay', G.f[0].mk === 2 - TUNE.mkDecay && ev(G, 'lose').some((e) => e.why === 'he landed nothing'));
  G = at(2); G.f[1].mk = 2; dice(G, [50]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' });
  t('his clean punch takes mkClean off', G.f[1].mk === 2 - TUNE.mkClean - TUNE.mkDecay && ev(G, 'lose').some((e) => e.why === 'his clean punch'));
  G = at(2); G.f[0].mk = 2; G.ex = TUNE.exch - 1; dice(G, [50]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' });
  t('the bell clears the marks', G.round === 2 && !G.f[0].mk && ev(G, 'lose').some((e) => e.why === 'the bell')); });
// a SURE crit spends the marks; one a round; a stopped cash-in loses them all
withT({ syMarks: 1 }, () => { let G = at(2); G.f[0].mk = 3; const od = odds(G, 0, 'cross', { syCash: 3, sySure: 1 }); t('3 marks: crit = hit (over the 60 cap)', od.crit === od.hit && od.hit > 60);
  dice(G, [od.hit]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); const sp = ev(G, 'spend');
  t('a sure crit lands as a crit', G.log.some((e) => e.p && e.id === 'cross' && e.res === 'crit')); t('the sure crit spends every mark', G.f[0].mk === 0 && sp.length === 1 && sp[0].n === 3 && sp[0].sure === 1 && sp[0].mk === 0);
  t('a sure crit is used for the round', G.f[0].mkSureR === 1);
  if (G.phase === 'react') react(G, { t: 'bank' }); G.f[0].mk = 3; G.lead = 0; G.x = [3, 5]; const o2 = odds(G, 0, 'cross', { syCash: 3, sySure: 0 }); t('the second sure crit of a round: only +mkCash a mark, capped at 60', o2.crit <= 60 && !o2.parts.crit.some((p) => /sure/.test(p[0])));
  dice(G, [Math.min(o2.hit, 61)]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); t('second cash-in of the round: not sure', ev(G, 'spend').length === 2 && ev(G, 'spend')[1].sure === 0);
  G = at(2); G.f[0].mk = 2; dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'block', zone: 'head' });
  t('a blocked cash-in loses every mark', G.f[0].mk === 0 && ev(G, 'lose').some((e) => e.n === 2 && /cash-in/.test(e.why)) && !ev(G, 'spend').length);
  G = at(2); G.f[0].mk = 3; dice(G, [99]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); t('a sure crit is not a sure hit: a missed cash-in loses them', G.f[0].mk === 0 && G.log.some((e) => e.p && e.res === 'miss'));
  G = at(2); G.f[0].mk = 2; dice(G, [50, 50]); setLead(G, { step: 'none', combo: ['jab', 'cross'], cash: -1 }); setAnswer(G, { t: 'none' }); t('cash: -1 keeps the marks', !ev(G, 'spend').length && G.f[0].mk === 3);
  G = at(2); t('the cash-in must be a medium or heavy card', planWhy(G, { step: 'none', combo: ['jab', 'cross'], cash: 0 }) !== '' && planWhy(G, { step: 'none', combo: ['jab', 'cross'], cash: 1 }) === '');
  G = at(2); G.f[1].head = 20; G.f[0].mk = 3; dice(G, [1, 1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); t('a sure crit on a hurt head still rolls his chin', G.kds[0] === 0 && G.log.some((e) => /chin holds/.test(e.t))); });
t('no cash-in flag without the marks', planWhy(at(2), { step: 'none', combo: ['jab', 'cross'], cash: 1 }) !== '');

// 3 B MAKE HIM PAY: only the defender, only on a clean miss
withT({ syPay: 1 }, () => { let G = at(2); dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' });
  t('a slip that makes him miss: the DEFENDER gets a mark', G.f[1].mk === TUNE.mkDef && !G.f[0].mk && ev(G, 'gain').length === 1 && ev(G, 'gain')[0].k === 1);
  t('the counter crit pays nothing with syPay', G.phase === 'react' && !odds(G, 1, 'jab', { counter: 1 }).parts.crit.some((p) => p[0] === 'counter' && p[1] === TUNE.cCounter)); react(G, { t: 'stay' });
  G = at(1); dice(G, [1]); setLead(G, { step: 'none', combo: ['hook'] }); setAnswer(G, { t: 'roll' }); t('a roll under a hook: a mark', G.f[1].mk === TUNE.mkDef);
  G = at(1); dice(G, [1]); setLead(G, { step: 'none', combo: ['hook'] }); setAnswer(G, { t: 'back' }); t('a step back that makes a Close punch fall short: a mark', G.f[1].mk === TUNE.mkDef && G.log.some((e) => e.p && e.res === 'short'));
  G = at(2); dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'block', zone: 'head' }); t('a block earns nothing', !G.f[1].mk && !G.f[0].mk);
  G = at(2); dice(G, [99, 50]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' }); t('a slip that fails earns nothing', !G.f[1].mk);
  G = at(2); dice(G, [99, 99]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' }); t('a miss on the dice is not a clean defence', !G.f[1].mk && G.log.some((e) => e.p && e.res === 'miss'));
  G = at(2); dice(G, [50]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' }); t('syPay alone: a landed jab earns the leader nothing', !G.f[0].mk);
  G = at(2); G.f[1].mk = 3; dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' }); t('defence marks stop at the cap', G.f[1].mk === TUNE.mkCap); });
withT({ syMarks: 1 }, () => { const G = at(2); dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' }); t('syMarks alone: a slip gives no mark', !G.f[1].mk); });
withT({ syPay: 1, mkDefCap: 1, slipEnd: 0, counterMinW: 9 }, () => { const G = at(2); dice(G, [1, 1]); setLead(G, { step: 'none', combo: ['jab', 'cross'] }); setAnswer(G, { t: 'slip' }); t('one defence mark an exchange (mkDefCap)', G.f[1].mk === 1 && G.log.filter((e) => e.p && e.res === 'slipped').length === 2); });
withT({ syPay: 1, syClock: 1 }, () => { const G = at(2); G.f[1].cd = { cross: 1, hook: 1 }; dice(G, [1]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'slip' });
  t('slip a straight: his Cross is back at once, the hook is not', !G.f[1].cd.cross && G.f[1].cd.hook === 1 && ev(G, 'back').length === 1 && G.win.opts.some((x) => x.id === 'cross')); });

// 4 C THE JAB CLOCK: one cut an exchange, never below 0, only a landed light punch; force; the cooldowns are on
withT({ syClock: 1 }, () => { let G = at(2, 'iron', 'silk'); G.f[0].cd = { over: 2, cross: 1 }; dice(G, [50, 50]); setLead(G, { step: 'none', combo: ['jab', 'bjab'] }); setAnswer(G, { t: 'none' });
  const c = ev(G, 'cut'); t('two light punches land: one cut', c.length === 1 && c[0].id === 'over' && c[0].left === 1);
  G = at(2, 'iron', 'silk'); G.f[0].cd = { over: 1 }; dice(G, [50]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' }); t('the cut stops at 0', ev(G, 'cut')[0].left === 0 && !('over' in G.f[0].cd));
  G = at(2, 'iron', 'silk'); G.f[0].cd = { over: 2 }; dice(G, [99]); setLead(G, { step: 'none', combo: ['jab'] }); setAnswer(G, { t: 'none' }); t('a missed jab cuts nothing', !ev(G, 'cut').length);
  G = at(2, 'iron', 'silk'); G.f[0].cd = { over: 2 }; dice(G, [50]); setLead(G, { step: 'none', combo: ['cross'] }); setAnswer(G, { t: 'none' }); t('a medium punch cuts nothing', !ev(G, 'cut').length);
  G = at(2, 'iron', 'silk'); dice(G, [50]); setLead(G, { step: 'none', combo: ['over'] }); setAnswer(G, { t: 'none' }); t('cooldowns are on: a heavy rests 2', G.f[0].cd.over === TUNE.cdH);
  G = at(2, 'iron', 'silk'); G.f[0].cd = { over: 2 }; t('force: a resting card is legal at a price', planWhy(G, { step: 'none', combo: ['over'] }) === '' && withT({ force: 0 }, () => planWhy(G, { step: 'none', combo: ['over'] })) === 'back in 2');
  const st = G.f[0].st; t('force: the price is in the legality', withT({}, () => { const H = at(2, 'iron', 'silk'); H.f[0].cd = { over: 2 }; H.f[0].st = CARDS.over.cost + 1; return planWhy(H, { step: 'none', combo: ['over'] }) !== ''; }));
  dice(G, [50]); setLead(G, { step: 'none', combo: ['over'] }); setAnswer(G, { t: 'none' }); const fl = G.log.find((e) => e.p && e.id === 'over');
  t('force: -forceHit a rest left, forceCost stamina a rest left', ev(G, 'force').length === 1 && / over 36%/.test(fl.t) && G.f[0].st === Math.min(G.f[0].stMax, st - CARDS.over.cost - 2 * TUNE.forceCost + TUNE.stBack), fl.t); });

// 5 the house bot reads the price: a mark is worth syMkVal, a card that will sit out costs syCdVal x its expected damage a rest
withT({ syMarks: 1, syClock: 1 }, () => { const G = newGame('iron', 'silk', 1), C = cloneG(G, 1); C.f[0] = { ...C.f[0], mk: 2, cd: { over: 2 } };
  const want = 2 * TUNE.syMkVal - TUNE.syCdVal * 2 * dmgOf(G.f[0], CARDS.over) * CARDS.over.hit / 100;
  t('syValue prices marks and rest', Math.abs(syValue(G, C, 0) - want) < 1e-9 && Math.abs(syValue(G, C, 1) + want) < 1e-9);
  const v1 = value(G, C, 0), v0 = withT({ syMkVal: 0, syCdVal: 0 }, () => value(G, C, 0)); t('value() reads the price', Math.abs(v1 - v0 - want) < 1e-9);
  const N0 = BOT.N; BOT.N = 8; const share = (v) => withT({ syMarks: 0, syCdVal: v }, () => { let h = 0, n = 0; for (const s of [1, 2]) for (const e of play('iron', 'silk', s, [oddsBot(1), oddsBot(1)]).log) if (e.p) { n++; if (CARDS[e.id].w >= 2) h++; } return h / n; });
  try { const free = share(0), dear = share(60); t('the house bot acts on the price: a very dear rest, far fewer medium / heavy punches', dear < 0.75 * free, `free ${free.toFixed(3)} dear ${dear.toFixed(3)}`); } finally { BOT.N = N0; } });
t('switches off: the price is 0', syValue(newGame('iron', 'silk', 1), { ...cloneG(newGame('iron', 'silk', 1), 1), f: [{ mk: 3, cd: { over: 2 } }, { mk: 0 }] }, 0) === 0);

// 6 every arm on random bouts: marks in 0..cap, cooldowns never below 1 while stored (0 = gone), each event its own line and
//   counted, no flat link pays with the marks on; same seed = same bout with each switch on (and the house bot on three arms)
const ARMS = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
for (const arm of ARMS) { const over = Object.fromEntries(SW.map((k, i) => [k, arm[i]])), name = SW.filter((_, i) => arm[i]).join('+');
  withT(over, () => { let capOk = true, cdOk = true, evOk = true, linkOk = true, det = true, n = 0, gained = 0, cuts = 0;
    for (let s = 1; s <= 24; s++) { const a = IDS[s % 3], b = IDS[(s + 1 + (s % 2)) % 3];
      const G = play(a, b, 300 + s, [quickBot, quickBot]); n++; const st = G.stats;
      for (const e of G.log) { if (e.sy && (e.mk < 0 || e.mk > TUNE.mkCap)) capOk = false; if (e.sy === 'cut' && (e.left < 0 || e.left !== Math.floor(e.left))) cdOk = false;
        if (e.p && e.res === 'crit' && TUNE.syMarks && /behind the jab|after the body punch|\+10 he is hurt|he has no stamina|\+10 the ropes|guard broken/.test(e.t)) linkOk = false; }
      for (const f of G.f) { if ((f.mk || 0) < 0 || (f.mk || 0) > TUNE.mkCap) capOk = false; for (const id in f.cd || {}) if (!(f.cd[id] >= 1)) cdOk = false; }
      const sum = (sy) => ev(G, sy).reduce((x, e) => x + (e.n || 0), 0);
      if (sum('gain') !== (st.sy_gain || 0) || sum('spend') !== (st.sy_spend || 0) || ev(G, 'cut').length !== (st.sy_cut || 0) || ev(G, 'spend').some((e) => e.mk !== 0)) evOk = false;
      gained += st.sy_gain || 0; cuts += st.sy_cut || 0;
      if (s <= 6 && fingerprint(play(a, b, 300 + s, [quickBot, quickBot])) !== fingerprint(G)) det = false; }
    t(`${name}: marks never under 0 or over the cap (${n} bouts)`, capOk); t(`${name}: no cooldown below 0`, cdOk); t(`${name}: each mark / cut is its own log line, counted`, evOk);
    t(`${name}: the arm does something`, (arm[0] || arm[1] ? gained > 0 : true) && (arm[2] ? cuts > 0 : true), `gained ${gained} cuts ${cuts}`);
    if (arm[0]) t(`${name}: no mark source pays the old +10`, linkOk); t(`${name}: same seed, same bout`, det);
    if (arm.reduce((x, y) => x + y, 0) !== 2) { const N0 = BOT.N; BOT.N = 8; try { const lv = 1 + (arm.indexOf(1) % 2), x = play('ghost', 'silk', 77, [oddsBot(lv), oddsBot(lv)]), y = play('ghost', 'silk', 77, [oddsBot(lv), oddsBot(lv)]);
      t(`${name}: same seed, same bout (house bot, level ${lv})`, fingerprint(x) === fingerprint(y) && x.over); } finally { BOT.N = N0; } } }); }
t('the switches are back at 0 after the test', SW.every((k) => TUNE[k] === 0));

if (bad.length) { for (const l of bad) console.log(l); console.log(`SYNERGY1B_TEST FAIL ok=${ok} bad=${bad.length}`); process.exit(1); }
console.log(`SYNERGY1B_TEST PASS n=${ok}`);

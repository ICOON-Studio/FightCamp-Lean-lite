// PLAN4 check (S594, PLANWATCH1): the plan greybox, one fact a line.   node proto/twohands/core/plan4_check.mjs
import { newBout, playBout, stepBout, forkBout, realize, leadKind, ansKind, menuOf, randomPlan, mutate, FIELD, PT, COACH, ROWS, rowOf, winOf, L } from './plan4_rules.mjs';
import * as P4 from './plan4_rules.mjs';
import { newGame, setLead, planLegal, dist, POOL, TUNE, CARDS, rngOf } from './fight4_rules.mjs';
import { oddsBot } from './fight4_bots.mjs';
let ok = 0, bad = 0; const t = (name, c, x = '') => { if (c) ok++; else { bad++; console.log('FAIL ' + name + ' ' + x); } };
const IDS = Object.keys(POOL), pool0 = JSON.stringify(POOL), tune0 = JSON.stringify(TUNE);
// 1 the menu: every lead a page offers turns into a legal fight4 plan at its range
for (const id of IDS) for (const row of ROWS) { const m = menuOf(id, row); let legal = 0, kept = 0;
  for (const tp of m) { const G = newGame(id, 'iron', 3); G.lead = 0; G.x = [3, 3 + { long: 3, mid: 2, close: 1 }[row]]; const p = realize(G, 0, tp); if (planLegal(G, p)) legal++; if (p.combo.join() === tp.combo.join()) kept++; }
  t('menu ' + id + ' ' + row + ': every lead is legal', legal === m.length, legal + '/' + m.length); t('menu ' + id + ' ' + row + ': the punches are kept when he is fresh', kept === m.length, kept + '/' + m.length); }
// 2 random plans, any state: 300 bouts end and every decision was legal (fight4 throws on an illegal one)
{ let ended = 0, err = ''; for (let i = 0; i < 300; i++) { const r = rngOf(i + 1), a = IDS[i % 3], b = IDS[(i + 1) % 3]; try { const B = newBout(a, b, i + 1, [{ plan: randomPlan(a, r), skill: r() }, { plan: randomPlan(b, r) }]); playBout(B); if (B.G.over) ended++; } catch (e) { err = e.message; } }
  t('300 random-plan bouts end with legal decisions', ended === 300, err); }
// 3 the same seed plays the same bout; a different seed another one
{ const run = (s) => { const B = newBout('silk', 'iron', s, [{ plan: FIELD.silk[0] }, { plan: FIELD.iron[0] }]); playBout(B); return B.G.log.map((l) => l.t).join('|'); };
  t('same seed, same bout', run(4) === run(4)); t('another seed, another bout', run(4) !== run(5)); }
// 4 fight4 is untouched: no fighter, card or switch changed by playing
t('POOL and TUNE unchanged after the bouts', JSON.stringify(POOL) === pool0 && JSON.stringify(TUNE) === tune0);
// 5 the caps: reads, calls, moments
{ let rm = 0, cm = 0, mm = 0; for (let i = 0; i < 120; i++) { const B = newBout(IDS[i % 3], IDS[(i + 2) % 3], 50 + i, [{ plan: FIELD[IDS[i % 3]][i % 3] }, { plan: FIELD[IDS[(i + 2) % 3]][(i + 1) % 3] }]); playBout(B); rm = Math.max(rm, B.P.readsMax); cm = Math.max(cm, ...B.P.callsMade); mm = Math.max(mm, ...B.P.momN); }
  t('reads never past MAX_READS', rm <= PT.maxReads, rm); t('calls never past N a round', cm <= PT.calls * TUNE.rounds, cm); t('moments never past the cap', mm <= PT.momCap * TUNE.rounds, mm); t('reads, calls and moments happen', rm > 0 && cm > 0 && mm > 0); }
// 6 a fork (look-ahead) never writes the real bout's habits or log
{ const B = newBout('ghost', 'iron', 9, [{ plan: FIELD.ghost[0] }, { plan: FIELD.iron[0] }]); for (let i = 0; i < 40; i++) stepBout(B); const h = JSON.stringify(B.G.hab), n = B.G.log.length, p = JSON.stringify(B.P.reads);
  for (let q = 0; q < 5; q++) playBout(forkBout(B, 100 + q)); t('a fork leaves habits, log and reads alone', JSON.stringify(B.G.hab) === h && B.G.log.length === n && JSON.stringify(B.P.reads) === p); }
// 7 the follower follows: skill 1, Silk's Long row is thrown as written
{ const B = newBout('silk', 'iron', 11, [{ plan: FIELD.silk[0], skill: 1 }, { plan: FIELD.iron[0], skill: 1 }]); B.G.lead = 0; stepBout(B); t('skill 1: the Long row is his first lead', B.G.cur && B.G.cur.combo.join() === 'stiff,cross', B.G.cur && B.G.cur.combo.join()); }
// 8 the answer kinds read the shown punch
{ const G = newGame('iron', 'ghost', 2); G.lead = 0; G.x = [3, 5]; setLead(G, { step: 'none', combo: ['jab', 'cross'] }); t('read v a straight = Slip', ansKind(G, 'read').t === 'slip'); t('block = where it goes', ansKind(G, 'block').zone === 'head');
  const H = newGame('iron', 'ghost', 2); H.lead = 0; H.x = [3, 4]; setLead(H, { step: 'none', combo: ['bhook'] }); t('read v a hook = Roll', ansKind(H, 'read').t === 'roll'); t('block v a body hook = low', ansKind(H, 'block').zone === 'body'); }
// 9 the when line fires: his head hurt + 'finish' = he steps in and throws his heaviest
{ const p = JSON.parse(JSON.stringify(FIELD.iron[0])); const B = newBout('iron', 'silk', 12, [{ plan: p, skill: 1 }, { plan: FIELD.silk[0], skill: 1 }]); B.G.lead = 0; B.G.f[1].head = 10; stepBout(B);
  t('when he is hurt -> finish: a step in and the heavy punches', B.G.cur && B.G.cur.mv[0].includes('in') && B.G.cur.combo.some((c) => CARDS[c].w === 3), JSON.stringify(B.G.cur && B.G.cur.combo)); }
// 10 a coach card overrides the plan for its exchanges, then lets go
{ const B = newBout('iron', 'silk', 13, [{ plan: FIELD.iron[1], skill: 1 }, { plan: FIELD.silk[0], skill: 1 }]); B.P.ov[0] = { card: 'tie', left: 2 }; let ex = 0, cl = 0;
  while (!B.G.over && ex < 4) { if (B.G.phase === 'answer' && B.G.cur.k === 1 && B.P.ov[0]) { const a = ansKind(B.G, 'clinch'); cl += a.t === 'clinch' || a.t === 'back' ? 1 : 0; } const e0 = B.G.ex; stepBout(B); if (B.G.ex !== e0) ex++; }
  t('a card lasts its exchanges and ends', B.P.ov[0] === null, JSON.stringify(B.P.ov)); }
// 10b a look-ahead forked inside a moment keeps the card it plays (its first step must not count the exchange again)
{ let kept = 0, tried = 0; const hk = { moment: [(B, i, kind, hand) => { const F = forkBout(B, 77); F.P.ov[i] = { card: hand[0], left: 1 }; const ex0 = F.P.exN; stepBout(F); tried++; if (F.P.exN === ex0 && (F.P.ov[i] || F.G.over)) kept++; return null; }, null] };
  for (let s = 0; s < 6; s++) playBout(newBout('iron', 'silk', 16 + s, [{ plan: FIELD.iron[0] }, { plan: FIELD.silk[0] }]), hk); t('a fork made in a moment keeps its card', tried > 0 && kept === tried, kept + '/' + tried); }
// 11 a house bot can stand in a corner
{ const B = newBout('silk', 'ghost', 14, [{ bot: oddsBot(1) }, { plan: FIELD.ghost[1] }]); playBout(B); t('a fight4 bot in one corner, a plan in the other', B.G.over); }
// 12 a mutation keeps the plan legal to play
{ const r = rngOf(3); let p = randomPlan('ghost', r), err = ''; for (let i = 0; i < 40; i++) p = mutate(p, r); try { playBout(newBout('ghost', 'silk', 15, [{ plan: p }, { plan: FIELD.silk[2] }])); } catch (e) { err = e.message; } t('a mutated plan plays', !err, err); }
// ---- ROUND 2 (PLANWATCH2): each line is red on the round-1 code (no switch, or no playCard / ROUND2 there) ----
{ const keep = { ...PT }; Object.assign(PT, P4.ROUND2 || { r2missing: 1 }); const R = (a, def) => ({ a, b: null, def }), flat = (id, def) => ({ id, rows: { long: R(L(['jab', 'cross']), def), mid: R(L(['jab', 'cross']), def), close: R(L(['jab', 'hook']), def) }, when: null });
  try {
    // r2.1 feet out of the rows: no lead on the menu carries a step
    t('r2 feet: the menu rows carry no feet', ROWS.every((w) => menuOf('silk', w).every((x) => !x.pre && !x.post)));
    // r2.2 his instinct moves the feet: the out-fighter at Mid throws his row and steps back out after it (no step in the row)
    { const B = newBout('silk', 'iron', 21, [{ plan: flat('silk', 'block'), skill: 1 }, { plan: flat('iron', 'block'), skill: 1 }]); B.G.lead = 0; B.G.x = [3, 5]; stepBout(B); const mv = B.G.cur && B.G.cur.mv;
      t('r2 feet: the out-fighter at Mid steps back out after his row (instinct)', mv && mv[mv.length - 1].includes('back'), JSON.stringify(mv)); }
    // r2.3 the fighter answers: skill 1 and no habit = his own look-ahead every time
    PT.moments = 0; PT.calls = 0; { let look = 0, n = 0; for (let s = 0; s < 6; s++) { const B = newBout('iron', 'ghost', 30 + s, [{ plan: flat('iron', 'block') }, { plan: flat('ghost', null), skill: 1 }]); let g = 0;
        while (!B.G.over && g++ < 200) { const ans = B.G.phase === 'answer' && B.G.cur.k === 0; stepBout(B); if (ans) { n++; if (B.P.dec[1] === 'look') look++; } } }
      t('r2 answers: skill 1, no habit -> his own look-ahead answers', n > 10 && look === n, look + '/' + n); }
    // r2.4 the habit tilts, never rules at skill 1; at skill 0 it is all he has
    { let hi = 0, n = 0; const B = newBout('iron', 'ghost', 40, [{ plan: flat('iron', 'block') }, { plan: flat('ghost', 'high'), skill: 0 }]); let g = 0;
      while (!B.G.over && g++ < 400) { const f = B.G.f[1], ans = B.G.phase === 'answer' && B.G.cur.k === 0 && f.st >= 1 && !f.broken && f.gm > 0, l0 = B.G.log.length; stepBout(B); if (ans) { n++; if (B.G.log.slice(l0).some((x) => /Ghost answers: Block high/.test(x.t))) hi++; } }
      t('r2 habit: at skill 0 he answers with his habit (Hands high)', n > 5 && hi === n, hi + '/' + n); }
    PT.moments = 1; PT.calls = 2;
    // r2.5 reads are cut: his attributes never move from a read
    { let rm = 0; for (let s = 0; s < 20; s++) { const B = newBout('silk', 'ghost', 60 + s, [{ plan: FIELD.silk[0] }, { plan: FIELD.ghost[0] }]); playBout(B); rm = Math.max(rm, B.P.readsMax); } t('r2 reads cut: no read in 20 bouts', rm === 0, rm); }
    // r2.6 a coach card lasts the rest of the round, cardMin at least (it runs on into the next round)
    { const B = newBout('ghost', 'iron', 70, [{ plan: FIELD.ghost[0] }, { plan: FIELD.iron[0] }]); while (B.G.ex < 8 && !B.G.over) stepBout(B); P4.playCard(B, 0, 'tight'); const r0 = B.G.round;
      t('r2 card: played at the 9th exchange it lasts 4', B.P.ov[0] && B.P.ov[0].left === 4, JSON.stringify(B.P.ov[0])); t('r2 card: Tighten up adds defence while it runs', B.G.f[0].a.defence === POOL.ghost.a.defence + P4.CC.def);
      let g = 0; while (!B.G.over && B.G.round === r0 && g++ < 400) stepBout(B); t('r2 card: it runs on into the next round', B.G.round === r0 + 1 && B.P.ov[0] && B.P.ov[0].card === 'tight', JSON.stringify(B.P.ov[0]));
      g = 0; while (!B.G.over && B.P.ov[0] && g++ < 400) stepBout(B); stepBout(B); t('r2 card: then his defence is his own again', B.G.f[0].a.defence === POOL.ghost.a.defence, B.G.f[0].a.defence); }
    // r2.7 a card DOES a fight4 thing at once: Breathe gives stamina, Hands up mends a broken guard
    { const B = newBout('iron', 'silk', 71, [{ plan: FIELD.iron[0] }, { plan: FIELD.silk[0] }]); const f = B.G.f[0]; f.st = 2; f.gm = 0; f.broken = 1; P4.playCard(B, 0, 'breathe'); t('r2 card: Breathe gives stamina at once', f.st === 2 + P4.CC.st, f.st);
      P4.playCard(B, 0, 'hands'); t('r2 card: Hands up mends the guard', f.gm === TUNE.gmax && !f.broken); }
    // r2.8 the moments: 2 a round a corner at most, and they come
    { let mm = 0, tot = 0; for (let i = 0; i < 60; i++) { const B = newBout(IDS[i % 3], IDS[(i + 1) % 3], 80 + i, [{ plan: FIELD[IDS[i % 3]][i % 3] }, { plan: FIELD[IDS[(i + 1) % 3]][(i + 2) % 3] }]); playBout(B); mm = Math.max(mm, ...B.P.momN); tot += B.P.momN[0] + B.P.momN[1]; }
      t('r2 moments: never past 2 a round a corner', mm <= 2 * TUNE.rounds, mm); t('r2 moments: 2+ a bout a corner on average', tot / 120 >= 2, (tot / 120).toFixed(2)); }
    // r2.9 information: told the opener, at skill 0 he answers it right (slip the straight)
    { const B = newBout('iron', 'ghost', 90, [{ plan: flat('iron', 'block'), skill: 1 }, { plan: flat('ghost', 'high'), skill: 0, info: 1 }]); B.G.lead = 0; B.G.x = [3, 5]; stepBout(B); const ok1 = B.G.phase !== 'answer' ? false : (stepBout(B), B.G.log.some((x) => /answers: Slip/.test(x.t)));
      t('r2 info: told a straight is coming he slips it', ok1); }
  } catch (e) { t('r2 rules exist', false, e.message); } finally { for (const k of Object.keys(PT)) if (!(k in keep)) delete PT[k]; Object.assign(PT, keep); } }
console.log('PLAN4_CHECK ok=' + ok + ' bad=' + bad);

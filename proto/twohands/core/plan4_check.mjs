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
{ const B = newBout('silk', 'iron', 11, [{ plan: FIELD.silk[0], skill: 1 }, { plan: FIELD.iron[0], skill: 1 }]); B.G.lead = 0; B.G.x = [3, 6]; stepBout(B); t('skill 1: the Long row is his first lead', B.G.cur && B.G.cur.combo.join() === 'stiff,cross', B.G.cur && B.G.cur.combo.join()); }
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
// ---- ROUND 3 (PLANWATCH3): each line is red on the round-2 code (no follow / gassed / momAtk / deckX switch, no THUMB, no remade card) ----
{ const keep = { ...PT }; Object.assign(PT, P4.ROUND2, P4.ROUND3 || { r3missing: 1 });
  try {
    // r3.1 a novice is drilled on the script: at skill 0 his leads still come from the plan (follow 0.85), only his answers are habit
    { let imp = 0, n = 0; for (let s = 0; s < 8; s++) { const B = newBout('iron', 'silk', 200 + s, [{ plan: FIELD.iron[0], skill: 0 }, { plan: FIELD.silk[0] }]); let g = 0;
        while (!B.G.over && g++ < 600) { const ld = B.G.phase === 'lead' && B.G.lead === 0; stepBout(B); if (ld && B.P.dec[0]) { n++; if (B.P.dec[0] === 'imp') imp++; } } }
      t('r3 follow: skill 0, his leads follow the plan (improvised under 30%)', n > 20 && imp / n < 0.3, imp + '/' + n); }
    t('r3 tilt by experience: 0.6 at skill 0.5, 0.2 at 0.9', Math.abs(P4.tiltOf(0.5) - 0.6) < 1e-9 && Math.abs(P4.tiltOf(0.9) - 0.2) < 1e-9);
    // r3.2 gassed 0: fewer defence moments than with the gassed trigger
    { const defs = (g) => { PT.gassed = g; let d = 0; for (let i = 0; i < 60; i++) { const B = newBout(IDS[i % 3], IDS[(i + 1) % 3], 300 + i, [{ plan: FIELD[IDS[i % 3]][i % 3] }, { plan: FIELD[IDS[(i + 1) % 3]][(i + 2) % 3] }]); playBout(B); d += (B.P.momK[0].def || 0) + (B.P.momK[1].def || 0); } return d; };
      const d1 = defs(1), d0 = defs(0); PT.gassed = keep.gassed ?? 1; t('r3 gassed 0: fewer defence moments', d0 < d1, d0 + ' v ' + d1); }
    // r3.3 momAtk / momDef 1: one attack and one defence moment a round a corner at most
    { PT.momAtk = 1; PT.momDef = 1; let worst = 0; for (let i = 0; i < 60; i++) { const seen = {}; const hk = { moment: [0, 1].map((k) => (B, j, kind) => { const key = j + ':' + B.G.round + ':' + kind; seen[key] = (seen[key] || 0) + 1; return null; }) };
        playBout(newBout(IDS[i % 3], IDS[(i + 2) % 3], 400 + i, [{ plan: FIELD[IDS[i % 3]][i % 3] }, { plan: FIELD[IDS[(i + 2) % 3]][(i + 1) % 3] }]), hk);
        for (const [k, v] of Object.entries(seen)) if (!k.endsWith('last')) worst = Math.max(worst, v); }
      PT.momAtk = keep.momAtk ?? 0; PT.momDef = keep.momDef ?? 0; t('r3 caps: one attack + one defence moment a round', worst === 1, worst); }
    // r3.4 Jab and move remade as an effect: +2 Speed while it runs, Step back his habit, no lead override
    { const c = P4.COACH2.move; t('r3 remade Jab and move: +Speed, Step back habit, no lead', c && c.mod.speed === P4.CC.spd && c.ans === 'back' && !c.lead); }
    // r3.5 deckX 8: a moment deals only the 8 cards of the deck
    { PT.deckX = 8; const dealt = new Set(); for (let i = 0; i < 30; i++) playBout(newBout(IDS[i % 3], IDS[(i + 1) % 3], 500 + i, [{ plan: FIELD[IDS[i % 3]][0] }, { plan: FIELD[IDS[(i + 1) % 3]][1] }]), { moment: [0, 1].map(() => (B, j, kind, hand) => { hand.forEach((c) => dealt.add(c)); return null; }) });
      PT.deckX = keep.deckX ?? 0; t('r3 deck 8: only its cards are dealt', dealt.size > 0 && [...dealt].every((c) => P4.DECK8.includes(c)), [...dealt].join()); }
    // r3.6 the rules of thumb: Silk losing at Close this round calls his own range (Long); Iron losing at Mid where Silk scored nothing calls nothing by 'scored'
    { const B = newBout('silk', 'iron', 600, [{ plan: FIELD.silk[0] }, { plan: FIELD.iron[0] }]); B.G.x = [3, 4]; B.P.netR[0] = { close: -2 };
      t('r3 thumb mine: losing off his range -> call his instinct', P4.THUMB.mine(B, 0) === 3); B.P.netR[0] = { close: -2, mid: 1 }; t('r3 thumb scored: -> where he scored this round', P4.THUMB.scored(B, 0) === 2);
      t('r3 thumb deny: at Iron\'s range and losing -> Long', P4.THUMB.deny(B, 0) === 3); }
  } catch (e) { t('r3 rules exist', false, e.message); } finally { for (const k of Object.keys(PT)) if (!(k in keep)) delete PT[k]; Object.assign(PT, keep); } }
// ---- ROUND 4 (PLANWATCH4): the scouting field over a career. Each line is red on the round-3 code (no scoutPick / careerRun / ROUND4 there) ----
{ const keep = { ...PT }; Object.assign(PT, P4.ROUND2, P4.ROUND3, P4.ROUND4 || { r4missing: 1 });
  try {
    const T = [[0.6, 0.1], [0.2, 0.9]], T2 = { silk: T }, one = () => 0;   /* my plan 0 beats his plan 0, loses to his plan 1; his best in general is plan 0 */
    t('r4 scout: no report -> his best plan in general', P4.scoutPick(T, [], one) === 0);
    t('r4 scout: read right, he answers my plan', P4.scoutPick(T, [0], one, { s: 1 }) === 1 && P4.scoutPick(T, [1], one, { s: 1 }) === 0);
    t('r4 scout: he reads only the last N bouts', P4.scoutPick(T, [0, 0, 0, 1], one, { s: 1, n: 1 }) === 0 && P4.scoutPick(T, [1, 0, 0, 0], one, { s: 1, n: 3 }) === 1);
    { const styles = Array(15).fill('silk'), run = (o) => P4.careerRun({ styles, Ts: T2, pick: () => 0, r: rngOf(5), n: 3, s: 1, nMine: 2, ...o }).w;
      t('r4 career: a repeated plan is found out after one bout', Math.abs(run({ scout: 1 }) - (0.6 + 14 * 0.1) / 15) < 1e-9, run({ scout: 1 }));
      t('r4 career: with no scouting the repeater keeps his 60%', Math.abs(run({ scout: 0 }) - 0.6) < 1e-9);
      t('r4 career: scouting only from bout 6', Math.abs(run({ scout: 1, from: 5 }) - (5 * 0.6 + 10 * 0.1) / 15) < 1e-9, run({ scout: 1, from: 5 }));
      t('r4 career: the bouts are scored on the fresh table', Math.abs(run({ scout: 0, Te: { silk: [[0.5, 0], [0, 0]] } }) - 0.5) < 1e-9);
      { let w = 0; for (let k = 0; k < 40; k++) w += P4.careerRun({ styles, Ts: T2, pick: () => 0, r: rngOf(700 + k), scout: 0, blind: 'random', nMine: 2 }).w; t('r4 career: a blind random corner writes either plan', Math.abs(w / 40 - 0.35) < 0.06, (w / 40).toFixed(3)); }
      const mix = P4.careerRun({ styles, Ts: T2, pick: (i) => i % 2, r: rngOf(5), n: 1, s: 1, nMine: 2, scout: 1 }).w; t('r4 career: a corner that switches beats a scout with a memory of 1', mix > run({ scout: 1 }), mix); }
    { const run = () => { const B = newBout('silk', 'iron', 4, [{ plan: FIELD.silk[0] }, { plan: FIELD.iron[0] }]); playBout(B); return B.G.log.map((l) => l.t).join('|'); }, a = run(); PT.scout = 0; t('r4: scouting never touches a bout (it only picks his plan)', run() === a); }
  } catch (e) { t('r4 rules exist', false, e.message); } finally { for (const k of Object.keys(PT)) if (!(k in keep)) delete PT[k]; Object.assign(PT, keep); } }
// ---- ROUND 5 (PLANWATCH5): the habit is a bet. Each line is red on the round-4 code (no ROUND5 / DEFS5 / betDef there) ----
{ const keep = { ...PT }; Object.assign(PT, P4.ROUND2, P4.ROUND3, P4.ROUND5 || { r5missing: 1 });
  try { const R = (a, def) => ({ a, b: null, def }), flat = (id, def, c) => ({ id, rows: { long: R(L(c), def), mid: R(L(c), def), close: R(L(c), def) }, when: null });
    t('r5 bet: the reading defences are off the menu', !P4.DEFS5.includes('block') && !P4.DEFS5.includes('read') && ['low', 'high', 'slip', 'roll'].every((x) => P4.DEFS5.includes(x)));
    { const r = rngOf(9); let bad5 = 0; for (let i = 0; i < 200; i++) { let p = randomPlan(IDS[i % 3], r); p = mutate(mutate(p, r), r); for (const w of ROWS) if (!P4.DEFS5.includes(p.rows[w].def)) bad5++; } t('r5 bet: random and mutated plans write only committed defences', bad5 === 0, bad5); }
    { const G = newGame('iron', 'ghost', 2); G.lead = 0; G.x = [3, 5]; setLead(G, { step: 'none', combo: ['jab', 'cross'] }); t('r5 Block low v a head jab = blocks low (a wrong bet)', ansKind(G, 'low').zone === 'body'); t('r5 Roll v a straight = Roll (a wrong bet)', ansKind(G, 'roll').t === 'roll'); t('r5 Slip v a straight = Slip', ansKind(G, 'slip').t === 'slip'); }
    t('r5 an old reading row is played as a guess', P4.betDef('block', 'mid') === 'high' && P4.betDef('read', 'long') === 'slip' && P4.betDef('read', 'close') === 'roll' && P4.betDef('low', 'mid') === 'low');
    // at skill 0 his habit is all he has: 'block' under bet = Block high, even against a body hook (round 4: Block low, where it goes)
    { const habitLog = () => { const B = newBout('iron', 'ghost', 41, [{ plan: flat('iron', 'high', ['bhook']), skill: 1 }, { plan: flat('ghost', 'block', ['jab']), skill: 0 }]); B.G.lead = 0; B.G.x = [3, 4]; stepBout(B); const l0 = B.G.log.length; if (B.G.phase === 'answer') stepBout(B); return B.G.log.slice(l0).map((x) => x.t).join('|'); };
      const on = habitLog(); PT.bet = 0; const off = habitLog(); PT.bet = 1; t('r5 at skill 0 v a body hook: bet -> Block high, round 4 -> Block low', /Block high/.test(on) && /Block low/.test(off), on.slice(0, 80) + ' / ' + off.slice(0, 80)); }
  } catch (e) { t('r5 rules exist', false, e.message); } finally { for (const k of Object.keys(PT)) if (!(k in keep)) delete PT[k]; Object.assign(PT, keep); } }
// r5 the answer plan: a scout's plan written against a read plan bets its habits on that plan's openers and leads into its holes
{ const keep = { ...PT }; Object.assign(PT, P4.ROUND2, P4.ROUND3, P4.ROUND5 || {});
  try { const R = (a, def) => ({ a, b: null, def }), read = { id: 'iron', rows: { long: R(L(['bjab', 'cross']), 'low'), mid: R(L(['jab', 'cross']), 'slip'), close: R(L(['hook', 'bhook']), 'high') }, when: null };
    const base = { id: 'silk', rows: { long: R(L(['jab', 'bjab']), 'trade'), mid: R(L(['cross', 'check']), 'trade'), close: R(L(['jab', 'bjab']), 'trade') }, when: null }, q = P4.answerPlan(base, read);
    t('r5 answer: habits bet on the read openers (body -> Block low, straight -> Slip, hook -> Roll)', q.rows.long.def === 'low' && q.rows.mid.def === 'slip' && q.rows.close.def === 'roll', ROWS.map((w) => q.rows[w].def).join());
    t('r5 answer: leads open into the read habit\'s hole (v Block low a head punch, v Slip a hook, v Block high a body punch)', q.rows.long.a.combo[0] === 'jab' && q.rows.mid.a.combo[0] === 'check' && q.rows.close.a.combo[0] === 'bjab', ROWS.map((w) => q.rows[w].a.combo.join('-')).join(' | '));
    t('r5 answer: the read plan and the base are untouched', base.rows.mid.a.combo[0] === 'cross' && base.rows.long.def === 'trade');
    { let err = ''; for (let i = 0; i < 30; i++) { const r = rngOf(900 + i), a = IDS[i % 3], b = IDS[(i + 1) % 3]; try { playBout(newBout(b, a, 950 + i, [{ plan: P4.answerPlan(randomPlan(b, r), randomPlan(a, r)) }, { plan: randomPlan(a, r) }])); } catch (e) { err = e.message; } } t('r5 answer plans of random plans play legal bouts', !err, err); }
  } catch (e) { t('r5 answer plan exists', false, e.message); } finally { for (const k of Object.keys(PT)) if (!(k in keep)) delete PT[k]; Object.assign(PT, keep); } }
// r6 (PLANWATCH6): round 5 carries its own tilt line (round 3's), so a later change to ROUND3 or PT cannot move it
{ const keep = { ...PT }; Object.assign(PT, { tilt: 0.5, tiltK: 0 }, P4.ROUND2, P4.ROUND3, P4.ROUND5 || {});
  try { const T = (s) => +P4.tiltOf(s).toFixed(3);
    t('r6 tilt: ROUND5 pins the line (tilt and tiltK)', 'tilt' in P4.ROUND5 && 'tiltK' in P4.ROUND5, JSON.stringify(P4.ROUND5));
    t('r6 tilt: 0.6 at skill 0.5, 0.35 at 0.75, 0.2 at 0.9 and above', T(0.5) === 0.6 && T(0.75) === 0.35 && T(0.9) === 0.2 && T(1) === 0.2, [0.5, 0.75, 0.9, 1].map(T).join());
    t('r6 tilt: falls with experience, never over 0.9', [0, 0.2, 0.4, 0.5, 0.6, 0.75, 0.9].every((s, i, a) => i === 0 || T(s) <= T(a[i - 1])) && T(0) <= 0.9, [0, 0.2, 0.4].map(T).join());
    { const B = () => { const b = newBout('silk', 'iron', 7, [{ plan: FIELD.silk[0], skill: 0.5 }, { plan: FIELD.iron[0], skill: 0.9 }]); playBout(b); return b.G.log.map((l) => l.t).join('|'); }, a = B(); PT.tilt = 0.05; PT.tiltK = 0; const c = B(); t('r6 tilt: the line reaches the bout (a flat 0.05 plays another bout)', a !== c); }
  } catch (e) { t('r6 tilt line exists', false, e.message); } finally { for (const k of Object.keys(PT)) if (!(k in keep)) delete PT[k]; Object.assign(PT, keep); } }
console.log('PLAN4_CHECK ok=' + ok + ' bad=' + bad);

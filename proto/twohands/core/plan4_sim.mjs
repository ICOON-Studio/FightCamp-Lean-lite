// PLAN4 sim (S594, PLANWATCH1): the measurements of the plan greybox. Every bout: fight4's rules, plan followers (plan4_rules).
//   node proto/twohands/core/plan4_sim.mjs mode=trial|climb|premium|solved|scout|calls|moments|loops [me=silk] [vs=iron|all] [seed=1] [n=60] [iters=150] [tune=k:v (PT)]
// Outputs go to ops/research/s594_plan4/ (the climbed plans: best_<me>_<vs>.txt, JSON).
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import fs from 'node:fs';
import { newBout, playBout, forkBout, FIELD, randomPlan, mutate, planKey, PT, COACH, COACH2, DECK, ROUND2, ROUND3, ROUND5, THUMB, setDeck8, CC, playCard, winOf, ROWS, DEF_N } from './plan4_rules.mjs';
import { rngOf, POOL, CARDS } from './fight4_rules.mjs';
import { oddsBot } from './fight4_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
if (+(arg.r2 ?? 1)) Object.assign(PT, ROUND2);   /* PLANWATCH2: round 2 is the default; r2=0 = the round-1 rules */
if (+(arg.r2 ?? 1) && +(arg.r3 ?? 1)) Object.assign(PT, ROUND3);   /* PLANWATCH3: round 3 on top; r3=0 = the round-2 rules */
if (+(arg.r2 ?? 1) && +(arg.r3 ?? 1) && +(arg.r5 ?? 1)) Object.assign(PT, ROUND5);   /* PLANWATCH5: the habit is a bet (r5=0 = the round-4 rules) */
if (arg.deck8) setDeck8(arg.deck8.split(','));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.startsWith('cc.')) CC[k.slice(3)] = +v; else PT[k] = isNaN(+v) ? v : +v; }
const OUT = new URL('../../../ops/research/' + (arg.dir || 's595_plan4c') + '/', import.meta.url), mode = arg.mode || 'trial', seed = +(arg.seed || 1), n = +(arg.n || 60), IDS = Object.keys(POOL), t0 = Date.now();
fs.mkdirSync(OUT, { recursive: true });
const pc = (x) => (100 * x).toFixed(1);
const bestOf = (me, vs) => { try { return JSON.parse(fs.readFileSync(new URL('best_' + me + '_' + vs + '.txt', OUT), 'utf8')); } catch { return null; } };
// one bout, me in corner c: side0/side1 built from 'me' and 'him' specs ({plan} or {bot}); returns my result
export function bout(meId, himId, meSide, himSide, s, c, hooks) { if (typeof meSide === 'function') meSide = meSide(s); const ids = c ? [himId, meId] : [meId, himId], sides = c ? [himSide, meSide] : [meSide, himSide]; const B = newBout(ids[0], ids[1], s, sides); playBout(B, hooks); return { w: winOf(B.G, c), B, c }; }
// my plan against a field: every field plan, both corners, n bouts each (common seeds base..)
export function vsField(meId, mySide, field, nEach, base) { let w = 0, m = 0; for (let f = 0; f < field.length; f++) for (let j = 0; j < nEach; j++) { const c = j % 2, s = base + f * 1000 + j; w += bout(meId, field[f].id, typeof mySide === 'function' ? mySide(s) : mySide, { plan: field[f] }, s, c).w; m++; } return w / m; }
// (PLANWATCH3) nobjab=1: Silk's body jab taken out of his rows (a jab instead) - the fight4 balance item measured apart
const noB = (p) => ((+arg.nobjab === 1 && p.id === 'silk') || +arg.nobjab === 2 ? JSON.parse(JSON.stringify(p).replaceAll('"bjab"', '"jab"')) : p);
const fieldOf = (vs, extra = []) => (vs === 'all' ? [...IDS.flatMap((i) => FIELD[i]), ...extra] : [...FIELD[vs], ...extra.filter((p) => p.id === vs)]);
function climb(me, field, iters, nEach, r, tb = 5000) { let cur = null, cv = -1; const cands = [...FIELD[me], ...Array.from({ length: 16 }, () => randomPlan(me, r))];
  for (const p of cands) { const v = vsField(me, { plan: p }, field, nEach, tb); if (v > cv) { cv = v; cur = p; } }
  const seen = new Set([planKey(cur)]);
  for (let i = 0; i < iters; i++) { const q = mutate(cur, r), k = planKey(q); if (seen.has(k)) continue; seen.add(k); const v = vsField(me, { plan: q }, field, nEach, tb); if (v >= cv) { cv = v; cur = q; } }
  return { plan: cur, v: cv }; }
export const sayPlan = (p) => ROWS.map((row) => { const R = p.rows[row], l = (x) => (x ? (x.pre > 0 ? 'in'.repeat(1).replace('in', x.pre > 1 ? 'in+in ' : 'in ') : x.pre < 0 ? 'back ' : '') + (x.combo.length ? x.combo.join('-') : 'wait') + (x.post ? ' +back' : '') + (x.guard ? ' [guard]' : '') + (x.feint ? ' [feint]' : '') : ''); return row + ': ' + l(R.a) + (R.b ? ' / then ' + l(R.b) : '') + ' | def ' + R.def; }).join('; ') + '; when ' + (p.when ? p.when.join(' -> ') : '-');
const log = []; const say = (s) => { console.log(s); log.push(s); };
const save = (name) => fs.writeFileSync(new URL(name, OUT), log.join('\n') + '\n');

if (mode === 'trial') { for (const [a, b, s] of [['silk', 'iron', 1], ['ghost', 'silk', 2]]) { const B = newBout(a, b, s, [{ plan: FIELD[a][0] }, { plan: FIELD[b][1] }]), dec = {};
    const hk = { moment: [0, 1].map(() => (B2, i, kind, hand) => { const c = hand[0]; B2.G.log.push({ r: B2.G.round, x: B2.G.ex + 1, d: B2.G.x[1] - B2.G.x[0], t: '   MOMENT ' + B2.G.f[i].n + ' (' + kind + '), hand ' + hand.join('/') + ' -> plays ' + c }); return c; }) };
    while (!B.G.over) { const ph = B.G.phase, who = ph === 'lead' ? B.G.lead : ph === 'answer' ? 1 - B.G.cur.k : -1; stepBout(B, hk); if (who >= 0 && B.P.dec[who]) { const key = B.G.f[who].n + ' ' + ph + ':' + B.P.dec[who]; dec[key] = (dec[key] || 0) + 1; } } playBout(B, hk);
    say('=== ' + a + ' (' + FIELD[a][0].n + ') v ' + b + ' (' + FIELD[b][1].n + '): ' + (B.G.winner < 0 ? 'draw' : B.G.f[B.G.winner].n) + ' by ' + B.G.how);
    for (const l of B.G.log) say('  R' + l.r + '.' + l.x + ' ' + ['', 'Close', 'Mid', 'Long', 'Out'][l.d] + ': ' + l.t);
    say('  decisions: ' + JSON.stringify(dec) + ' | moments ' + JSON.stringify(B.P.momK));
    say('  plan state: won ' + B.P.won + ', longest run ' + B.P.runMax + ', reads max ' + B.P.readsMax + ', calls ' + B.P.callsMade + ', moments ' + B.P.momN + ', cards ' + JSON.stringify(B.P.cardsPlayed) + ', net by range ' + JSON.stringify(B.P.net)); }
  save('trial_s' + seed + '.txt'); }

if (mode === 'climb') { const me = arg.me, vs = arg.vs || 'all', r = rngOf(seed * 31 + 7), extra = arg.extra ? IDS.map((i) => bestOf(i, 'all')).filter((p) => p && p.plan).map((x) => x.plan) : [];
  const field = arg.target ? arg.target.split(',').map((t) => { const [a, ...b] = t.split('_'); return bestOf(a, b.join('_')).plan; }) : fieldOf(vs, extra), res = climb(me, field, +(arg.iters || 150), +(arg.ne || 8), r);
  fs.writeFileSync(new URL('best_' + me + '_' + (arg.target ? 'br_' + arg.target.replaceAll(',', '+') : vs + (arg.extra ? '_x' : '')) + '.txt', OUT), JSON.stringify({ me, vs, field: field.length, train: res.v, plan: res.plan }));
  console.log('CLIMB ' + me + ' v ' + vs + ': train ' + pc(res.v) + '% field ' + field.length + ' :: ' + sayPlan(res.plan) + ' (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); }

// (a) THE PLAN PREMIUM, per pairing: the climbed plan, a coach's sensible plan, a random legal plan, the house bot - each v the field of his style
if (mode === 'premium') { const house = +(arg.house ?? 1), hb = oddsBot(1); say('PREMIUM seed=' + seed + ' n=' + n + ' a pairing (each arm), field = the 3 sensible plans of his style, both corners; PT ' + JSON.stringify(PT));
  for (const me of IDS) for (const vs of IDS) { const bp = bestOf(me, vs), base = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000, ne = Math.ceil(n / 3), fld = FIELD[vs];
    const best = bp ? vsField(me, { plan: bp.plan }, fld, ne, base) : NaN, sens = vsField(me, (s) => ({ plan: FIELD[me][s % 3] }), fld, ne, base), rnd = vsField(me, (s) => ({ plan: randomPlan(me, rngOf(s * 3 + 11)) }), fld, ne, base);
    const hbv = house ? vsField(me, { bot: hb }, fld, Math.max(2, Math.ceil(ne / 3)), base) : NaN;
    say(me + ' v ' + vs + ': best ' + pc(best) + ' | sensible ' + pc(sens) + ' | random ' + pc(rnd) + ' | house bot ' + pc(hbv) + ' || PREMIUM best-random ' + pc(best - rnd) + ', best-sensible ' + pc(best - sens)); }
  say('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); save('premium_s' + seed + '.txt'); }

// (b) NO SOLVED PLAN: the climbed plan v the whole field (all styles' sensible plans + the other climbed plans), fresh seeds
if (mode === 'solved') { const extra = IDS.map((i) => bestOf(i, 'all')).filter(Boolean).map((x) => x.plan); say('SOLVED seed=' + seed + ' n=' + n + ' a field plan');
  for (const me of IDS) for (const tag of ['all', 'all_x']) { const bp = bestOf(me, tag); if (!bp) continue; const fld = [...IDS.flatMap((i) => FIELD[i]), ...extra.filter((p) => planKey(p) !== planKey(bp.plan))].map(noB); bp.plan = noB(bp.plan); const base = seed * 100000 + IDS.indexOf(me) * 7000;
    const byStyle = IDS.map((vs) => vs + ' ' + pc(vsField(me, { plan: bp.plan }, fld.filter((p) => p.id === vs), Math.ceil(n / 2), base + IDS.indexOf(vs) * 500)));
    say(me + ' [' + tag + ', trained ' + pc(bp.train) + '% v ' + bp.field + ' plans]: v the whole field ' + pc(vsField(me, { plan: bp.plan }, fld, Math.ceil(n / 4), base)) + '% (' + byStyle.join(', ') + ') :: ' + sayPlan(bp.plan)); }
  save('solved_s' + seed + '.txt'); }

// (d) THE CORNER CALLS: the same plan with and without its distance calls (the other corner calls the same way in both arms unless both=0)
if (mode === 'calls') { say('CALLS seed=' + seed + ' n=' + n + ' (calls ' + PT.calls + ' a round, ' + PT.callLen + ' exchanges each)');
  for (const me of IDS) for (const vs of IDS) { if (me === vs) continue; const plans = [bestOf(me, vs)?.plan, ...FIELD[me]].filter(Boolean), base = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000; let w = [0, 0], m = 0, calls = 0;
    for (const p of plans) for (let f = 0; f < 3; f++) for (let j = 0; j < Math.ceil(n / 12); j++) { const s = base + m, c = j % 2;
      for (const on of [0, 1]) { const r = bout(me, vs, { plan: p }, { plan: FIELD[vs][f] }, s, c, on ? {} : { call: (B, i) => (i === c ? null : autoC(B, i)) }); w[on] += r.w; if (on) calls += r.B.P.callsMade[c]; } m++; }
    say(me + ' v ' + vs + ': no calls ' + pc(w[0] / m) + ' | with calls ' + pc(w[1] / m) + ' | worth ' + pc((w[1] - w[0]) / m) + ' points, ' + (calls / m).toFixed(1) + ' calls a bout'); }
  save('calls_s' + seed + '.txt'); }
import { autoCall as autoC, stepBout } from './plan4_rules.mjs';

// (e) THE BIG MOMENTS: how many a bout; the swing between the best and worst card in the hand (look-ahead R rollouts a card),
// and the bout-level swing: always the best card v always the worst card v a random card v no card
if (mode === 'moments') { const R = +(arg.R || 16); say('MOMENTS seed=' + seed + ' n=' + n + ' R=' + R + ' rollouts a card (cap ' + PT.momCap + ' a round a corner, hand ' + PT.hand + ')');
  const judge = (B, i, hand) => hand.map((card) => { let v = 0; for (let q = 0; q < R; q++) { const F = forkBout(B, (B.G.rolls + 1) * 7919 + q * 104729 + card.length); if (PT.coach) playCard(F, i, card); else F.P.ov[i] = { card, left: PT.cardLen || COACH[card].len }; F.P.mom[i] = 99; playBout(F, {}); v += winOf(F.G, i); } return [v / R, card]; }).sort((a, b) => b[0] - a[0]);
  let tot = { moms: 0, bouts: 0, swing: 0, sw: 0, kinds: {} }; const arms = { best: 0, worst: 0, random: 0, none: 0 }, cardWins = {};
  for (const me of IDS) for (const vs of IDS) { if (me === vs) continue; const bp = bestOf(me, vs)?.plan || FIELD[me][0];
    for (let j = 0; j < Math.ceil(n / 6); j++) { const s = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000 + j, c = j % 2, fp = FIELD[vs][j % 3];
      for (const arm of Object.keys(arms)) { const hk = { moment: [null, null] }; hk.moment[c] = (B, i, kind, hand) => { if (arm === 'none') return null; if (arm === 'random') return hand[Math.floor(B.rd() * hand.length)];
          const J = judge(B, i, hand); if (arm === 'best') { tot.moms++; tot.kinds[kind] = (tot.kinds[kind] || 0) + 1; tot.swing += J[0][0] - J[J.length - 1][0]; tot.sw++; for (const [v, cd] of J) { cardWins[cd] ||= [0, 0]; cardWins[cd][0] += v; cardWins[cd][1]++; } } return arm === 'best' ? J[0][1] : J[J.length - 1][1]; };
        const r = bout(me, vs, { plan: bp }, { plan: fp }, s, c, hk); arms[arm] += r.w; if (arm === 'best') tot.bouts++; } } }
  const N = tot.bouts; say('moments a bout (the player corner): ' + (tot.moms / N).toFixed(2) + ' (' + Object.entries(tot.kinds).map(([k, v]) => k + ' ' + (v / N).toFixed(2)).join(', ') + ')');
  say('one moment: best card - worst card = ' + pc(tot.swing / tot.sw) + ' points of win chance (look-ahead)');
  say('a bout: always best ' + pc(arms.best / N) + ' | random card ' + pc(arms.random / N) + ' | no card (the plan) ' + pc(arms.none / N) + ' | always worst ' + pc(arms.worst / N) + ' || SWING best-worst ' + pc((arms.best - arms.worst) / N) + ', best-random ' + pc((arms.best - arms.random) / N));
  say('each card when dealt (look-ahead win %): ' + Object.entries(cardWins).sort((x, y) => y[1][0] / y[1][1] - x[1][0] / x[1][1]).map(([k, [v, m]]) => (PT.coach ? COACH2 : COACH)[k].n + ' ' + pc(v / m) + ' (' + m + ')').join(', '));
  say('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); save('moments' + (arg.tag || '') + '_s' + seed + '.txt'); }

// (c) SCOUTING: a player who repeats one plan v one who mixes three, against a corner that scouts his last 3 bouts (skill = the share of
// the report it reads right). Win chances from a table of real bouts (each of his plans v each plan the scout's camp can write).
if (mode === 'scout') { const nT = +(arg.nT || 48), L = 15, runs = +(arg.runs || 400); say('SCOUT seed=' + seed + ' table n=' + nT + ' a cell, ' + runs + ' careers of ' + L + ' bouts (the first 3 unscouted)');
  for (const me of IDS) for (const vs of IDS) { if (me === vs) continue; const X = bestOf(me, vs)?.plan || FIELD[me][0], mine = [X, ...FIELD[me]], his = [...FIELD[vs], bestOf(vs, me)?.plan, bestOf(vs, 'all')?.plan].filter(Boolean);
    const T = mine.map((p, a) => his.map((q, b) => vsField(me, { plan: p }, [q], nT, seed * 100000 + a * 1000 + b * 100)));
    const career = (pickMine, skill, r, both = 0) => { const rep = [], hrep = []; let w = 0, m = 0, seq = [];
      for (let i = 0; i < L; i++) { let b; if (i < 3 || skill === null) b = Math.floor(r() * his.length); else { const seen = rep.slice(-3).map((a) => (r() < skill ? a : Math.floor(r() * mine.length))); b = his.map((_, j) => [seen.reduce((t, a) => t + T[a][j], 0), j]).sort((x, y) => x[0] - y[0])[0][1]; }
        let a = pickMine(r, i); if (both && i >= 3) { const hs = hrep.slice(-3).map((x) => (r() < both ? x : Math.floor(r() * his.length))); a = mine.map((_, j) => [hs.reduce((t, x) => t + T[j][x], 0), j]).sort((x, y) => y[0] - x[0])[0][1]; }
        rep.push(a); hrep.push(b); seq.push(a + ':' + b); if (i >= 3) { w += T[a][b]; m++; } } return { w: w / m, seq }; };
    const rep = (r) => 0, mix = (r) => Math.floor(r() * 3) === 0 ? 0 : Math.floor(r() * 3) % 3, mix3 = (r) => [0, 1, 2][Math.floor(r() * 3)];
    const avg = (f, sk, both) => { let w = 0; for (let i = 0; i < runs; i++) w += career(f, sk, rngOf(seed * 7 + i * 13 + 1), both).w; return w / runs; };
    const row = { rep0: avg(rep, null), mix0: avg(mix3, null) }; for (const sk of [0.5, 0.8]) { row['rep' + sk] = avg(rep, sk); row['mix' + sk] = avg(mix3, sk); }
    const dR = (sk) => row.rep0 - row['rep' + sk], dM = (sk) => row.mix0 - row['mix' + sk];
    say(me + ' v ' + vs + ': repeat ' + pc(row.rep0) + ' -> ' + pc(row['rep0.5']) + ' (0.5) / ' + pc(row['rep0.8']) + ' (0.8) | mix ' + pc(row.mix0) + ' -> ' + pc(row['mix0.5']) + ' / ' + pc(row['mix0.8']) + ' || the repeater loses ' + pc(dR(0.5) - dM(0.5)) + ' (0.5) and ' + pc(dR(0.8) - dM(0.8)) + ' (0.8) points more than the mixer');
    say('   table (his plans: ' + his.map((q) => q.n || 'climbed').join(', ') + '): ' + T.map((rw, a) => (a ? FIELD[me][a - 1].n : 'climbed') + ' [' + rw.map(pc).join(' ') + ']').join('; '));
    { const r = rngOf(seed * 99 + 5), c = career(mix3, 0.8, r, 0.8); const tail = c.seq.slice(3).join(' '); const per = (() => { for (let p = 1; p <= 6; p++) { const s = c.seq.slice(-12); if (s.every((x, i) => i < p || x === s[i - p])) return p; } return 0; })();
      say('   both corners scout (0.8): you win ' + pc(c.w) + '; plans played (mine:his) ' + tail + ' -> ' + (per ? 'it cycles, period ' + per : 'no fixed cycle')); } }
  say('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); save('scout_s' + seed + '.txt'); }

// (d2) what a call is worth used WELL: at each exchange with a call left, a look-ahead (R rollouts) picks a call to Long / Mid / Close or none
if (mode === 'calls2') { const R = +(arg.R || 8); say('CALLS2 seed=' + seed + ' n=' + n + ' R=' + R + ' (calls ' + PT.calls + ' a round, ' + PT.callLen + ' exchanges each); the other corner: the auto policy');
  const oracle = (c) => (B, i) => { if (i !== c) return autoC(B, i); const d = B.G.x[1] - B.G.x[0]; const opts = [null, 1, 2, 3].filter((to) => to === null || to !== Math.min(3, d)); let best = null, bv = -1;
    for (const to of opts) { let v = 0; for (let q = 0; q < R; q++) { const F = forkBout(B, B.G.rolls * 131 + q * 7 + (to || 0)); if (to) { F.P.act[i] = { to, left: PT.callLen }; F.P.calls[i]--; } playBout(F, { call: (X, j) => (j === i ? null : autoC(X, j)), moment: [() => null, () => null] }); v += winOf(F.G, i); } v /= R; if (v > bv + (to ? 0.04 : 0)) { bv = v; best = to; } }
    return best; };
  let all = [0, 0, 0], M = 0;
  for (const me of IDS) for (const vs of IDS) { if (me === vs) continue; const p = bestOf(me, vs)?.plan || FIELD[me][0], base = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000; let w = [0, 0, 0], m = 0, calls = [0, 0];
    for (let j = 0; j < Math.ceil(n / 6); j++) { const s = base + j, c = j % 2, f = FIELD[vs][j % 3];
      const r0 = bout(me, vs, { plan: p }, { plan: f }, s, c, { call: (B, i) => (i === c ? null : autoC(B, i)) }), r1 = bout(me, vs, { plan: p }, { plan: f }, s, c, {}), r2 = bout(me, vs, { plan: p }, { plan: f }, s, c, { call: oracle(c) });
      w[0] += r0.w; w[1] += r1.w; w[2] += r2.w; calls[0] += r1.B.P.callsMade[c]; calls[1] += r2.B.P.callsMade[c]; m++; }
    for (const q of [0, 1, 2]) all[q] += w[q]; M += m;
    say(me + ' v ' + vs + ' (' + m + ' bouts): no calls ' + pc(w[0] / m) + ' | auto calls ' + pc(w[1] / m) + ' (' + (calls[0] / m).toFixed(1) + ' a bout) | calls used well ' + pc(w[2] / m) + ' (' + (calls[1] / m).toFixed(1) + ' a bout) || worth used well ' + pc((w[2] - w[0]) / m)); }
  say('ALL: no calls ' + pc(all[0] / M) + ' | auto ' + pc(all[1] / M) + ' | used well ' + pc(all[2] / M) + ' || a call used well is worth ' + pc((all[2] - all[0]) / M) + ' points over a bout'); save('calls2_s' + seed + '.txt'); }

// (b2) THE META: a field that answers back - every plan found so far, then two generations where each style climbs a plan against the
// whole population and it joins it; at the end every plan v every other plan on fresh seeds. No solved plan = the best stays under 60%.
if (mode === 'meta') { const gens = +(arg.gens || 2), r = rngOf(seed * 17 + 3); const files = fs.readdirSync(OUT).filter((f) => f.startsWith('best_')).sort();
  const pop = [...IDS.flatMap((i) => FIELD[i].map((p) => ({ ...p, tag: 'sensible ' + p.n })))]; for (const f of files) { const j = JSON.parse(fs.readFileSync(new URL(f, OUT), 'utf8')); if (!pop.some((p) => planKey(p) === planKey(j.plan))) pop.push({ ...j.plan, tag: f.slice(5, -4) }); }
  say('META seed=' + seed + ': start ' + pop.length + ' plans; ' + gens + ' generations of climbs v the population');
  for (let g = 0; g < gens; g++) for (const me of IDS) { const res = climb(me, pop, +(arg.iters || 120), +(arg.ne || 2), r); pop.push({ ...res.plan, tag: 'gen' + (g + 1) + ' ' + me }); say('  gen ' + (g + 1) + ' ' + me + ': trained ' + pc(res.v) + '% v ' + (pop.length - 1) + ' :: ' + sayPlan(res.plan)); }
  fs.writeFileSync(new URL('meta_pop_s' + seed + '.txt', OUT), JSON.stringify(pop));
  const ne = +(arg.fe || 8), rows = pop.map((p, a) => { let w = 0, m = 0; const by = {}; for (let b = 0; b < pop.length; b++) { if (b === a) continue; for (let j = 0; j < ne; j++) { const s = seed * 1000000 + a * 3000 + b * 30 + j, x = bout(p.id, pop[b].id, { plan: p }, { plan: pop[b] }, s, j % 2).w; w += x; m++; by[pop[b].id] ||= [0, 0]; by[pop[b].id][0] += x; by[pop[b].id][1]++; } } return { p, v: w / m, by }; });
  rows.sort((x, y) => y.v - x.v); say('every plan v the other ' + (pop.length - 1) + ' (' + ne + ' bouts each, fresh seeds):');
  for (const x of rows) say('  ' + pc(x.v) + '%  ' + x.p.id + ' [' + x.p.tag + ']  (v ' + IDS.map((i) => i + ' ' + pc(x.by[i][0] / x.by[i][1])).join(', ') + ')');
  for (const me of IDS) { const top = rows.find((x) => x.p.id === me); say('BEST ' + me + ': ' + pc(top.v) + '% [' + top.p.tag + '] :: ' + sayPlan(top.p)); }
  say('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); save('meta_s' + seed + '.txt'); }

// (c2) SCOUTING on the meta population: both sides choose from every plan found for their style. Unscouted, his camp writes its best
// plan in general (best on average against all of mine); scouted, it writes the plan that beats what the report shows (skill = the share read right).
// The repeater always plays his best plan in general, the mixer picks one of his top 3 at random.
if (mode === 'scout2') { const pop = JSON.parse(fs.readFileSync(new URL('meta_pop_s' + (arg.pop || 1) + '.txt', OUT), 'utf8')), nT = +(arg.nT || 24), L = 15, runs = +(arg.runs || 400);
  say('SCOUT2 seed=' + seed + ' (meta population ' + pop.length + ' plans) table n=' + nT + ' a cell, ' + runs + ' careers of ' + L + ' bouts (the first 3 unscouted)'); const sum = { r: [0, 0, 0], m: [0, 0, 0], k: 0 };
  for (const me of IDS) for (const vs of IDS) { if (me === vs) continue; const mine = pop.filter((p) => p.id === me), his = pop.filter((p) => p.id === vs);
    const T = mine.map((p, a) => his.map((q, b) => vsField(me, { plan: p }, [q], nT, seed * 100000 + IDS.indexOf(me) * 20000 + IDS.indexOf(vs) * 5000 + a * 200 + b * 7)));
    const avgA = mine.map((_, a) => T[a].reduce((t, x) => t + x, 0) / his.length), order = avgA.map((v, a) => [v, a]).sort((x, y) => y[0] - x[0]).map((x) => x[1]), top = order[0], top3 = order.slice(0, 3);
    const gen = his.map((_, b) => [mine.reduce((t, _, a) => t + T[a][b], 0), b]).sort((x, y) => x[0] - y[0])[0][1];   /* his best plan in general */
    const career = (pickMine, skill, r) => { const rep = []; let w = 0, m = 0; for (let i = 0; i < L; i++) { const a = pickMine(r); let b = gen;
        if (skill !== null && i >= 3) { const seen = rep.slice(-3).map((x) => (r() < skill ? x : Math.floor(r() * mine.length))); b = his.map((_, j) => [seen.reduce((t, x) => t + T[x][j], 0), j]).sort((x, y) => x[0] - y[0])[0][1]; }
        rep.push(a); if (i >= 3) { w += T[a][b]; m++; } } return w / m; };
    const avg = (f, sk) => { let w = 0; for (let i = 0; i < runs; i++) w += career(f, sk, rngOf(seed * 7 + i * 13 + 1)); return w / runs; };
    const R = (r) => top, M = (r) => top3[Math.floor(r() * top3.length)], row = [null, 0.5, 0.8].map((sk) => [avg(R, sk), avg(M, sk)]);
    for (let q = 0; q < 3; q++) { sum.r[q] += row[q][0]; sum.m[q] += row[q][1]; } sum.k++;
    say(me + ' v ' + vs + ' (' + mine.length + ' v ' + his.length + ' plans): repeat ' + pc(row[0][0]) + ' -> ' + pc(row[1][0]) + ' (scout 0.5) / ' + pc(row[2][0]) + ' (0.8) | mix ' + pc(row[0][1]) + ' -> ' + pc(row[1][1]) + ' / ' + pc(row[2][1]) + ' || the repeater loses ' + pc(row[0][0] - row[1][0] - (row[0][1] - row[1][1])) + ' (0.5) / ' + pc(row[0][0] - row[2][0] - (row[0][1] - row[2][1])) + ' (0.8) more'); }
  const k = sum.k; say('ALL: repeat ' + pc(sum.r[0] / k) + ' -> ' + pc(sum.r[1] / k) + ' / ' + pc(sum.r[2] / k) + ' | mix ' + pc(sum.m[0] / k) + ' -> ' + pc(sum.m[1] / k) + ' / ' + pc(sum.m[2] / k) + ' || the repeater loses ' + pc((sum.r[0] - sum.r[1] - sum.m[0] + sum.m[1]) / k) + ' (0.5) / ' + pc((sum.r[0] - sum.r[2] - sum.m[0] + sum.m[2]) / k) + ' (0.8) points more than the mixer');
  save('scout2_s' + seed + '.txt'); }

// (f) THE LOOPS and the levers: runs of won exchanges, reads at the cap, the plan premium with reads off, the follower's skill
if (mode === 'loops') { say('LOOPS seed=' + seed + ' n=' + n + ' a pairing (the climbed plan v the 3 sensible plans of his style)'); const agg = {};
  const run = (label, tune, sideOf) => { const keep = { ...PT }; Object.assign(PT, tune); let w = 0, m = 0, rm = 0, rmax = 0, cap = 0, ex = 0, won = 0;
    for (const me of IDS) for (const vs of IDS) { if (me === vs) continue; const p = bestOf(me, vs)?.plan || FIELD[me][0];
      for (let j = 0; j < Math.ceil(n / 6); j++) { const s = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000 + j, c = j % 2, r = bout(me, vs, sideOf(p), { plan: FIELD[vs][j % 3] }, s, c);
        w += r.w; m++; rm += r.B.P.runMax[c]; rmax = Math.max(rmax, r.B.P.runMax[c]); cap += r.B.P.readsMax >= PT.maxReads ? 1 : 0; ex += r.B.P.exN; won += r.B.P.won[c]; } }
    Object.assign(PT, keep); say(label + ': wins ' + pc(w / m) + '% | longest run of won exchanges ' + (rm / m).toFixed(1) + ' a bout (max ' + rmax + ') | exchanges won ' + pc(won / ex) + '% | reads reached the cap in ' + pc(cap / m) + '% of bouts'); return w / m; };
  const base = run('climbed plan, skill 0.85, reads on', {}, (p) => ({ plan: p }));
  const nr = run('climbed plan, reads OFF', { reads: 0 }, (p) => ({ plan: p }));
  const r3 = run('climbed plan, reads cap 3', { maxReads: 3 }, (p) => ({ plan: p }));
  for (const sk of [0.5, 0.7, 1]) run('climbed plan, skill ' + sk, {}, (p) => ({ plan: p, skill: sk }));
  run('random plans, reads on', {}, (p) => (s) => ({ plan: randomPlan(p.id, rngOf(s * 3 + 11)) }));
  say('reads are worth ' + pc(base - nr) + ' points to the climbed plan'); save('loops_s' + seed + '.txt'); }

// (b3) WHERE THE SOLVED PLANS COME FROM: the meta's plans again, every follower answering with fight4's look-ahead (PT.defBot) instead of his plan's fixed defence
if (mode === 'defbot') { const pop = JSON.parse(fs.readFileSync(new URL('meta_pop_s' + (arg.pop || 1) + '.txt', OUT), 'utf8')), ne = +(arg.fe || 6), pick = (arg.only || 'gen1 silk,gen1 ghost,silk_all,ghost_all,gen2 iron,iron_all_x,sensible Jab and move,sensible Walk him down,sensible Make him lead').split(',');
  say('DEFBOT seed=' + seed + ' defBot=' + PT.defBot + ' (' + ne + ' bouts v each of the other ' + (pop.length - 1) + ' plans)');
  for (const tag of pick) { const a = pop.findIndex((p) => p.tag === tag); if (a < 0) continue; const p = pop[a]; let w = 0, m = 0; for (let b = 0; b < pop.length; b++) { if (b === a) continue; for (let j = 0; j < ne; j++) { w += bout(p.id, pop[b].id, { plan: p }, { plan: pop[b] }, seed * 1000000 + a * 3000 + b * 30 + j, j % 2).w; m++; } }
    say('  ' + pc(w / m) + '%  ' + p.id + ' [' + tag + ']'); }
  say('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); save('defbot' + PT.defBot + '_s' + seed + '.txt'); }

// (a2) AGAINST THE HOUSE BOT: the plan follower in my corner, fight4's thinking bot (oddsBot level 1) in his
if (mode === 'vshouse') { const hb = oddsBot(1); say('VSHOUSE seed=' + seed + ' n=' + n + ' a pairing an arm (both corners), defBot=' + PT.defBot); const all = [0, 0, 0, 0]; let k = 0;
  for (const me of IDS) for (const vs of IDS) { if (me === vs) continue; const base = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000, bp = bestOf(me, vs).plan, row = [];
    for (const side of [{ plan: bp }, (s) => ({ plan: FIELD[me][s % 3] }), (s) => ({ plan: randomPlan(me, rngOf(s * 3 + 11)) }), { bot: hb }]) { let w = 0; for (let j = 0; j < n; j++) w += bout(me, vs, side, { bot: hb }, base + j, j % 2).w; row.push(w / n); }
    row.forEach((v, i) => (all[i] += v)); k++; say(me + ' v ' + vs + ' (his corner: the house bot): climbed plan ' + pc(row[0]) + ' | sensible ' + pc(row[1]) + ' | random ' + pc(row[2]) + ' | the house bot itself ' + pc(row[3])); }
  say('ALL: climbed ' + pc(all[0] / k) + ' | sensible ' + pc(all[1] / k) + ' | random ' + pc(all[2] / k) + ' | house bot ' + pc(all[3] / k) + ' || premium v the house bot: climbed-random ' + pc((all[0] - all[2]) / k)); save('vshouse' + (PT.defBot ? '_defbot' : '') + '_s' + seed + '.txt'); }

// (g) THE TYCOON FIT (the owner's note): the best plan at his stats, then +1 / +2 in one stat - does the best plan change, and how much does
// keeping the old plan cost (right < 3 points, ok < 7, wrong 7+)? Control: the base climbed again on other training seeds (the noise floor).
if (mode === 'fit') { const STATS = ['speed', 'power', 'timing', 'defence', 'cardio'], iters = +(arg.iters || 80), ne = +(arg.ne || 6), nf = +(arg.nf || 60), mes = (arg.me || IDS.join(',')).split(','), vss = (arg.vs || IDS.join(',')).split(',');
  const withA = (id, mod, fn) => { const a0 = POOL[id].a; POOL[id].a = { ...a0, ...mod }; try { return fn(); } finally { POOL[id].a = a0; } };
  say('FIT seed=' + seed + ' climb ' + iters + ' x ' + ne + ' a field plan; judged on ' + nf + ' fresh bouts a field plan (common seeds)'); const tally = { right: 0, ok: 0, wrong: 0, same: 0, n: 0 };
  for (const me of mes) for (const vs of vss) { const fld = FIELD[vs], fb = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000 + 777, ev = (p) => vsField(me, { plan: p }, fld, nf, fb), cl = (tb) => climb(me, fld, iters, ne, rngOf(seed * 31 + 7), tb).plan;
    const b0 = cl(5000), b0c = cl(9000), e0 = ev(b0), noise = Math.abs(ev(b0c) - e0); say(me + ' v ' + vs + ': base best ' + pc(e0) + ' :: ' + sayPlan(b0) + ' || control (other training seeds) gap ' + pc(noise) + (planKey(b0c) === planKey(b0) ? ' (same plan)' : ''));
    for (const st of STATS) for (const dv of [1, 2]) withA(me, { [st]: POOL[me].a[st] + dv }, () => { const bn = cl(5000), en = ev(bn), eo = ev(b0), g = en - eo, same = planKey(bn) === planKey(b0), fit = g < 0.03 ? 'right' : g < 0.07 ? 'ok' : 'wrong';
      const rows = ROWS.filter((w) => JSON.stringify(bn.rows[w]) !== JSON.stringify(b0.rows[w])); tally[fit]++; tally.n++; if (same) tally.same++;
      say('   +' + dv + ' ' + st + ': old plan ' + pc(eo) + ' | new best ' + pc(en) + ' | gap ' + pc(g) + ' -> ' + fit.toUpperCase() + (same ? ' (same plan)' : ' (changed: ' + (rows.join('/') || 'when') + ')') + (fit !== 'right' ? ' :: ' + sayPlan(bn) : '')); }); }
  say('ALL: right ' + tally.right + ', ok ' + tally.ok + ', wrong ' + tally.wrong + ' of ' + tally.n + '; the best plan stayed the same in ' + tally.same); save('fit' + (arg.tag || '') + '_s' + seed + '.txt'); }

// (h) INFORMATION instead of the +Timing read: the corner tells him the kind of the opener coming (side.info) - worth with - without, same plans, same seeds
if (mode === 'info') { say('INFO seed=' + seed + ' n=' + n + ' a pairing (the climbed plan v the 3 sensible plans of his style)'); let all = [0, 0], M = 0;
  for (const me of IDS) for (const vs of IDS) { const p = bestOf(me, vs)?.plan || FIELD[me][0], base = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000, ne = Math.ceil(n / 3);
    const w0 = vsField(me, { plan: p }, FIELD[vs], ne, base), w1 = vsField(me, { plan: p, info: 1 }, FIELD[vs], ne, base); all[0] += w0; all[1] += w1; M++; say(me + ' v ' + vs + ': without ' + pc(w0) + ' | told the opener ' + pc(w1) + ' | worth ' + pc(w1 - w0)); }
  say('ALL: without ' + pc(all[0] / M) + ' | with ' + pc(all[1] / M) + ' | worth ' + pc((all[1] - all[0]) / M)); save('info_s' + seed + '.txt'); }

// (i) THE SPREAD of plans (a cheap premium): K random plans + the 3 sensible ones of each style v the whole sensible field, nE bouts a field plan;
// the TRUE spread = sqrt(observed variance - dice variance). With 20 plans the best sits ~1.9 true SDs over the middle.
if (mode === 'spread') { const K = +(arg.K || 20), nE = +(arg.ne || 8), fld = IDS.flatMap((i) => FIELD[i]); say('SPREAD seed=' + seed + ' tag=' + (arg.tag || '') + ' K=' + K + ' nE=' + nE + ' PT ' + JSON.stringify(PT)); const tot = [];
  for (const me of IDS) { const r = rngOf(seed * 41 + IDS.indexOf(me)), plans = [...FIELD[me], ...Array.from({ length: K }, () => randomPlan(me, r))], N = fld.length * nE;
    const v = plans.map((p, a) => vsField(me, { plan: p }, fld, nE, seed * 100000 + 50000)); const m = v.reduce((t, x) => t + x, 0) / v.length, sd2 = v.reduce((t, x) => t + (x - m) ** 2, 0) / (v.length - 1), dice = (m * (1 - m)) / N, tru = Math.sqrt(Math.max(0, sd2 - dice));
    tot.push(tru); say(me + ': mean ' + pc(m) + ' | observed SD ' + pc(Math.sqrt(sd2)) + ' | dice SD ' + pc(Math.sqrt(dice)) + ' | TRUE SD ' + pc(tru) + ' | best ' + pc(Math.max(...v)) + ' worst ' + pc(Math.min(...v)) + ' | sensible ' + v.slice(0, 3).map(pc).join(' / ')); }
  say('ALL true SD ' + pc(tot.reduce((a, b) => a + b, 0) / 3) + ' (best of 20 ~ +' + pc((1.87 * tot.reduce((a, b) => a + b, 0)) / 3) + ' over the middle)'); save('spread' + (arg.tag ? '_' + arg.tag : '') + '_s' + seed + '.txt'); }

// (PLANWATCH3 item 4) THE CALLS A PLAYER CAN MAKE: three rules of thumb from what a page shows, each v no calls (same seeds; the other corner auto)
if (mode === 'thumb') { say('THUMB seed=' + seed + ' n=' + n + ' a pairing, skill ' + PT.skill + ' (calls ' + PT.calls + ' a round, ' + PT.callLen + ' exchanges each); the other corner: the auto policy'); const pol = ['none', 'auto', ...Object.keys(THUMB)], all = Object.fromEntries(pol.map((p) => [p, [0, 0]])); let M = 0;
  for (const me of IDS) for (const vs of IDS) { if (me === vs) continue; const p = bestOf(me, vs)?.plan || FIELD[me][0], base = seed * 100000 + IDS.indexOf(me) * 10000 + IDS.indexOf(vs) * 1000, w = Object.fromEntries(pol.map((q) => [q, 0])); let m = 0;
    for (let j = 0; j < Math.ceil(n / 6); j++) { const s = base + j, c = j % 2, f = FIELD[vs][j % 3];
      for (const q of pol) { const mine = q === 'none' ? () => null : q === 'auto' ? autoC : THUMB[q]; const r = bout(me, vs, { plan: p }, { plan: f }, s, c, { call: (B, i) => (i === c ? mine(B, i) : autoC(B, i)) }); w[q] += r.w; all[q][1] += r.B.P.callsMade[c]; } m++; }
    for (const q of pol) all[q][0] += w[q]; M += m; say(me + ' v ' + vs + ': ' + pol.map((q) => q + ' ' + pc(w[q] / m)).join(' | ')); }
  say('ALL: ' + pol.map((q) => q + ' ' + pc(all[q][0] / M) + ' (worth ' + pc((all[q][0] - all.none[0]) / M) + ', ' + (all[q][1] / M).toFixed(1) + ' calls a bout)').join(' | ')); save('thumb' + (arg.tag || '') + '_s' + seed + '.txt'); }

// ---- ROUND 4 (PLANWATCH4): THE SCOUTING FIELD over a career. ctable: the table of real bouts, his plans (the meta population of his style +
// K random legal plans) x every plan of each style's meta population (src = the round-3 world holding meta_pop_s24). career: 15-bout careers
// v opponents of random styles, every AI corner scouting (plan4_rules careerRun / scoutPick), the player repeating / mixing; the levers.
import { careerRun, scoutPick, generalPick, ROUND4, answerPlan } from './plan4_rules.mjs';
const SRC = (w) => new URL('../../../ops/research/' + w + '/', import.meta.url);
if (mode === 'ctable') { const pop = JSON.parse(fs.readFileSync(new URL('meta_pop_s24.txt', SRC(arg.src)), 'utf8')).map(noB), nT = Math.min(30, +(arg.nT || 30)), K = +(arg.K || 6);
  for (const me of (arg.me || IDS.join(',')).split(',')) { const r = rngOf(seed * 53 + IDS.indexOf(me)), rows = [...pop.filter((p) => p.id === me), ...Array.from({ length: K }, (_, k) => noB({ ...randomPlan(me, r), tag: 'random ' + (k + 1) }))], T = {}, cols = {};
    for (const vs of IDS) { cols[vs] = pop.filter((p) => p.id === vs).map((p) => p.tag); T[vs] = rows.map((p, a) => pop.filter((q) => q.id === vs).map((q, b) => vsField(me, { plan: p }, [q], nT, seed * 1000000 + IDS.indexOf(me) * 200000 + IDS.indexOf(vs) * 50000 + a * 1000 + b * 30))); }
    fs.writeFileSync(new URL('table_' + me + '_s' + seed + '.json', OUT), JSON.stringify({ me, seed, nT, skill: PT.skill, nobjab: +(arg.nobjab || 0), meta: rows.length - K, rows: rows.map((p) => p.tag), plans: rows, cols, T }));
    console.log('CTABLE ' + me + ' s' + seed + ' skill ' + PT.skill + ': ' + rows.length + ' x ' + IDS.map((v) => cols[v].length).join('/') + ' cells, ' + nT + ' bouts each (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); } }
// the tables of a world (dir) and seeds, averaged cell by cell
const tablesOf = (dir, seeds) => Object.fromEntries(IDS.map((me) => { const ts = seeds.map((s) => withAns(dir, me, s, JSON.parse(fs.readFileSync(new URL('../' + dir + '/table_' + me + '_s' + s + '.json', OUT), 'utf8'))));
  const T = {}; for (const vs of IDS) T[vs] = ts[0].T[vs].map((rw, a) => rw.map((_, b) => ts.reduce((t, x) => t + x.T[vs][a][b], 0) / ts.length)); return [me, { ...ts[0], T, each: ts }]; }));
// (round 5) ans=1: a table's columns are his meta's plans + the ANSWER PLANS his camp writes (plan4_rules answerPlan: his best plan in general
// rewritten against each of my meta's plans) - table_ans_<me>_s<seed>.json beside the table, made by mode=atable
function withAns(dir, me, s, tb) { if (!arg.ans || arg.ans === '0') return tb; const A = JSON.parse(fs.readFileSync(new URL('../' + dir + '/table_ans' + (arg.ans === '1' ? '' : '_' + arg.ans) + '_' + me + '_s' + s + '.json', OUT), 'utf8'));
  const T = {}, cols = {}; for (const vs of IDS) { T[vs] = tb.T[vs].map((rw, a) => [...rw, ...A.T[vs][a]]); cols[vs] = [...tb.cols[vs], ...A.cols[vs]]; } return { ...tb, T, cols, nAns: A.cols.silk.length, ansPlans: A.plans }; }
if (mode === 'atable') { const src = arg.src, pop = JSON.parse(fs.readFileSync(new URL('meta_pop_s24.txt', SRC(src)), 'utf8')).map(noB), nT = Math.min(30, +(arg.nT || 30)), base = (arg.base || '').split(',').map(Number);
  const aw = arg.aw || 'rule';
  for (const me of (arg.me || IDS.join(',')).split(',')) { const tbs = base.map((s) => JSON.parse(fs.readFileSync(new URL('table_' + me + '_s' + s + '.json', SRC(src)), 'utf8'))), tb = tbs[0], M = tb.meta, meta = [...Array(M).keys()], T = {}, cols = {}, plans = {};
    const cf = new URL('answers_' + aw + '_' + me + '.json', OUT); let cache = null, fresh = 0; try { cache = JSON.parse(fs.readFileSync(cf, 'utf8')); } catch {}
    for (const vs of IDS) { const his = pop.filter((p) => p.id === vs), Tm = tb.T[vs].map((rw, a) => rw.map((_, b) => tbs.reduce((t, x) => t + x.T[vs][a][b], 0) / tbs.length)), g = generalPick(Tm, meta);
      plans[vs] = tb.plans.map((_, a) => (cache && cache[vs] && cache[vs][a]) || (() => { fresh = 1; const w = answerPlan(his[g], tb.plans[a]); if (aw !== 'climb') return w; const c = climbFrom(vs, [his[g], w], [tb.plans[a]], +(arg.aiters || 60), +(arg.ane || 16), rngOf(seed * 7 + a * 131 + IDS.indexOf(vs)));
        return { ...c.plan, tag: 'climbed v ' + (tb.plans[a].tag || a), train: c.v }; })()); cols[vs] = plans[vs].map((p) => p.tag);   /* an answer for every plan of mine, the random ones too (a scout reads whatever I play) */
      T[vs] = tb.plans.map((p, a) => plans[vs].map((q, b) => vsField(me, { plan: p }, [q], nT, seed * 1000000 + IDS.indexOf(me) * 200000 + IDS.indexOf(vs) * 50000 + a * 1000 + (b + 10) * 30))); }
    if (fresh) fs.writeFileSync(cf, JSON.stringify(plans)); fs.writeFileSync(new URL('table_ans' + (aw === 'rule' ? '' : '_' + aw) + '_' + me + '_s' + seed + '.json', OUT), JSON.stringify({ me, seed, nT, skill: PT.skill, base, aw, cols, plans, T }));
    console.log('ATABLE ' + me + ' s' + seed + ' skill ' + PT.skill + ': ' + tb.rows.length + ' x ' + M + ' answer plans a style, ' + nT + ' bouts each (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); } }
// a camp preparing for ONE plan: the best of its starts, then a climb (mutations of rows, defences, leads) judged only against 'field'
function climbFrom(id, starts, field, iters, nEach, r, tb = 7000) { let cur = null, cv = -1; for (const p of starts) { const v = vsField(id, { plan: p }, field, nEach, tb); if (v > cv) { cv = v; cur = p; } }
  const seen = new Set([planKey(cur)]); for (let i = 0; i < iters; i++) { const q = mutate(cur, r), k = planKey(q); if (seen.has(k)) continue; seen.add(k); const v = vsField(id, { plan: q }, field, nEach, tb); if (v >= cv) { cv = v; cur = q; } } return { plan: cur, v: cv }; }
// the player's corners: index lists into his rows (0..meta-1 = the climbed meta, meta.. = random legal plans)
function policies(tb) { const M = tb.meta, meta = [...Array(M).keys()], rnd = tb.rows.map((_, a) => a).slice(M), mean = (a, vss = IDS) => vss.reduce((t, v) => t + tb.T[v][a].reduce((x, y) => x + y, 0) / tb.T[v][a].length, 0) / vss.length;
  const order = [...meta].sort((x, y) => mean(y) - mean(x)), best = order[0], top3 = order.slice(0, 3), byStyle = Object.fromEntries(IDS.map((v) => [v, [...meta].sort((x, y) => mean(y, [v]) - mean(x, [v]))[0]]));
  return { best, top3, byStyle, meta, rnd, P: {
    repeat: () => best,
    mixStyle: (i, vs) => byStyle[vs],
    mix3: (i, vs, h, r) => top3[Math.floor(r() * 3)],
    reader: (i, vs, h) => { const T = tb.T[vs], b = scoutPick(T, h.map((x) => x.a), () => 0, { s: 1, rows: meta }); return meta.reduce((bA, a) => (T[a][b] > T[bA][b] ? a : bA), byStyle[vs]); },
    random: (i, vs, h, r) => rnd[Math.floor(r() * rnd.length)] } }; }
// careers: the corners decide on table S (the player's lists, the scout's answers), the bouts are scored on table E (other seeds) - a pick
// made on a table's noise must not score on the same noise (the one-rep trial: a reader 75 on its own table, 53 in real bouts)
function careers(tS, tE, pol, o = {}) { const runs = +(arg.runs || 4000), L = 15, gen = Object.fromEntries(IDS.map((v) => [v, [...Array(tS.meta).keys()]])); let w = 0, w4 = 0;
  for (let i = 0; i < runs; i++) { const rs = rngOf(seed * 7 + i * 13 + 1), rp = rngOf(seed * 11 + i * 17 + 3), rk = rngOf(seed * 19 + i * 23 + 5), styles = Array.from({ length: L }, () => IDS[Math.floor(rs() * 3)]);
    const c = careerRun({ styles, Ts: tS.T, Te: tE.T, pick: (j, vs, h) => pol(j, vs, h, rp), r: rk, gen, scout: o.scout ?? 1, n: o.n ?? 3, s: o.s ?? 0.8, from: o.from ?? 0, nMine: tS.meta, blind: o.blind ?? arg.blind ?? 'best' }); w += c.w; w4 += c.w4; }
  return { w: w / runs, w4: w4 / runs }; }
// fold=1 (round 5): decide on the mean of every other table, score on table k (k = each table in turn): a pick made on 60-90 bouts a cell
const foldOf = (ts, k) => { const o = ts.filter((_, j) => j !== k), T = {}; for (const vs of IDS) T[vs] = o[0].T[vs].map((rw, a) => rw.map((_, b) => o.reduce((t, x) => t + x.T[vs][a][b], 0) / o.length)); return { ...o[0], T }; };
// both ways round (decide on A score on B, decide on B score on A), averaged; pol(tS) builds the corner from the deciding table
const cross = (ts, polOf, o = {}) => { const n = ts.length, out = { w: 0, w4: 0 }; for (let k = 0; k < n; k++) { const tS = +(arg.fold || 0) && n > 2 ? foldOf(ts, k) : ts[k], tE = +(arg.fold || 0) && n > 2 ? ts[k] : ts[n > 1 ? (k + 1) % n : k], c = careers(tS, tE, polOf(tS), o); out.w += c.w / n; out.w4 += c.w4 / n; } return out; };
const KEYS = ['repeat', 'mixStyle', 'mix3', 'reader', 'random'];
if (mode === 'career') { const worlds = (arg.worlds || 'k50:41,42').split(';').map((x) => { const [d, s] = x.split(':'); return [d, s.split(',').map(Number)]; });
  say('CAREER seed=' + seed + ' runs=' + (arg.runs || 4000) + ' careers of 15 bouts, opponents of random styles; every AI corner scouts (default: last 3 bouts, read right 0.8).');
  say('Field: with no report (and with scouting off) an AI corner writes ' + ((arg.blind || 'best') === 'random' ? 'ANY plan of its camp at random (the round-3 field)' : 'its BEST plan in general (the climbed meta)') + '.');
  say('Corners decide on one table, bouts are scored on the other (both ways round). Win % over the 15 bouts (bouts 4-15 in brackets where given).');
  for (const [dir, seeds] of worlds) { const tbs = tablesOf(dir, seeds); say('\n=== WORLD ' + dir + ' (tables s' + seeds.join(',s') + ', skill ' + tbs.silk.skill + (tbs.silk.nobjab ? ', no body jab for Silk' : '') + ') ===');
    const sum = {}, add = (k, v) => { sum[k] = (sum[k] || 0) + v.w / 3; };
    for (const me of IDS) { const ts = tbs[me].each, row = {};
      for (const k of KEYS) { row[k] = cross(ts, (t) => policies(t).P[k]); row[k + '0'] = cross(ts, (t) => policies(t).P[k], { scout: 0 }); add(k, row[k]); add(k + '0', row[k + '0']); }
      const M = ts[0].meta, singles = [...Array(M).keys()].map((a) => [cross(ts, () => () => a), a]).sort((x, y) => y[0].w - x[0].w);   /* every single plan, the whole career */
      const honest = cross(ts, (t) => { let bA = 0, bv = -1; for (let a = 0; a < M; a++) { const v = careers(t, t, () => a).w; if (v > bv) { bv = v; bA = a; } } return () => bA; });   /* the best single plan picked on one table, scored on the other */
      say(me + ': repeat ' + pc(row.repeat.w) + ' [' + pc(row.repeat.w4) + '] (unscouted ' + pc(row.repeat0.w) + ') | mix by style ' + pc(row.mixStyle.w) + ' [' + pc(row.mixStyle.w4) + '] (' + pc(row.mixStyle0.w) + ') | mix of 3 at random ' + pc(row.mix3.w) + ' (' + pc(row.mix30.w) + ') | reads the scout ' + pc(row.reader.w) + ' | random plans ' + pc(row.random.w) + ' (' + pc(row.random0.w) + ')');
      say('   BAR A best single plan over the career, picked on one table and scored on the other ' + pc(honest.w) + ' | the max of the 10 on the cross score ' + pc(singles[0][0].w) + ' [' + ts[0].rows[singles[0][1]] + '], 2nd ' + pc(singles[1][0].w) + ' [' + ts[0].rows[singles[1][1]] + '], worst ' + pc(singles[M - 1][0].w) + ' | each single plan unscouted max ' + pc(Math.max(...[...Array(M).keys()].map((a) => cross(ts, () => () => a, { scout: 0 }).w))));
      say('   BAR B mix by style - repeat ' + pc(row.mixStyle.w - row.repeat.w) + ' (unscouted ' + pc(row.mixStyle0.w - row.repeat0.w) + ') | mix of 3 - repeat ' + pc(row.mix3.w - row.repeat.w) + ' | reader - repeat ' + pc(row.reader.w - row.repeat.w) + ' | PREMIUM mix by style - random ' + pc(row.mixStyle.w - row.random.w) + ' (unscouted ' + pc(row.mixStyle0.w - row.random0.w) + ')');
      say('   lists (table s' + ts[0].seed + '): repeater [' + ts[0].rows[policies(ts[0]).best] + '], by style ' + IDS.map((v) => v + ' [' + ts[0].rows[policies(ts[0]).byStyle[v]] + ']').join(', '));
      sum.single = (sum.single || 0) + singles[0][0].w / 3; sum.singleMax = Math.max(sum.singleMax || 0, singles[0][0].w); sum.hon = Math.max(sum.hon || 0, honest.w); }
    say('ALL ' + dir + ': repeat ' + pc(sum.repeat) + ' (unscouted ' + pc(sum.repeat0) + ') | mix by style ' + pc(sum.mixStyle) + ' (' + pc(sum.mixStyle0) + ') | mix3 ' + pc(sum.mix3) + ' | reader ' + pc(sum.reader) + ' | random ' + pc(sum.random) + ' (' + pc(sum.random0) + ')');
    say('  BAR A best single plan (picked on one table, scored on the other) max over styles ' + pc(sum.hon) + ' | max of the 10 on the cross score: max over styles ' + pc(sum.singleMax) + ', mean ' + pc(sum.single) + ' | BAR B mix by style - repeat ' + pc(sum.mixStyle - sum.repeat) + ' (unscouted ' + pc(sum.mixStyle0 - sum.repeat0) + ') | PREMIUM scouted ' + pc(sum.mixStyle - sum.random) + ', unscouted ' + pc(sum.mixStyle0 - sum.random0));
    if (+(arg.levers ?? 1)) { say('LEVERS ' + dir + ' (one at a time from memory 3 / strength 0.8 / from bout 1): best single plan (max over styles) | B mix by style - repeat | B mix of 3 - repeat | B reads the scout - repeat | premium');
      const LV = (arg.lv ? JSON.parse(arg.lv) : [{}, { n: 2 }, { n: 5 }, { s: 0.6 }, { s: 1 }, { from: 5 }, { from: 10 }, { n: 5, s: 1 }, { n: 2, s: 1 }, { n: 1, s: 1 }]);
      for (const o of LV) { let mx = 0, b = 0, b3 = 0, pr = 0, br = 0; for (const me of IDS) { const ts = tbs[me].each, M = ts[0].meta; mx = Math.max(mx, ...[...Array(M).keys()].map((a) => cross(ts, () => () => a, o).w));
          const ms = cross(ts, (t) => policies(t).P.mixStyle, o).w; b += (ms - cross(ts, (t) => policies(t).P.repeat, o).w) / 3; b3 += (cross(ts, (t) => policies(t).P.mix3, o).w - cross(ts, (t) => policies(t).P.repeat, o).w) / 3; pr += (ms - cross(ts, (t) => policies(t).P.random, o).w) / 3; br += (cross(ts, (t) => policies(t).P.reader, o).w - cross(ts, (t) => policies(t).P.repeat, o).w) / 3; }
        say('  ' + (JSON.stringify(o) === '{}' ? 'base' : JSON.stringify(o)) + ': best single ' + pc(mx) + ' | B ' + pc(b) + ' | B3 ' + pc(b3) + ' | Br ' + pc(br) + ' | premium ' + pc(pr)); } } }
  say('(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)'); save('career' + (arg.tag || '') + '_s' + seed + '.txt'); }
// the one-rep trial: one career a corner, REAL bouts (the table only chooses the scout's plan), every bout written out
if (mode === 'ctrial') { const tbs = tablesOf(arg.tdir, [+(arg.ts || 40)]), me = arg.me || 'silk', tb = tbs[me], pp = policies(tb), rs = rngOf(seed * 7 + 1), styles = Array.from({ length: 15 }, () => IDS[Math.floor(rs() * 3)]);
  const pop = JSON.parse(fs.readFileSync(new URL('meta_pop_s24.txt', SRC(arg.src)), 'utf8')), gen = Object.fromEntries(IDS.map((v) => [v, [...Array(tb.meta).keys()]]));
  for (const k of ['repeat', 'mixStyle', 'reader']) { say('=== ' + me + ' corner: ' + k + ', skill ' + PT.skill + ' (table s' + tb.seed + ', n ' + tb.nT + ')'); const rp = rngOf(seed + 5), rk = rngOf(seed + 9); let real = 0;
    const c = careerRun({ styles, Ts: tb.T, pick: (j, vs, h) => pp.P[k](j, vs, h, rp), r: rk, gen, scout: 1, n: 3, s: 0.8, nMine: tb.meta });
    c.hist.forEach((h, i) => { const hm = pop.filter((p) => p.id === h.vs), his = h.b < hm.length ? hm[h.b] : tb.ansPlans[h.vs][h.b - hm.length], x = bout(me, h.vs, { plan: tb.plans[h.a] }, { plan: his }, seed * 1000 + i, i % 2).w; real += x;
      say('  bout ' + (i + 1) + ' v ' + h.vs + ': he scouted [' + c.hist.slice(Math.max(0, i - 3), i).map((q) => tb.rows[q.a]).join(', ') + '] -> writes [' + his.tag + '] | I play [' + tb.rows[h.a] + '] | table ' + pc(h.x) + ' | real bout ' + (x === 1 ? 'WIN' : x === 0 ? 'loss' : 'draw')); });
    say('  career: table ' + pc(c.w) + ' | real ' + pc(real / 15)); }
  save('ctrial_' + me + '_s' + seed + '.txt'); }

// (PLANWATCH3 item 2) THE META'S POPULATION AGAIN, every plan v every other (fresh seeds), optionally with the body jab taken out (nobjab=1 Silk, 2 everyone)
if (mode === 'metaeval') { const pop = JSON.parse(fs.readFileSync(new URL('meta_pop_s' + (arg.pop || 24) + '.txt', OUT), 'utf8')).map(noB), ne = +(arg.fe || 8); say('METAEVAL seed=' + seed + ' pop ' + pop.length + ' nobjab=' + (arg.nobjab || 0) + ' skill ' + PT.skill + ' (' + ne + ' bouts each)');
  const rows = pop.map((p, a) => { let w = 0, m = 0; const by = {}; for (let b = 0; b < pop.length; b++) { if (b === a) continue; for (let j = 0; j < ne; j++) { const x = bout(p.id, pop[b].id, { plan: p }, { plan: pop[b] }, seed * 1000000 + a * 3000 + b * 30 + j, j % 2).w; w += x; m++; by[pop[b].id] ||= [0, 0]; by[pop[b].id][0] += x; by[pop[b].id][1]++; } } return { p, v: w / m, by }; }).sort((x, y) => y.v - x.v);
  for (const x of rows.slice(0, 8)) say('  ' + pc(x.v) + '%  ' + x.p.id + ' [' + x.p.tag + ']');
  for (const me of IDS) { const top = rows.find((x) => x.p.id === me); say('BEST ' + me + ': ' + pc(top.v) + '% [' + top.p.tag + '] :: ' + sayPlan(top.p)); }
  save('metaeval_b' + (arg.nobjab || 0) + '_s' + seed + '.txt'); }

// ---- ROUND 5 (PLANWATCH5): SPECIFICITY on the tables of a world. For each plan of my meta: the answer his camp writes to IT (the scout's
// pick reading it right, one bout) and his best plan in general, both picked on one table and scored on the other (both ways round).
// sharp = my plan v his general plan - my plan v the answer to it (bar 8+); cost = my OTHER plans v that answer - v his general plan (the bet's price).
if (mode === 'spec') { const worlds = (arg.worlds || 'k50:41,42').split(';').map((x) => { const [d, s] = x.split(':'); return [d, s.split(',').map(Number)]; });
  say('SPEC: the answer written to one plan (read right, one bout) v his best plan in general; picked on one table, scored on the other.');
  for (const [dir, seeds] of worlds) { const tbs = tablesOf(dir, seeds), all = { sh: 0, co: 0, shP: 0, n: 0, nP: 0 }; say('\n=== WORLD ' + dir + ' (tables s' + seeds.join(',s') + ', skill ' + tbs.silk.skill + ') ===');
    for (const me of IDS) { const ts = tbs[me].each, M = ts[0].meta, meta = [...Array(M).keys()], line = [];
      for (const vs of IDS) { let sh = 0, co = 0, shP = 0, va = 0, vg = 0, vo = 0, n = 0, shW = 0, coW = 0;
        for (let k = 0; k < ts.length; k++) { const F = +(arg.fold || 0) && ts.length > 2, tS = F ? foldOf(ts, k) : ts[k], S = tS.T[vs], E = (F ? ts[k] : ts[(k + 1) % ts.length]).T[vs], gen = generalPick(S, meta), play = policies(tS).byStyle[vs];
          for (const a of meta) { const ans = scoutPick(S, [a], () => 0, { n: 1, s: 1 }), oth = meta.filter((x) => x !== a), c = oth.reduce((t, x) => t + E[x][ans] - E[x][gen], 0) / oth.length;
            sh += E[a][gen] - E[a][ans]; co += c; if (ts[k].nAns) { const w = M + a; shW += E[a][gen] - E[a][w]; coW += oth.reduce((t, x) => t + E[x][w] - E[x][gen], 0) / oth.length; } va += E[a][ans]; vg += E[a][gen]; vo += oth.reduce((t, x) => t + E[x][ans], 0) / oth.length; n++; if (a === play) shP += E[a][gen] - E[a][ans]; } }
        const N = n, K = ts.length; all.shW = (all.shW || 0) + shW / N; all.coW = (all.coW || 0) + coW / N; line.push(vs + ': sharp ' + pc(sh / N) + (ts[0].nAns ? ' (the plan written to it ' + pc(shW / N) + ', its cost ' + pc(coW / N) + ')' : '') + ' (his plan ' + pc(shP / K) + ') cost ' + pc(co / N) + ' [v the answer ' + pc(va / N) + ' | others v it ' + pc(vo / N) + ' | v his general ' + pc(vg / N) + ']');
        all.sh += sh / N; all.co += co / N; all.shP += shP / K; all.n++; }
      say(me + ' | ' + line.join(' | ')); }
    say('ALL ' + dir + ': SPECIFICITY (sharp) ' + pc(all.sh / all.n) + ' (the plan he plays by style ' + pc(all.shP / all.n) + ') | the bet costs the answer ' + pc(all.co / all.n) + ' v my other plans' + (all.shW !== undefined ? ' | the plan WRITTEN to it: sharp ' + pc(all.shW / all.n) + ', cost ' + pc(all.coW / all.n) : '')); }
  save('spec' + (arg.tag || '') + '_s' + seed + '.txt'); }

// CORE v3 "why" read-out (S585; core2_why.mjs on core3_rules.mjs): per matchup and per fighter - who wins and HOW, read from the bout log.
//   node proto/twohands/core/core3_why.mjs [n=20] [seed=420] [N=200] [show=one] [tune=...] [ids=silk,iron,ghost]
// Same bout loop as core3_sim.mjs (shape mode, reveal on); prints one block per pairing: wins by corner, how the bout
// ended, rounds won, and per fighter a bout: damage by zone, thrown / landed / blocked / short, bonuses (walked onto, read
// wrong, counters, guard breaks), the mean range at the end of an exchange, stamina at the end of an exchange.
import os from 'node:os'; os.setPriority(os.constants.priority.PRIORITY_LOW);
import { newGame, exchange, POOL, CARDS, TUNE, shapeLine, rngOf } from './core3_rules.mjs';
import { fairPlan, BOT } from './core3_bots.mjs';
const arg = Object.fromEntries(process.argv.slice(2).map((x) => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
for (const kv of (arg.tune || '').split(',').filter(Boolean)) { const [k, v] = kv.split(':'); if (k.includes('.')) { const [id, f] = k.split('.'); if (POOL[id]) POOL[id].a[f] = +v; else CARDS[id][f] = +v; } else TUNE[k] = +v; }
if (arg.level) BOT.level = +arg.level; if (arg.N) BOT.N = +arg.N;
const n = +(arg.n || 20), seed = +(arg.seed || 420), ids = arg.ids ? arg.ids.split(',') : Object.keys(POOL), show = arg.show || 'one', t0 = Date.now();
const add = (o, k, v = 1) => { o[k] = (o[k] || 0) + v; };

function bout(a, b, s, T) { const G = newGame(a, b, s), r = rngOf(s * 7 + 3); let h = 0;
  while (!G.over && h++ < 120) { let plans = [0, 1].map((k) => fairPlan(G, k, r));
    const sh = plans.map(shapeLine), seen = (k) => { const o = sh[1 - k]; if (show === 'none') return o.map(() => null); if (show === 'one') { const i = Math.floor(r() * o.length); return o.map((x, j) => (j === i ? x : null)); } return o; };
    plans = [0, 1].map((k) => fairPlan(G, k, r, { mine: sh[k], his: seen(k), base: plans[k] }));
    for (const k of [0, 1]) { const t = T[G.f[k].id]; add(t, 'ex'); add(t, 'slots', plans[k].length); for (const sl of plans[k]) { add(t.shape, shapeLine([sl])[0]); for (const id of sl) add(t.card, id); } }
    exchange(G, plans);
    for (const k of [0, 1]) { const t = T[G.f[k].id]; add(t, 'dEnd', G.d); add(t, 'stEnd', G.f[k].st / G.f[k].stMax); add(t.dHist, G.d); } }
  return G; }

for (let ai = 0; ai < ids.length; ai++) for (let bi = ai + 1; bi < ids.length; bi++) { const A = ids[ai], B = ids[bi];
  const T = {}; for (const id of [A, B]) T[id] = { shape: {}, card: {}, dHist: {}, punch: {}, land: {} };
  const R = { [A]: 0, [B]: 0, draw: 0, how: {}, rounds: { [A]: 0, [B]: 0 }, corner: { [A]: [0, 0], [B]: [0, 0] } }; let i = 0;
  for (const [x, y] of [[A, B], [B, A]]) for (let j = 0; j < n; j++) { const s = seed * 1000 + 7919 * (ai * 3 + bi) + i++, G = bout(x, y, s, T), nm = { [POOL[x].n]: x, [POOL[y].n]: y };
    if (G.winner < 0) R.draw++; else { const w = G.f[G.winner].id; R[w]++; add(R.how, `${w} ${G.how}`); R.corner[w][G.winner]++; }
    for (const l of G.log) { const t = l.t; let m;
      if ((m = t.match(/^(\w+): (.+) lands (\d+) to the (\w+)$/))) { const f = T[nm[m[1]]]; add(f, 'landed'); add(f, 'dmg_' + m[4], +m[3]); add(f.land, m[2]); add(f, 'dmgAll', +m[3]); }
      else if ((m = t.match(/^(\w+)'s guard takes the (.+) \(guard/))) { const o = T[nm[m[1]]]; add(o, 'blockedByMe'); }
      else if ((m = t.match(/^(\w+): (.+) falls short/))) add(T[nm[m[1]]], 'short');
      else if ((m = t.match(/^(\w+) walks onto it$/))) add(T[nm[m[1]]], 'walkedOnto');
      else if ((m = t.match(/^GUARD BREAK: (\w+) is wide open$/))) add(T[nm[m[1]]], 'broken');
      else if ((m = t.match(/^(\w+) (slips|rolls under) the/))) add(T[nm[m[1]]], 'dodged');
      else if ((m = t.match(/^(\w+) reads it wrong/))) add(T[nm[m[1]]], 'misread');
      else if ((m = t.match(/^(\w+): his .+ is beaten to it$/))) add(T[nm[m[1]]], 'beatenToIt');
      else if ((m = t.match(/^(\w+) is on the ropes/))) add(T[nm[m[1]]], 'ropes');
      else if ((m = t.match(/^KNOCKDOWN: (\w+)'s counter/))) add(T[nm[m[1]]], 'kdCtr');
      else if ((m = t.match(/^KNOCKDOWN: (\w+) walked onto/))) add(T[nm[m[1]]], 'kdTaken');
      else if ((m = t.match(/^(\w+): momentum \+1/))) add(T[nm[m[1]]], 'mo');
      else if ((m = t.match(/stops (\w+) at the door/))) add(T[nm[m[1]]], 'stopped');
      else if ((m = t.match(/^(\w+) turns him/))) add(T[nm[m[1]]], 'turned');
      else if ((m = t.match(/^Round \d+ to (\w+) /)) && nm[m[1]]) add(R.rounds, nm[m[1]]); } }
  const N2 = 2 * n, per = (v) => ((v || 0) / N2).toFixed(1), pc = (x, y) => `${Math.round((100 * (x || 0)) / Math.max(1, y))}%`;
  console.log(`\n== ${A} v ${B}  (n=${N2}, seed ${seed}, N=${BOT.N}, tune ${arg.tune || '-'})  ${A} ${pc(R[A] + R.draw / 2, N2)}  ${B} ${pc(R[B] + R.draw / 2, N2)}  draws ${R.draw}`);
  console.log(`   how: ${Object.entries(R.how).map(([k, v]) => `${k} ${v}`).join(', ')}; rounds won ${A} ${R.rounds[A]} / ${B} ${R.rounds[B]}; wins by corner (first, second) ${A} ${R.corner[A]} ${B} ${R.corner[B]}`);
  for (const id of [A, B]) { const t = T[id], o = T[id === A ? B : A], thrown = (t.landed || 0) + (o.blockedByMe || 0) + (t.short || 0) + (o.dodged || 0) + (t.beatenToIt || 0);
    console.log(`   ${id.padEnd(6)} dmg a bout ${per(t.dmgAll)} (head ${per(t.dmg_head)}, body ${per(t.dmg_body)}); punches ${per(thrown)}: landed ${pc(t.landed, thrown)}, blocked ${pc(o.blockedByMe, thrown)}, short ${pc(t.short, thrown)}, dodged ${pc(o.dodged, thrown)}, beaten to it ${pc(t.beatenToIt, thrown)}; dmg a landed punch ${((t.dmgAll || 0) / Math.max(1, t.landed)).toFixed(2)}`);
    console.log(`          knockdowns scored by counter ${per(t.kdCtr)}, put down by a heavy punch ${per(t.kdTaken)}, momentum earned ${per(t.mo)}, stopped at the door ${per(t.stopped)}, turned him ${per(t.turned)}; walked onto a punch ${per(t.walkedOnto)}, guard broken ${per(t.broken)}, read wrong ${per(t.misread)}, on the ropes ${per(t.ropes)}; slots a line ${(t.slots / t.ex).toFixed(2)}; stamina after an exchange ${pc(t.stEnd, t.ex)}; range after an exchange: ${[0, 1, 2, 3, 4].map((d) => `${d}:${pc(t.dHist[d], t.ex)}`).join(' ')}`);
    console.log(`          shapes ${Object.entries(t.shape).sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k} ${pc(c, t.slots)}`).join(', ')}`);
    console.log(`          cards a bout ${Object.entries(t.card).sort((x, y) => y[1] - x[1]).slice(0, 14).map(([k, c]) => `${k} ${per(c)}`).join(', ')}`);
    console.log(`          landed a bout ${Object.entries(t.land).sort((x, y) => y[1] - x[1]).map(([k, c]) => `${k} ${per(c)}`).join(', ')}`); } }
console.log(`(${((Date.now() - t0) / 1000).toFixed(0)} s)`);

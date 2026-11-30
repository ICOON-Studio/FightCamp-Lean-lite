// CORE P1 (S582, owner: "START WITH ATTACK AND DEFENCE GUARD and then WORK YOUR WAY TO MAKE FUN THE EXCHANGE") - the plan:
// ops/research/CORE_SCOPE_S582.md. A greybox of the exchange alone: both men plan blind (3 stamina, a hand of 5 drawn
// from their style's deck), reveal, and the plans resolve beat by beat - steps first, then strikes by speed. Defence is
// never free: a guard card covers head OR body for the exchange and its hits chip the GUARD METER (0 = GUARD BREAK: guards
// stop, the next clean hit is a critical); Slip / Roll are reads that fire on the FIRST strike that comes (a feint spends
// them): the right read dodges and pays a free counter, the wrong one makes the punch land harder.
// Range is one number here (1 Close, 2 Mid, 3 Long, 4 out of reach); the grid page draws it later.
export const ROUNDS = 3, EXCH = 6, STAM = 3, HAND = 5, GMAX = 10, START_D = 3;
export const RANGE_N = ['', 'Close', 'Mid', 'Long', 'Out of reach'];
export const RING = 7;   /* a line of 7 tiles: a step back at the ropes goes nowhere - the pressure fighter cuts off the ring */
export const TUNE = { gmax: 6, regen: 3, regenIdle: 2, breakBack: 4, ctrDmg: 3, missPlus: 2, heavyWhiff: 2, crit: 1.5, interrupt: 1, hp: 10, judgeCount: 0, openBody: 2 };   /* S582 P1 probe, re-run after the shared-x bot bug (every earlier number void): gmax 6, hp 10, judges score damage, counter 3, open ribs 2, Walk In cost 2 in the pressure deck; level-2 bot n=20 seeds 61 / 62 / 63 every style 43-56%, stoppages 33-41% */   /* judgeCount: the judges count clean punches landed (amateur scoring), not damage */

// t: S strike, F feint, M move, D guard (whole exchange), R read (fires once). spd: 1 fast, 2 medium, 3 heavy (slow).
export const CARDS = {
  jab:     { n: 'Jab', t: 'S', cost: 1, spd: 1, reach: [1, 2], dmg: 3, line: 'straight', zone: 'head', chip: 1, hand: 'L' },
  bjab:    { n: 'Body Jab', t: 'S', cost: 1, spd: 1, reach: [1, 2], dmg: 2, line: 'straight', zone: 'body', chip: 1, hand: 'L' },
  cross:   { n: 'Cross', t: 'S', cost: 1, spd: 2, reach: [1, 2], dmg: 5, line: 'straight', zone: 'head', chip: 2, hand: 'R' },
  hook:    { n: 'Left Hook', t: 'S', cost: 2, spd: 2, reach: [1], dmg: 7, line: 'hook', zone: 'head', chip: 3, hand: 'L' },
  rhook:   { n: 'Right Hook', t: 'S', cost: 2, spd: 2, reach: [1], dmg: 7, line: 'hook', zone: 'head', chip: 3, hand: 'R' },
  bhook:   { n: 'Left Body Hook', t: 'S', cost: 1, spd: 2, reach: [1], dmg: 5, line: 'hook', zone: 'body', chip: 2, hand: 'L' },   /* the liver shot */
  upper:   { n: 'Uppercut', t: 'S', cost: 2, spd: 3, reach: [1], dmg: 8, line: 'up', zone: 'head', chip: 6, hand: 'R' },
  over:    { n: 'Overhand', t: 'S', cost: 2, spd: 3, reach: [1, 2], dmg: 8, line: 'hook', zone: 'head', chip: 6, hand: 'R' },
  feint:   { n: 'Feint', t: 'F', cost: 0, spd: 1, reach: [1, 2, 3] },
  stepin:  { n: 'Step In', t: 'M', cost: 1, d: -1 },
  stepout: { n: 'Step Back', t: 'M', cost: 1, d: 1 },
  circle:  { n: 'Circle Out', t: 'M', cost: 1, d: 0 },
  cutoff:  { n: 'Cut Off', t: 'M', cost: 1, d: -2 },
  walkin:  { n: 'Walk In', t: 'M', cost: 2, d: -1, guard: 'head' },   /* the pressure fighter's entry: one tile in behind a high guard (head shots hit the guard all exchange) */   /* the pressure fighter's step: two tiles toward him - he cannot simply back away */   /* off the ropes along them: both men turn, the distance stays */
  high:    { n: 'High Guard', t: 'D', cost: 1, zone: 'head' },
  low:     { n: 'Low Guard', t: 'D', cost: 1, zone: 'body' },
  // S582 SIDES (owner: "add defense to your jab protect right side of head"): one side; covers = HIS hand it catches
  rhand:   { n: 'Right Hand Up', t: 'D', cost: 1, zone: 'head', covers: ['head:L'] },   /* catches his left hand: jab, left hook */
  lhand:   { n: 'Left Hand Up', t: 'D', cost: 1, zone: 'head', covers: ['head:R'] },    /* catches his right hand: cross, right hook, overhand, uppercut */
  relbow:  { n: 'Right Elbow In', t: 'D', cost: 1, zone: 'body', covers: ['body:L'] }, /* covers your liver from his left to the body */
  slip:    { n: 'Slip', t: 'R', cost: 1, beats: 'straight' },
  roll:    { n: 'Roll', t: 'R', cost: 1, beats: 'hook' },
};

export const STYLES = {
  out: ['jab', 'jab', 'jab', 'cross', 'cross', 'bjab', 'stepin', 'stepout', 'circle', 'slip', 'high', 'feint'],
  press: ['jab', 'cross', 'hook', 'hook', 'bhook', 'bhook', 'upper', 'over', 'stepin', 'walkin', 'high', 'roll'],
  counter: ['jab', 'jab', 'cross', 'cross', 'hook', 'bhook', 'stepin', 'stepout', 'slip', 'roll', 'high', 'low'],
};
export const POOL = {
  silk: { n: 'Silk', style: 'out', a: { power: 5, speed: 8, chin: 5, body: 5 } },
  iron: { n: 'Iron', style: 'press', a: { power: 8, speed: 5, chin: 7, body: 7 } },
  ghost: { n: 'Ghost', style: 'counter', a: { power: 5, speed: 7, chin: 5, body: 5 } },
};

export function rngOf(seed) { let s = Math.imul((seed >>> 0) ^ 0x9e3779b9, 2654435761) >>> 0 || 1; s ^= s >>> 15; s = Math.imul(s, 0x85ebca6b) >>> 0 || 1;   /* S582: mix the seed - neighbouring seeds gave the same first shuffles */
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function mkF(id, r) { const P = POOL[id], a = P.a, hm = 30 + 2 * a.chin + TUNE.hp, bm = 20 + 2 * a.body + Math.round(TUNE.hp / 2);
  const f = { id, n: P.n, style: P.style, a, head: hm, headMax: hm, body: bm, bodyMax: bm, gm: TUNE.gmax, broken: 0, deck: shuffle([...STYLES[P.style]], r), disc: [], hand: [], bonusDraw: 0, dealt: 0 };
  draw(f, r); return f; }
export function draw(f, r) { f.disc.push(...f.hand); f.hand = []; const n = HAND + Math.min(1, f.bonusDraw); f.bonusDraw = 0;
  for (let i = 0; i < n; i++) { if (!f.deck.length) { f.deck = shuffle(f.disc, r); f.disc = []; } if (f.deck.length) f.hand.push(f.deck.pop()); } }

export function newGame(a, b, seed = 1) { const r = rngOf(seed); const G = { r, f: [mkF(a, r), mkF(b, r)], d: START_D, x: [2, 2 + START_D], round: 1, ex: 0, score: [0, 0], roundDealt: [0, 0], log: [], over: false, winner: -1, how: '', stats: { kd: 0 } }; return G; }

// is this plan legal for fighter k: cards from his hand (each once), total cost <= STAM
export function legal(G, k, plan) { const h = [...G.f[k].hand]; let c = 0; for (const id of plan) { const i = h.indexOf(id); if (i < 0) return false; h.splice(i, 1); c += CARDS[id].cost; } return c <= STAM; }

const say = (G, t) => G.log.push({ r: G.round, x: G.ex, t });
function hurt(G, k, zone, d, what) { const o = G.f[k], att = G.f[1 - k]; d = Math.max(0, Math.round(d)); if (!d) return; o[zone] = Math.max(0, o[zone] - d); att.dealt += d; G.roundDealt[1 - k] += TUNE.judgeCount ? 1 : d;
  say(G, `${att.n}: ${what} lands ${d} to the ${zone}`); if (o[zone] <= 0) { G.over = true; G.winner = 1 - k; G.how = zone === 'head' ? 'KO' : 'KO to the body'; say(G, `${att.n} wins by ${G.how}`); } }

// one exchange: plans = [[cardId, ...], [cardId, ...]] in the order each man plays them (D / R cards are set at once)
export function exchange(G, plans) { if (G.over) return; const F = G.f, st = G.stats;
  for (const k of [0, 1]) { const f = F[k]; if (!legal(G, k, plans[k])) throw new Error(`illegal plan ${k}: ${plans[k]} hand ${f.hand}`);
    f.guards = {}; f.read = null; f.ctrUsed = 0; f.threw = 0; f.critTaken = 0;
    for (const id of plans[k]) { const c = CARDS[id]; if (c.t === 'D') f.guards[c.zone] = 1; if (c.guard) f.guards[c.guard] = 1; if (c.t === 'R' && !f.read) f.read = c.beats; } }
  const q = plans.map((p) => p.filter((id) => !'DR'.includes(CARDS[id].t)));
  for (let beat = 0; beat < 4 && !G.over; beat++) { const acts = [0, 1].map((k) => (q[k][beat] ? { k, id: q[k][beat], c: CARDS[q[k][beat]], out: 0 } : null)).filter(Boolean); if (!acts.length) break;
    for (const a of acts) if (a.c.t === 'M') { a.out = 1; const x = G.x, k = a.k, dir = Math.sign(x[1 - k] - x[k]) || 1;
      if (a.c.d === 0) { const mid = (RING - 1) / 2, sh = Math.sign(mid - x[k]); if (x[k] === 0 || x[k] === RING - 1) { x[k] += sh; x[1 - k] = Math.max(0, Math.min(RING - 1, x[1 - k] + sh)); G.stats.circled = (G.stats.circled || 0) + 1; } } else if (a.c.d < 0) { for (let s2 = 0; s2 < -a.c.d; s2++) if (Math.abs(x[1 - k] - x[k]) > 1) x[k] += dir; } else { const nx = x[k] - dir; if (nx >= 0 && nx < RING) x[k] = nx; else { say(G, `${F[k].n} is on the ropes: no room to step back`); G.stats.ropes = (G.stats.ropes || 0) + 1; } }
      G.d = Math.min(4, Math.abs(x[1] - x[0])); }
    const hits = acts.filter((a) => !a.out).sort((x, y) => x.c.spd - y.c.spd || F[y.k].a.speed - F[x.k].a.speed || (G.r() < 0.5 ? -1 : 1));
    for (const a of hits) { if (G.over) break; if (a.out) { say(G, `${F[a.k].n}: his ${a.c.n} is beaten to it`); continue; } strike(G, a, hits); } }
  // end of the exchange: meters come back, hands are drawn again, the round may end
  for (const f of F) { if (f.broken) { f.broken = 0; f.gm = TUNE.breakBack; } else f.gm = Math.min(TUNE.gmax, f.gm + TUNE.regen + (f.threw ? 0 : TUNE.regenIdle)); }
  for (const k of [0, 1]) { const f = F[k]; for (const id of plans[k]) { const i = f.hand.indexOf(id); f.hand.splice(i, 1); f.disc.push(id); } draw(f, G.r); }
  if (G.over) return; G.ex++;
  if (G.ex >= EXCH) { const r = G.roundDealt, w = r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1; if (w >= 0) { G.score[w] += 10; G.score[1 - w] += 9; } else { G.score[0] += 10; G.score[1] += 10; }
    say(G, `Round ${G.round} to ${w < 0 ? 'nobody' : F[w].n} (${r[0]}-${r[1]})`); G.roundDealt = [0, 0]; G.ex = 0; G.d = START_D; G.x = [2, 2 + START_D];
    if (G.round >= ROUNDS) { G.over = true; G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges'; return; } G.round++; for (const f of F) f.gm = TUNE.gmax; } }

function strike(G, a, hits) { const F = G.f, k = a.k, f = F[k], o = F[1 - k], c = a.c, st = G.stats;
  if (c.t === 'F') { if (G.d <= 3 && o.read) { say(G, `${f.n}: Feint - ${o.n}'s ${o.read === 'straight' ? 'Slip' : 'Roll'} goes on empty air`); o.read = null; st.feintSpent = (st.feintSpent || 0) + 1; } return; }
  f.threw = 1; st.thrown = (st.thrown || 0) + 1;
  if (!c.reach.includes(G.d)) { say(G, `${f.n}: ${c.n} falls short (${RANGE_N[G.d]})`); if (c.spd === 3) { f.gm = Math.max(0, f.gm - TUNE.heavyWhiff); } st.whiff = (st.whiff || 0) + 1; return; }
  let dmg = c.dmg + (c.spd === 3 && f.a.power >= 8 ? 1 : 0), plus = 0;
  if (o.read) { const read = o.read; o.read = null;
    if (read === c.line) { st.dodge = (st.dodge || 0) + 1; say(G, `${o.n} ${read === 'straight' ? 'slips' : 'rolls under'} the ${c.n}`);
      if (!o.ctrUsed) { o.ctrUsed = 1; if (G.d <= 2) { st.ctr = (st.ctr || 0) + 1; hurt(G, k, 'head', TUNE.ctrDmg * (f.broken && !f.critTaken ? (f.critTaken = 1, TUNE.crit) : 1), 'the counter'); } else o.bonusDraw++; }
      return; }
    st.misread = (st.misread || 0) + 1; plus = TUNE.missPlus; say(G, `${o.n} reads it wrong: moves into the ${c.n}`); }
  if (!plus && o.guards[c.zone] && !o.broken) { o.gm -= c.chip; st.blocked = (st.blocked || 0) + 1; say(G, `${o.n}'s guard takes the ${c.n} (guard ${Math.max(0, o.gm)})`);
    if (o.gm <= 0) { o.gm = 0; o.broken = 1; st.breaks = (st.breaks || 0) + 1; say(G, `GUARD BREAK: ${o.n} is wide open`); } return; }
  if (TUNE.openBody && c.zone === 'body' && o.guards.head && !o.guards.body) { plus += TUNE.openBody; st.openBody = (st.openBody || 0) + 1; }   /* elbows up: the ribs are open */
  if (o.broken && !o.critTaken) { o.critTaken = 1; dmg *= TUNE.crit; st.crits = (st.crits || 0) + 1; }
  // the fast clean shot stops the heavy one he is throwing in the same beat
  if (TUNE.interrupt) { const his = hits.find((h) => h.k === 1 - k && !h.out && h.c.t === 'S' && h.c.spd === 3); if (his && c.spd < 3) { his.out = 1; st.interrupt = (st.interrupt || 0) + 1; } }
  st.zone = st.zone || { head: 0, body: 0 }; st.zone[c.zone] += Math.round(dmg + plus); hurt(G, 1 - k, c.zone, dmg + plus, c.n); }

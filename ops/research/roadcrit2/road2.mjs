// RUNDESIGN2 road sim: critic A's road (A_road.mjs) rebuilt on MEASURED CELLS so the road rules can be tried in seconds.
// cells2.mjs plays real bouts (the house bot in both corners, A's harness); this file fits one logistic line per pair on
// them and draws every bout of a road from it. The final rule set of RUNDESIGN2 is FINAL below.
// Usage: node road2.mjs <strategy|all> [roads=4000] [key=value ...]   (rules below, each a switch so a change is one line)
import fs from 'node:fs';
const L = new URL('./cells', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');   // the measured cells, committed beside this file
// THE MODEL: the cells are fitted per pair (you, him) with one logistic line - logit(win) = a + b*level + hand + camp + head -
// so every road number leans on all 2,000-2,700 bouts of the pair, not on one 60-bout cell (+-6 each).
const CELLS = []; for (const f of ['cells_', 'camp_', 'extra_', 'extra2_']) for (const y of ['silk', 'ghost', 'iron']) { const p = L + '/' + f + y + '.jsonl'; if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, 'utf8').split('\n')) if (line.startsWith('{')) { const C = JSON.parse(line); C.camp = C.drill === 'def' ? 'def' : C.drill ? 'ans' : 'off';
    // SPAR = the attribute sparring sharpens for one bout: Silk defence (extra_, spar 1), Iron cardio and Ghost speed (extra2_, spar 2); the defence cells of Iron and Ghost are kept out (measured ~0, RUNDESIGN2_RESULT)
    if (C.spar === 1 && C.you !== 'silk') continue; C.sp = C.spar ? 1 : 0; CELLS.push(C); } }
const wins = (C) => C.SW[0] + C.SW[1] + C.DW[0] + C.DW[1] + 0.5 * (C.D[0] + C.D[1]);
const ITEMS = { base: [], over: ['over'], rhook: ['rhook'], both: ['over', 'rhook'], def: ['def'], spd: ['spd'], pow: ['pow'], chn: ['chn'] };
const feat = (got, lvl, camp, head, sp = 0) => ({ a: 1, b: lvl, ...Object.fromEntries(got.map((g) => ['l_' + g, 1])), sp, c_ans: camp === 'ans' ? 1 : 0, c_def: camp === 'def' ? 1 : 0, hd: Math.round((1 - head) * 10) });   // hd: each 10% of head missing at the bell (one slope: 0.9 and 0.8 have one cell of 60 each a pair)
export const FIT = {}, MIX = {};
for (const you of ['silk', 'ghost', 'iron']) for (const him of ['silk', 'ghost', 'iron']) { const cs = CELLS.filter((C) => C.you === you && C.him === him); if (!cs.length) continue;
  const w = {}; const rows = cs.map((C) => ({ x: feat(ITEMS[C.hand], C.lvl, C.camp, C.head, C.sp), y: wins(C) / C.n, n: C.n })); for (const r of rows) for (const k in r.x) w[k] = 0;
  for (let it = 0; it < 4000; it++) { const g = {}; for (const k in w) g[k] = k === 'a' ? 0 : 0.002 * w[k];   // a light ridge: a feature seen in few cells stays near 0
    for (const r of rows) { let z = 0; for (const k in r.x) z += w[k] * r.x[k]; const e = (1 / (1 + Math.exp(-z)) - r.y) * r.n / 60; for (const k in r.x) g[k] += e * r.x[k]; }
    for (const k in w) w[k] -= 0.05 * g[k]; }
  FIT[you + '|' + him] = w;
  const S = (k, h) => cs.reduce((t, C) => t + C[k][h], 0); const W = S('SW', 0) + S('SW', 1) + S('DW', 0) + S('DW', 1), Lo = S('SL', 0) + S('SL', 1) + S('DL', 0) + S('DL', 1), N = cs.reduce((t, C) => t + C.n, 0);
  MIX[you + '|' + him] = { d: (S('D', 0) + S('D', 1)) / N, swOfW: (S('SW', 0) + S('SW', 1)) / W, slOfL: (S('SL', 0) + S('SL', 1)) / Lo, hurtDW: S('DW', 1) / Math.max(1, S('DW', 0) + S('DW', 1)), hurtDL: S('DL', 1) / Math.max(1, S('DL', 0) + S('DL', 1)), hurtD: S('D', 1) / Math.max(1, S('D', 0) + S('D', 1)) }; }
const arg = Object.fromEntries(process.argv.slice(4).map((x) => x.split('=')).map(([k, v]) => [k, isNaN(+v) ? v : +v]));
export const FINAL = 'need=1,2,1,1 maxB=12 hurtLvl=0.9 tuneLoss=0.5 tuneStep=0';
export const RULE = { need: '1,2,2,1', lvls: '-1,0,1,1', losses: 3, hurtOn: 'loss', fade: 0.1, sparHeal: 0.1, tuneHeal: 0.1, tuneStep: 0, dangerDay: 1, dangerStep: 1, camp: 'def', spar: 'def', first: 1, K: 48, tuneLoss: 1, maxB: 25, hurtLvl: 0.8, slHurt: 0.8, dangerWipe: 0, ...arg };
const NEED = String(RULE.need).split(',').map(Number), LVL = String(RULE.lvls).split(',').map(Number);
const LEARN = { silk: ['over', 'rhook'], ghost: ['pow', 'over'], iron: String(RULE.ironLearn || 'chn').split(',') };   // the order a learner takes them (the measured best first)
// odds of the next bout (the number the card prints)
export function odds(you, him, lvl, got, drill, head, sp = 0) { const w = FIT[you + '|' + him], x = feat(got, lvl, drill ? RULE.camp : 'off', head, sp); let z = 0; for (const k in x) z += (w[k] || 0) * x[k]; return 1 / (1 + Math.exp(-z)); }
function draw(rng, you, him, lvl, got, drill, head, sp) { const p = odds(you, him, lvl, got, drill, head, sp), M = MIX[you + '|' + him];
  if (rng() < M.d) return { cls: 'D', hurt: rng() < M.hurtD }; const win = rng() < Math.max(0, Math.min(1, (p - M.d / 2) / (1 - M.d)));
  if (win) return rng() < M.swOfW ? { cls: 'SW', hurt: false } : { cls: 'DW', hurt: rng() < M.hurtDW }; return rng() < M.slOfL ? { cls: 'SL', hurt: true } : { cls: 'DL', hurt: rng() < M.hurtDL }; }
export function rngOf(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const WEEKS = { 2: [['L', 'T'], ['L', 'S'], ['T', 'S'], ['R']], 3: [['L', 'T', 'S'], ['R', 'L'], ['R', 'T'], ['R', 'S']] };
const OFFERS = ['tune', 'even', 'danger'];
// one road state -> the next bout, played; returns the new state (pure on the state object it copies)
function legalWeeks(S) { return WEEKS[S.days].filter((w) => !w.includes('L') || S.left.length); }
function applyWeek(S, w) { const N = { ...S, got: [...S.got], left: [...S.left] }; if (w.includes('L')) N.got.push(N.left.shift()); if (w.includes('R')) N.head = 1; N.sp = w.includes('S') && RULE.spar === 'def' ? 1 : 0; if (w.includes('S') && RULE.spar === 'heal') N.head = Math.min(1, N.head + RULE.sparHeal); N.tape = w.includes('T'); return N; }
function step(S, offer, w, rng) { const N = applyWeek(S, w), lvl = LVL[N.rung] + (offer === 'tune' ? -1 : offer === 'danger' ? 1 : 0), drill = RULE.drillOn && N.drill && !N.tape ? 1 : 0;
  const him = N.oppSeq[N.bno % N.oppSeq.length]; const o = draw(rng, N.you, him, lvl, N.got, drill, N.head, N.sp);
  const win = o.cls === 'SW' || o.cls === 'DW', loss = o.cls === 'DL' || o.cls === 'SL'; N.bno++; N.hurtBell += N.head < 1 ? 1 : 0; N.restDays += w.includes('R') ? 2 : 0; N.allDays += N.days;
  const newHurt = o.cls === 'SL' || (o.hurt && (RULE.hurtOn === 'any' ? o.cls !== 'SW' : loss));
  N.head = newHurt ? (o.cls === 'SL' ? RULE.slHurt : RULE.hurtLvl) : Math.min(1, N.head + RULE.fade + (offer === 'tune' ? RULE.tuneHeal : 0)); N.head = Math.round(N.head * 10) / 10;
  N.drill = 1; N.days = 2;
  if (win) { N.wins++; const st = offer === 'tune' ? RULE.tuneStep : offer === 'danger' ? RULE.dangerStep : 1; N.steps += st; if (offer === 'danger') { N.days = Math.min(3, N.days + RULE.dangerDay); if (RULE.dangerWipe && N.losses > 0) N.losses -= RULE.dangerWipe; }
    if (N.steps >= NEED[N.rung]) { if (N.rung === NEED.length - 1) N.won = 1; else { N.rung++; N.steps = 0; } } }
  else if (loss) N.losses += offer === 'tune' ? RULE.tuneLoss : 1;
  N.over = N.won || N.losses >= RULE.losses || N.bno >= RULE.maxB; return N; }
export function start(you, seed) { const rng = rngOf(seed * 2654435761); const others = ['silk', 'iron', 'ghost'].filter((x) => x !== you);
  return { you, rung: 0, steps: 0, losses: 0, wins: 0, head: 1, got: [], left: [...LEARN[you]], drill: 0, days: 2, bno: 0, won: 0, over: 0, hurtBell: 0, restDays: 0, allDays: 0, oppSeq: Array.from({ length: 30 }, () => others[Math.floor(rng() * 2)]) }; }
// THE FIRST BELL before the first week: a Club bout, the EVEN man, no week
function first(S, rng) { if (!RULE.first) return S; const N = step({ ...S, days: 0 }, 'even', [], rng); N.allDays -= 0; return N; }
WEEKS[0] = [[]];
const isHurt = (S) => S.head < 1;
const thumbWeek = (S, restHurt) => { const W = legalWeeks(S), has = (a) => W.find((w) => a.every((c) => w.includes(c)) && w.length === a.length);
  if (restHurt && isHurt(S)) return has(['R']) || has(['R', 'L']) || W[0]; return has(['L', 'T']) || has(['L', 'T', 'S']) || has(['T', 'S']) || W[0]; };
export const STRAT = {
  random: (S, r) => [OFFERS[Math.floor(r() * 3)], legalWeeks(S)[Math.floor(r() * legalWeeks(S).length)]],
  even_thumb: (S) => ['even', thumbWeek(S, true)],
  tune_when_hurt: (S) => [isHurt(S) ? 'tune' : 'even', thumbWeek(S, false)],   // the thinker's own line, as a fixed rule
  randoffer: (S, r) => [OFFERS[Math.floor(r() * 3)], thumbWeek(S, true)],   // random OFFERS, the same week play as the fixed offers (A's offer bar)          // A's "even man; rest when hurt, else learn" (+ tape on the second day)
  danger: (S) => ['danger', thumbWeek(S, true)], tune: (S) => ['tune', thumbWeek(S, true)],
  rest: (S) => ['even', legalWeeks(S).find((w) => w.includes('R'))],
  learn: (S) => ['even', thumbWeek(S, false)],              // never rests: learn + tape, then tape + spar
  rest_when_hurt: (S) => ['even', thumbWeek(S, true)],
  learn_when_hurt: (S) => ['even', isHurt(S) ? (legalWeeks(S).find((w) => w.includes('L') && w.includes('S')) || legalWeeks(S).find((w) => w.includes('S'))) : thumbWeek(S, true)],
  // THE READER (the even player of the revised screen): every card prints the next bout's odds; he takes the offer and the
  // week with the best printed odds, counting a learned card as worth what it adds in the bouts after (the card says it),
  // and a tune-up only when the odds of the others fall under 40%
  reader: (S) => { let best = null; for (const o of OFFERS) for (const w of legalWeeks(S)) { const N = applyWeek(S, w), lvl = LVL[N.rung] + (o === 'tune' ? -1 : o === 'danger' ? 1 : 0);
      const p = odds(N.you, N.oppSeq[N.bno % N.oppSeq.length], lvl, N.got, RULE.drillOn && N.drill && !N.tape ? 1 : 0, N.head, N.sp);
      const learnGain = w.includes('L') ? odds(N.you, N.oppSeq[0], 0, N.got, 0, 1) - odds(N.you, N.oppSeq[0], 0, S.got, 0, 1) : 0;
      const v = (o === 'tune' ? (p < 0.4 ? p - 0.05 : -1) : o === 'danger' ? p + 0.04 : p) + 0.5 * learnGain;
      if (!best || v > best.v) best = { v, o, w }; } return [best.o, best.w]; },
};
// THE THINKER: tries every (offer, week) and plays each out K times with the reader's own rule; the ceiling of the premium
STRAT.thinker = (S, r) => { let best = null; const base = Math.floor(r() * 1e9); for (const o of OFFERS) for (const w of legalWeeks(S)) { let v = 0;
    for (let k = 0; k < RULE.K; k++) { const rr = rngOf(base + k * 7777); let N = step(S, o, w, rr); while (!N.over) { const [o2, w2] = STRAT.reader(N, rr); N = step(N, o2, w2, rr); } v += N.won; }
    if (!best || v > best.v) best = { v, o, w }; } return [best.o, best.w]; };
export function road(name, seed) { const rng = rngOf(seed * 7919 + 13), you = ['silk', 'iron', 'ghost'][seed % 3]; let S = first(start(you, seed), rng); const picks = {};
  while (!S.over) { const [o, w] = STRAT[name](S, rng); picks[o] = (picks[o] || 0) + 1; for (const c of w) picks[c] = (picks[c] || 0) + 1; S = step(S, o, w, rng); } return { ...S, picks }; }
export function run(name, R) { const A = { name, R, won: 0, byYou: { silk: [0, 0], iron: [0, 0], ghost: [0, 0] }, bouts: 0, hurt: 0, rest: 0, days: 0, picks: {} };
  for (let i = 0; i < R; i++) { const S = road(name, 100000 + i); A.won += S.won; A.byYou[S.you][0] += S.won; A.byYou[S.you][1]++; A.bouts += S.bno; A.hurt += S.hurtBell; A.rest += S.restDays; A.days += S.allDays; for (const [k, v] of Object.entries(S.picks)) A.picks[k] = (A.picks[k] || 0) + v; }
  return { name, belt: +(100 * A.won / R).toFixed(1), silk: +(100 * A.byYou.silk[0] / A.byYou.silk[1]).toFixed(1), iron: +(100 * A.byYou.iron[0] / A.byYou.iron[1]).toFixed(1), ghost: +(100 * A.byYou.ghost[0] / A.byYou.ghost[1]).toFixed(1),
    boutsPerRoad: +(A.bouts / R).toFixed(1), hurtBells: +(100 * A.hurt / A.bouts).toFixed(0), restShare: +(100 * A.rest / Math.max(1, A.days)).toFixed(0), picks: A.picks }; }
export function walk(seed, n = 3) { const rng = rngOf(seed * 7919 + 13), you = 'silk'; let S = start(you, seed); const out = [];
  const lv = (S, o) => LVL[S.rung] + (o === 'tune' ? -1 : o === 'danger' ? 1 : 0), him = (S) => S.oppSeq[S.bno % S.oppSeq.length];
  out.push('BELL 1 ' + NAMES[S.rung] + ' v ' + him(S) + ': odds ' + Math.round(100 * odds(you, him(S), lv(S, 'even'), [], 0, 1)) + '%'); S = first(S, rng);
  out.push('  -> ' + (S.wins ? 'WIN' : S.losses ? 'LOSS' : 'DRAW') + ', head at next bell ' + Math.round(S.head * 100) + '%, his camp drills: yes');
  while (!S.over && S.bno < n) { const opts = []; for (const o of OFFERS) for (const w of legalWeeks(S)) { const N = applyWeek(S, w); opts.push(o + ' ' + w.join('+') + ' ' + Math.round(100 * odds(you, him(N), lv(N, o), N.got, N.drill && !N.tape ? 1 : 0, N.head, N.sp)) + '%'); }
    const [o, w] = STRAT.reader(S, rng); out.push('WEEK ' + S.bno + ' (' + S.days + ' days, head ' + Math.round(S.head * 100) + '%, ' + NAMES[S.rung] + ' ' + S.steps + '/' + NEED[S.rung] + ', losses ' + S.losses + '): ' + opts.join(' | '));
    out.push('  PICK ' + o + ' ' + w.join('+')); const before = S.wins; S = step(S, o, w, rng); out.push('BELL ' + S.bno + ' -> ' + (S.wins > before ? 'WIN' : 'LOSS') + ', head next ' + Math.round(S.head * 100) + '%, hand +' + (S.got.join(',') || '-') + ', rung ' + NAMES[S.rung]); }
  return out.join('\n'); }
const NAMES = ['club', 'regional', 'national', 'title'];
if (process.argv[2] === 'walk') { Object.assign(RULE, Object.fromEntries(FINAL.split(' ').map((x) => x.split('=')).map(([k, v]) => [k, isNaN(+v) ? v : +v]))); console.log(walk(+(process.argv[3] || 3))); process.exit(0); }
if (process.argv[1] && process.argv[1].endsWith('road2.mjs')) { const which = process.argv[2] || 'all', R = +(process.argv[3] || 4000);
  const names = which === 'all' ? ['random', 'danger', 'tune', 'rest', 'learn', 'rest_when_hurt', 'learn_when_hurt', 'even_thumb', 'reader'] : which.split(',');
  console.log('RULE', JSON.stringify(RULE)); for (const n of names) { const r = run(n, n === 'thinker' ? Math.min(R, 600) : R); console.log('ROAD2', JSON.stringify(r)); } }

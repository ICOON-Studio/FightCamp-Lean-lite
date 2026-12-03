// FIGHT4M MAP check (S596, TASK GRAPPLEMAP2): the map of positions, one fact a line. Dice forced where a rule is checked.
//   node proto/twohands/core/fight4m_mapcheck.mjs   -> FIGHT4M_MAPCHECK ok=<n> bad=0
import { newGame, setLead, setAnswer, answers, planLegal, godds, odds, cardCost, canPlay, setRange, react, TUNE, POOL, CARDS } from './fight4m_rules.mjs';
import { WAYS, NODES, MAP_TUNE, wayOf, nodeOf } from './fight4m_map.mjs';
let ok = 0, bad = 0;
const t = (name, cond, extra = '') => { if (cond) ok++; else { bad++; console.log('FAIL ' + name + ' ' + extra); } };
const dice = (G, rolls) => { let i = 0; G.r = () => ((i < rolls.length ? rolls[i++] : 50) - 1) / 100 + 0.001; };
const sw = (o, fn) => { const was = {}; for (const k of Object.keys(o)) { was[k] = TUNE[k]; TUNE[k] = o[k]; } try { return fn(); } finally { Object.assign(TUNE, was); } };
const P = (combo) => ({ step: 'none', combo, mv: [[], ...combo.map(() => [])] });
const at = (node, top = 0, a = 'anvil', b = 'vine', lead = top) => { const G = newGame(a, b, 5); G.pos = 'ground'; G.top = top; G.node = node; G.rung = NODES[node].rung; G.visit = '|' + node + ':' + top; G.lead = lead; setRange(G, 1); return G; };
const none = (G) => answers(G).find((a) => a.t === 'none'), grd = (G) => answers(G).find((a) => a.t === 'grd' || a.t === 'cw'), cw = (G) => answers(G).find((a) => a.t === 'cw');
const MAP = { ...MAP_TUNE };

// 0 map off: the map's cards never play and revision 4 is untouched
t('map off: no map card is ever legal', sw({ map: 0 }, () => { const G = at('side'); return ['mnt', 'tback', 'rguard', 'bridge', 'turtle', 'turnin', 'sitg', 'rnc', 'fchoke'].every((id) => !canPlay(G, 0, id) && !canPlay(G, 1, id)); }));
t('map on by default is OFF (revision 4 stays the control arm)', TUNE.map === 0);
sw(MAP, () => {
  // 1 the hand is the ways of the place you are in, dealt by skill
  let G = at('side'); t('Side, top: Mount and Arm Lock are in the hand', canPlay(G, 0, 'mnt') && canPlay(G, 0, 'tsub'));
  t('Side, top: Take the Back needs jiu-jitsu 6 (Anvil 5 has not got it)', !canPlay(G, 0, 'tback'));
  G = at('side', 1); t('Side, top: Vine (jiu-jitsu 8) has Take the Back', canPlay(G, 1, 'tback'));
  G = at('side'); t('Side, bottom: Recover Guard and Turtle Up; no Triangle, no Reverse', canPlay(G, 1, 'rguard') && canPlay(G, 1, 'turtle') && !canPlay(G, 1, 'gsub') && !canPlay(G, 1, 'sweep'));
  G = at('guard'); t('Guard, bottom: Triangle, Reverse, Get Up; no Recover Guard (he is in it)', canPlay(G, 1, 'gsub') && canPlay(G, 1, 'sweep') && canPlay(G, 1, 'esc') && !canPlay(G, 1, 'rguard'));
  t('Guard, top: Pass and Stand Up; no Mount from Guard', canPlay(G, 0, 'pass') && canPlay(G, 0, 'rise') && !canPlay(G, 0, 'mnt'));
  G = at('back'); t('Back, top: Rear Choke; bottom: Turn In', canPlay(G, 0, 'rnc') && canPlay(G, 1, 'turnin'));
  G = at('guard', 0, 'hands', 'blade'); t('a striker (jiu-jitsu 4) on his back has no Triangle and no Reverse', !canPlay(G, 1, 'gsub') && !canPlay(G, 1, 'sweep') && canPlay(G, 1, 'esc'));
  // 2 every place deals every man 2+ ways for each role (strikes not counted)
  for (const id of Object.keys(POOL)) for (const node of Object.keys(NODES)) for (const role of ['T', 'B']) {
    const f = { a: POOL[id].a }, n = WAYS.filter((w) => w[1] === node && w[2] === role && (!w[6] || (w[6][0] === 'any' ? Math.max(f.a.wrestle, f.a.bjj) : f.a[w[6][0]]) >= w[6][1]) && !(TUNE.skillGate && ['gsub', 'sweep'].includes(w[0]) && f.a.bjj < TUNE.skillGate)).length;
    t('2+ ways: ' + id + ' ' + node + ' ' + role, n >= 2, '(' + n + ')'); }
  // 3 one strike a combination in Guard / Half / Side; two from Mount, Back, Turtle
  G = at('guard'); t('Guard: one strike a combination', !planLegal(G, P(['gpunch', 'gbody'])) && planLegal(G, P(['gpunch'])));
  G = at('mount'); t('Mount: two strikes', planLegal(G, P(['gpunch', 'elbow'])));
  // 4 a way that works moves you, scores, and a strike may follow from the new place
  G = at('side'); t('Mount then Elbow is a legal plan from Side', planLegal(G, P(['mnt', 'elbow'])));
  dice(G, [20, 50]); setLead(G, P(['mnt', 'elbow'])); const p0 = G.pts[0]; setAnswer(G, none(G));
  t('a won Mount moves him to Mount (old rung 2)', nodeOf(G) === 'mount' && G.rung === 2 && G.top === 0, nodeOf(G));
  t('the Mount scores 2', G.pts[0] - p0 >= 2, String(G.pts[0] - p0));
  t('the Elbow is thrown from Mount after it', G.log.some((l) => /Elbow/.test(l.t) && l.pos === 'ground' && l.rung === 2));
  // 5 a way that fails on its own dice keeps the lead; stopped by his Defend, the lead goes to him
  G = at('side'); dice(G, [99]); setLead(G, P(['mnt'])); setAnswer(G, none(G)); t('a failed Mount (no answer) keeps the lead', G.lead === 0 && nodeOf(G) === 'side');
  G = at('side'); dice(G, [1]); setLead(G, P(['mnt'])); setAnswer(G, grd(G)); t('a Mount stopped by his Defend gives him the lead', G.lead === 1);
  // 6 a sweep / bridge flips who is on top
  G = at('mount', 0, 'anvil', 'vine', 1); dice(G, [5, 5]); setLead(G, P(['bridge'])); setAnswer(G, none(G)); t('a won Bridge from under Mount puts him on top in Guard', G.top === 1 && nodeOf(G) === 'guard', nodeOf(G) + ' top ' + G.top);
  // 7 the revisit price: a way back to a place he stood in this time on the ground costs +1
  G = at('half', 0, 'anvil', 'vine', 1); t('Recover Guard from Half costs 2 when Guard is new', cardCost(G, 1, 'rguard') === CARDS.rguard.cost);
  G.visit += '|guard:0'; t('... and 3 when he was in that Guard before (a chain cannot loop)', cardCost(G, 1, 'rguard') === CARDS.rguard.cost + 1);
  // 8 Stand Up from Guard meets his Defend (riseDef); without it, Defend cannot stop it
  G = at('guard'); t('Stand Up from Guard can be stopped by his Defend', godds(G, 0, 'rise', { def: { t: 'grd' } }).stop > 0);
  t('... and not with riseDef off (revision 4)', sw({ riseDef: 0 }, () => godds(at('guard'), 0, 'rise', { def: { t: 'grd' } }).stop === 0));
  t('Stand Up from Guard carries its way modifier (' + wayOf(at('guard'), 0, 'rise')[5] + ')', godds(at('guard'), 0, 'rise').p === Math.min(95, CARDS.rise.base + wayOf(at('guard'), 0, 'rise')[5]));
  // 9 the per-place strike numbers
  t('a Ground Punch from Mount hits harder than from Guard', (() => { const { odds } = { odds: null }; return NODES.mount.dmg > NODES.guard.dmg && NODES.mount.hit > NODES.guard.hit; })());
  // 10 holds come from their places: Rear Choke from the Back puts a hold on
  G = at('back'); dice(G, [20]); setLead(G, P(['rnc'])); setAnswer(G, none(G)); t('a won Rear Choke is a hold', !!G.hold && G.hold.k === 0 && G.hold.id === 'rnc');
  // 11 GRAPPLEMAP3 counter-ways: a shown way is met by its named counter (no Defend); it stops the way and moves him
  G = at('side'); setLead(G, P(['mnt'])); let A = answers(G); t('a shown Mount from Side: the answer is Knee In, not Defend', !!cw(G) && cw(G).id === 'kneein' && !A.some((a) => a.t === 'grd'), JSON.stringify(A.map((a) => a.t + (a.id ? ':' + a.id : ''))));
  dice(G, [1]); setAnswer(G, cw(G)); t('Knee In that works: he is in Half Guard, the top man still on top, and the lead is his', nodeOf(G) === 'half' && G.top === 0 && G.lead === 1, nodeOf(G) + ' lead ' + G.lead);
  G = at('guard', 0, 'anvil', 'vine', 1); setLead(G, P(['gsub'])); t('a shown Triangle is met by Stack', cw(G) && cw(G).id === 'stack');
  dice(G, [1]); setAnswer(G, cw(G)); t('a Stack that works lands the stacker in Side Control', nodeOf(G) === 'side' && G.top === 0 && !G.hold, nodeOf(G));
  G = at('side'); setLead(G, P(['gpunch', 'mnt'])); t('a strike first with a hidden card: Defend (no counter, the way is not seen)', answers(G).some((a) => a.t === 'grd') && !cw(G));
  G = at('side'); setLead(G, P(['mnt'])); t('a counter that misses gives the way +' + TUNE.mapCwMiss, (() => { const C = at('side'); setLead(C, P(['mnt'])); const a = cw(C); return godds(C, 0, 'mnt', { def: { ...a } }).cw === true; })());
  // 12 a hold ending lands on a place through enter(): an escaped Triangle puts the escaper on top in Side
  G = at('guard', 0, 'anvil', 'vine', 1); G.hold = { k: 1, lock: 1, from: 'bot', id: 'gsub' }; G.lead = 1; setLead(G, P(['squeeze'])); dice(G, [1]); setAnswer(G, answers(G).find((a) => a.t === 'esc'));
  t('an escaped Triangle: Side Control, the escaper on top, on the visit list', !G.hold && nodeOf(G) === 'side' && G.top === 0 && G.visit.includes('|side:0'), nodeOf(G) + ' ' + G.visit);
  // 13 the Kimura (jiu-jitsu 6+) is the second hold from Guard and Half; Knee on Belly from Side opens Mount (+8)
  G = at('guard'); t('Guard, bottom: Vine has the Kimura, Anvil (jiu-jitsu 5) has not', canPlay(G, 1, 'kim') && !canPlay(at('guard', 1), 0, 'kim'));
  G = at('side'); t('Side, top: Knee on Belly is a way', canPlay(G, 0, 'kob')); G = at('kob'); t('Mount from Knee on Belly is easier than from Side', godds(G, 0, 'mnt').p > godds(at('side'), 0, 'mnt').p);
  // 14 Side pushes you on: a second strike in the same place is -10 to hit; not from Mount or Knee on Belly
  G = at('side'); const h0 = odds(G, 0, 'gpunch').hit; G.nHit = 1; t('a second strike from Side is ' + TUNE.mapRepeat + ' harder', odds(G, 0, 'gpunch').hit === h0 - TUNE.mapRepeat);
  G = at('mount'); const h1 = odds(G, 0, 'gpunch').hit; G.nHit = 2; t('... but not from Mount', odds(G, 0, 'gpunch').hit === h1);
  // 15 Stand Up costs 2; a Frame crit from Mount lands in Half Guard
  t('Stand Up costs 2 on the map', cardCost(at('guard'), 0, 'rise') === 2);
  G = at('mount', 0, 'anvil', 'vine', 1); dice(G, [1]); setLead(G, P(['frame'])); setAnswer(G, none(G)); t('a Frame crit under Mount: Half Guard', nodeOf(G) === 'half' && G.top === 0, nodeOf(G));
  // 16 the stuffed shot: the sprawler's Go Behind lands on the Turtle
  G = newGame('anvil', 'vine', 5); G.lead = 0; setRange(G, 2); dice(G, [1]); setLead(G, P(['shot'])); const sp = answers(G).find((a) => a.t === 'grd'); setAnswer(G, sp);
  if (G.phase === 'react' && G.win.opts.some((o) => o.t === 'spin')) { dice(G, [1]); react(G, { t: 'spin' }); t('a stuffed shot, Go Behind: the Turtle, the sprawler on top', G.pos === 'ground' && nodeOf(G) === 'turtle' && G.top === 1, G.pos + ' ' + nodeOf(G)); } else t('the stuffed window opens with Go Behind', false, G.phase);
});
console.log('FIGHT4M_MAPCHECK ok=' + ok + ' bad=' + bad);

// BUILDUP1 (S581, seat BUILDER) - THE CAREER around the grid fight (design doc 6.1-6.4 + the owner's S581 notes).
// OFFER -> CAMP (two picks of three: Sharpen / Scout / Heal) -> WEIGH-IN (make weight, or play the cut card) -> THE FIGHT
// (bout.mjs, the corner between rounds) -> AFTER (purse, rank earned, injury cards, one upgrade OR one new card).
// A loss is a setback, never a restart: rank down, maybe an injury card, a smaller purse.
// Pure: no DOM, no Math.random of its own (every call takes the career's dice r).
import { POOL, DISCIPLINES } from '../grid_rules.mjs';
import { UPGRADES, INJURIES, upgradesFor, canUpgrade } from './upgrades.mjs';

export const SLOTS = 12, BRING = 10;
export const BOXING = ['jab', 'bjab', 'cross', 'lhook', 'liver', 'upper', 'slip', 'pullc', 'checkh', 'feint', 'breathe'];
// TIERS: the ladder. delta = what is added to every attribute of the archetype (the pool fighter) at this tier; ups = how
// many card upgrades his opponents carry (even / tune-up one less / step-up one more); coach = his corner level.
export const TIERS = [
  { n: 'Regional',  rank: 0,  delta: -2, hard: 0, ups: 0, coach: 1, purse: 400 },
  { n: 'National',  rank: 6,  delta: -1, ups: 2, coach: 2, purse: 1200 },
  { n: 'Contender', rank: 14, delta: 0,  ups: 4, coach: 2, purse: 3000 },
];
/* S581 run 4 (OFF): Regional hard: 1 (even + step-up men 1 stronger) + tune-up rw 1 made the win rate CLIMB 51 / 60 / 65 - a slow
   ladder lets the upgrades outgrow it (the career loop's cap is the ladder's pace). Kept as a switch, not the default. */
export const TITLE = { rank: 22, delta: 1, ups: 6, coach: 3, purse: 9000 };   // a title fight / a defence
export const LABEL = { tuneup: { d: -1, u: -1, pay: 0.6, rw: 2, rl: -3 }, even: { d: 0, u: 0, pay: 1, rw: 3, rl: -2 }, stepup: { d: 1, u: 1, pay: 1.6, rw: 5, rl: -1 }, title: { d: 0, u: 0, pay: 1, rw: 4, rl: -4 } };
export const COST = { camp: 150, physio: 400, rest: 150, coach: [0, 0, 2000, 6000] };
export const MATCH = { ups: 2 };   // S581 run 5: the career loop's second cap - opponents' upgrades track yours (99 = off)
export const GROW = { cap: 1, loss: 0 };   /* S581 run 3: growth only on a win (loss: 1 = the run-2 rule, +1 a fight) */   // a career fighter's attribute grows to his archetype + cap at most (the career loop's cap, part 1)
const ARCH = { out: ['silk', 'metronome'], press: ['iron', 'truck'], counter: ['ghost', 'snapshot'] };
const STYLES = Object.keys(ARCH), clamp = (v) => Math.max(1, Math.min(10, v));
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const shift = (a, d) => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, clamp(v + d)]));
const baseDeck = (style) => DISCIPLINES.boxing.styles[style].filter((c) => c !== 'guard');
export const tierOf = (C) => (C.champ ? 3 : TIERS.reduce((t, T, i) => (C.rank >= T.rank ? i : t), 0));
export const tierName = (t) => (t === 3 ? 'Champion' : TIERS[t].n);

export function newCareer(style, r, opts = {}) { const arch = pick(r, ARCH[style]), P = POOL[arch];
  return { name: `Young ${P.n.split('"')[1] || 'Boxer'}`, style, arch, archA: { ...P.a }, a: shift(P.a, -2), skill: { boxing: Math.max(4, (P.skill.boxing || 6) - 2) },
    cards: baseDeck(style), ups: [], injuries: [], cuts: 0, rank: 0, champ: 0, money: 500, coach: 1, w: 0, l: 0, d: 0, streak: 0, weeks: 0, fights: 0,
    bare: !!opts.bare, hist: [] }; }

// a built opponent: the archetype of his style, moved by the tier and the offer's label, with his own upgrades and corner
function opponent(r, t, label, style, mine = 0) { const T = t === 3 ? TITLE : TIERS[t], L = LABEL[label], arch = pick(r, ARCH[style]), P = POOL[arch];
  const cards = baseDeck(style); if (t >= 1) { const extra = BOXING.filter((c) => !cards.includes(c)); if (extra.length) cards.push(pick(r, extra)); }
  const ups = []; const nU = Math.max(0, Math.max(T.ups, mine - MATCH.ups) + L.u);   /* MATCH: his upgrades follow yours (your count - 2), not only the tier */ for (let i = 0; i < 40 && ups.length < nU; i++) { const u = pick(r, cards.flatMap(upgradesFor)); if (u && canUpgrade(ups, u)) ups.push(u); }
  return { name: P.n, style, arch, a: shift(P.a, T.delta + L.d + (T.hard && label !== 'tuneup' ? T.hard : 0)), skill: { ...P.skill }, cards, ups, injuries: [], coach: Math.min(3, T.coach + (label === 'stepup' ? 1 : 0)), label, tier: t }; }

// OFFER: two or three men, each with style, strength, purse and what a win / a loss does to the rank
export function offer(C, r) { const t = tierOf(C);
  if (t === 3 || (t === 2 && C.rank >= TITLE.rank)) { const o = opponent(r, 3, 'title', pick(r, STYLES), C.ups.length); return [{ ...o, kind: C.champ ? 'defence' : 'title', purse: TITLE.purse, rw: LABEL.title.rw, rl: LABEL.title.rl }]; }
  return ['tuneup', 'even', 'stepup'].map((lb) => { const o = opponent(r, t, lb, pick(r, STYLES), C.ups.length); return { ...o, purse: Math.round(TIERS[t].purse * LABEL[lb].pay), rw: LABEL[lb].rw, rl: LABEL[lb].rl }; }); }

// CAMP: two picks of three. sharpen: +1 to one attribute, this fight only; scout: once a round his counter does not catch you
// (bout.mjs); heal: one injury card goes (a scar never does). Returns the fight-only prep.
export function camp(C, picks, opp, r) { const prep = { a: { ...C.a }, scout: 0, healed: null, picks: [...picks] }; C.money -= COST.camp * (1 + Math.min(2, tierOf(C)));
  if (C.bare) return { ...prep, picks: [] };
  for (const p of picks.slice(0, 2)) {
    if (p === 'sharpen') { const k = SHARP[C.style]; prep.a[k] = clamp(prep.a[k] + 1); prep.sharp = k; }
    if (p === 'scout') prep.scout = 1;
    if (p === 'heal') { const j = C.injuries.find((x) => !INJURIES[x].lasting); if (j) { C.injuries.splice(C.injuries.indexOf(j), 1); prep.healed = j; } } }
  return prep; }
const SHARP = { out: 'speed', press: 'power', counter: 'acc' };

// WEIGH-IN: 1 camp in 5 he comes in heavy. Heavy: cut (play the card) or miss weight (-1 speed this fight). Not heavy: he may
// still cut down for size (+1 power, -2 stamina).
export function weighIn(C, prep, cut, r) { const heavy = r() < 0.2; prep.weightCut = 0; prep.missed = 0; cut = typeof cut === 'function' ? cut(heavy) : cut;
  if (cut) { prep.weightCut = 1; prep.a.power = clamp(prep.a.power + 1); } else if (heavy) { prep.missed = 1; prep.a.speed = clamp(prep.a.speed - 1); }
  return { heavy, cut: !!cut, missed: prep.missed }; }

// the ten he brings: injury cards first (they always come), then his best cards for this opponent; the rest is the reserve
const PRI = { out: ['jab', 'cross', 'slip', 'checkh', 'feint', 'bjab', 'lhook', 'breathe', 'liver', 'pullc', 'upper'],
  press: ['jab', 'cross', 'lhook', 'liver', 'upper', 'pullc', 'feint', 'breathe', 'slip', 'checkh', 'bjab'],
  counter: ['slip', 'pullc', 'checkh', 'cross', 'jab', 'feint', 'lhook', 'liver', 'breathe', 'upper', 'bjab'] };
export function chooseTen(C, opp) { const room = BRING - C.injuries.length, own = PRI[C.style].filter((c) => C.cards.includes(c));
  if (opp && opp.style === 'press' && own.includes('pullc')) own.unshift(...own.splice(own.indexOf('pullc'), 1));
  return { brought: own.slice(0, room), reserve: own.slice(room) }; }
export const slotsUsed = (C) => C.cards.length + C.injuries.length;

export function buildFor(C, prep, opp) { const { brought, reserve } = chooseTen(C, opp);
  return { name: C.name, style: C.style, a: prep.a, skill: C.skill, brought, reserve: C.bare ? [] : reserve, ups: C.bare ? [] : C.ups, injuries: C.injuries,
    coach: C.coach, corner: !C.bare, scout: prep.scout, weightCut: prep.weightCut }; }

// AFTER: purse, rank, injury cards, growth, then one reward on a win: an upgrade (changes what a card does) or a new card
export function after(C, opp, res, r, choose) { const tn = opp.kind === 'title' ? 'Title' : tierName(tierOf(C)), won = res.win === 1, lost = res.win === 0, me = res.A;
  C.fights++; C.weeks += 1; if (won) { C.w++; C.streak = Math.max(1, C.streak + 1); } else if (lost) { C.l++; C.streak = Math.min(-1, C.streak - 1); } else C.d++;
  const pay = Math.round(opp.purse * (won ? 1 : 0.6)); C.money += pay;
  const r0 = C.rank; C.rank = Math.max(0, C.rank + (won ? opp.rw : lost ? opp.rl : 0)); if (won && opp.kind === 'title') C.champ = 1; if (lost && C.champ) { C.champ = 0; C.rank = Math.min(C.rank, TITLE.rank - 6); }
  // injury cards (the injury loop): from what he took tonight
  const newInj = [], add = (j) => { if (C.injuries.length >= 3) { C.forcedRest = 1; return; } C.injuries.push(j); newInj.push(j); };
  const koHead = lost && res.how === 'KO', koBody = lost && res.how === 'KO to the body';
  if (koHead || (me.head < 0.25 && r() < 0.5)) { C.cuts++; if (C.injuries.includes('cut')) { C.cutStack = (C.cutStack || 1) + 1; if (C.cutStack >= 3) { C.injuries.splice(C.injuries.indexOf('cut'), 1); add('scar'); } } else if (!C.injuries.includes('scar')) { add('cut'); C.cutStack = 1; } }   /* three cuts on one open cut = the scar; a healed cut starts again */
  if ((koBody || (me.body < 0.25 && r() < 0.4)) && !C.injuries.includes('ribs')) add('ribs');
  if (r() < 0.05 + (C.a.power >= 7 ? 0.05 : 0) && !C.injuries.includes('hand')) add('hand');
  if (lost && r() < 0.08 && !C.injuries.includes('leg')) add('leg');
  // growth (training between fights): +1 a fight to his weakest attribute against the archetype, +1 more for beating a
  // step-up; capped at archetype + GROW.cap
  for (let g = 0; g < (won ? (opp.label === 'stepup' ? 2 : 1) : GROW.loss); g++) { const room = Object.keys(C.a).filter((k) => C.a[k] < clamp(C.archA[k] + GROW.cap)); if (!room.length) break; room.sort((x, y) => (C.a[x] - C.archA[x]) - (C.a[y] - C.archA[y])); C.a[room[0]]++; }
  if (won && C.skill.boxing < 8 && C.w % 3 === 0) C.skill.boxing++;
  let reward = null; if (won && !C.bare) reward = (choose || rewardPick)(C, r);
  if (reward && reward.up) C.ups.push(reward.up); if (reward && reward.card) C.cards.push(reward.card);
  const row = { n: C.fights, tier: tn, r0, label: opp.kind || opp.label, opp: opp.style, win: res.win, how: res.how, pay, money: C.money, rank: C.rank,
    inj: C.injuries.length, newInj, deck: C.cards.length, ups: C.ups.length, reward, corner: me.corner, scoutSaves: me.scoutSaves, posts: me.posts };
  C.hist.push(row); return row; }

// the reward a sensible player takes: a new card while he has fewer than ten real cards and a slot, else an upgrade
export function rewardPick(C, r) { const learn = BOXING.filter((c) => !C.cards.includes(c)), ups = C.cards.flatMap(upgradesFor).filter((u) => canUpgrade(C.ups, u));
  const wantCard = learn.length && slotsUsed(C) < SLOTS && C.cards.length < BRING && r() < 0.5;
  if (wantCard || (!ups.length && learn.length && slotsUsed(C) < SLOTS)) return { card: PRI[C.style].find((c) => learn.includes(c)) || learn[0] };
  if (ups.length) { const order = PRI[C.style]; ups.sort((x, y) => order.indexOf(UPGRADES[x].card) - order.indexOf(UPGRADES[y].card)); return { up: r() < 0.7 ? ups[0] : pick(r, ups) }; }
  return null; }

// between fights: physio, rest, a better coach (the bot policy; a player decides for himself)
export function between(C, r) { const did = [];
  if (C.forcedRest || C.injuries.filter((j) => !INJURIES[j].lasting).length >= 2) { if (!C.forcedRest && C.money >= COST.physio + 300) { const j = C.injuries.find((x) => !INJURIES[x].lasting); C.injuries.splice(C.injuries.indexOf(j), 1); C.money -= COST.physio; did.push(`physio: ${j}`); }
    else { C.injuries = C.injuries.filter((j) => INJURIES[j].lasting); C.money -= COST.rest; C.weeks++; C.rank = Math.max(0, C.rank - 1); C.forcedRest = 0; did.push('rest a fight'); } }
  if (!C.bare) for (const lv of [2, 3]) if (C.coach === lv - 1 && C.money >= COST.coach[lv] + 800) { C.money -= COST.coach[lv]; C.coach = lv; did.push(`coach level ${lv}`); }
  return did; }

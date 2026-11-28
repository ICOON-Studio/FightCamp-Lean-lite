// LIMB SCRIPT MODE (S576, a greybox of the owner's idea). His words: "fight starts player selects the part of the body he
// wants to use, then options (cards) of what is available to do with that limb ... plan goes to the strip then it resolves
// as a card battle", "Any time you have 2 actions you can roll the play and opponent will also plays his 2 actions".
// Settled with him in chat (S576): ONE action = legs + one hand in the same moment (step in with the jab); body MOMENTUM
// builds up (forward lean adds, up to 3; backward drains it and opens feints); feet = PRESET SPOTS only; a clash is settled
// by SPEED as today (no freeze); COMMIT (his idea) when momentum is forward = the start of a combo; a POWER switch (his idea:
// hard = +1 damage and it COSTS 1 more stamina; ours: also -1 speed, a loaded punch is easier to see).
// An action: { feet: 'stay'|'in'|'out', lean: 'fwd'|'none'|'back', hand: <card id in hand or always-there> | null }.
// A roll: each man plans 2 actions blind (+ power hard/normal for the roll, + commit if his momentum is 1+), then both
// moments play with the v6.9 rules (engine.mjs play): each action becomes ONE engine card composed from its parts.
// CALL (ours, measured on the bots - limb_sim.mjs): the numbers of momentum, commit and power below.
import { play, why, CARDS, RANGES, TUNE, PROFILES } from './engine.mjs';
import { POOL, STYLES, profileOf } from './fighters_v4.mjs';

export const ROLL = 2, MOM_MAX = 3;
export const FEET = ['stay', 'in', 'out'], LEANS = ['none', 'fwd', 'back'];
const styleOf = (S, k) => (PROFILES[S.f[k].prof] || {}).style;
const ALWAYS = ['stance', 'hold', 'feel', 'walk', 'checkk'];
/* S576 MOVE LIST (owner: 'why i do not have that punch ?' and 'why i have 4 defence cards that do the samething'; his idea
   says 'select the part of the body ... then options (cards) of what is available to do with that limb'): in this mode the
   hands offer the fighter's WHOLE move list (his style's cards, no draw - stamina is the limit), and the defence is two cards:
   GUARD (hands up, blocks one punch) and BREATHE (+3 stamina if not hit). Gone here: High Guard, Stance Guard, Hold Ground,
   Deep Breath, Elbows Down (one guard), Circle Out and Walk Him Down (the legs move you). A card that stepped in by itself
   (Step-In Jab, Overhand, Double Jab Feint, Cut the Cage) now lands where it used to land; step in with your legs. */
export const LIMB_DEF = {
  lguard:  { id: 'LIMB-G', n: 'Guard', type: 'D', spd: 6, st: 0, legal: ['long', 'mid', 'close'], covers: 'any', rec: 1, block: 3, t: 'BLOCK 3: hands up, takes 3 off one punch, head or body - the rest gets through (a 5 lands 2) and costs you 1 stamina; +1 stamina back. A feint beats it. Costs 1 at Long.' },
  lbreath: { id: 'LIMB-B', n: 'Breathe', type: 'D', spd: 6, st: 0, legal: ['long', 'mid', 'close'], covers: 'none', rec: 3, recUnhit: 1, t: 'Hands down, breathe: +3 stamina if he does not hit you. Blocks nothing. A feint beats it.' },
};
const DROP = ['guard', 'stance', 'hold', 'breath', 'elbows', 'circle3', 'walk', 'cover', 'tieup'];
export const moveList = (S, k) => { const st = styleOf(S, k), deck = STYLES[st] ? Object.keys(STYLES[st].deck()) : []; return [...new Set([...deck.filter((id) => CARDS[id] && !DROP.includes(id)), 'feel', 'lguard', 'lbreath', ...(TUNE.kicks && styleOf(S, 1 - k) === 'kick' && st !== 'kick' && CARDS.checkk ? ['checkk'] : [])])]; };
export const always = (S, k) => TUNE.limbMoves ? moveList(S, k) : ALWAYS.filter((id) => CARDS[id] && (id !== 'walk' || (TUNE.pressStep && styleOf(S, k) === 'press')) && (id !== 'checkk' || (TUNE.kicks && styleOf(S, 1 - k) === 'kick' && styleOf(S, k) !== 'kick')) && (id !== 'feel' || TUNE.longJab) && (id !== 'hold' || TUNE.holdCard));
export function useLimb() { TUNE.limb = 1; TUNE.discard = 0;
  /* S576 balance (owner: 'see if we can add anything new to fix balance issues or consider removing things that break it'),
     s576/limb2.txt. REMOVED in this mode: v6.9's Pressure crutches - Walk Him Down and its rules, a beaten step-in still
     closing, heavy-through-light, the +2 stamina engine, the body drain: here every man has feet, and they gave Pressure
     the range on top (Iron 55, Body Shop 59 -> 51-55). ADDED: the counter-puncher punishes a man coming in (his counter +3
     on a man stepping in or leaning forward) and counters at Close too. CHANGED: Truck power 9 -> 8, speed 4 -> 5 (power
     9 + hard + momentum stacked on one punch: 60-67%). Bots: every fighter 42-56%. */
  Object.assign(TUNE, { pressStep: 0, pressWalk: 0, heavyGap: 0, pressEngine: 0, bodyDrain: 0, walkCut: 0, walkFeint: 0, walkCheck: 0, limbCtrIn: 3, limbCtrClose: 1, stickMove: 0, limbMeet: 1, limbBotStick: 0.35, limbFizzNone: 1, limbNoPost: 1, limbPressClose: 0, limbOutCage: 1, limbTell: 1, limbBoth: 1, limbCtrClose: 0, limbCtrIn: 2, deadSwap: 0, limbFeintNoPush: 1, guardN: 3, styleFix: 1 });   /* styleFix (S578, PCCRIT1 critic A): the out-fighter's +1 at Long, the Pressure hook bonus and the step-out discount now fire for pool fighters; bots 45-54% on 3 seeds (wt_tmp/S578/style_s*.txt) */   /* S577 guardN 3 (owner: 'should we add damage negation number on guard ?' -> 'yes'): the Guard takes 3 off the punch, the rest gets through; bots 45-54% */   /* limbFeintNoPush (S577 page play): a winning feint takes the Lead and the tell, no push to the ropes; bots 44-56% */   /* S577 after r31L (Ziva + Dola, the same bug): limbBoth - every action is thrown, the legs always move, and the hand lands only where it reaches after BOTH men's steps (fizzles 8% -> 3%); that put the counter-punchers at 55-63% on the bots, so their Close reach (limbCtrClose) goes and the bonus on a man coming in is +2; Pressure (rated 8 by both seats in r30L/r31L) loses the Close speed (limbPressClose 0). Bots 45-58% (s577/limb_r31fixes.txt) */   /* S577 r30L: limbOutCage - a step back costs 1 room to the ropes (not when he steps back too), a step in wins 1 back, at 0 you cannot step out (Ziva + Dola); limbTell - tells carry to the next roll (Ziva, Claude r29L). Bots 45-55% */   /* limbPressClose 1 (S577): bots 45-54% (2 = 44-55%) - for the seats to judge */   /* S577 r28L (Ziva): limbFizzNone - a card that cannot be thrown is NOTHING, not a Hold Ground a feint can break; limbNoPost - a punch or counter never moves you (the Check Hook pivot spent his ring space at Long); bots 45-54% */   /* S577 (cup r27L, Dola + Ziva: one step-in punch landed, cut, staggered and stepped back out for free; a Mid counter sealed at Long did nothing): stick and move OFF here (the legs step you out - the next action), limbMeet ON, the bots hit and run; bots 47-53% (s577/limb_meet.txt) */
  if (CARDS.pull3 && CARDS.pull3.st === 3) CARDS.pull3 = { ...CARDS.pull3, st: 4 };   /* S577 (Ziva page play: 'Pull Counter Cross is the strongest card on either side, every roll'): 4 stamina here; bots 44-54% */
  POOL.truck.a = { ...POOL.truck.a, power: 8, speed: 5 }; PROFILES.truck = profileOf('truck');
  if (TUNE.limbMoves ?? 1) { TUNE.limbMoves = 1; Object.assign(CARDS, LIMB_DEF); for (const [id, c] of Object.entries(CARDS)) if (c && c.pre > 0 && ['A', 'F'].includes(c.type) && !c.limb) CARDS[id] = { ...c, ...(id === 'jab' ? { n: 'Jab' } : {}), pre: 0, legal: [...new Set(c.legal.map((r) => nextR(r, c.pre)))], t: c.t.replace(/^Long -> Mid\. /, 'Mid (step in with your legs to throw it from Long). ') }; } }
export function newLimb(S) { return { S, mom: [0, 0], plan: [null, null], stats: { commits: 0, combos: 0, hard: 0, acts: 0, fizz: 0, momSum: 0 } }; }

const nextR = (r, d) => RANGES[Math.max(0, Math.min(2, RANGES.indexOf(r) + d))];
// one action -> one engine card. m = my momentum, hm = his momentum (a counter on a man coming forward hurts more)
function compose(G, k, a, slot, extra) { const S = G.S, m = G.mom[k], hm = G.mom[1 - k], base = a.hand ? CARDS[a.hand] : null, hard = G.plan[k].power === 'hard';
  const c = base ? { ...base } : { n: 'no hand', type: 'D', spd: 6, st: 0, legal: RANGES.slice(), covers: 'none', rec: 0 };
  const name = [a.feet === 'in' ? 'Step In' : a.feet === 'out' ? 'Step Out' : '', base ? base.n : ''].filter(Boolean).join(' + ') || 'Stand';
  if (a.feet === 'in' && !c.pre) { c.pre = 1; if (c.type === 'A') { c.spd -= (TUNE.limbStepSpd ?? 0); c.st = (c.st || 0) + (TUNE.limbStepSt ?? 0); } c.legal = RANGES.filter((r) => r !== 'close' && (base ? base.legal.includes(nextR(r, 1)) : true)); }
  if (TUNE.limbNoPost && base && base.post && base.type !== 'D') delete c.post;   /* limbNoPost (S577, r28L: Ziva's Check Left Hook pivoted out at Long twice, spent his ring space and could not be thrown at the fence): in this mode a punch or counter does not move you - the legs do */
  if (TUNE.limbBoth && a.feet === 'in' && TUNE.status && S.f[k].stagAt === S.n + 1) { a.feet = 'stay'; (G.fizzed = G.fizzed || []).push({ k, t: 'staggered - legs gone: no step in (the punch is still thrown)' }); }   /* S577 (Claude page play: a stagger threw the whole action away) */
  if (TUNE.limbOutCage && a.feet === 'out' && S.f[k].cage <= 0) { a.feet = 'stay'; (G.fizzed = G.fizzed || []).push({ k, t: 'back on the ropes: cannot step out' }); }   /* limbOutCage (S577, r30L Ziva + Dola: the ring space never changed) */
  if (a.feet === 'out' && !c.post && !c.pre) { if (TUNE.limbOutPre ?? 1) { c.pre = -1; c.legal = base ? RANGES.filter((r) => r !== 'long') : ['mid', 'close']; } else { c.post = -1; if (!base) c.legal = ['mid', 'close']; } }   /* limbOutPre (S576 probe: a step back AFTER the punches let Pressure pick every range, 60-73%): both men's steps happen together, before the punches - in and out cancel */
  if (base && (a.feet !== 'stay') && base.type !== 'D') c.hitAt = base.pre ? null : base.legal.slice();
  if (c.type === 'A') { if (hard) { c.dmg = (c.dmg || 0) + 1; c.st = (c.st || 0) + 1; c.spd -= (TUNE.limbHardSpd ?? 1); G.stats.hard++; } if (m >= (TUNE.limbMom ?? 2)) c.dmg = (c.dmg || 0) + 1; if (extra) { c.spd += 1; c.dmg = (c.dmg || 0) + 1; } }
  if (TUNE.limbRepeat && c.type === 'A' && base && (base.dmg || 0) >= 4 && S.f[k].limbLast === a.hand) { c.st = (c.st || 0) + 1; if (TUNE.limbRepeat >= 2) c.dmg = Math.max(0, (c.dmg || 0) - 1); }   /* limbRepeat (S577, Dola r30L: 'Ziva threw the exact same card three times in a row with zero penalty'): the same heavy punch again costs 1 more stamina (2 = and 1 less damage) */
  if (TUNE.limbCtrClose && c.type === 'C' && base && base.answers === 'mid' && styleOf(S, k) === 'counter') { c.legal = ['mid', 'close']; c.answers = 'any'; if (c.hitAt) c.hitAt = ['mid', 'close']; }   /* S577 r30L (Dola's Ghost stepped in with two counters, the steps met at Close, both whiffed): his Close reach also when he steps in */   /* limbCtrClose: a counter-puncher's slips and pull counters work at Close too */
  if (TUNE.limbCtrIn && c.type === 'C' && styleOf(S, k) === 'counter') { const ha = G.plan[1 - k].acts[slot]; if (ha && (ha.feet === 'in' || ha.lean === 'fwd')) c.dmg = (c.dmg || 0) + TUNE.limbCtrIn; }   /* limbCtrIn: the counter-puncher punishes a man coming in */
  /* limbBoth (S577, r31L Ziva + Dola, the same bug: 'his Shoulder Twitch Feint died on not playable at mid though its text covers Mid' - a man stepping in while
     the other stepped out stayed at Mid, but legality was checked on his own step only): a card is legal where BOTH men's steps put them; a counter
     that answers a man stepping in (Check Left Hook) also meets him at Close (Ziva: 'named answers fire at Close') */
  if (TUNE.limbBoth && base && base.type !== 'D' && !base.pre && !base.post) { const stp = (x) => (x && x.feet === 'in' ? 1 : x && x.feet === 'out' ? -1 : 0), ha = G.plan[1 - k].acts[slot], tot = stp(a) + stp(ha);
    let reach = a.feet === 'stay' ? c.legal.slice() : (c.hitAt || base.legal).slice(); if (TUNE.limbBoth !== 2 && c.type === 'C' && base.answers === 'advancing' && stp(ha) === 1 && !reach.includes('close')) reach.push('close');
    c.legal = RANGES.slice(); c.hitAt = reach; void tot; }   /* the step always happens; the hand lands only where it reaches after both steps (else 'out of range') */
  /* limbMeet (S577, cup r27L Ziva: 'my Pull Counter Cross was sealed at Long, his step-in Jab landed at Mid and it did nothing'): both men's
     steps happen before the punches, so a card thrown standing still is checked where he arrives - a Mid counter sealed at Long meets a
     man stepping in to Mid. */
  if (TUNE.limbMeet && !TUNE.limbBoth && base && a.feet === 'stay' && base.type !== 'D' && !base.pre && !base.post) { const ha = G.plan[1 - k].acts[slot], his = ha ? (ha.feet === 'in' ? 1 : ha.feet === 'out' ? -1 : 0) : 0;
    if (his) { const reach = c.legal.slice(); c.legal = RANGES.filter((r) => reach.includes(nextR(r, his)) || reach.includes(r)); c.hitAt = reach; } }   /* after limbCtrClose (S577 bug: it overwrote the reach; Claude's r29L slip at Long met no one) */
  if (TUNE.limbPressClose && c.type === 'A' && styleOf(S, k) === 'press') { const ha = G.plan[1 - k].acts[slot], st = (x) => (x && x.feet === 'in' ? 1 : x && x.feet === 'out' ? -1 : 0); if (nextR(S.range, st(a) + st(ha)) === 'close') { c.spd += TUNE.limbPressClose; c.pressIn = 1; } }   /* limbPressClose (S577, r27L + r28L: Pressure 2-5 from every seat, the out-fighter won every speed race): inside, the pressure fighter's punches are faster */
  if (c.type === 'C' && hm >= (TUNE.limbCtrAt ?? 2)) c.dmg = (c.dmg || 0) + (TUNE.limbCtr ?? 1);   // a counter on a man coming forward hurts more (the brake on momentum)
  if (a.lean === 'back' && c.type === 'F') c.spd += 1;   // backward momentum opens the feint
  if (a.lean === 'back' && c.type === 'D') c.rec = (c.rec || 0) + 1;
  const id = `lb${k}${slot}`; CARDS[id] = { ...c, n: name + (hard && c.type === 'A' ? ' (hard)' : '') + (extra ? ' (combo)' : ''), virtual: 1, limb: 1, base: a.hand || null }; return id; }
export function legalAct(S, k, a) { if (!FEET.includes(a.feet) || !LEANS.includes(a.lean)) return 'feet stay|in|out, lean none|fwd|back';
  if (a.hand && !CARDS[a.hand]) return `no such card ${a.hand}`; if (a.hand && !S.f[k].hand.includes(a.hand) && !always(S, k).includes(a.hand)) return `${a.hand} is not in your hand`; return ''; }
export function setPlan(G, k, acts, power = 'normal', commit = false) { if (acts.length !== ROLL) return `plan ${ROLL} actions`;
  for (const a of acts) { const e = legalAct(G.S, k, a); if (e) return e; }
  const hc = acts.filter((a) => a.hand && !always(G.S, k).includes(a.hand)).map((a) => a.hand); for (const h of new Set(hc)) if (hc.filter((x) => x === h).length > G.S.f[k].hand.filter((x) => x === h).length) return `you hold only ${G.S.f[k].hand.filter((x) => x === h).length} ${h}`;
  if (commit && G.mom[k] < 1) return 'commit needs forward momentum (1+)'; if (commit && acts.some((a) => a.hand && CARDS[a.hand].type === 'D')) return 'a committed roll has no guard in it';
  G.plan[k] = { acts, power, commit: !!commit }; return ''; }
const landed = (S, k) => (S.log[S.log.length - 1] || { lines: [] }).lines.some((e) => e.k === k && /lands \d+ to the/.test(e.t));
// play the roll: both moments. Returns the events of each moment.
export function roll(G, onMoment) { const S = G.S, out = [], go = [true, true]; const tellers = new Set();   /* limbTell (S577, Claude r29L: a tell won inside a roll could never be used - both actions were sealed): a TELL or a Read Tendencies that wins carries to the NEXT roll - he seals first and you see the colour of his first action */
  for (let i = 0; i < ROLL && !S.over; i++) { const round0 = S.round, fz = [0, 0];
    const ids = [0, 1].map((k) => { const a = G.plan[k].acts[i]; if (!go[k] && a.hand) a.hand = null;   // a committed combo whose first punch did not land: the rest fizzles
      const extra = i > 0 && G.plan[k].commit && go[k] && a.hand && CARDS[a.hand].type === 'A';
      const id = compose(G, k, a, i, extra); if (extra) G.stats.combos++; G.stats.acts++;
      if (why(S, k, id)) { G.stats.fizz++; fz[k] = 1; (G.fizzed = G.fizzed || []).push({ k, t: `${CARDS[id].n} cannot be thrown: ${why(S, k, id)} - nothing happens` }); return !TUNE.limbFizzNone && !why(S, k, 'hold') ? 'hold' : 'none'; }   /* limbFizzNone (S577, r28L log: a fizzled action became 'Hold Ground', a card gone from this mode) */
      if (!TUNE.limbMoves && a.hand && S.f[k].hand.includes(a.hand)) { S.f[k].hand.splice(S.f[k].hand.indexOf(a.hand), 1); S.f[k].disc.push(a.hand); }
      return id; });
    const cage0 = S.f.map((f) => f.cage);
    { const ev = play(S, ids.map((card) => ({ card }))); if (TUNE.limbFeintNoPush && Array.isArray(ev)) for (let j = ev.length - 1; j >= 0; j--) if (/pushed toward the (fence|cage)/.test(ev[j].t) && ev[j].k >= 0 && CARDS[ids[1 - ev[j].k]] && CARDS[ids[1 - ev[j].k]].type === 'F') { S.f[ev[j].k].cage = cage0[ev[j].k]; ev.splice(j, 1); }   /* limbFeintNoPush (S577, Claude + Ziva page play: a 0-stamina feint won the Lead, a push to the ropes and a tell): in this mode the legs move a man to the ropes, a feint takes the Lead and the tell only */ if (G.fizzed && Array.isArray(ev)) ev.unshift(...G.fizzed); G.fizzed = null; if (Array.isArray(ev)) for (let j = ev.length - 1; j >= 0; j--) { const e = ev[j]; if (/a fresh hand/.test(e.t)) ev.splice(j, 1); else e.t = e.t.replace(/^reads him: .*$/, 'reads him').replace(/: he shows one card of his hand at the start of every round/, '').replace(/^(.*) blocked - the Lead is stripped$/, '$1 blocks - the Lead is stripped'); if (TUNE.limbTell && /^TELL for .*: next exchange/.test(e.t)) ev.splice(j, 1); else if (/^range: (\w+) -> $/.test(e.t)) ev.splice(j, 1); }   /* S577 (Claude page play, Ziva r31L): no hand in this mode - no 'fresh hand', no 'sees his cards', no cut card */ out.push(ev); if (TUNE.limbTell) for (const x of [0, 1]) if (S.f[x].tellAt === S.n + 1 || (Array.isArray(ev) && ev.some((e) => e.k === x && /^reads him/.test(e.t)))) tellers.add(x); }   /* S577 (Ziva r27L: 'nothing warns you that a sealed card is out of range'): say it */
    for (const k of [0, 1]) { const a = G.plan[k].acts[i]; if (i === 0 && G.plan[k].commit && a.hand && CARDS[a.hand] && CARDS[a.hand].type === 'A' && !landed(S, k)) go[k] = false;
      if (TUNE.limbOutCage && !S.over) { const hb = G.plan[1 - k].acts[i]; if (a.feet === 'out' && !fz[k] && !(hb && hb.feet === 'out' && !fz[1 - k])) S.f[k].cage = Math.max(0, S.f[k].cage - 1); else if (a.feet === 'in' && !fz[k]) S.f[k].cage = Math.min(3, S.f[k].cage + 1); }   /* a step back toward the ropes costs 1 room (not when he steps back too); a step in wins 1 back */
      S.f[k].limbLast = a.hand;
      G.mom[k] = Math.max(0, Math.min(MOM_MAX, G.mom[k] + (a.lean === 'fwd' ? 1 : a.lean === 'back' ? -1 : 0) + (a.feet === 'out' && !fz[k] ? -1 : 0)))   /* S578 (PCCRIT1 critic A): a step that did not happen (the action fizzled) costs no room and no momentum */; G.stats.momSum += G.mom[k]; }
    if (S.round !== round0) { G.mom = [0, 0]; if (TUNE.limbBoth) for (const f of S.f) f.stagAt = 0; }   /* S577: the corner clears a stagger at the bell (it carried into the next round) */ if (onMoment) onMoment(i); }
  if (TUNE.limbTell && !S.over) for (const x of tellers) { S.f[x].tellAt = S.n + 1; if (out.length) out[out.length - 1].push({ k: x, t: 'TELL for the next roll: he seals first and you see the colour of his first action' }); }
  for (const k of [0, 1]) if (G.plan[k].commit) G.stats.commits++;
  G.plan = [null, null]; return out; }

// ---- the bots (limb_sim.mjs) ----
const HOME = { out: 'long', kick: 'long', counter: 'mid', press: 'close' }, MIX = { A: 0.45, D: 0.2, C: 0.2, F: 0.15 };
export function planBot(G, k, r) { const S = G.S, F = S.f[k], home = HOME[styleOf(S, k)] || 'mid', left = TUNE.limbMoves ? [] : [...F.hand], al = always(S, k), acts = []; let rg = S.range;
  for (let i = 0; i < ROLL; i++) { const hi = RANGES.indexOf(home), ri = RANGES.indexOf(rg), feet = ri < hi && r() < 0.5 ? 'in' : ri > hi && r() < 0.5 ? 'out' : (ri === 0 && hi === 0 && r() < (TUNE.limbBotStick ?? 0)) ? 'in' : 'stay'   /* limbBotStick (S577): an out-fighter at Long steps in to hit and run, as Dola did in r27L - the bots never did */, at = feet === 'in' ? nextR(rg, 1) : rg;
    let want = 'A'; { let x = r(); for (const [ty, p] of Object.entries(MIX)) { x -= p; if (x <= 0) { want = ty; break; } } }
    if (!TUNE.limbRandom) { const his = S.log.slice(-3).map((e) => e.plays[1 - k]).filter((id) => CARDS[id]).map((id) => CARDS[id].type); if (his.length && r() < 0.65) { const cnt = {}; his.forEach((t) => (cnt[t] = (cnt[t] || 0) + 1)); const likely = Object.keys(cnt).sort((x, y) => cnt[y] - cnt[x])[0]; want = { A: 'C', F: 'A', C: 'F', D: 'F' }[likely] || want; } if (S.f[1 - k].rocked) want = 'A'; if (F.st <= 3) want = 'D'; }   /* the reader, as pool_sim's bots: answer what he played most in his last three */
    const pool = [...new Set([...left, ...al])].filter((id) => CARDS[id] && ((!CARDS[id].pre && !CARDS[id].post && CARDS[id].legal.includes(at)) || (feet === 'stay' && (CARDS[id].pre || CARDS[id].post) && CARDS[id].legal.includes(rg)))),   /* a card that moves by itself (Step-In Jab, Circle Out, Check Hook) is played with feet stay */ opts = pool.filter((id) => CARDS[id].type === want);
    const hand = (opts.length ? opts : pool)[Math.floor(r() * (opts.length || pool.length))] || null; const j = left.indexOf(hand); if (j >= 0) left.splice(j, 1);
    const lean = hand && CARDS[hand].type === 'A' && r() < 0.6 ? 'fwd' : hand && ['F', 'D'].includes(CARDS[hand].type) && r() < 0.4 ? 'back' : 'none';
    acts.push({ feet, lean, hand }); rg = feet === 'out' ? nextR(rg, -1) : hand && CARDS[hand].pre ? nextR(rg, CARDS[hand].pre) : hand && CARDS[hand].post ? nextR(rg, CARDS[hand].post) : at; }
  const atk = acts.filter((a) => a.hand && CARDS[a.hand].type === 'A').length, commit = G.mom[k] >= 1 && atk === ROLL && r() < 0.6;
  const power = !TUNE.limbNoHard && F.st > 8 && r() < 0.35 ? 'hard' : 'normal'; const e = setPlan(G, k, acts, power, commit); if (e) setPlan(G, k, acts.map((a) => ({ ...a, hand: null })), 'normal', false); }

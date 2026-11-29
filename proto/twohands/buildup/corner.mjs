// BUILDUP1 - THE CORNER between rounds (owner S581 notes: "a Corner action between rounds (Drill: add a card / Cut Habit:
// remove a basic card / Recover)", "a better boxer = a better deck and corner"). One pick per break, for each man, on the
// live grid bout (bout.mjs calls cornerBreak when the round changes).
//   DRILL     - one card from your reserve (owned, not brought) joins your deck for the rest of the bout.
//   CUT HABIT - one basic card (Jab / Body Jab / Breathe) leaves your deck for the rest of the bout, and the habit he has
//               read is gone: the count of your counters he has seen goes back to 0 (his look-ahead guesses your hidden
//               counter from it, so your counters catch him more often).
//   RECOVER   - stamina back and the cut closed a little: +3 stamina and +2 head (coach level adds +1 to each).
// COACH LEVEL (bought in the career, opponents get one by tier): level 1 offers 2 of the 3 (drawn), level 2 all three,
// level 3 all three and a stronger Recover. A green coach cannot always give you what you want.
import { deck } from '../grid_rules.mjs';

export const CORNER = ['drill', 'cut', 'recover'];
export const BASIC = ['bjab', 'breathe', 'jab'];   // cut in this order: the least needed first

export function cornerOffer(level, r) { if (level >= 2) return CORNER.slice(); const all = CORNER.slice(); all.splice(Math.floor(r() * 3), 1); return all; }

// the pick a sensible corner makes (the bot policy; a player picks for himself)
export function cornerPick(G, side, build, offer) { const f = G.f[side], o = G.f[1 - side], dk = deck(f);
  const hurt = f.head < 0.55 * f.headMax || f.st < 0.5 * f.stMax, behind = G.score[side] < G.score[1 - side];
  const res = (build.reserve || []).filter((c) => !dk.includes(c));
  if (offer.includes('recover') && hurt) return 'recover';
  if (offer.includes('drill') && res.length && (behind || r0(G))) return 'drill';
  if (offer.includes('cut') && f.ctrSeen >= 2 && dk.some((c) => BASIC.includes(c))) return 'cut';
  if (offer.includes('drill') && res.length) return 'drill';
  return offer.includes('recover') ? 'recover' : offer[0]; }
const r0 = (G) => G.round === 2;

// which reserve card a Drill brings: the one that answers his style
const DRILL_PREF = { out: ['checkh', 'liver', 'bjab', 'upper', 'pullc', 'slip', 'cross', 'lhook', 'jab', 'feint', 'breathe'],
  press: ['pullc', 'upper', 'liver', 'lhook', 'slip', 'cross', 'checkh', 'jab', 'bjab', 'feint', 'breathe'],
  counter: ['slip', 'pullc', 'checkh', 'feint', 'cross', 'liver', 'lhook', 'jab', 'upper', 'bjab', 'breathe'] };

export function cornerApply(G, side, build, pick) { const f = G.f[side], dk = deck(f), lv = build.coach || 1;
  if (pick === 'drill') { const res = (build.reserve || []).filter((c) => !dk.includes(c)); const c = DRILL_PREF[G.f[1 - side].style].find((x) => res.includes(x)) || res[0];
    if (c) { dk.splice(dk.length - 1, 0, c); build.table[c] = build.tableAll[c]; return `Drill: ${c} joins the deck`; } return 'Drill: nothing in reserve'; }
  if (pick === 'cut') { const c = BASIC.find((x) => dk.includes(x)); if (c) dk.splice(dk.indexOf(c), 1); f.ctrSeen = 0; return `Cut Habit: ${c || 'nothing'} out, his read on you is gone`; }
  const st = 3 + (lv >= 3 ? 1 : 0), hd = 2 + (lv >= 3 ? 1 : 0); f.st = Math.min(f.stMax, f.st + st); f.head = Math.min(f.headMax, f.head + hd); return `Recover: +${st} stamina, +${hd} head`; }

export function cornerBreak(G, side, build, r) { const offer = cornerOffer(build.coach || 1, r), pick = (build.pickCorner || cornerPick)(G, side, build, offer);
  const what = cornerApply(G, side, build, pick); return { pick, offer, what }; }

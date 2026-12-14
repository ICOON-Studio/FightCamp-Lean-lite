// TEST 5 (S627): what a man is trying to do, in the fight's own numbers. Pure: the page draws it, the game will read the same.
import { top, under, getupCost, holdPct, stopPct, place, PLACES, has, attr } from './fight.mjs';
import { betterBy } from './twodecks.mjs';

export const KIND = { striker: 'Striker', grappler: 'Grappler' };
export const LINE = { striker: 'Keep the fight standing. Damage his legs, then land the Head Kick.', grappler: 'Take him down. Advance position, ground and pound, submission.' };
export const LINEHIS = { striker: 'Keep the fight standing. Damage your legs, then land the Head Kick.', grappler: 'Take you down. Advance position, ground and pound, submission.' };
// the perks in words that say what they are for in THIS fight
export const PERKSAY = { 'Chopping Wood': 'Dead Legs on him stay all fight. Each one: Head Kick -1 cost.', 'Sniper': 'Your first Push Kick each turn from long range is unblockable.',
  'Chain Wrestler': 'After a stopped takedown your next punch is unblockable. Once a turn.', 'Mat Boss': 'Top position: draw 1 extra card each turn.' };
export const PERKHIS = { 'Chopping Wood': 'Dead Legs on you stay all fight. Each one: his Head Kick -1 cost.', 'Sniper': 'His first Push Kick each turn from long range is unblockable.',
  'Chain Wrestler': 'After a stopped takedown his next punch is unblockable. Once a turn.', 'Mat Boss': 'Top position: he draws 1 extra card each turn.' };
const step2 = v => Math.floor((v - 4) / 2);
// the five numbers of a man, each with what it gives him in the rules (R = the rules of the bout)
export const NUMBERS = (a, R) => [['Power', a.power, (n => (n ? `+${n} damage on cards that cost 3+` : 'no bonus damage'))(Math.max(0, Math.floor((a.power - 4) / R.pow)))],
  ['Speed', a.speed, `${Math.min(95, R.stop + R.speedStep * step2(a.speed))}% defence card success`], ['Technique', a.tech, `${R.crit + 5 * step2(a.tech)}% critical chance`],
  ['Fight IQ', a.iq, `${R.keepHand + Math.max(0, Math.floor((a.iq - 4) / R.iq))} cards drawn each turn`], ['Conditioning', a.cond, `${R.back + step2(a.cond)} stamina recovery each turn`]];
export const NOW = { guard: 'full guard', side: 'side control', mount: 'mount', back: 'back control' };
// { title, steps: [{ t, done, pips: [n, max] | null, note }] } for man w, read off the fight as it stands
export function planOf(s, w) {
  const f = s.f[w], o = s.f[w === 'A' ? 'B' : 'A'], low = under(s, w), up = top(s, w), strike = f.kind === 'striker';
  if (low) { const n = getupCost(s, w), hold = holdPct(s, false, { kind: 'escape', by: w });
    if (strike) return { title: 'Stand up', steps: [{ t: 'Upkick or Short Elbow', note: 'Stand Up: -1 cost each', done: s.turn === w && (f.t.room || 0) > 0 }, { t: `Stand Up: ${n} stamina`, note: (f.t.ridden && s.turn === w) ? 'Leg Ride: not this turn' : `${o.breath ? `${100 - hold}% success if he defends` : 'he cannot defend'}. Ends your turn`, done: false }] };
    return { title: 'Get top position', steps: [{ t: 'Sweep or escape', note: 'your ground deck has both', done: false }, { t: `Or Stand Up: ${n} stamina`, note: `${100 - hold}% success if he defends`, done: false }] }; }
  if (up) { if (strike) return { title: 'Strike, then stand up', steps: [{ t: 'Elbow', note: 'Bleed: 1 damage each turn', done: !!o.cut }, { t: 'Stand Up', note: 'your advantage is standing. Ends your turn', done: false }] };
    const p = place(s); return { title: 'Advance and finish', steps: [{ t: 'Advance position', note: '+1 damage in side control, +2 in mount', pips: [p, 3], done: p >= 2 }, { t: 'Ground and Pound', note: `${4 + Math.min(2, p) + betterBy(s, w)} damage in this position`, done: false }, { t: 'Submission', note: 'he taps out at 6', pips: [o.lock, s.R.lock], done: o.lock >= s.R.lock }] }; }
  if (strike) { const n = Math.max(0, 5 - o.dead); return { title: 'Keep it standing', steps: [{ t: 'Damage his legs', note: 'Low Kick, Calf Kick', pips: [o.dead, 3], done: o.dead >= 3 }, { t: 'Head Kick', note: `${n} stamina now. -1 for each Dead Leg`, done: false }] }; }
  const hands = s.turn === w && !!f.t.hands, stay = holdPct(s, false, { kind: 'shot', by: w, mixed: hands });
  return { title: 'Take him down', steps: [{ t: 'Head strike first', note: `then takedowns are ${s.R.mixShot}% harder to defend`, done: hands }, { t: 'Takedown', note: `${100 - stay}% success if he defends`, done: false }] };
}

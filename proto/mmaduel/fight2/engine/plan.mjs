// TEST 5 (S627): what a man is trying to do, in the fight's own numbers. Pure: the page draws it, the game will read the same.
import { top, under, getupCost, holdPct, stopPct, place, PLACES, has, attr } from './fight.mjs';
import { betterBy } from './twodecks.mjs';

export const KIND = { striker: 'Striker', grappler: 'Grappler' };
export const LINE = { striker: 'Keep it standing. Kill his legs, then the Head Kick.', grappler: 'Get him down. Pass, pound, then the Choke.' };
// the perks in words that say what they are for in THIS fight
export const PERKSAY = { 'Chopping Wood': 'Dead Legs you give him stay all fight. Each one makes your Head Kick cost 1 less.', 'Sniper': 'From long range your first kick each turn cannot be stopped. The Teep is that kick.',
  'Chain Wrestler': 'If he stops your takedown, he cannot stop your next punch. Once a turn.', 'Mat Boss': 'On top of him you draw 1 extra card every turn.' };
export const PERKHIS = { 'Chopping Wood': 'Dead Legs he gives you stay all fight. Each one makes his Head Kick cost 1 less.', 'Sniper': 'From long range you cannot stop his first kick each turn. The Teep is that kick.',
  'Chain Wrestler': 'If you stop his takedown, you cannot stop his next punch. Once a turn.', 'Mat Boss': 'On top of you he draws 1 extra card every turn.' };
const step2 = v => Math.floor((v - 4) / 2);
// the five numbers of a man, each with what it gives him in the rules (R = the rules of the bout)
export const NUMBERS = (a, R) => [['Power', a.power, (n => (n ? `+${n} damage on cards of 3 breath or more` : 'no extra damage'))(Math.max(0, Math.floor((a.power - 4) / R.pow)))],
  ['Speed', a.speed, `defence cards work ${Math.min(95, R.stop + R.speedStep * step2(a.speed))}%`], ['Technique', a.tech, `${R.crit + 5 * step2(a.tech)}% critical hits`],
  ['Fight IQ', a.iq, `${R.keepHand + Math.max(0, Math.floor((a.iq - 4) / R.iq))} new cards a turn`], ['Conditioning', a.cond, `${R.back + step2(a.cond)} breath back a turn`]];
export const NOW = { guard: 'in his guard', side: 'in side control', mount: 'in mount', back: 'on his back' };
// { title, steps: [{ t, done, pips: [n, max] | null, note }] } for man w, read off the fight as it stands
export function planOf(s, w) {
  const f = s.f[w], o = s.f[w === 'A' ? 'B' : 'A'], low = under(s, w), up = top(s, w), strike = f.kind === 'striker';
  if (low) { const n = getupCost(s, w), hold = holdPct(s, false, { kind: 'escape', by: w });
    if (strike) return { title: 'Get back up', steps: [{ t: 'Upkick or elbow', note: 'each makes Get Up 1 cheaper', done: s.turn === w && (f.t.room || 0) > 0 }, { t: `Get Up: ${n} breath`, note: (f.t.ridden && s.turn === w) ? 'not this turn: he rides you' : `${o.breath ? `he holds you down ${hold}%` : 'he has no breath to hold you'}; it ends your turn`, done: false }] };
    return { title: 'Get on top', steps: [{ t: 'Slide out or take his back', note: 'from underneath your cards turn the fight over', done: false }, { t: `Or Get Up: ${n} breath`, note: `he holds you down ${hold}%`, done: false }] }; }
  if (up) { if (strike) return { title: 'Hit him, then stand', steps: [{ t: 'Elbows cut him', note: '1 damage every turn after', done: !!o.cut }, { t: 'Let him up', note: 'standing is your fight; it ends your turn', done: false }] };
    const p = place(s); return { title: 'Pass, pound, choke', steps: [{ t: 'Pass', note: 'every place up: hits do 1 more', pips: [p, 3], done: p >= 2 }, { t: 'Ground and Pound', note: `${4 + Math.min(2, p) + betterBy(s, w)} damage from here`, done: false }, { t: 'Choke', note: 'he taps at 6', pips: [o.lock, s.R.lock], done: o.lock >= s.R.lock }] }; }
  if (strike) { const n = Math.max(0, 5 - o.dead); return { title: 'Keep it standing', steps: [{ t: 'Kill his legs', note: 'Low Kick, Calf Kick', pips: [o.dead, 3], done: o.dead >= 3 }, { t: 'Head Kick', note: `costs ${n} now${o.dead ? `, ${o.dead} less for his legs` : ', less for every Dead Leg'}`, done: false }] }; }
  const hands = s.turn === w && !!f.t.hands, stay = holdPct(s, false, { kind: 'shot', by: w, mixed: hands });
  return { title: 'Get him down', steps: [{ t: 'Punch his head', note: 'he looks up: takedowns work better', done: hands }, { t: 'Takedown', note: `works ${100 - stay}% if he resists`, done: false }] };
}

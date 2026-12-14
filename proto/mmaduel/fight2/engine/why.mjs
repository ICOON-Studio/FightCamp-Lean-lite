// Why a card costs what it costs now, and why its damage is not the number in its words: every step of cost() and of offer() in
// fight.mjs, with the reason in plain words. The tooltip shows them (owner S618, on a Head Kick at 3 breath: "is headkick cost
// calculayted correctly ?"). check_flow.mjs holds this file to cost(): the steps must add up to the price in every state of 1,200 bouts.
import { cost, stepFirst, kindOf, attr, has, top, under, place, other, turnNo } from './fight.mjs';
import { CARDS } from './cards.mjs';
import { charged } from './deckgame.mjs';
import { betterBy } from './twodecks.mjs';

const PRICE = {
  'cross': () => 'straight after a Jab',
  'head-kick': (s, w) => { const n = s.f[other(w)].dead; return `${n} Dead Leg${n > 1 ? 's' : ''} on him`; },
  'shovel-hook': () => 'he is Winded',
  'superman-punch': () => 'after a kick that landed',
  'armbar': () => 'your Triangle was stopped, so this one is free',
  'triangle': () => 'your Armbar was stopped, so this one is free' };

// { base, now, why: [[breath more (+) or less (-), the reason], ...] }
export function costWhy(s, w, c) {
  const r = stepFirst(s, w, c); if (r) { const now = s.range; s.range = r.range; const x = costWhy(s, w, c); s.range = now; return { ...x, now: r.n, sum: x.sum + r.step, why: [...x.why, [r.step, `the step ${r.d} to ${r.range} range`]].filter(q => q[0]) }; }
  const f = s.f[w], d = CARDS[c.id], k = kindOf(s, w, c), why = [], base = c.up && d.upCost !== undefined ? d.upCost : d.cost; let n = base;
  const to = (m, t) => { if (m !== n) why.push([m - n, t]); n = m; };
  if (c.off !== undefined) to(Math.min(n, c.off < 0 ? Math.max(0, n + c.off) : c.off), 'the card that brought it to your hand');
  if (d.price) { const m = d.price(s, w, n, c); to(m, under(s, w) && !['armbar', 'triangle'].includes(c.id) ? 'from underneath it is a short elbow' : PRICE[c.id] ? PRICE[c.id](s, w) : 'its own rule'); }
  const first = () => { if (f.t.cards === 0 && attr(f, 'speed') >= 10) to(n - 1, 'Speed 10, your first card of the turn'); };
  if (d.type === 'Answer' && w !== s.turn) { if (f.bait) to(0, 'Draw Him In makes it free'); else if (f.powers.philly && f.shellAt !== turnNo(s)) to(0, 'Philly Shell: the first one in his turn is free'); }
  if (d.type === 'Junk') return { base, now: cost(s, w, c), why, sum: n };
  if (d.type !== 'Attack') { if (w === s.turn) first(); return { base, now: cost(s, w, c), why, sum: Math.max(0, n) }; }
  if (k === 'shot') {
    to(n - (f.t.shotOff || 0), 'set up this turn');
    if (s.fence && s.fence.by === w) to(n - 1, 'he is on the fence');
    to(n + Math.min(f.dead, s.R.deadShot), 'your Dead Leg');
  }
  if (k === 'kick' && f.powers.south && !f.t.south) to(n - 1, 'Southpaw: the first kick of your turn');
  if (k === 'kick' && f.t.kickFree) to(0, 'Switch Stance makes this kick free');
  if ((k === 'knee' || k === 'elbow') && s.clinch === w && f.thai) to(n - 1, 'Thai Clinch');
  if (k === 'punch' && f.t.free) to(0, 'a clean Slip makes this punch free');
  if (k === 'punch' && has(f, 'Every Third Punch') && f.t.landed % 3 === 2) to(n - 1, 'Every Third Punch');
  if (k === 'hold' && s.ground && s.ground.place === 'back' && top(s, w)) to(n - 1, 'you have his back');
  if ((k === 'hold' || k === 'clinch') && f.t.gripOff) to(n - 1, 'Grip Fight');
  if (k === 'pass' && s.f[other(w)].powers.closed && top(s, w)) to(n + 1, 'his Closed Guard');
  if ((k === 'shot' || k === 'sweep') && f.t.freeRoll) to(0, 'your Kimura was stopped, so this one is free');
  if (charged(s, w, c)) to(n - 1, 'you loaded it last turn');
  to(n + (f.t.dear || 0), 'his last body shot or push');
  if (has(f, 'Two Worlds') && d.art !== f.art && d.art !== 'any' && !f.t.second) to(n - 1, 'Two Worlds');
  first();
  return { base, now: cost(s, w, c), why, sum: Math.max(0, n) };
}

const zoneOf = (s, w, c) => { const a = CARDS[c.id].attack(s, w, c); return a && a.zone; };
// what is added to (or taken off) the damage in the card's words: [[points, the reason], ...]
export function dmgWhy(s, w, c) {
  const f = s.f[w], d = CARDS[c.id], k = kindOf(s, w, c), o = other(w), why = [];
  if (d.type !== 'Attack') return why;
  if (charged(s, w, c)) why.push([2, 'loaded']);
  if (f.t.grit) why.push([f.t.grit, 'Fired up']);
  if (k === 'punch') { if (f.t.lift && zoneOf(s, w, c) === 'head') why.push([f.t.lift, 'Body Jab']); if (f.t.side) why.push([f.t.side, 'Pivot Out']); if (f.powers.invest && zoneOf(s, w, c) === 'body') why.push([1, 'Body Investment']); }
  if (k === 'kick') { if (f.t.skip) why.push([f.t.skip, 'Skip Step']); if (f.powers.base && !s.ground && zoneOf(s, w, c) === 'legs') why.push([1, 'Break the Base']); }
  if (f.t.post && top(s, w) && ['punch', 'elbow', 'knee', 'kick'].includes(k)) why.push([f.t.post, 'Posture Up']);
  if (f.t.level && k === 'punch') why.push([2, 'Level Change']);
  const pow = d.cost >= 3 ? Math.max(0, Math.floor((attr(f, 'power') - 4) / s.R.pow)) : 0;
  if (pow) why.push([pow, `your Power ${attr(f, 'power')}`]);
  if (top(s, w)) { const n = Math.min(2, place(s)); if (n) why.push([n, { side: 'side control', mount: 'mount', back: 'his back' }[s.ground.place] || 'your place on top']); if (f.powers.hips) why.push([1, 'Heavy Hips']); }
  if (betterBy(s, w) && ['punch', 'elbow', 'knee', 'kick'].includes(k)) why.push([betterBy(s, w), s.ground ? 'you are the better man on the ground' : 'you are the better man standing']);
  if (under(s, o) && s.f[o].powers.rubber) why.push([-1, 'his Rubber Guard']);
  return why;
}

// what ending the turn means for his breath, in a few words: the button says it, and the last turn of a round is another matter (S623,
// league 3: "29 damage with no turn of mine between"; "a man on 0 breath watches his turn go by"). The man who ends a round starts the
// next one, so he goes twice with only the bell between.
export const bellBreath = (s, w) => { const f = s.f[w]; return Math.min(f.max, Math.max(f.breath, s.R.start) + (attr(f, 'cond') >= 10 ? 2 : 0)); };
export function endSays(s, w) {
  const b = s.f[w].breath, T = s.R.turns * 2, last = s.round >= s.R.rounds, twice = s.R.swapFirst && !last;
  if (s.n >= T) return last ? 'the last bell: the judges decide' : `the bell: ${bellBreath(s, w)} breath${twice ? ', then you go again' : ''}`;
  const keep = b ? `keep ${b} breath to defend with` : '0 breath: nothing to defend with';
  return s.n === T - 1 && twice ? `${keep}, he goes TWICE` : keep;
}

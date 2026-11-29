// PUNCH PREVIEW (S581, owner: "to be able to compare how a punch changes depending on position could you add a tooltip to
// show that after i select a punch and move the mouse on different positions ... (similar to strategy games) or also maybe
// you could do that for every stat that changes with angles and distance"). Pure: what each of your punches would do if you
// stood on tile (x, y) now - the same sums as act() in grid_rules.mjs, with every change named. His hidden counter is
// unknown, so it is never counted (said once in the tooltip).
import { CARDS, TUNE, FAST, dist, deck, apOf, stepCost, pow, spd, ropesCount, RANGE } from './grid_rules.mjs';

// one punch from tile p: { card, ok, why, dmg, through, lines[] }
export function punchFrom(G, k, card, p) {
  const f = G.f[k], o = G.f[1 - k], c = CARDS[card], here = p.x === f.x && p.y === f.y, d0 = dist(f, o), d = dist(p, o);
  const stepAp = here ? 0 : stepCost(G, k, p.x, p.y), mom = here ? f.mom : Math.max(0, Math.min(3, f.mom + (d < d0 ? 1 : d > d0 ? -1 : 0)));
  const out = { card, ok: true, why: '', dmg: 0, through: 0, lines: [] };
  if (!c.reach.includes(d)) return { ...out, ok: false, why: `out of reach (he would be at ${RANGE(d)})` };
  if (f.cool[card]) return { ...out, ok: false, why: 'cooling down' };
  if (apOf(f, card) + stepAp > f.ap) return { ...out, ok: false, why: `not enough action points after the step (${f.ap - stepAp} left)` };
  let dmg = c.dmg; out.lines.push(`${c.dmg} base`);
  if (card === 'jab' && d === 3 && f.a.reach < 8) { dmg -= 1; out.lines.push('-1 at Long (reach under 8)'); }
  const bonus = [[card === 'cross' && f.last === 'jab', '+1 right after your Jab'], [mom >= 2, `+1 momentum ${mom}`], [c.ap >= 2 && pow(f) >= 8, '+1 power 8+'],
    [ropesCount(o), '+1 he is on the ropes']].find(([on]) => on);
  if (bonus) { dmg += 1; out.lines.push(bonus[1] + ' (one bonus at most)'); }
  if (!here && d < d0 && d >= 2 && d <= 3 && TUNE.speedStepJab && spd(o) - spd(f) >= FAST && !f.jabbed) out.lines.push('stepping in: his quicker jab meets you first (1 to your head)');
  const skip = f.angle ? 99 : c.round ? 1 : 0, g = Math.max(0, o.guard - skip), blocked = Math.min(g, dmg);
  if (o.guard) out.lines.push(f.angle ? 'from the angle: his guard does not count' : c.round && o.guard ? `his guard ${o.guard}: 1 does not count (round the gloves), blocks ${blocked}` : `his guard blocks ${blocked}`);
  out.dmg = dmg; out.through = dmg - blocked;
  if (!here && mom !== f.mom) out.lines.push(`(the step makes your momentum ${mom})`);
  return out;
}

// every punch of yours from tile p, as tooltip text
export function tileText(G, k, p) {
  const f = G.f[k], rows = deck(f).filter((c) => CARDS[c].type === 'A').map((c) => punchFrom(G, k, c, p));
  const can = rows.filter((r) => r.ok), cannot = rows.filter((r) => !r.ok);
  const L = can.map((r) => `${CARDS[r.card].n}: ${r.through} gets through${r.through !== r.dmg ? ` (of ${r.dmg})` : ''} - ${r.lines.join(', ')}`);
  if (cannot.length) L.push(`Not from here: ${cannot.map((r) => `${CARDS[r.card].n} (${r.why})`).join('; ')}`);
  return L.join('\n') + (can.length ? '\n(a counter he may have set is not counted - you cannot see it)' : '');
}

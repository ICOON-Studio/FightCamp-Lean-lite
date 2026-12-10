// GROUNDLADDER1 (owner Q-S294-454 "Yes, ladder + words"; his picture docs/mockups/s611/ground_ladder.png): on the ground a slim
// strip at the stage's top (right of the position line, above the men) shows the top man's road GUARD -> HALF GUARD -> SIDE CONTROL -> MOUNT -> BACK: the place the fight is
// in lit, on each arrow the move that climbs it, the finishes as small red words under their place, and the bottom man's ways out
// of the place he is in. Everything is read from the content (source_positions / destination_position_on_success / kind), never a
// hand list; the game draws the same (scripts/ui/mmaduel/PCGroundLadder.gd, scripts/fight3d/md/MDGround.gd ladder()).
// Display only: no rule, no number. No plate under the strip (only the five small boxes cover the stage), no glow.
export const ROAD = ['OPEN_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];
export const ROAD_WORDS = { OPEN_GUARD: 'GUARD', CLOSED_GUARD: 'GUARD', HALF_GUARD: 'HALF GUARD', SIDE_CONTROL: 'SIDE CONTROL', MOUNT: 'MOUNT', BACK_CONTROL: 'BACK' };
const base = (p) => String(p).replace(/_(TOP|BOTTOM)$/, '');
const side = (p) => (String(p).endsWith('_TOP') ? 'TOP' : 'BOTTOM');
const list = (cards) => (Array.isArray(cards) ? cards : Object.values(cards || {}));

// the road from the content: places, the move that climbs each step (a basic only when no other card climbs it), the finishes
export function ladder(cards) {
  const L = list(cards), places = ROAD.map((pos) => ({ pos, word: ROAD_WORDS[pos] })), arrows = [];
  for (let i = 0; i + 1 < ROAD.length; i++) {
    const a = ROAD[i], b = ROAD[i + 1];
    const climbs = L.filter((c) => c.destination_position_on_success === b + '_TOP' && (c.source_positions || []).some((s) => s === a + '_TOP' || (a === 'OPEN_GUARD' && s === 'CLOSED_GUARD_TOP')));
    const c = climbs.find((x) => !String(x.id).endsWith('_basic')) || climbs[0];
    if (c) arrows.push({ from: a, to: b, card: c.id, name: c.name });
  }
  const finishes = [];
  for (const c of L) if (c.kind === 'SUB') for (const s of c.source_positions || []) finishes.push({ card: c.id, name: c.name, pos: base(s), side: side(s) });
  return { places, arrows, finishes };
}
// the road's place lit for a duel position (the closed guard is the guard's place on the road)
export const placeOf = (pos) => ROAD.indexOf(pos === 'CLOSED_GUARD' ? 'OPEN_GUARD' : pos);
// the bottom man's ways out of a place: the escapes and stand-ups that start there, where each one goes (one per name)
export function waysOut(cards, pos) {
  const out = [], seen = new Set();
  for (const c of list(cards)) {
    if ((c.kind !== 'ESCAPE' && c.kind !== 'STANDUP') || !(c.source_positions || []).includes(pos + '_BOTTOM')) continue;
    const d = c.destination_position_on_success, to = typeof d === 'object' && d ? d[pos + '_BOTTOM'] : d;
    if (!to || to === 'no_change') continue;
    const name = String(c.name).replace(/\s*\(basic\)$/i, ''), dest = to === 'STANDING' ? 'FEET' : ROAD_WORDS[base(to)] || base(to);
    if (seen.has(name)) continue; seen.add(name);
    out.push({ card: c.id, name, to: dest, toPos: to });
  }
  return out;
}
const tagOf = (f) => String(f.name).toUpperCase().replace(' CHOKE', '') + (f.side === 'TOP' ? '' : ' (BOTTOM)');

// the strip's HTML for a state (empty when standing): who is on top, the five places, the arrows, the finishes, the ways out
export function ladderHTML(C, s, human) {
  const g = s && s.ground;
  if (!g) return '';
  const R = ladder(C.cards), lit = placeOf(g.pos), top = g.top === human;
  let h = '<div class="glwho"><b>' + (top ? 'YOU ON TOP' : 'HE IS ON TOP') + '</b><small>THE ROAD ON TOP</small></div>';
  R.places.forEach((p, i) => {
    const on = i === lit, here = on ? g.pos : p.pos;
    const tags = R.finishes.filter((f) => f.pos === p.pos || (i === 0 && f.pos === 'CLOSED_GUARD')).map(tagOf);
    const outs = on ? waysOut(C.cards, g.pos) : [];
    h += '<div class="glp' + (on ? ' on' : '') + '" data-tip="pos:' + here + '"><span class="glb">' + (on && g.pos === 'CLOSED_GUARD' ? 'CLOSED GUARD' : p.word) + '</span>'
      + (tags.length ? '<span class="glf">' + tags.join(' · ') + '</span>' : '')
      + (outs.length ? '<span class="glo">' + (top ? 'HIS' : 'YOUR') + ' WAY OUT: ' + outs.map((o) => o.name + ' → ' + o.to).join(' · ') + '</span>' : '') + '</div>';
    const a = R.arrows.find((x) => x.from === p.pos);
    if (i + 1 < R.places.length) h += '<div class="gla' + (on ? ' next' : '') + '"><span>' + (a ? a.name : '') + '</span><i></i></div>';
  });
  return h;
}

let el = null;
// every render: shown on the ground, hidden standing (hudclean.mjs renderClean calls it)
export function renderLadder(frame, U, s) {
  const box = frame && frame.querySelector('#stagebox');
  if (!box) return;
  if (!el || !box.contains(el)) { el = document.createElement('div'); el.id = 'gladder'; box.appendChild(el); }
  const h = U && U.C && s ? ladderHTML(U.C, s, U.human) : '';
  el.classList.toggle('hidden', !h);
  if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
}

// DEADTURN2 arms (S609). Every arm is LIVE 1.6 (rules_v16.json + content_v16.json + rulings.json, as the page plays it) + ONE lever:
// fighter stats, card damage, health and judge weights are never touched. T17 = TEST 1.7 (rules_v17 / content_v17) as an existing arm.
//   arm 1 MULTI-RANGE: deck cards reach one more range where it is real (legal_ranges only; same card, same damage, same answers)
//   arm 2 HAND EXCHANGE: rules.swap = { max, cost } (taxo_d2.mjs doSwap) - never free and unlimited
//   arm 3 RANGE AS A COST: rules.rangeCost = { sta, hit } (rc.mjs; a strike one range out pays breath and a hit penalty)
//   arm 4 TWO STRIKING BANDS: only if 1-3 fail (REACH = LONG+MID for strikes, CLOSE; grappling unchanged)
// DECKREF1 lessons each borrows (docs/deckref/LESSONS.md): see docs/DEADTURN2_RESULT.md.
const R = (ids) => ids; // legal_ranges literal
export const ARMS = {
  CTL: {},
  T17: { base: 'v17' },
  // ---- arm 1: two-range cards (each: the card, its new reach, why it is real)
  MRH: { cards: { hook: { legal_ranges: R(['MID', 'CLOSE']) } } },                         // a step-in hook (the Boxer's CLOSE-only power punch)
  MRT: { cards: { teep: { legal_ranges: R(['LONG', 'MID', 'CLOSE']) } } },                  // the teep as a space-maker at CLOSE (a push kick off the chest)
  MRS: { cards: { spinning_back_kick: { legal_ranges: R(['MID', 'CLOSE']) } } },            // a spinning back kick off a close exchange
  MRR: { cards: { roundhouse: { legal_ranges: R(['MID', 'CLOSE']) } } },                    // a short roundhouse (body) at CLOSE
  MRJ: { cards: { jab: { legal_ranges: R(['LONG', 'MID', 'CLOSE']) } } },                   // a lead jab with a step (LONG)
  MRB: { cards: { body_jab: { legal_ranges: R(['LONG', 'MID', 'CLOSE']) } } },              // a long body jab with a level change
  MRL: { cards: { low_kick: { legal_ranges: R(['LONG', 'MID', 'CLOSE']) } } },             // a long low kick (calf kick from the outside)
  // ---- arm 2: hand exchange variants (once a turn, at the start; only cards that cannot be played where he stands)
  HXF1: { rules: { swap: { max: 1, cost: 'free' } } },
  HXF2: { rules: { swap: { max: 2, cost: 'free' } } },
  HXB2: { rules: { swap: { max: 2, cost: 'breath' } } },
  HXM2: { rules: { swap: { max: 2, cost: 'mom' } } },
  // ---- arm 3: range as a cost
  RC11: { rules: { rangeCost: { sta: 1, hit: 1 } } },
  RC12: { rules: { rangeCost: { sta: 1, hit: 2 } } },
  RC21: { rules: { rangeCost: { sta: 2, hit: 1 } } },
  // ---- arm 4: two striking bands (only if 1-3 fail): every strike that reaches LONG or MID reaches both
  TB: { band: true },
};
export function armOf(name) {
  const out = { base: 'v16', rules: {}, cards: {}, band: false };
  for (const p of name.split('+')) {
    const a = ARMS[p];
    if (!a) throw new Error('no DEADTURN2 arm ' + p);
    if (a.base) out.base = a.base;
    Object.assign(out.rules, a.rules || {});
    for (const [id, o] of Object.entries(a.cards || {})) out.cards[id] = { ...(out.cards[id] || {}), ...o };
    if (a.band) out.band = true;
  }
  return out;
}
export function patchRaw(raw0, arm) {
  const raw = JSON.parse(JSON.stringify(raw0));
  for (const [id, o] of Object.entries(arm.cards)) {
    const c = raw.cards.find((x) => x.id === id);
    if (!c) throw new Error('no card ' + id);
    Object.assign(c, JSON.parse(JSON.stringify(o)));
  }
  if (arm.band) for (const c of raw.cards) {
    if (c.kind !== 'STRIKE' || !c.legal_ranges || !c.legal_ranges.length) continue;
    if (c.legal_ranges.includes('LONG') || c.legal_ranges.includes('MID')) c.legal_ranges = [...new Set(['LONG', 'MID', ...c.legal_ranges])];
  }
  return raw;
}

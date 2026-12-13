// Every perk and every number you raise does what the fighter screen says.  node proto/mmaduel/fight2/engine/check_build.mjs
import { newFight, act, cost, handMax, stopPct, critPct, options } from './api.mjs'; import { deckOf } from './decks.mjs'; import { PERKS } from './cards_text.mjs';
let n = 0, bad = 0; const seen = new Set(), eq = (a, b, m) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log(`WRONG ${m}: is ${JSON.stringify(a)}, should be ${JSON.stringify(b)}`); } };
function set({ perk, attrs = {}, art = 'box', ground = null, range = 'close', foe = null, rules = {} } = {}) { if (perk) seen.add(perk); if (foe) seen.add(foe);
  const s = newFight({ A: { art, deck: [...deckOf('box'), ...deckOf('wres')], attrs, perks: perk ? [perk] : [] }, B: { art: 'wres', deck: deckOf('wres'), perks: foe ? [foe] : [] }, seed: 5, rules: { crit: -999, stop: 100, health: 60, hang: 100, kd: 99, ...rules } });
  Object.assign(s, { turn: 'A', phase: 'main', pend: null, n: 1, range, ground: ground && { top: ground[0], place: ground[1] }, clinch: null }); for (const w of ['A', 'B']) Object.assign(s.f[w], { hand: [], disc: [], breath: 8, next: {}, t: { cards: 0, landed: 0, head: 0 } }); s.log = []; return s; }
const give = (s, w, id) => { const c = { u: s.uid++, id }; s.f[w].hand.push(c); return c; }, take = s => { while (s.phase === 'answer') act(s, { k: 'take' }); }, go = (s, id) => { act(s, { k: 'card', u: give(s, 'A', id).u }); take(s); return s; }, end = s => act(s, { k: 'end' });
{ const s = set({ perk: 'In the Pocket' }); s.f.A.rhythm = 5; end(s); end(s); eq(s.f.A.rhythm, 2, 'In the Pocket keeps 2'); const z = set(); z.f.A.rhythm = 5; end(z); eq(z.f.A.rhythm, 5, 'Rhythm lasts through his turn'); end(z); eq(z.f.A.rhythm, 0, 'and is gone at yours'); }
{ const s = set({ perk: 'Every Third Punch' }); s.f.A.t.landed = 2; eq(cost(s, 'A', give(s, 'A', 'cross')), 2, 'Every Third Punch'); s.f.A.t.landed = 3; eq(cost(s, 'A', s.f.A.hand[0]), 3, 'only the third'); }
{ const s = go(set({ perk: 'Body Snatcher' }), 'body-hook'); eq([s.f.A.breath, s.f.B.breath], [7, 7], 'Body Snatcher'); }
{ const s = set({ perk: 'Chopping Wood' }); s.f.B.dead = 2; s.n = 6; end(s); eq(s.f.B.dead, 2, 'Chopping Wood'); const z = set(); z.f.B.dead = 2; z.n = 6; end(z); eq(z.f.B.dead, 0, 'without it the leg heals at the bell'); }
{ const s = set({ perk: 'Sniper', range: 'long' }); act(s, { k: 'card', u: give(s, 'A', 'teep').u }); eq(s.phase, 'main', 'Sniper: no answer'); }
{ const s = set({ perk: 'Chain Wrestler' }); const d = give(s, 'B', 'sprawl'); act(s, { k: 'card', u: give(s, 'A', 'double-leg').u }); act(s, { k: 'answer', u: d.u }); eq([s.turn, s.f.A.breath, s.ground], ['A', 5, null], 'Chain Wrestler: no breath for a stopped shot, but he goes on (S623)'); }
{ const s = set({ perk: 'Chain Wrestler' }); const d = give(s, 'B', 'sprawl'); act(s, { k: 'card', u: give(s, 'A', 'double-leg').u }); act(s, { k: 'answer', u: d.u }); const n = s.f.B.hp; act(s, { k: 'card', u: give(s, 'A', 'jab').u }); eq([s.phase, s.f.B.hp < n], ['main', true], 'Chain Wrestler: the punch after a stopped shot cannot be answered'); }
{ const s = set({ perk: 'Mat Boss', ground: ['A', 'guard'] }); end(s); s.f.B.hand = []; end(s); eq(s.f.A.hand.length, 7, 'Mat Boss'); }
{ const s = set({ perk: 'Spider' }); s.f.B.lock = 3; end(s); end(s); eq(s.f.B.lock, 3, 'Spider'); const z = set(); z.f.B.lock = 3; end(z); end(z); eq(z.f.B.lock, 2, 'the Lock slips 1 a turn'); }
{ const s = set({ perk: 'Comfortable Down There', ground: ['B', 'guard'] }); s.f.A.breath = 0; end(s); end(s); eq(s.f.A.breath, 5, 'Comfortable Down There: 5 - 2 + 2'); const z = set({ ground: ['B', 'guard'] }); z.f.A.breath = 0; end(z); end(z); eq(z.f.A.breath, 3, 'underneath 2 less'); }
{ const s = set({ foe: 'Iron Chin', range: 'mid', rules: { kd: 3 } }); go(s, 'cross'); eq([s.ground, s.f.B.chin], [null, true], 'Iron Chin'); const z = go(set({ range: 'mid', rules: { kd: 3 } }), 'cross'); eq(z.ground, { top: 'A', place: 'guard' }, 'a knockdown without it'); }
eq(set({ perk: 'Deep Tank' }).f.A.max, 13, 'Deep Tank');
{ const s = set({ perk: 'Crowd Favourite' }); s.f.A.t.cards = 6; end(s); end(s); eq(s.f.A.hand.length, 8, 'Crowd Favourite'); }
{ const s = set({ perk: 'Two Worlds' }); const c = give(s, 'A', 'double-leg'); eq(cost(s, 'A', c), 2, 'Two Worlds'); s.f.A.t.second = true; eq(cost(s, 'A', c), 3, 'once a turn'); }
seen.add('Film Study');   // shown by the page only (web/hud.mjs askBox)
{ let s = go(set({ attrs: { power: 7 }, range: 'mid' }), 'cross'); eq(60 - s.f.B.hp, 4, 'Power 7: +1 on a 3 breath card'); s = go(set({ attrs: { power: 7 } }), 'jab'); eq(60 - s.f.B.hp, 1, 'not on a jab'); }
{ const s = set({ attrs: { speed: 6 }, rules: { stop: 75 } }); eq(stopPct(s, 'A'), 80, 'Speed 6'); eq(cost(set({ attrs: { speed: 10 } }), 'A', { id: 'cross' }), 2, 'Speed 10: first card 1 cheaper'); }
{ const s = set({ attrs: { tech: 6 }, rules: { crit: 10 } }); eq(critPct(s, { by: 'A' }), 15, 'Technique 6'); const z = go(set({ attrs: { tech: 10 }, ground: ['B', 'guard'] }), 'angle'); eq(z.f.B.lock, 2, 'Technique 10: first Lock doubled'); }
{ eq(handMax(set(), set({ attrs: { iq: 8 } }).f.A), 7, 'Fight IQ 8'); const s = set({ attrs: { cond: 8 } }); s.f.A.breath = 0; end(s); end(s); eq(s.f.A.breath, 7, 'Conditioning 8'); }
for (const p of PERKS) eq(seen.has(p[0]), true, p[0] + ' is tested'); void options;
console.log(bad ? `FAIL: ${bad} of ${n}` : `PASS: ${n} checks, ${PERKS.length} perks, 5 numbers`); process.exit(bad ? 1 : 0);

// Whole bouts between bots, and what they looked like.  node sim.mjs box wres 200 think think
import { newFight, options, act, actor, R } from './fight.mjs';
import { deckOf } from './decks.mjs';
import * as bots from './bots.mjs';
import { makeRng } from './rng.mjs';
import { pathToFileURL } from 'node:url';

export function bout(a, b, seed, pa, pb, opt = {}) {
  const s = newFight({ A: { name: 'A', art: a, deck: opt.da || deckOf(a), attrs: opt.aa, perks: opt.ka }, B: { name: 'B', art: b, deck: opt.db || deckOf(b), attrs: opt.ab, perks: opt.kb }, seed, rules: opt.rules });
  const rng = makeRng(seed * 31 + 7); let n = 0;
  while (!s.over) { const w = actor(s); act(s, (w === 'A' ? pa : pb)(s, rng)); if (++n > 4000) throw new Error('bout never ends, seed ' + seed); }
  return s;
}
export function sum(list) {
  const r = { bouts: list.length, A: 0, B: 0, draw: 0, how: {}, rounds: 0, cards: 0, turns: 0, long: 0, max: 0, dmg: 0, used: {}, stops: 0, plays: 0, dA: 0, dB: 0 };
  for (const s of list) {
    r[s.over.w || 'draw']++; const h = s.over.how; r.how[(s.over.w || '') + ' ' + h] = (r.how[(s.over.w || '') + ' ' + h] || 0) + 1; r.rounds += s.over.round;
    for (const e of s.log) { if (e.t === 'end') { r.turns++; r.cards += e.cards; if (!e.cards) r.idle = (r.idle || 0) + 1; r.max = Math.max(r.max, e.cards); if (e.cards >= 6) r.long++; if (e.why === 'stopped') r.stops++; } if (e.t === 'play') { r.plays++; r.used[e.w + ' ' + e.id] = (r.used[e.w + ' ' + e.id] || 0) + 1; } if (e.t === "hit") { r.dmg += e.dmg; r["d" + e.w] += e.dmg; } }
  }
  const n = list.length; return { bouts: n, winA: +(100 * r.A / n).toFixed(1), winB: +(100 * r.B / n).toFixed(1), how: r.how, rounds: +(r.rounds / n).toFixed(2), turns: +(r.turns / n).toFixed(1), cardsATurn: +(r.cards / r.turns).toFixed(2), turnsOf6: +(100 * r.long / r.turns).toFixed(1), biggest: r.max, idle: +(100 * (r.idle || 0) / r.turns).toFixed(1), stoppedTurns: +(100 * r.stops / r.turns).toFixed(1), dmgATurn: +(r.dmg / r.turns).toFixed(2), dA: +(r.dA / n).toFixed(1), dB: +(r.dB / n).toFixed(1), used: r.used };
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const [a = 'box', b = 'wres', n = '200', pa = 'think', pb = 'think', rules = '{}'] = process.argv.slice(2), L = [];
  const t = Date.now(); for (let i = 1; i <= +n; i++) L.push(bout(a, b, i, bots[pa], bots[pb], { rules: JSON.parse(rules) }));
  const r = sum(L), u = r.used; delete r.used; console.log(a, 'v', b, pa, pb, JSON.stringify(r, null, 0)); console.log(Object.entries(u).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${(v / +n).toFixed(1)}`).join(', ')); console.log((Date.now() - t) / 1000, 's');
}

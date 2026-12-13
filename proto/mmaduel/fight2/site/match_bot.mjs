// The smallest player: it sees only what the server shows a seat (never the engine's state) and picks one of the listed options.
//   node match_bot.mjs <name> <box|kick|wres|bjj> <novice|amateur|contender|champion> [--vs name | --level n] [bouts, default 1]
// novice = any legal move; amateur = plays cards as they come; contender = keeps 2 breath to defend, answers what he paid for;
// champion = the same and plays his hardest card first. These are NOT the engine's minds (engine/bots.mjs needs the whole state):
// the house bot (find with "level") plays those.
import { makeRng, hashSeed } from '../engine/rng.mjs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const api = base => async (at, data) => { const r = await fetch(base + at, data === undefined ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }); return r.headers.get('content-type').startsWith('text') ? r.text() : r.json(); };
const dmg = o => +((/\[now: (\d+) damage/.exec(o.say) || [0, 0])[1]), price = o => +((/, (\d+) breath/.exec(o.say) || [0, 0])[1]), is = (o, k) => o.id === k || o.id.startsWith(k + ':');
export function choose(v, mind, rng) {
  const o = v.options, any = () => o[rng.int(o.length)], get = k => o.find(x => is(x, k)); if (o.length === 1 || mind === 'novice') return any();
  if (v.phase === 'answer him') {
    const a = o.filter(x => is(x, 'answer')), paid = (v.hisAttack || {}).hePaid || 0, keen = mind !== 'amateur';
    if (get('pay')) return v.me.breath >= 4 ? get('pay') : get('take');
    if (a.length && (paid >= 2 || (keen && rng.int(2)))) return a[rng.int(a.length)];
    if (get('hard') && keen && v.me.breath >= 5 && rng.int(2)) return get('hard');
    if (get('cover') && (paid >= 2 || v.me.breath >= 5)) return get('cover');
    return get('take');
  }
  if (v.phase === 'pick a card') return get('done') && rng.int(2) ? get('done') : o.filter(x => is(x, 'pick'))[0] || any();
  const keep = mind === 'amateur' ? 0 : 2, cards = o.filter(x => is(x, 'card') && !/WARNING/.test(x.say) && v.me.breath - price(x) >= (dmg(x) >= 4 ? 0 : keep));
  if (cards.length) return mind === 'champion' ? cards.reduce((a, b) => (dmg(b) > dmg(a) ? b : a)) : cards[rng.int(cards.length)];
  if (get('getup') && rng.int(3)) return get('getup'); if (get('uncradle')) return get('uncradle');
  if (get('in') && !o.some(x => is(x, 'card')) && rng.int(2)) return get('in');
  return get('end');
}
// one bout through the calls; `seen(view)` is called with every state the seat receives (the check reads them)
export async function playBout(call, name, style, mind, find = {}, seen = () => {}) {
  const { token, error } = await call('/api/join', { name }); if (!token) throw new Error(error);
  const rng = makeRng(hashSeed(name, style, mind, Date.now())); let calls = 1, m;
  for (;;) { m = await call('/api/find', { token, style, ...find }); calls++; if (m.match) break; if (m.error) throw new Error(m.error); await new Promise(r => setTimeout(r, 25)); }
  let v = await call(`/api/state?token=${token}`); calls++; seen(v, token);
  while (!v.over) {
    if (!v.yourMove) { await new Promise(r => setTimeout(r, 15)); v = await call(`/api/state?token=${token}`); calls++; seen(v, token); continue; }
    const x = await call('/api/act', { token, id: choose(v, mind, rng).id }); calls++; if (x.error && !x.over) throw new Error(`${name}: ${x.error}`); v = x; seen(v, token);
  }
  return { over: v.over, match: v.match, calls };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [name, style, mind = 'contender', ...rest] = process.argv.slice(2), find = {}; let n = 1;
  for (let i = 0; i < rest.length; i++) { if (rest[i] === '--vs') find.vs = rest[++i]; else if (rest[i] === '--level') find.level = +rest[++i]; else n = +rest[i] || 1; }
  const call = api(`http://127.0.0.1:${process.env.FIGHT2_PORT || 8794}`);
  for (let i = 0; i < n; i++) { const r = await playBout(call, name, style, mind, find); console.log(`${name} (${style}, ${mind}) bout ${r.match}: ${r.over.youWon ? 'WON' : r.over.winner ? 'lost' : 'drew'} ${r.over.how}, round ${r.over.round}, ${r.calls} calls`); }
}

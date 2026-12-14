// PICKS (S626): is a card a choice? For every card: of the turns in which he could play it, in how many did he (taken %), by foe, and how often it is his first card.
// Last line: every decision asked twice with other dice - how often he takes the same card again, against what blind picks would give (near blind = the cards are equal to him, no choice at all).
// Over 85 % = it plays itself; under 15 % = it might as well not be there. The gap between foes = does the right card depend on who stands there.
//   LANES=6 node tools/fight2/picks.mjs 150 box '{"rules"}'     N bouts a foe; every bout a fresh deck: the new start + 4 cards drawn from his own 32
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { bout } from '../../proto/mmaduel/fight2/engine/sim.mjs';
import { options, blocked, def } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { deckOf } from '../../proto/mmaduel/fight2/engine/decks.mjs';
import { TEXT } from '../../proto/mmaduel/fight2/engine/cards_text.mjs';
import { makeRng } from '../../proto/mmaduel/fight2/engine/rng.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';
import { NEWBOX, NEWKICK } from './newdecks.mjs';

const BASE = { slBack: 2, chainHit: 1, mixShot: 40, holdDmg: 1, grit: 0, shell: 6, hand: 5, twoHands: 3, dealPlace: 1, autoStep: 1, reshuffle: 2, counter2: 45 };
const DEEP = +(process.env.DEEP || 14);   // how many fights he plays out in his head per card when asked again (the bot of every bench: 14)
const PLAY = +(process.env.PLAY || 14), ASK = +(process.env.ASK ?? 1);   // PLAY: how deep the measured man himself thinks (his foe stays at 14); ASK=0: do not ask again
const START = { box: NEWBOX, kick: NEWKICK };
function lcg(n) { let x = (n * 2654435761) >>> 0 || 1; return () => (x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296; }
if (!isMainThread) {
  const { art, jobs, rules } = workerData, pool = Object.keys(TEXT).filter(id => TEXT[id].art === art), start = START[art] || deckOf(art);
  for (const j of jobs) {
    const R = lcg(j.i * 31 + 7), won = []; while (won.length < 4) { const id = pool[Math.floor(R() * pool.length)]; if (!won.includes(id)) won.push(id); }
    const me = j.i % 2 ? 'B' : 'A', st = {}, at = id => (st[id] ||= { can: 0, took: 0, first: 0, only: 0 }); let turn = null, seen = new Set(), took = new Set(), n = 0; const tw = { n: 0, same: 0, blind: 0, sure: 0 }, dice = makeRng(j.i * 977 + 3);
    const spy = (s, rng) => {
      const o = (s.phase === 'answer' ? s.turn !== me : s.turn === me) ? bots.think(s, rng, { n: PLAY }) : bots.think(s, rng), ans = s.phase === 'answer', w = ans ? (s.turn === 'A' ? 'B' : 'A') : s.turn, f = s.f[w];
      if (w !== me) return o;
      const id = u => f.hand.find(c => c.u === u)?.id;
      if (ans) { if (s.pend.kind === 'feint') return o; const L = new Set(options(s).filter(x => x.k === 'answer').map(x => id(x.u))); for (const x of L) { at(x).can++; if (L.size === 1) at(x).only++; } if (o.k === 'answer') { at(id(o.u)).took++; at(id(o.u)).first++; } return o; }
      if (s.phase !== 'main') return o;
      { const key = x => (x.k === 'card' ? 'c' + id(x.u) : 'other'), can = new Set(f.hand.filter(c => def(c).type !== 'Answer' && blocked(s, w, c) === null).map(c => c.id));
        if (ASK && can.size > 1) { tw.n++; tw.blind += 1 / (can.size + 1); const ask = () => bots.think(s, dice, { n: DEEP }), a = [ask(), ask(), ask(), ask(), ask()].map(key), c = {}; if (a[1] === a[0]) tw.same++; for (const x of a) c[x] = (c[x] || 0) + 1; if (Math.max(...Object.values(c)) >= 4) tw.sure++; } }
      const k = s.round * 100 + s.n; if (k !== turn) { turn = k; seen = new Set(); took = new Set(); n = 0; }
      for (const c of f.hand) if (def(c).type !== 'Answer' && !seen.has(c.id) && blocked(s, w, c) === null) { seen.add(c.id); at(c.id).can++; }
      if (o.k === 'card') { const x = id(o.u); if (!took.has(x)) { took.add(x); at(x).took++; } if (!n++) at(x).first++; }
      return o; };
    const deck = [...start, ...won], [a, b, da, db] = me === 'A' ? [art, j.b, deck, START[j.b] || deckOf(j.b)] : [j.b, art, START[j.b] || deckOf(j.b), deck];
    const r = bout(a, b, 9000 + j.i, spy, spy, { da, db, rules }); parentPort.postMessage({ b: j.b, st, tw, win: r.over.w === me ? 1 : r.over.w ? 0 : 0.5 });
  }
} else {
  const [n = '60', art = 'box', rj = '{}'] = process.argv.slice(2), rules = { ...BASE, ...JSON.parse(rj) }, foes = ['box', 'kick', 'wres', 'bjj'].filter(x => x !== art), jobs = [], sum = {}, T = { n: 0, same: 0, blind: 0, sure: 0 }, wins = {};
  for (const b of foes) for (let i = 0; i < +n; i++) jobs.push({ b, i });
  const W = +(process.env.LANES || 4); let left = W;
  for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: { art, rules, jobs: jobs.filter((_, i) => i % W === w) } }).on('error', e => { throw e; })
    .on('message', m => { (wins[m.b] ||= []).push(m.win); for (const q in T) T[q] += m.tw[q]; for (const [id, v] of Object.entries(m.st)) for (const g of ['all', m.b]) { const t = ((sum[id] ||= {})[g] ||= { can: 0, took: 0, first: 0, only: 0 }); for (const q in v) t[q] += v[q]; } })
    .on('exit', () => { if (--left) return; const pc = t => (t && t.can >= 20 ? Math.round(100 * t.took / t.can) : null);
      const L = Object.entries(sum).map(([id, v]) => ({ id, type: TEXT[id].type, can: v.all.can, p: pc(v.all), f: Math.round(100 * v.all.first / v.all.can), by: foes.map(b => pc(v[b])) })).filter(x => x.p !== null).sort((a, b) => b.p - a.p);
      console.log(`${art}: ${n} bouts a foe, new start + 4 random cards, think v think, rules ${JSON.stringify(rules)}`);
      for (const x of L) { const z = x.by.filter(q => q !== null); console.log(x.id.padEnd(24), String(x.type).padEnd(7), `taken ${String(x.p).padStart(3)}%  first ${String(x.f).padStart(3)}%  by foe ${x.by.map(q => (q === null ? ' --' : String(q).padStart(3))).join(' ')}  spread ${String(z.length > 1 ? Math.max(...z) - Math.min(...z) : 0).padStart(3)}  (${x.can} turns)`, x.p > 85 ? 'PLAYS ITSELF' : x.p < 15 ? 'NEVER' : ''); }
      console.log(`${L.length} cards: plays itself ${L.filter(x => x.p > 85).length}, never ${L.filter(x => x.p < 15).length}, a choice ${L.filter(x => x.p >= 15 && x.p <= 85).length}`);
      const wp = L => (100 * L.reduce((x, y) => x + y, 0) / L.length).toFixed(0); console.log(`he thinks ${PLAY} deep: wins ${wp(Object.values(wins).flat())}% (${foes.map(b => b + ' ' + wp(wins[b])).join(', ')})`);
      if (ASK) console.log(`asked again: the same move ${(100 * T.same / T.n).toFixed(0)}% (blind ${(100 * T.blind / T.n).toFixed(0)}%), 4 of 5 times the same ${(100 * T.sure / T.n).toFixed(0)}% of ${T.n} decisions`); });
}

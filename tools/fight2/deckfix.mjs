// DECKFIX step B (S626): what a deck does with two hands. Every row = one man (a style, a deck) against the plain men of the other three styles, both think.
//   LANES=4 node tools/fight2/deckfix.mjs 60 box '{"rules"}'        win %, how a turn starts (attacks to play, cards usable), how often he is attacked with 1 / 2+ answers
// that fit, which answers he uses, how often every new card is played a bout. Rows are in ROWS below; add=<card> rows: the starting deck + that card.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { bout } from '../../proto/mmaduel/fight2/engine/sim.mjs';
import { options, blocked, def } from '../../proto/mmaduel/fight2/engine/fight.mjs';
import { deckOf } from '../../proto/mmaduel/fight2/engine/decks.mjs';
import { TEXT } from '../../proto/mmaduel/fight2/engine/cards_text.mjs';
import * as bots from '../../proto/mmaduel/fight2/engine/bots.mjs';

import { NEWBOX, NEWKICK } from './newdecks.mjs';
export const HANDS = { hand: 5, twoHands: 3, dealPlace: 2, autoStep: 1, reshuffle: 2 }, P2 = { slBack: 2, chainHit: 1, mixShot: 40, holdDmg: 1, grit: 0, shell: 6 };
const WRES = ['double-leg', 'single-leg', 'single-leg', 'jab', 'jab', 'ground-and-pound', 'ground-and-pound', 'grind', 'level-change', 'pass', 'sprawl', 'deep-breath', 'read-him'];
const old = a => (a === 'wres' ? WRES : deckOf(a));
const NEW = { box: NEWBOX, kick: NEWKICK }, WINS = {   // three ways to build each style: four won cards
  box: { COMBO: ['double-jab', 'double-jab', 'find-the-rhythm', 'finishing-hook'], BODY: ['body-jab', 'liver-shot', 'shovel-hook', 'body-investment'], COUNTER: ['draw-him-in', 'pull-counter', 'counter-right', 'check-hook'], 'old wins': ['uppercut', 'overhand', 'liver-shot', 'one-two'] },
  kick: { LEGS: ['calf-kick', 'chop-the-tree', 'break-the-base', 'check-and-return'], HEAD: ['axe-kick', 'look-down', 'southpaw', 'double-kick'], DISTANCE: ['oblique-kick', 'spinning-back-kick', 'teep-him-off', 'set-the-range'], 'old wins': ['question-mark-kick', 'elbow', 'kick-off-the-jab', 'conditioned-shins'] } };
if (!isMainThread) {
  const { jobs, rules } = workerData;
  for (const j of jobs) {
    const st = { turns: 0, atk0: 0, use: 0, hand: 0, hit: 0, fit1: 0, fit2: 0, ans: {}, cover: 0, take: 0, hard: 0 }, me = j.i % 2 ? 'B' : 'A'; let seen = null;
    const spy = (s, rng) => { const w = s.phase === 'answer' ? (s.turn === 'A' ? 'B' : 'A') : s.turn, f = s.f[w];
      if (s.phase === 'main' && w === me && !s.ground) { const k = s.round * 100 + s.n; if (k !== seen) { seen = k; const ok = f.hand.filter(c => def(c).type !== 'Answer' && blocked(s, w, c) === null); st.turns++; st.hand += f.hand.filter(c => def(c).type !== 'Answer').length; st.use += ok.length; if (!ok.some(c => def(c).type === 'Attack')) st.atk0++; } }
      const o = bots.think(s, rng);
      if (s.phase === 'answer' && w === me && s.pend.kind !== 'feint') { const n = options(s).filter(x => x.k === 'answer').length; st.hit++; if (n) st.fit1++; if (n > 1) st.fit2++; if (o.k === 'answer') { const id = f.hand.find(c => c.u === o.u).id; st.ans[id] = (st.ans[id] || 0) + 1; } else if (st[o.k] !== undefined) st[o.k]++; }
      return o; };
    const [a, b, da, db] = me === 'A' ? [j.a, j.b, j.deck, old(j.b)] : [j.b, j.a, old(j.b), j.deck], s = bout(a, b, 3000 + (j.i >> 1), spy, spy, { da, db, rules }), used = {};
    for (const e of s.log) if ((e.t === 'play' || e.t === 'answer') && e.w === me) used[e.id] = (used[e.id] || 0) + 1;
    parentPort.postMessage({ row: j.row, b: j.b, win: s.over.w === me ? 1 : s.over.w ? 0 : 0.5, how: s.over.how, round: s.over.round, st, used });
  }
} else {
  const [n = '40', art = 'box', rj = '{}', what = 'builds'] = process.argv.slice(2), N = +n, rules = { ...P2, ...HANDS, ...JSON.parse(rj) }, rows = [], base = NEW[art] || old(art);
  const row = (name, deck) => rows.push({ name, deck });
  if (what === 'builds') { row('old start', old(art)); row('new start', base);
    for (const [k, w] of Object.entries(WINS[art] || {})) row(k, [...base, ...w]); }
  else { row('new start', base); for (const id of Object.keys(TEXT)) if (TEXT[id].art === art && !base.includes(id) || (TEXT[id].new && TEXT[id].art === art)) row('+ ' + id, [...base, id]); }
  const foes = ['box', 'kick', 'wres', 'bjj'].filter(x => x !== art), jobs = []; rows.forEach((r, k) => { for (const b of foes) for (let i = 0; i < N; i++) jobs.push({ row: k, a: art, b, deck: r.deck, i }); });
  const W = +(process.env.LANES || 4), got = rows.map(() => []); let left = W; const t = Date.now();
  for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: { jobs: jobs.filter((_, i) => i % W === w), rules } }).on('message', m => got[m.row].push(m)).on('error', e => { throw e; }).on('exit', () => { if (--left) return;
    console.log(`${art}: ${N} bouts a foe, rules ${JSON.stringify(rules)}`);
    rows.forEach((r, k) => { const g = got[k], S = key => g.reduce((x, m) => x + m.st[key], 0), p = (a, b) => (100 * a / Math.max(1, b)).toFixed(0).padStart(3) + '%', win = L => (100 * L.reduce((x, m) => x + m.win, 0) / Math.max(1, L.length)).toFixed(0), ans = {}, used = {};
      for (const m of g) { for (const [id, c] of Object.entries(m.st.ans)) ans[id] = (ans[id] || 0) + c; for (const [id, c] of Object.entries(m.used)) used[id] = (used[id] || 0) + c; }
      const fresh = Object.keys(TEXT).filter(id => r.deck.includes(id) && (TEXT[id].new || what !== 'builds' && r.name === '+ ' + id)).map(id => `${id} ${((used[id] || 0) / g.length).toFixed(1)}`).join(', ');
      console.log(r.name.padEnd(24), `win ${win(g).padStart(3)}%  (${foes.map(b => b + ' ' + win(g.filter(m => m.b === b))).join(', ')})  rounds ${(g.reduce((x, m) => x + m.round, 0) / g.length).toFixed(2)}  tapped out ${p(g.filter(m => m.how === 'tap' && m.win === 0).length, g.length)}`);
      if (what === 'builds') console.log(' '.repeat(25) + `turn starts: ${(S('use') / S('turns')).toFixed(1)} of ${(S('hand') / S('turns')).toFixed(1)} cards usable, no attack ${p(S('atk0'), S('turns'))} | attacked: an answer fits ${p(S('fit1'), S('hit'))}, two or more ${p(S('fit2'), S('hit'))} | uses ${Object.entries(ans).sort((a, b) => b[1] - a[1]).map(([id, c]) => id + p(c, S('hit'))).join(', ')}, cover${p(S('cover'), S('hit'))}, hard${p(S('hard'), S('hit'))}, take${p(S('take'), S('hit'))}`);
      if (fresh) console.log(' '.repeat(25) + 'played a bout: ' + fresh); });
    console.log(((Date.now() - t) / 1000).toFixed(0) + ' s'); });
}

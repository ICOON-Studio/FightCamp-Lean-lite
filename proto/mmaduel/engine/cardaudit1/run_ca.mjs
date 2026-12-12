// CARDAUDIT1 (S617, the owner: "close distance and step in do the same thing and have different costs. Your cards do not seem to be
// well-thought and have any real impact"): WHAT EACH CARD IS WORTH. One fighter's copies of one card are turned into a blank (it is
// drawn, it is never legal) and he plays the field again on the same seeds: the drop in his win share is what the card does for him.
// Also: how often it is played a bout. TEST 2.1 (+ the grip rule, as the page plays it), LOOKAHEAD v LOOKAHEAD, both seats.
//   node cardaudit1/run_ca.mjs --n 150 [--f bjj] [--basics 1]     rows: MMA_ROWS/ca_<fighter>.json
import { writeFileSync, mkdirSync } from 'node:fs';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle priority */ }
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadWR } from '../wrestle0/load_wr.mjs';
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const n = Number(opt('n', 150)), only = opt('f', ''), withBasics = opt('basics', '') === '1';
const dir = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/CARDAUDIT1/rows';
mkdirSync(dir, { recursive: true });
const C0 = loadWR(opt('arm', 'ABC2'));
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
function blanked(f, id) {   // only f's copies: his deck holds a blank of his own
  if (!id) return C0;
  const C = { ...C0, cards: { ...C0.cards }, decks: { ...C0.decks } };
  C.cards.blank_ca = { ...C0.cards.focus, id: 'blank_ca', name: 'Blank', source_positions: [], basic: false };
  C.decks[f] = C0.decks[f].map((x) => (x === id ? 'blank_ca' : x));
  return C;
}
function share(f, id, want) {   // f v each of the four, both seats, the same seeds whatever is blank
  const C = blanked(f, id);
  let pts = 0, bouts = 0, fin = 0;
  const played = {};
  for (const o of F) for (let i = 0; i < n; i++) {
    if (o === f) continue;
    const seat = i % 2, seed = hashSeed('cardaudit1', f, o, i >> 1);
    const bot = (s) => makeLookahead(hashSeed(seed, s));
    const { st } = runMatch(C, seat ? o : f, seat ? f : o, bot('a'), bot('b'), seed, {});
    const w = st.over ? st.over.winner : -1;
    pts += w === seat ? 1 : (w === 0 || w === 1 ? 0 : 0.5);
    bouts++;
    if (want) for (const e of st.log) if (e.t === 'SLOT' || e.t === 'REACT') { if (e.p === seat && e.card) played[e.card] = (played[e.card] || 0) + 1; }
  }
  return { win: 100 * pts / bouts, bouts, played };
}
if (process.argv[1].endsWith('run_ca.mjs')) {
  for (const f of F) {
    if (only && !f.includes(only)) continue;
    const base = share(f, '', true);
    const out = { f, n, base: base.win, bouts: base.bouts, cards: {} };
    console.log(f, 'base', base.win.toFixed(1), base.bouts);
    for (const id of [...new Set(C0.decks[f])]) {
      const r = share(f, id);
      out.cards[id] = { copies: C0.decks[f].filter((x) => x === id).length, worth: base.win - r.win, played: (base.played[id] || 0) / base.bouts };
      console.log(' ', id.padEnd(22), 'x' + out.cards[id].copies, 'worth', out.cards[id].worth.toFixed(1).padStart(5), 'played', out.cards[id].played.toFixed(2));
    }
    out.basics = Object.fromEntries(C0.basics.map((b) => [b, (base.played[b] || 0) / base.bouts]));
    writeFileSync(dir + '/ca_' + f + '.json', JSON.stringify(out, null, 1));
  }
}

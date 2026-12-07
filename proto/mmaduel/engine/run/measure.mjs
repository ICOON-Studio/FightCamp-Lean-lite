// DECKPICK1 measurement (node). Modes:
//   node run/measure.mjs worth [--n 240]          card worth for the GREEDY / THIN pickers -> run/worth_v14.json
//   node run/measure.mjs trial                    one run per picker, the full reward log (read before any counted row)
//   node run/measure.mjs runs [--n 40] [--pickers GREEDY,NEVER] [--out f]   counted runs -> one JSON line a run
// Bouts: v14 (loadV14) unchanged, LOOKAHEAD for both seats; the ladder's boosters on the opponent.
import { readFileSync, writeFileSync, appendFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadV14 } from '../v14/content14.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed, makeRng } from '../rng.mjs';
import * as R from './run.mjs';
import { makePicker, PICKERS } from './pickers.mjs';
import { playRun } from './play_run.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const RR = JSON.parse(readFileSync(join(HERE, 'run_rules.json'), 'utf8'));
export const C = loadV14();
const args = process.argv.slice(2), mode = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const WFILE = join(HERE, 'worth_v14.json');
export const loadWorth = () => JSON.parse(readFileSync(WFILE, 'utf8')).worth;

if (mode === 'worth') {
  // plays a copy makes in a bout: starter deck + 4 random library cards, against the three others, no boosters
  const n = +opt('n', 240), W = {}, N = {};
  for (const fid of R.FIGHTERS) {
    const plays = {}, copies = {}, lib = R.library(C, RR, fid), rng = makeRng(hashSeed('worth', fid));
    for (let i = 0; i < n; i++) {
      const run = R.newRun(C, RR, fid, hashSeed('worth', fid, i));
      const extra = []; while (extra.length < 4) { const id = lib[rng.int(lib.length)]; if (!extra.includes(id) && R.playable(C, fid, run.deck, id)) extra.push(id); }
      run.deck.push(...extra);
      const opp = { fid: R.opponentsOf(fid)[i % 3], boosters: {} }, bs = hashSeed('worthbout', fid, i);
      const st = R.runBout(C, run, opp, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs);
      for (const id of run.deck) copies[id] = (copies[id] || 0) + 1;
      for (const e of st.log) if ((e.t === 'SLOT' || e.t === 'REACT') && e.p === 0 && e.card && !C.cards[e.card].basic) plays[e.card] = (plays[e.card] || 0) + 1;
    }
    W[fid] = {}; N[fid] = {};
    for (const id of Object.keys(copies)) { W[fid][id] = +((plays[id] || 0) / copies[id]).toFixed(3); N[fid][id] = copies[id]; }
    console.log(fid, Object.entries(W[fid]).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v + ' (' + N[fid][k] + ')').join(', '));
  }
  writeFileSync(WFILE, JSON.stringify({ about: 'plays a copy makes in a bout (LOOKAHEAD, v14, the run starter deck + 4 random library cards, ' + n + ' bouts a fighter); copies seen in brackets', worth: W, copies: N }, null, 1) + '\n');
} else if (mode === 'value') {
  // the win gain of one more copy of a card on the starter deck: starter + card v starter, the same bout seeds and opponents
  // (no boosters). --fighters a,b  --n N. Writes run/value_<fighter>.json; 'merge' folds them into worth_v14.json.
  const n = +opt('n', 200), fl = opt('fighters', R.FIGHTERS.join(',')).split(',');
  for (const fid of fl) {
    const base = R.newRun(C, RR, fid, 1), cards = [null].concat(R.offerable(C, RR, base));
    const wr = {};
    for (const id of cards) {
      let w = 0;
      for (let i = 0; i < n; i++) {
        const run = R.newRun(C, RR, fid, 1); if (id) run.deck.push(id);
        const bs = hashSeed('value', fid, i), st = R.runBout(C, run, { fid: R.opponentsOf(fid)[i % 3], boosters: {} }, makeLookahead(hashSeed(bs, 'a')), makeLookahead(hashSeed(bs, 'b')), bs, true);
        if (st.over.winner === 0) w++;
      }
      wr[id || 'BASE'] = w / n;
    }
    const W = Object.fromEntries(Object.entries(wr).filter(([k]) => k !== 'BASE').map(([k, v]) => [k, +(v - wr.BASE).toFixed(4)]));
    writeFileSync(join(HERE, 'value_' + fid + '.json'), JSON.stringify({ base: wr.BASE, n, gain: W }, null, 1) + '\n');
    console.log(fid, 'base', wr.BASE, Object.entries(W).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + (100 * v).toFixed(1)).join(', '));
  }
} else if (mode === 'merge') {
  const worth = {}, base = {}, n = {};
  // centred on the fighter's median card: one baseline sample shifts a whole column by its noise (wrestler all +, BJJ all -),
  // so a picker reads 'better than his typical card' (> 0) and the ranking, never the column's level
  for (const fid of R.FIGHTERS) {
    const j = JSON.parse(readFileSync(join(HERE, 'value_' + fid + '.json'), 'utf8')), v = Object.values(j.gain).sort((a, b) => a - b), med = v[v.length >> 1];
    worth[fid] = Object.fromEntries(Object.entries(j.gain).map(([k, x]) => [k, +(x - med).toFixed(4)])); base[fid] = j.base; n[fid] = j.n;
  }
  writeFileSync(WFILE, JSON.stringify({ about: 'win gain of one more copy on the run starter deck (LOOKAHEAD v LOOKAHEAD, v14, no boosters, the same seeds with and without the card), minus the fighter\'s median card; the GREEDY and THIN pickers read it', base, n, worth }, null, 1) + '\n');
  console.log('merged', WFILE);
} else if (mode === 'trial') {
  const W = loadWorth();
  for (const k of PICKERS) {
    const fid = R.FIGHTERS[PICKERS.indexOf(k)];
    console.log('==== ' + k + ' ' + fid);
    const run = playRun(C, RR, fid, hashSeed('trial', k), makePicker(k, W, 1), { log: console.log });
    console.log('  wins ' + run.wins + '/' + RR.rules.bouts + ', added ' + run.added.join(',') + ', removed ' + run.removed.join(',') + ', deck ' + run.deck.length);
  }
} else if (mode === 'runs') {
  const W = loadWorth(), n = +opt('n', 40), base = opt('base', 'R1'), pk = opt('pickers', PICKERS.join(',')).split(',');
  const out = opt('out', 'E:/FightCamp/wt_tmp/DECKPICK1/runs.jsonl'); mkdirSync(dirname(out), { recursive: true });
  const t0 = Date.now();
  for (const k of pk) for (const fid of R.FIGHTERS) for (let i = 0; i < n; i++) {
    const seed = hashSeed('runs', base, fid, i); // the same seeds for every picker: bout 1 is the same bout
    const run = playRun(C, RR, fid, seed, makePicker(k, W, seed));
    appendFileSync(out, JSON.stringify({ picker: k, fid, i, base, wins: run.wins, results: run.results.map((r) => (r.won ? 1 : 0)), picks: run.picks, removed: run.removed, deck: run.deck.length, cash: run.cash }) + '\n');
  }
  console.log('DONE runs', pk.join(','), n, ((Date.now() - t0) / 1000).toFixed(0) + 's', out);
}

// MMAPORT2 (S606): dump seeded MMA Duel bot-v-bot bouts as fixtures for the GDScript bots (tests/mmaduel_bots_match_test.gd).
// node proto/mmaduel/engine/dump/dump_bots.mjs [--out tests/fixtures/mmaduel] [--n 4] [--sets v12,v13]
// No outside decisions: both seats are JS bots (v12/bots.mjs, built as v12/run.mjs builds them, each seeded with
// hashSeed(seed, 'a' | 'b')). Each bout: fighters, bot kinds, seed, the decisions the bots made (for diagnosis only - the
// GDScript test plays from the seed alone), the full event log and the end block. Sets: v12 = the v1.2 rules as written,
// v13 = MMACORE4's final ruleset (rules_v13.json + content_v13.json, the game's fight), v13_levers = v13 + the levers it leaves off.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadV12 } from '../v12/content.mjs';
import { loadV13, loadRulesV13, loadContent } from '../v13/content13.mjs';
import { loadV14, loadRulesV14 } from '../v14/content14.mjs';
import { loadV15, loadRulesV15 } from '../v15/content15.mjs';
import { readFileSync } from 'node:fs';
import { applyRulings } from '../../web/loader.mjs';
import { createMatch } from '../v12/state.mjs';
import { playActivation, advance, defaultDiscard } from '../v12/turn.mjs';
import { makeLookahead, makeGreedy, makeRandom, makeDefend, makeReactive } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const OUT = opt('out', 'tests/fixtures/mmaduel');
const N = +opt('n', 4);
export const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
// 8 seat pairs, LOOKAHEAD / GREEDY / RANDOM / DEFEND (the always-defend baseline) / REACTIVE mixed; bout g of a set uses KINDS[g % 8]
export const KINDS = [['LOOKAHEAD', 'LOOKAHEAD'], ['LOOKAHEAD', 'GREEDY'], ['DEFEND', 'LOOKAHEAD'], ['RANDOM', 'LOOKAHEAD'],
  ['GREEDY', 'DEFEND'], ['LOOKAHEAD', 'REACTIVE'], ['RANDOM', 'GREEDY'], ['DEFEND', 'RANDOM']];
export function bot(kind, seed) {
  switch (kind) {
    case 'LOOKAHEAD': return makeLookahead(seed);
    case 'GREEDY': return makeGreedy();
    case 'RANDOM': return makeRandom(seed);
    case 'DEFEND': return makeDefend();
    case 'REACTIVE': return makeReactive();
  }
  throw new Error('kind ' + kind);
}
// v13_levers: the final ruleset with the six MMACORE4 levers it leaves off switched on, so their branches are proved too
export const LEVERS = { coverCap: true, coverPerRound: 2, coverMinus: 1, specBonus: 1, misfitPunish: 1, tellBand: true };
export function loadSet(set) {
  if (set === 'v12') return { C: loadV12('v12', {}), tune: {} };
  if (set === 'v13') return { C: loadV13(), tune: loadRulesV13().rules, rules_file: 'mmaduel_rules_v13.json' };
  if (set === 'v13_levers') {
    const j = loadRulesV13();
    return { C: loadContent(j.content.file, j.content.decks, { ...j.rules, ...LEVERS }), tune: { ...j.rules, ...LEVERS }, rules_file: 'mmaduel_rules_v13.json', extra: LEVERS };
  }
  // MMAPORT3: the live rule sets as the game plays them (rules file + the owner's rulings.json on top)
  const RULINGS = JSON.parse(readFileSync(new URL('../rulings.json', import.meta.url), 'utf8'));
  if (set === 'v14') return { C: applyRulings(loadV14(), RULINGS), tune: loadRulesV14().rules, rules_file: 'mmaduel_rules_v14.json', rulings: 'mmaduel_rulings.json' };
  if (set === 'v15') return { C: applyRulings(loadV15(), RULINGS), tune: loadRulesV15().rules, rules_file: 'mmaduel_rules_v15.json', rulings: 'mmaduel_rulings.json' };
  throw new Error('set ' + set);
}

function recorder(ctl, cmds, who) {
  const rec = (t, v) => { cmds.push({ who, t, v: v ?? null }); return v; };
  return {
    commit: (st, pi) => rec('commit', (ctl.commit(st, pi) || []).map((x) => ({ iid: x.iid, zone: x.zone ?? null }))),
    read: (st, pi, k) => rec('read', ctl.read ? ctl.read(st, pi, k) : null),
    react: (st, pi, k, opts) => rec('react', ctl.react(st, pi, k, opts)),
    discard: (st, pi) => rec('discard', ctl.discard ? ctl.discard(st, pi) : defaultDiscard(st, pi)),
  };
}

export function playBotBout(C, fa, fb, ka, kb, seed) {
  const st = createMatch(C, fa, fb, seed, {});
  const cmds = [];
  const ctl = [recorder(bot(ka, hashSeed(seed, 'a')), cmds, 0), recorder(bot(kb, hashSeed(seed, 'b')), cmds, 1)];
  while (!st.over) { playActivation(st, ctl); if (!st.over) advance(st); }
  const end = {
    over: st.over, rng: st.rng, actNo: st.actNo, round: st.round, score: st.score,
    hp: st.f.map((f) => [f.head, f.body, f.legs]), sta: st.f.map((f) => f.sta), fat: st.f.map((f) => f.fat), mom: st.f.map((f) => f.mom),
    reads: st.f.map((f) => f.reads), hand: st.f.map((f) => f.hand.slice()), discard: st.f.map((f) => f.discard.slice()),
  };
  return { a: fa, b: fb, ka, kb, seed, decisions: cmds, log: st.log, end };
}

if (process.argv[1] && process.argv[1].endsWith('dump_bots.mjs')) {
  mkdirSync(OUT, { recursive: true });
  const t0 = Date.now();
  for (const set of opt('sets', 'v12,v13,v13_levers').split(',')) {
    const { C, tune, rules_file, extra, rulings } = loadSet(set);
    const parts = [];
    let g = 0;
    F.forEach((fa, ia) => F.forEach((fb, ib) => {
      const bouts = [];
      for (let i = 0; i < N; i++, g++) {
        const [ka, kb] = KINDS[g % KINDS.length];
        bouts.push(playBotBout(C, fa, fb, ka, kb, hashSeed('mmaport2', set, fa, fb, i)));
      }
      const name = 'bots_' + set + '_p' + String(ia * 4 + ib).padStart(2, '0') + '.json';
      writeFileSync(join(OUT, name), JSON.stringify({ set, pairing: [fa, fb], bouts }));
      parts.push(name);
    }));
    writeFileSync(join(OUT, 'bots_' + set + '.json'), JSON.stringify({ set, tune, rules_file: rules_file ?? null, extra: extra ?? null, ...(rulings ? { rulings } : {}), rules: C.rules, kinds: KINDS, parts }, null, 1));
    console.log(set, g, 'bouts', ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
  console.log('DONE', ((Date.now() - t0) / 1000).toFixed(1) + 's');
}

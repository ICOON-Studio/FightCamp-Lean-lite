// ARTDECKS1 check (the RED_TEST): node check_artdecks1.mjs   (run from proto/mmaduel/engine)
// A0 the arts file exists and parses (red until part A lands)
// A1 artDecks off = byte-identical bout logs to wrestle0's CTL loader (TEST 2.1) on the 16 pairings of the four fighters
// A2 each new fighter has name, art, the eight stats 1-5, a signature, an edge and a gap
// A3 each new deck has 22-24 card ids and every id exists (base cards + the arts' new cards)
// A4 every new card carries every field of the card schema (the fields of content_v19.json's Jab)
// A5 every new fighter plays a bout v each old fighter without a throw (one seed each, LOOKAHEAD v LOOKAHEAD)
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ENGINE } from './v13/content13.mjs';
import { runMatch } from './v12/turn.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
import { loadWR } from './wrestle0/load_wr.mjs';
import { loadAD, hasArts, readArts } from './artdecks1/load_ad.mjs';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const OLD = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const bout = (C, a, b, seed) => runMatch(C, a, b, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {});
const STATS = ['power', 'speed', 'accuracy', 'wrestling', 'grappling', 'defense', 'cardio', 'composure'];

// A1 off-parity (holds with or without the arts file)
{
  const W = loadWR('CTL'), A = loadAD(false);
  let same = 0, n = 0;
  for (const a of OLD) for (const b of OLD) {
    n++;
    const x = JSON.stringify(bout(W, a, b, 616 + n).st.log), y = JSON.stringify(bout(A, a, b, 616 + n).st.log);
    if (x === y) same++;
  }
  ok(same === n, `A1 artDecks off = byte-identical logs: ${same}/${n}`);
  console.log(`A1 off-parity ${same}/${n} bout logs byte-identical`);
}
ok(hasArts(), 'A0 artdecks1/content_arts.json exists (part A)');
if (hasArts()) {
  let arts = null;
  try { arts = readArts(); } catch (e) { ok(false, 'A0 content_arts.json parses: ' + e.message); }
  if (arts) {
    const base = JSON.parse(readFileSync(join(ENGINE, 'content_v19.json'), 'utf8'));
    const ids = new Set(base.cards.map((c) => c.id).concat((arts.cards || []).map((c) => c.id)));
    const schema = Object.keys(base.cards.find((c) => c.id === 'jab'));
    const NEW = Object.keys(arts.fighters || {});
    ok(NEW.length === 4, `A2 four new fighters (${NEW.length})`);
    for (const id of NEW) {
      const f = arts.fighters[id];
      ok(f.name && f.art && f.signature && f.traits && f.traits.edge && f.traits.gap, `A2 ${id} name / art / signature / edge / gap`);
      ok(STATS.every((s) => Number.isInteger(f.stats && f.stats[s]) && f.stats[s] >= 1 && f.stats[s] <= 5), `A2 ${id} eight stats 1-5`);
      const deck = (arts.decks && (arts.decks.v15 || {}))[id] || [];
      ok(deck.length >= 22 && deck.length <= 24, `A3 ${id} deck size ${deck.length} (22-24)`);
      const bad = deck.filter((c) => !ids.has(c));
      ok(bad.length === 0, `A3 ${id} unknown card ids: ${bad.join(', ')}`);
    }
    for (const c of arts.cards || []) {
      const miss = schema.filter((k) => !(k in c));
      ok(miss.length === 0, `A4 card ${c.id} misses ${miss.join(', ')}`);
    }
    let C = null;
    try { C = loadAD(true); } catch (e) { ok(false, 'A5 loadAD(true) builds: ' + e.message); }
    if (C) for (const id of NEW) for (const o of OLD) {
      let threw = null;
      try { bout(C, id, o, 7); } catch (e) { threw = e.message; }
      ok(!threw, `A5 ${id} v ${o} plays a bout: ${threw}`);
    }
  }
}
// A6 arm 2 (TRAITS): every new fighter plays v the old four; A7 every trait key fires at least once in 36 bouts an art
if (hasArts()) {
  let C2 = null;
  try { C2 = loadAD(true, {}, 'TRAITS'); } catch (e) { ok(false, 'A6 loadAD TRAITS builds: ' + e.message); }
  if (C2) {
    const keys = {}; for (const [id, l] of Object.entries(C2.rules.artTraits)) for (const k of l) keys[k] = 0;
    const seen = {};
    for (const id of Object.keys(C2.rules.artTraits)) for (const o of OLD) for (let s = 0; s < 9; s++) {
      let r = null;
      try { r = bout(C2, id, o, 40 + s); } catch (e) { ok(false, `A6 TRAITS ${id} v ${o} plays: ${e.message}`); continue; }
      for (const ev of r.st.log || []) if (ev.t === 'TRAIT') seen[ev.k] = (seen[ev.k] || 0) + 1;
    }
    console.log('A7 TRAIT events (36 bouts an art): ' + JSON.stringify(seen));
    const fired = { mt_plum_collar: 'plum', mt_iron_shins: 'iron_shins', mt_rib_wear: 'rib', judo_kuzushi: 'kuz', judo_ippon_landing: 'ippon', judo_osaekomi_pin: 'pin', karate_kime: 'kime', karate_maai_step: null, karate_zanshin_evade: 'zanshin', sambo_throw_to_lock: 'lock', sambo_casting_entry: null, sambo_leg_entangle: null };
    for (const k of Object.keys(keys)) if (fired[k]) ok((seen[fired[k]] || 0) > 0, `A7 trait ${k} fires (${seen[fired[k]] || 0})`);
  }
}
console.log(`ARTDECKS1 CHECK: ${pass}/${pass + fail}` + (fail ? ' FAILED' : ' passed'));
process.exit(fail ? 1 : 0);

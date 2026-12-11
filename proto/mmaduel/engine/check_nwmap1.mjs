// NWMAP1 RED_TEST (S615): every key off by default = byte-identical bouts; the presets legal at
// their level; to-hit moves on every attribute point while the fold (damage / breath) steps only
// at multiples of 5; a perk does what its line says; the meter exists at level 1. From the
// engine dir: node check_nwmap1.mjs
// The layer lives in nwmap1/; this check fails red until those files exist (it imports them).
import { loadNWMap, presetBuilds, levelBuild, gauntletBuilds } from './nwmap1/load1.mjs';
import { PRESETS, PRESET_IDS, todayAt } from './nwmap1/presets.mjs';
import { ATTRS, FLOOR, budget, legalBuild, fold, placedOf, kMax, treeCost } from './nwmap1/attrs.mjs';
import { PERKS, ownedOf } from './nwmap1/perks.mjs';
import { drawBuilds } from './nwmap1/search1.mjs';
import { loadK20 } from './kd20/load_k20.mjs';
import { runMatch } from './v12/turn.mjs';
import { createMatch } from './v12/state.mjs';
import { makeLookahead } from './v12/bots.mjs';
import { hashSeed } from './rng.mjs';
import { attackScore, defenseScore, hitChance, ctrlAtt, ctrlDef, ctrlChance, reactionScore } from './v12/odds.mjs';

let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => { if (cond) { pass++; console.log('  ok ' + name); } else { fail++; console.log('FAIL ' + name + (extra ? ' — ' + extra : '')); } };

const logOf = (C, fa, fb, i) => {
  const s = hashSeed('nwmap1check', fa, fb, i);
  return JSON.stringify(runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st.log);
};

// ---- N1: keys off = byte-identical to LIVE (the four fighters, both seats, same seeds)
{
  const live = loadK20('CTL');
  const off = loadNWMap();
  const offB = loadNWMap({ builds: presetBuilds() }); // keys off: the builds must not be installed
  let same = true, sameB = true, diff = '';
  outer:
  for (let i = 0; i < PRESET_IDS.length; i++) {
    for (let j = 0; j < PRESET_IDS.length; j++) {
      const a = logOf(live, PRESET_IDS[i], PRESET_IDS[j], i * 10 + j);
      if (a !== logOf(off, PRESET_IDS[i], PRESET_IDS[j], i * 10 + j)) { same = false; diff = PRESET_IDS[i] + ' v ' + PRESET_IDS[j]; break outer; }
      if (a !== logOf(offB, PRESET_IDS[i], PRESET_IDS[j], i * 10 + j)) { sameB = false; diff = PRESET_IDS[i] + ' v ' + PRESET_IDS[j]; break outer; }
    }
  }
  ok('N1 keys-off log byte-identical to LIVE (4x4, seeds 0..15)', same, 'first diff ' + diff);
  ok('N1b keys-off with the preset builds passed stays byte-identical', sameB, 'first diff ' + diff);
}

// ---- N2: the four presets are legal at level 20 and install their fold
{
  let legal = true, why = '';
  for (const id of PRESET_IDS) {
    const p = PRESETS[id], b = { id, ...p };
    const sum = ATTRS.reduce((n, k) => n + p.attrs[k], 0);
    if (!legalBuild(b) || sum !== budget(20)) { legal = false; why = id + ' sum ' + sum + ' budget ' + budget(20); }
  }
  ok('N2 four presets legal and exactly on the level-20 budget (102)', legal, why);
  const C = loadNWMap({ on: true, builds: presetBuilds() });
  const f = fold(PRESETS.fighter_pressure_boxer.attrs);
  const s = C.fighters.fighter_pressure_boxer.stats;
  ok('N2b installed stats = the fold (Boxer power4 speed4 acc4 wr2 gr2 def3 comp3 car4)',
    s.power === f.power && s.speed === f.speed && s.accuracy === f.accuracy && s.wrestling === f.wrestling &&
    s.grappling === f.grappling && s.defense === f.defense && s.cardio === f.cardio && s.composure === f.composure,
    JSON.stringify(s));
  ok('N2c level 1 = all 9s (budget 45, kMax 0)', budget(1) === 45 && kMax(1) === 0 &&
    ATTRS.every((k) => todayAt(PRESET_IDS[0], 1).attrs[k] === FLOOR));
}

// ---- N3: to-hit moves on every POW/SPD point, works% on every TEC point, answers on every IQ
// point; the fold (damage / breath) steps only at multiples of 5
{
  const strike = { kind: 'STRIKE', family: 'PUNCH', hit_bonus: 0, timing: 'FAST', id: 'probe' };
  const td = { kind: 'TAKEDOWN', control: 2, id: 'probe_td' };
  const rx = { kind: 'REACTION', id: 'probe_rx', reaction: { kind: 'EVADE', stat: 'speed', strength: 2, answers: {} } };
  const FKEY = { POW: 'power', SPD: 'speed', TEC: 'wrestling', IQ: 'defense', COND: 'cardio' };
  const BJJ = { POW: 18, SPD: 15, TEC: 25, IQ: 20, COND: 24 };
  const mkSt = (attrs) => {
    const C = loadNWMap({ on: true, builds: [{ id: 'a', art: 'BOXING', level: 20, attrs }, { id: 'b', art: 'BJJ', level: 20, attrs: BJJ }] });
    return createMatch(C, 'a', 'b', 1234);
  };
  const hitOf = (attrs) => { const st = mkSt(attrs); return hitChance(attackScore(st, 0, strike, false), defenseScore(st, 1)); };
  const workOf = (attrs) => { const st = mkSt(attrs); return ctrlChance(st, 0, td, ctrlAtt(st, 0, td), ctrlDef(st, 1, td)); };
  const BOX = { POW: 12, SPD: 12, TEC: 12, IQ: 12, COND: 12 };
  const ansOf = (attrs) => { // the DEFENDER's answers: his IQ varies on side b
    const C = loadNWMap({ on: true, builds: [{ id: 'a', art: 'BOXING', level: 20, attrs: BOX }, { id: 'b', art: 'BJJ', level: 20, attrs }] });
    const st = createMatch(C, 'a', 'b', 1234);
    return reactionScore(st, 1, rx, strike, 'HEAD');
  };
  const base = { POW: 12, SPD: 12, TEC: 12, IQ: 12, COND: 12 };
  let hitEvery = true, workEvery = true, ansEvery = true, stepsAt5 = true, flat = '';
  const scan = (fn, k, set, name) => {
    for (let v = FLOOR; v < 30; v++) {
      const h1 = fn({ ...base, [k]: v }), h2 = fn({ ...base, [k]: v + 1 });
      if (h1 === h2 && !flat) { set.v = false; flat = name + ' flat at ' + k + '=' + v + ': ' + h1; }
    }
  };
  const box = { v: true }, wor = { v: true }, ans = { v: true };
  scan(hitOf, 'POW', box, 'to-hit POW'); scan(hitOf, 'SPD', box, 'to-hit SPD');
  scan(workOf, 'TEC', wor, 'works TEC'); scan(workOf, 'POW', wor, 'works POW');
  scan(ansOf, 'IQ', ans, 'answers IQ');
  hitEvery = box.v; workEvery = wor.v; ansEvery = ans.v;
  for (const k of ATTRS) {
    for (let v = FLOOR; v < 30; v++) {
      const s1 = fold({ ...base, [k]: v })[FKEY[k]], s2 = fold({ ...base, [k]: v + 1 })[FKEY[k]];
      const stepped = s1 !== s2, atFive = (v + 1) % 5 === 0 && v + 1 <= 25;
      if (stepped !== atFive) { stepsAt5 = false; console.log('   fold step mismatch ' + k + ' ' + v + '->' + (v + 1) + ' (' + s1 + '->' + s2 + ')'); }
    }
  }
  ok('N3 to-hit moves on every POW and SPD point (9..29)', hitEvery, flat);
  ok('N3c works% moves on every TEC and POW point', workEvery, flat);
  ok('N3d answers move on every IQ point', ansEvery, flat);
  ok('N3b the fold (damage / breath engine stats) steps only at multiples of 5', stepsAt5);
}

// ---- N4: a perk does what its line says
{
  // IQ15 Two Reads: he starts the bout with 2 Reads (its line, at createMatch).
  const iq = { POW: 9, SPD: 9, TEC: 9, IQ: 15, COND: 9 }, plain = { POW: 9, SPD: 9, TEC: 9, IQ: 9, COND: 9 };
  const C = loadNWMap({ on: true, builds: [{ id: 'iq15', art: 'BOXING', level: 20, attrs: iq }, { id: 'plain', art: 'BJJ', level: 20, attrs: plain }] });
  const s = hashSeed('iq15');
  const { st, cmds } = runMatch(C, 'iq15', 'plain', makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, { record: true });
  const ev = (st.log || []).filter((e) => e.t === 'NW' && e.k === 'IQ15');
  const readsAtBell = ev.length > 0 && st.log.find((e) => e.t === 'START' && e.p === 0);
  ok('N4 IQ15 Two Reads fires its line (an NW IQ15 event in the log)', ev.length > 0, 'events=' + ev.length);
  const owns = ownedOf(iq);
  ok('N4b ownership on the thresholds (IQ15 yes, IQ20 no, POW10 no)', !!owns.IQ15 && !owns.IQ20 && !owns.POW10);
  // POW10 Heavy hands: the first strike he lands each round +1 damage.
  const pow = { POW: 15, SPD: 9, TEC: 9, IQ: 9, COND: 9 };
  const C2 = loadNWMap({ on: true, builds: [{ id: 'pow10', art: 'BOXING', level: 20, attrs: pow }, { id: 'plain2', art: 'BJJ', level: 20, attrs: plain }] });
  let fires = 0;
  for (let i = 0; i < 6 && !fires; i++) {
    const si = hashSeed('pow10', i);
    const r = runMatch(C2, 'pow10', 'plain2', makeLookahead(hashSeed(si, 'a')), makeLookahead(hashSeed(si, 'b')), si, {});
    fires = (r.st.log || []).filter((e) => e.t === 'NW' && e.k === 'POW10').length;
  }
  ok('N4c POW10 Heavy hands fires on a real bout (NW POW10 events)', fires > 0, 'events=' + fires);
}

// ---- N5: the meter exists at level 1 (kind set, cap 1, never above it)
{
  const lv1 = levelBuild('fighter_pressure_boxer', 1);
  const C = loadNWMap({ on: true, builds: presetBuilds().concat([lv1]) });
  const id = lv1.id;
  ok('N5 level-1 build legal (all 9s, kMax 0)', legalBuild(lv1) && placedOf(lv1.attrs) === 0 && kMax(1) === 0);
  ok('N5b meter kind set at level 1', !!(C.rules.sigStyle && C.rules.sigStyle[id] === 'COMBO'));
  ok('N5c meter cap 1 at level 1 (the root)', !!(C.rules.nwMapSigCap && C.rules.nwMapSigCap[id] === 1));
  const s = hashSeed('meter');
  const { st } = runMatch(C, id, 'fighter_bjj_technician', makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {});
  const meters = (st.log || []).filter((e) => e.t === 'METER');
  ok('N5d the meter never exceeds its cap of 1', meters.every((e) => e.v <= 1), JSON.stringify(meters.slice(0, 5)));
}

// ---- N6: the search draws are legal builds (both levels, tree cost on the same budget)
{
  const b9 = drawBuilds('BOXING', 9, 6, () => 0.42);
  const b20 = drawBuilds('FREESTYLE', 20, 6, () => 0.42);
  ok('N6 L9 draws legal (24 points: attrs + tree cost, k <= 4)', b9.every(legalBuild) &&
    b9.every((b) => placedOf(b.attrs) + treeCost(b.tree) <= 24 && treeCost(b.tree) <= kMax(9)));
  ok('N6b L20 draws legal (57 points: attrs + tree cost, k <= 8)', b20.every(legalBuild) &&
    b20.every((b) => placedOf(b.attrs) + treeCost(b.tree) <= 57 && treeCost(b.tree) <= kMax(20)));
}

// ---- N7: the Gauntlet's eight men are legal builds
{
  const men = gauntletBuilds();
  ok('N7 eight Gauntlet men, all legal (levels 1..8, on budget)', men.length === 8 && men.every(legalBuild) &&
    men.every((m, i) => m.level === i + 1));
}

// ---- N8: the 25 perks, five per attribute, one line each
{
  ok('N8 25 perks, five per attribute, unique codes, one line each',
    PERKS.length === 25 && new Set(PERKS.map((p) => p.code)).size === 25 &&
    ['POW', 'SPD', 'TEC', 'IQ', 'COND'].every((a) => PERKS.filter((p) => p.attr === a).length === 5) &&
    PERKS.every((p) => p.line && p.line.length > 10));
}

console.log('check_nwmap1: ' + pass + '/' + (pass + fail));
if (fail) process.exit(1);

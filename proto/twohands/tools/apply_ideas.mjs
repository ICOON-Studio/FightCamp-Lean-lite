// GRIDIDEAS1 (seat FABLE): applies the idea switches to THIS copy of grid_rules.mjs / grid_bots.mjs. Each replacement must
// match exactly once. Run once on a fresh copy:  node tools/apply_ideas.mjs
import fs from 'node:fs';
const here = new URL('..', import.meta.url);
const EOL = fs.readFileSync(new URL('grid_bots.mjs', here), 'utf8').includes('\r\n') ? '\r\n' : '\n';
function patch(file, reps) { const p = new URL(file, here); let s = fs.readFileSync(p, 'utf8'); if (s.includes('GRIDIDEAS1')) { console.log(`${file}: already patched`); return; }
  for (const [a, b] of reps) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${file}: ${n} matches for: ${a.slice(0, 70)}`); s = s.replace(a, () => b); }
  fs.writeFileSync(p, s); console.log(`${file}: ${reps.length} edits`); }

patch('grid_rules.mjs', [
  // the switches (all OFF)
  ['export const FAST = 2;', "TUNE.judgeBusy = 0; TUNE.ctrHold = 0; TUNE.feintRead = 0; TUNE.levels = 0; TUNE.botCtr = 0; TUNE.botBreathe = 0; TUNE.fixLate = 0;   /* GRIDIDEAS1 FABLE */\nexport const FAST = 2;"],
  ['roundDealt: [0, 0], log: []', 'roundDealt: [0, 0], roundThrown: [0, 0], log: []'],
  ['f.jabbed = 0; f.last = null;', 'f.jabbed = 0; f.last = null; f.lastZone = null;'],
  // FEINT IS A READ: a feint at a guard still pulls it down 1, but only a broken counter gives the Lead (+1 point)
  ["; +1 action point next turn`); f.lead = 1; }", "${TUNE.feintRead ? '' : '; +1 action point next turn'}`); if (!TUNE.feintRead) f.lead = 1; }"],
  // every punch thrown counts for the judges' eye
  ['f.last = a.card; const ang = f.angle', 'f.last = a.card; G.roundThrown[k]++; const ang = f.angle'],
  // latent bug: "too late" cleared o.stance but the local st still fired the counter on the next line
  ["is too late`); o.stance = null; }", "is too late`); o.stance = null; if (TUNE.fixLate) { /* st stays truthy below */ } }"],
  ["if (st && CARDS[st.card].answers === c.kind &&", "if (st && (!TUNE.fixLate || o.stance) && CARDS[st.card].answers === c.kind &&"],
  // THE COUNTER STAYS COCKED: the wrong punch does not spend it (he lands, the counter still waits for its punch)
  ["if (st) { o.ctrSeen++; say(G, 1 - k, `${CARDS[st.card].n} does not answer a ${c.n} - wasted`); o.stance = null; }", "if (st && o.stance && !TUNE.ctrHold) { o.ctrSeen++; say(G, 1 - k, `${CARDS[st.card].n} does not answer a ${c.n} - wasted`); o.stance = null; }"],
  // LEVEL CHANGE: a punch to the other level than your last punch this turn goes past 1 of his guard
  ["if (!ang && o.guard > (c.round ? 1 : 0) && !(TUNE.guardZone && o.gz !== c.zone)) { const b = Math.min(o.guard - (c.round ? 1 : 0), dmg);", "const past = (c.round ? 1 : 0) + (TUNE.levels && f.lastZone && f.lastZone !== c.zone ? 1 : 0); if (past > (c.round ? 1 : 0) && o.guard > 0 && !ang) say(G, k, `changes level: the ${c.n} finds the gap (1 of his guard does not stop it)`); f.lastZone = c.zone;\n  if (!ang && o.guard > past && !(TUNE.guardZone && o.gz !== c.zone)) { const b = Math.min(o.guard - past, dmg);"],
  // THE JUDGES' EYE: a round closer than judgeBusy on damage goes to the busier man (punches thrown), then to the man who came forward
  ["const r = G.roundDealt, w = r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1; G.roundLoser", "const r = G.roundDealt; let w = r[0] === r[1] ? -1 : r[0] > r[1] ? 0 : 1, eye = '';\n    if (TUNE.judgeBusy && Math.abs(r[0] - r[1]) < TUNE.judgeBusy) { const th = G.roundThrown, fw = [G.f[0].fwd, G.f[1].fwd], w2 = th[0] !== th[1] ? (th[0] > th[1] ? 0 : 1) : fw[0] !== fw[1] ? (fw[0] > fw[1] ? 0 : 1) : w; if (w2 >= 0) { eye = ` - close: the judges give it to the busier man (${th[0]}-${th[1]} punches thrown)`; w = w2; } }\n    G.roundThrown = [0, 0]; G.roundLoser"],
  ["(${r[0]}-${r[1]} landed)`); G.roundDealt = [0, 0];", "(${r[0]}-${r[1]} landed${eye})`); G.roundDealt = [0, 0];"],
]);

patch('grid_bots.mjs', [
  // the bot may Breathe (it never did: cardLists held punches, feints and counters only)
  ["return lists; }", "if (TUNE.botBreathe && dk.includes('breathe') && !f.cool.breathe && f.st <= f.stMax / 2 && f.ap >= 1) for (const l of [...lists]) lists.push(['breathe', ...l]);\n  return lists; }"],
  ["if (C.type === 'F') { const hit = p + (1 - p) * (og > 0 ? 1 : 0); lead = Math.max(lead, hit);", "if (c === 'breathe') { st = Math.min(f.stMax, st + 2); continue; }   /* GRIDIDEAS1 FABLE */\n    if (C.type === 'F') { const hit = p + (1 - p) * (og > 0 ? 1 : 0); lead = Math.max(lead, TUNE.feintRead ? p : hit);"],
  ["dmg *= accAt(f, C, d);", "dmg *= accAt(f, C, d); const lvl = TUNE.levels && lz && lz !== C.zone ? 1 : 0; lz = C.zone; nA++;"],
  ["away = 0, ang = f.angle ? 1 : 0; const used = {};", "away = 0, ang = f.angle ? 1 : 0, lz = null, nA = 0; const used = {};"],
  ["q = p; taken += p * (CARDS[guess.card].dmg + (pow(o) >= 8 ? 1 : 0)); } p = 0; }", "q = p; taken += p * (CARDS[guess.card].dmg + (pow(o) >= 8 ? 1 : 0)); } if (!TUNE.ctrHold || q || beat) p = 0; }"],
  ["b = Math.min(Math.max(0, og - (C.round ? 1 : 0)), dmg) * zf;", "b = Math.min(Math.max(0, og - (C.round ? 1 : 0) - lvl), dmg) * zf;"],
  // nothing shown: a set counter is worth something to the bot (before: nothing but its +1 guard, so it almost never set one)
  ["g -= b; taken += inc - b; it = null; }\r\n  if (it) {".replace('\r\n', EOL), "g -= b; taken += inc - b; it = null;\n    if (TUNE.botCtr && myCtr) { const M = CARDS[myCtr]; dealt += 0.1 * TUNE.botCtr * (M.dmg + (pow(f) >= 8 ? 1 : 0)) * ((myCtr === 'checkh' ? d === 3 : M.reach.includes(d)) ? 1 : 0.3); } }\n  if (it) {"],
  ["- (onRopes(P) ? 0.3 : 0) + 0.05 * g; }", "- (onRopes(P) ? 0.3 : 0) + 0.05 * g + (TUNE.judgeBusy ? 0.15 * nA : 0); }"],
  // the stall models (grid_stats strat=): TURTLE = one pot-shot a turn at most, never a step closer; RUNNER = once ahead in the round, no punch and as far as he can get
  ["all.sort((x, y) => y.s - x.s); if (!all.length) return [];", "if (f.strat) { const o = G.f[1 - k], d0 = dist(f, o), nAt = (b) => b.cards.filter((c) => CARDS[c].type === 'A').length, okPre = (b) => !b.pre || b.pre === 'clinch'; let keep = all;\n    if (f.strat === 'turtle') keep = all.filter((b) => okPre(b) && nAt(b) <= 1 && dist(b.P, o) >= d0);\n    if (f.strat === 'runner' && G.roundDealt[k] > G.roundDealt[1 - k]) { const far = Math.max(...all.filter((b) => !b.pre).map((b) => dist(b.P, o))); keep = all.filter((b) => okPre(b) && nAt(b) === 0 && (b.pre || dist(b.P, o) >= Math.min(far, 4))); }\n    if (keep.length) { all.length = 0; all.push(...keep); } }\n  all.sort((x, y) => y.s - x.s); if (!all.length) return [];"],
]);

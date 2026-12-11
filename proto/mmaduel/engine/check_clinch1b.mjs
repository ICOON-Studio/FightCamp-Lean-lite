// CLINCH1B check (the RED_TEST): node check_clinch1b.mjs [NB]   (run from proto/mmaduel/engine)
// B1 clinchBand off = byte-identical: TEST 2.1 (arm OFF) and the clinch (arm ON) bouts, LOOKAHEAD v LOOKAHEAD, 16 pairings, give the
//    same log AND the same public strip at every answer with this tree as with the merge base's v12 + clinch1 files (temp copy)
// B2 clinchBand on: in a turn begun in the clinch (the rule is fixed at the turn start) no covered ATTACK slot of the ? shows a band
//    (STRIKE / GRAPPLE / a zone) - red on main, where the view ignores the key; outside the clinch the band still shows
// B3 the bots' information equals the view's: the belief the bots build from the view's slot is never filtered by a band in the
//    clinch (STRIKE and GRAPPLE candidates both appear), and with the key off the same slot keeps one band only
import { mkdtempSync, cpSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
const HERE = dirname(fileURLToPath(import.meta.url));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } console.log((c ? 'ok   ' : 'FAIL ') + m); };
const NB = +(process.argv[2] || 1);
const { loadCL } = await import('./clinch1/load_cl.mjs');
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const seeds = [];
for (const fa of F) for (const fb of F) for (let i = 0; i < NB; i++) seeds.push([fa, fb, 'checkCL1b:' + fa + ':' + fb + ':' + i]);
// a bot whose answers record what the view shows (and optionally test it)
const watch = (bot, V, on) => ({ ...bot,
  read(st, d, k) { on(st, V.publicStrip(st), d, k); return bot.read(st, d, k); },
  react(st, d, k, o) { on(st, V.publicStrip(st), d, k); return bot.react(st, d, k, o); } });
async function tree(root) {
  const U = (p) => (root ? pathToFileURL(join(root, p)).href : './' + p);
  return { turn: await import(U('v12/turn.mjs')), bots: await import(U('v12/bots.mjs')), view: await import(U('v12/view.mjs')), rng: await import(U('rng.mjs')), load: await import(U('clinch1/load_cl.mjs')) };
}
function play(T, arm, rules = null, on = () => {}) {
  return seeds.map(([fa, fb, s0]) => {
    const C = T.load.loadCL(arm); if (rules) C.rules = { ...C.rules, ...rules };
    const s = T.rng.hashSeed(s0), strips = [];
    const rec = (st, strip, d, k) => { strips.push(JSON.stringify(strip)); on(st, strip, d, k); };
    const A = watch(T.bots.makeLookahead(T.rng.hashSeed(s, 'a')), T.view, rec), B = watch(T.bots.makeLookahead(T.rng.hashSeed(s, 'b')), T.view, rec);
    const { st } = T.turn.runMatch(C, fa, fb, A, B, s, {});
    return JSON.stringify(st.log) + '|' + strips.join(';');
  });
}
const here = await tree(null);
// B1
let tmp = null;
try {
  tmp = mkdtempSync(join(tmpdir(), 'clinch1b_off_'));
  cpSync(HERE, join(tmp, 'engine'), { recursive: true, filter: (p) => !p.includes('node_modules') && !p.endsWith('.jsonl') });
  const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
  const base = execFileSync('git', ['merge-base', 'HEAD', 'origin/main'], { cwd: root, encoding: 'utf8' }).trim();
  for (const f of ['v12/state', 'v12/odds', 'v12/resolve', 'v12/turn', 'v12/bots', 'v12/view', 'clinch1/cl', 'clinch1/load_cl', 'clinch1/sim_cl']) {
    writeFileSync(join(tmp, 'engine', f + '.mjs'), execFileSync('git', ['show', base + ':proto/mmaduel/engine/' + f + '.mjs'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 24 }));
  }
  writeFileSync(join(tmp, 'engine', 'content_clinch1.json'), execFileSync('git', ['show', base + ':proto/mmaduel/engine/content_clinch1.json'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 24 }));
  const them = await tree(join(tmp, 'engine'));
  for (const arm of ['OFF', 'ON']) {
    const a = play(here, arm), b = play(them, arm), same = a.filter((x, i) => x === b[i]).length;
    ok(same === seeds.length, 'B1 clinchBand off, arm ' + arm + ': ' + same + '/' + seeds.length + ' bout logs + public strips byte-identical to the merge base ' + base.slice(0, 9));
  }
} catch (e) { ok(false, 'B1 could not build the merge-base copy: ' + e.message.slice(0, 300)); }
if (tmp) try { rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* temp */ }
// B2 + B3
const BOTS = here.bots;
let inCl = 0, leaked = 0, outCl = 0, outShown = 0, bothKinds = 0, oneKindOff = 0, beliefs = 0;
play(here, 'ON', { clinchBand: 1 }, (st, strip, d, k) => {
  const hide = !!(st.cl && st.cl.bandHide); // the rule is fixed at the turn start (a turn begun in the clinch)
  st.plan.cards.forEach((s) => {
    if (s.tell !== 'ATTACK' || s.revealed || s.start > 3) return;
    const cell = strip[s.start];
    if (hide) { inCl++; if (cell.band != null) leaked++; }
    else { outCl++; if (cell.band) outShown++; }
    if (hide) {
      const B = BOTS.belief(st, 1 - d, cell, st.decks[1 - d]);
      if (!B.length) return;
      beliefs++;
      const kinds = new Set(B.map((b) => here.view.kindBand(b.c, st.rules)));
      if (kinds.has('STRIKE') && kinds.size > 1) bothKinds++;
      const shown = { ...cell, band: here.view.kindBand(st.C[st.inst[s.iid]], st.rules) }; // the same slot as the key-off view shows it
      if (new Set(BOTS.belief(st, 1 - d, shown, st.decks[1 - d]).map((b) => here.view.kindBand(b.c, st.rules))).size === 1) oneKindOff++;
    }
  });
});
ok(inCl > 20 && leaked === 0, 'B2 in the clinch: ' + leaked + ' of ' + inCl + ' covered ATTACK slots showed a band (bar 0, at least 21 seen)');
ok(outCl > 50 && outShown === outCl, 'B2 outside the clinch the band still shows: ' + outShown + '/' + outCl);
ok(beliefs > 10 && bothKinds >= 0.5 * beliefs, 'B3 the bots read the view: in the clinch the belief holds STRIKE and GRAPPLE candidates in ' + bothKinds + ' of ' + beliefs + ' slots (bar: at least half)');
ok(beliefs > 10 && oneKindOff === beliefs, 'B3 the same slots with the band shown (key off): one band only in ' + oneKindOff + '/' + beliefs);
console.log('RESULT: check_clinch1b -> ' + pass + '/' + (pass + fail) + (fail ? ' FAIL' : ' passed'));
process.exit(fail ? 1 : 0);

// MMAWEB1 check (node, no browser): node proto/mmaduel/web/check_web.mjs
// (a) the page's game loop (duel.mjs), driven with bot answers for BOTH seats on 16 seeds, gives the same event log as the
//     engine's runMatch (v12/run.mjs's bout: same seeds, same LOOKAHEAD bots, rules_v13) - the page adds no rule;
//     plus the browser loader builds the same content object as loadV13().
// (b) every option the page offers is in the engine's legal list: strip options pass commitPlan and are exactly the
//     first-level entries of enumeratePlans; answers are the engine's reactOptions; Read slots follow resolveSlot's rule.
// (c) the odds shown equal odds.mjs: hit / crit / chance against oddsFor on enumeratePlans' own projections, the
//     contest against reactionScore - the resolver's attack score, and the first card's hit against the ODDS the engine
//     logs when it resolves.
// Prints MMAWEB CHECK: <passed>/<total>.
import { readFileSync } from 'node:fs';
import { loadV14, RULES_FILE14 } from '../engine/v14/content14.mjs';   // S606: the page plays v14 by default
import { loadV15, RULES_FILE_V15 } from '../engine/v15/content15.mjs';   // V15MIX1: WEB_RULES=v15 checks the ?rules=v15 view
import { loadV16, RULES_FILE_V16 } from '../engine/tourney1/content16.mjs';   // TOURNEY1: WEB_RULES=v16 checks TEST 1.6
import { loadV17, RULES_FILE_V17 } from '../engine/fivefix1/content17.mjs';   // FIVEFIX1: WEB_RULES=v17 checks TEST 1.7
const V17 = process.env.WEB_RULES === 'v17', V16 = process.env.WEB_RULES === 'v16' || V17, V15 = process.env.WEB_RULES === 'v15' || V16, loadV13 = V17 ? loadV17 : V16 ? loadV16 : V15 ? loadV15 : loadV14, RULES_FILE = V17 ? RULES_FILE_V17 : V16 ? RULES_FILE_V16 : V15 ? RULES_FILE_V15 : RULES_FILE14;
import { sigOpts } from '../engine/v15s/sig.mjs';
import { guardOf } from '../engine/v15g/guard.mjs';
import { runMatch, defaultDiscard, commitPlan } from '../engine/v12/turn.mjs';
import { makeLookahead } from '../engine/v12/bots.mjs';
import { enumeratePlans } from '../engine/v12/sim.mjs';
import { cloneState, opp } from '../engine/v12/state.mjs';
import { cardOf, oddsFor, reactionScore, contestOdds, attackScore, ctrlAtt, reactionFits } from '../engine/v12/odds.mjs';
import { reactOptions } from '../engine/v12/resolve.mjs';
import { hashSeed } from '../engine/rng.mjs';
import { buildContent, applyRulings } from './loader.mjs';
import { Duel, FIGHTERS } from './duel.mjs';
import { planOptions, readOptions, answerOptions, contestView, cardNumbers, projections } from './options.mjs';
import * as A2 from '../engine/answer2/a2.mjs';                 // ANSWER3: the second answer (a Read earns it)
import { ansState, counterHTML, answerTip } from './answer3.mjs';
import { HOW_TO_PLAY } from './words.mjs';
const A3N = { second: 0, open: 0 };

const BASE = loadV13();
const RULINGS = JSON.parse(readFileSync(new URL('../engine/rulings.json', import.meta.url), 'utf8'));
const C = applyRulings(BASE, RULINGS);   // the page plays the owner's rulings on top (slots 3, S607)
let pass = 0, total = 0;
const fails = [];
const ok = (cond, what) => { total++; if (cond) pass++; else if (fails.length < 30) fails.push(what); };
const sortKeys = (v) => (Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])])) : v);

// loader
const rj = JSON.parse(readFileSync(RULES_FILE, 'utf8'));
const cjs = JSON.parse(readFileSync(new URL('../engine/' + rj.content.file, import.meta.url), 'utf8'));
ok(JSON.stringify(sortKeys(buildContent(rj, cjs))) === JSON.stringify(sortKeys(BASE)), 'loader: buildContent != loadV13');
ok(C.rules.slots === 3, 'rulings: the strip has 3 places (owner S607)');

const key = (c, z) => c.id + ':' + (z || '-');
function checkCommit(q, tag) {
  const { st, pi } = q;
  const opts = planOptions(st, pi, []);
  // (b) the set of offered first cards == enumeratePlans' first-level set (by card id + target)
  const plans = enumeratePlans(st, pi, 100000);
  const first = new Map();
  for (const p of plans) if (p.length === 1) first.set(key(cardOf(st, p[0].iid), p[0].zone), p[0]);
  const offered = new Set(opts.map((o) => key(o.card, o.zone)));
  ok(offered.size === first.size && [...first.keys()].every((k) => offered.has(k)), tag + ' offered set != enumeratePlans ' + [...offered].join(',') + ' vs ' + [...first.keys()].join(','));
  for (const o of opts) {
    const s = cloneState(st); s.log = null;
    ok(commitPlan(s, pi, [{ iid: o.iid, zone: o.zone }]) === null, tag + ' commitPlan refused ' + key(o.card, o.zone));
    // (c) the numbers against oddsFor on enumeratePlans' projection of the same one-card plan
    const e = first.get(key(o.card, o.zone));
    if (!e) continue;
    const od = oddsFor(e.proj, pi, o.card, o.zone);
    if (o.card.kind === 'STRIKE') ok(od.hit === o.n.hit && od.crit === o.n.crit, tag + ' odds ' + o.id + ' ' + od.hit + '/' + od.crit + ' v ' + o.n.hit + '/' + o.n.crit);
    else if (od && od.chance != null) ok(od.chance === o.n.chance, tag + ' chance ' + o.id + ' ' + od.chance + ' v ' + o.n.chance);
  }
  // two-card plans: the second card's numbers on enumeratePlans' projection after the first
  let n2 = 0;
  for (const p of plans) {
    if (p.length !== 2 || n2 >= 6) continue;
    const c = cardOf(st, p[1].iid), od = oddsFor(p[1].proj, pi, c, p[1].zone);
    if (!od) continue;
    n2++;
    const m = cardNumbers(st, pi, [{ iid: p[0].iid, zone: p[0].zone }], p[1].iid, p[1].zone);
    ok(c.kind === 'STRIKE' ? m.hit === od.hit && m.crit === od.crit : m.chance === od.chance, tag + ' 2nd-card odds ' + c.id);
    const s = cloneState(st); s.log = null;
    ok(commitPlan(s, pi, [{ iid: p[0].iid, zone: p[0].zone }, { iid: p[1].iid, zone: p[1].zone }]) === null, tag + ' 2-card plan refused');
    const later = planOptions(st, pi, [{ iid: p[0].iid, zone: p[0].zone }]);
    ok(later.some((o) => o.iid === p[1].iid || (o.id === c.id && o.zone === p[1].zone)), tag + ' 2nd card not offered ' + c.id);
  }
  return opts;
}
function checkDefence(q, tag) {
  const { st, pi: d, k } = q;
  const P = st.plan, a = opp(d), s = P.cards[k], c = cardOf(st, s.iid);
  // (b) Read slots: every one maps to a card j >= k not uncovered yet; and every such card is offered
  const rs = readOptions(st, d, k);
  for (const t of rs) { const j = P.cards.findIndex((x) => t >= x.start && t < x.start + x.width); ok(j >= k && !P.cards[j].revealed, tag + ' read slot ' + t); }
  ok(st.f[d].reads <= 0 || rs.length === P.cards.filter((x, j) => j >= k && !x.revealed).length, tag + ' read slots missing');
  // (b) answers == the engine's reactOptions (by card id), and (at react) == the engine's offered opts
  let eng = st.f[d].token > 0 ? sigOpts(st, d, c, reactOptions(st, d)) : []; // the engine's resolveSlot: sigOpts(reactOptions)
  if (A2.on(st) && eng.length) eng = A2.filter(st, d, eng, c); // ANSWER3: + the second answer's limits (a Read earns it)
  const ans = answerOptions(st, d, k);
  // ANSWER3 (d): the counter - ANSWERS 1 until a Read this turn, then 2 with the READ: +1 ANSWER tag; a second answer is offered
  // only once it is earned, and the page then lists it
  if (A2.on(st) && s.tell === 'ATTACK') {
    const A = ansState(st.rules, st.f[d]), html = counterHTML(st.rules, st.f[d]);
    ok(A.max === (st.f[d].a2read ? 2 : 1) && html.includes('ANSWERS <b>' + A.max + '</b>') && html.includes('READ: +1 ANSWER') === !!st.f[d].a2read, tag + ' counter ' + A.max + ' / ' + html);
    if (A.used >= 1) { A3N.second++; if (st.f[d].a2read && ans.length) A3N.open++; ok(!ans.length || st.f[d].a2read, tag + ' a second answer offered without a Read'); }
  }
  const ids = (l) => [...new Set(l.map((i) => st.inst[i]))].sort().join(',');
  ok(ids(ans) === ids(eng), tag + ' answers ' + ids(ans) + ' v ' + ids(eng));
  if (q.t === 'react') ok(ids(ans) === ids(q.opts), tag + ' answers v opts');
  // (c) a known card: FULL / PARTIAL / FAIL from the resolver's own pieces
  if (s.revealed && s.tell === 'ATTACK') {
    const att = c.kind === 'STRIKE' ? attackScore(st, a, c, false) : ctrlAtt(st, a, c);
    for (const iid of ans) {
      const rc = cardOf(st, iid), v = contestView(st, d, k, iid);
      if (guardOf(st, rc)) { ok(v.guard === guardOf(st, rc).n && v.perHit === (st.rules.guardPerHit || 0), tag + ' guard view ' + rc.id); continue; } // a Guard has no contest
      if (reactionFits(st, rc, c, s.zone) == null) { ok(v.fail === 100, tag + ' misfit not FAIL'); continue; }
      if (v.sure) { ok(s.readBy && !(st.rules.stakesSpecOnly && rc.basic), tag + ' sure wrongly'); continue; }
      const o = contestOdds(reactionScore(st, d, rc, c, s.zone) - att);
      ok(o.full === v.full && o.partial === v.partial && o.fail === v.fail, tag + ' contest ' + rc.id + ' v ' + c.id);
    }
  }
}

const t0 = Date.now();
let bouts = 0, sameLogs = 0, oddsLog = 0;
for (let i = 0; i < 16; i++) {
  const seed = hashSeed('mmaweb1', i), fa = FIGHTERS[i % 4], fb = FIGHTERS[(i >> 2) % 4], human = i % 2;
  const ref = runMatch(C, fa, fb, makeLookahead(hashSeed(seed, 'a')), makeLookahead(hashSeed(seed, 'b')), seed, {}).st;
  const duel = new Duel(C, { fa, fb, seed, human });
  const hb = makeLookahead(hashSeed(seed, human === 0 ? 'a' : 'b'));
  const firstShown = []; // (c) the first card's hit shown at commit, to meet the ODDS the engine logs
  let q = duel.run(), n = 0;
  while (q) {
    const tag = 'seed ' + i + ' q' + n++;
    let v;
    if (q.t === 'commit') {
      const opts = checkCommit(q, tag);
      v = hb.commit(q.st, q.pi);
      if (v.length) { const o = opts.find((x) => x.iid === v[0].iid && x.zone === v[0].zone) || opts.find((x) => x.id === cardOf(q.st, v[0].iid).id && x.zone === v[0].zone); if (o && o.card.kind === 'STRIKE') firstShown.push({ actNo: q.st.actNo, id: o.id, hit: o.n.hit }); }
    } else if (q.t === 'read') { checkDefence(q, tag); v = hb.read(q.st, q.pi, q.k); }
    else if (q.t === 'react') { checkDefence(q, tag); v = hb.react(q.st, q.pi, q.k, q.opts); }
    else v = defaultDiscard(q.st, q.pi);
    q = duel.answer(v);
  }
  bouts++;
  const same = JSON.stringify(ref.log) === JSON.stringify(duel.log);
  ok(same, 'seed ' + i + ' event log differs from runMatch');
  if (same) sameLogs++;
  for (const fs of firstShown) {
    const ev = duel.log.find((e) => e.t === 'ODDS' && e.a === fs.actNo && e.p === human && e.card === fs.id && e.hit != null);
    const slot = duel.log.find((e) => e.t === 'SLOT' && e.a === fs.actNo && e.p === human && e.k === 0);
    if (!ev || !slot || slot.card !== fs.id) continue;
    oddsLog++;
    ok(ev.hit === fs.hit, 'seed ' + i + ' act ' + fs.actNo + ' shown hit ' + fs.hit + ' v logged ' + ev.hit);
  }
}

// MMAART1 (S607): the clip table - every card id of content_v14 and content_v15 has an entry in clips.mjs (a clip, an answer,
// an explicit HOLD or a ground card), and every run a card names exists in the old page's img/anim/frames.json.
{
  const { CLIPS, runsNamed, ALWAYS, CARD_ART } = await import('./clips.mjs');
  const ANIM = JSON.parse(readFileSync(new URL('../../twohands/img/anim/frames.json', import.meta.url), 'utf8')).runs;
  const ids = new Set();
  for (const f of ['content_v14.json', 'content_v15.json', 'content_v16.json', 'content_v17.json']) for (const c of JSON.parse(readFileSync(new URL('../engine/' + f, import.meta.url), 'utf8')).cards) ids.add(c.id);
  let clip = 0, hold = 0, ground = 0;
  for (const id of ids) {
    const e = CLIPS[id];
    ok(!!e, 'clips: no entry for card ' + id);
    if (!e) continue;
    if (e.hold || e.ground) hold++; else clip++;
    if (e.ground) ground++;
    for (const r of runsNamed(id)) ok(!!ANIM[r], 'clips: ' + id + ' names run ' + r + ' that is not in img/anim/frames.json');
    if (CARD_ART[id]) ok(readFileSync(new URL('../../twohands/img/cards_b/' + CARD_ART[id] + '.webp', import.meta.url)).length > 1000, 'clips: painting missing for ' + id);
  }
  for (const r of ALWAYS) ok(!!ANIM[r], 'clips: the page needs run ' + r);
  console.log('MMAART CLIPS: ' + ids.size + ' cards, ' + clip + ' with a clip, ' + hold + ' HOLD (' + ground + ' of them ground cards, played on the mat from above)');
}
// MMAART2 (S607): every status the engine can set has our icon, and every way a bout can end has its finish sequence.
// (a) each fighter field the engine's snapshots carry is a known resource or a status in showdata.STATUS_FIELDS; each status
// key has its file img/status/<file>.svg (an SVG with a viewBox); (b) every method the engine's sources can end a bout with
// (stop(st, winner, 'METHOD') and decideBout13's DECISION / DRAW) has a FINISH entry whose icon file exists, with a look
// show.mjs plays; (c) the ink stamp words, the hit sprites and the arena files exist and stay light (under 300 KB).
{
  const { STATUS, STATUS_FIELDS, NOT_STATUS, FINISH, STAMP_WORDS } = await import('./showdata.mjs');
  const { readdirSync, statSync, existsSync } = await import('node:fs');
  const img = (p) => new URL('./img/' + p, import.meta.url);
  const fields = new Set();
  for (let i = 0; i < 8; i++) {
    const seed = hashSeed('mmaart2', i), d = new Duel(C, { fa: FIGHTERS[i % 4], fb: FIGHTERS[(i + 1 + (i >> 2)) % 4], seed, human: 0 }), hb = makeLookahead(hashSeed(seed, 'a'));
    let q = d.run();
    while (q) q = d.answer(q.t === 'commit' ? hb.commit(q.st, q.pi) : q.t === 'read' ? hb.read(q.st, q.pi, q.k) : q.t === 'react' ? hb.react(q.st, q.pi, q.k, q.opts) : defaultDiscard(q.st, q.pi));
    for (const s of d.snaps) for (const f of s.f) for (const k of Object.keys(f)) fields.add(k);
  }
  for (const k of fields) ok(k in STATUS_FIELDS || NOT_STATUS.includes(k), 'status: the engine sets fighter field ' + k + ' and the page has no icon (or resource entry) for it');
  for (const k of new Set(Object.values(STATUS_FIELDS))) ok(!!STATUS[k], 'status: ' + k + ' has no STATUS entry');
  for (const [k, v] of Object.entries(STATUS)) { const u = img('status/' + v.file + '.svg'); ok(existsSync(u) && /<svg[^>]*viewBox/.test(readFileSync(u, 'utf8')), 'status: no icon file for ' + k); }
  const hudSrc = readFileSync(new URL('./hud.mjs', import.meta.url), 'utf8');
  for (const k of new Set([...hudSrc.matchAll(/'(RATTLED|WINDED|LIMPING|GASSED|CAGE|FOCUS|OPENING|COMBO|SURECRIT|OFFBAL|CHOPPED|RIBS|GUARD)'/g)].map((m) => m[1]))) ok(!!STATUS[k], 'status: the panel shows ' + k + ' with no icon');
  const methods = new Set();
  for (const dir of ['v12', 'v13', 'v14', 'v15', 'v15g', 'v15s']) {
    const p = new URL('../engine/' + dir + '/', import.meta.url);
    if (!existsSync(p)) continue;
    for (const f of readdirSync(p).filter((x) => x.endsWith('.mjs'))) {
      const src = readFileSync(new URL(f, p), 'utf8');
      for (const m of src.matchAll(/stop\(st,\s*[^,]+,\s*'([A-Z_]+)'\)/g)) methods.add(m[1]);
      for (const m of src.matchAll(/method:\s*winner < 0 \? '([A-Z_]+)' : '([A-Z_]+)'/g)) { methods.add(m[1]); methods.add(m[2]); }
    }
  }
  const showSrc = readFileSync(new URL('./show.mjs', import.meta.url), 'utf8'), css = readFileSync(new URL('./show.css', import.meta.url), 'utf8');
  for (const m of methods) {
    const f = FINISH[m];
    ok(!!f, 'finish: the engine can end a bout by ' + m + ' and there is no finish sequence for it');
    if (!f) continue;
    ok(existsSync(img('fx/' + f.icon + '.svg')), 'finish: icon file missing for ' + m);
    ok(['ko', 'tko', 'sub', 'dec'].includes(f.look) && (f.look === 'dec' ? /look === 'dec'/.test(showSrc) : new RegExp('\\.fin\\.' + f.look + '\\b').test(css)), 'finish: the look ' + f.look + ' of ' + m + ' is not played');
  }
  ok(methods.size >= 6, 'finish: found only ' + methods.size + ' methods in the engine');
  for (const w of STAMP_WORDS) ok(new RegExp('\\.ink\\.w-' + w.toLowerCase() + '\\b').test(css), 'stamp: no ink colour for ' + w);
  for (const f of ['fx/impact_jab.svg', 'fx/impact_power.svg', 'fx/impact_crit.svg', 'fx/sweat_drop.svg', 'fx/stamp_frame.svg', 'arena/ropes.webp', 'arena/truss.svg', 'arena/banner.svg']) ok(existsSync(img(f)), 'asset missing: ' + f);
  let n = 0, kb = 0;
  for (const d of ['status', 'fx', 'arena']) for (const f of readdirSync(img(d))) { const b = statSync(img(d + '/' + f)).size; n++; kb += b / 1024; ok(b < 300 * 1024, 'asset over 300 KB: ' + d + '/' + f); }
  console.log('MMAART2 SHOW: ' + Object.keys(STATUS).length + ' status icons, ' + methods.size + ' finish methods (' + [...methods].join(' ') + '), ' + n + ' art files ' + kb.toFixed(0) + ' KB');
}
// REVIEWFIX1 (S608): the REVIEW608 defects (check_fix1.mjs)
{ const { checkFix1 } = await import('./check_fix1.mjs'); const n = checkFix1(C, ok); console.log('REVIEWFIX1: ' + JSON.stringify(n)); }
// FIVEFIX1 (S608): the critics' five fixes - clicks a turn, the range sentence, the why line, the first-bout bot (check_ff1.mjs)
{ const { checkFF1 } = await import('./check_ff1.mjs'); const n = await checkFF1(C, ok); console.log('FIVEFIX1: ' + JSON.stringify(n)); }
// ANSWER3 (S608): the ruling is on (rulings.json), the page met second-answer windows and opened the earned ones; the words say it
ok(C.rules.answersPerTurn === 2 && C.rules.answer2Read === 1, 'ANSWER3: the ruling answersPerTurn 2 + answer2Read 1 is on');
ok(C.rules.answer2Feed === (V16 ? 0 : 1), 'TOURNEY1B: the Boxer fix BX2 (answer2Feed) is ' + C.rules.answer2Feed + ' - on for v14 / v15, off on TEST 1.6 (rules_v16 rulingsSkip)');
ok(A3N.second > 0 && A3N.open > 0, 'ANSWER3: second-answer windows ' + A3N.second + ', opened after a Read ' + A3N.open);
ok(HOW_TO_PLAY.some(([k, t]) => k === 'HIS TURN' && /SECOND answer/.test(t)) && /SECOND answer/.test(answerTip(C.rules).does), 'ANSWER3: HOW TO PLAY "HIS TURN" and the ANSWER tooltip name the second answer');
console.log('ANSWER3 PAGE: second-answer windows ' + A3N.second + ', opened after a Read ' + A3N.open);
// TOURNEY1B bug 1 (S608): on the ground the floor layer (#gwrap in #stagebox, later in the page than #top) must paint UNDER the top HUD:
// a rule lifts #top (z-index > 0) while #stage has .gnd, and no layer of the stage sets a z-index of its own above it. The browser
// check with the page's own camera frames: docs/tourney1b/check_ground_hud.py.
{
  const css = readFileSync(new URL('./mmaduel.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const lift = /#frame:has\(#stage\.gnd\)\s+#top\s*\{[^}]*z-index:\s*(\d+)/.exec(css), zTop = lift ? +lift[1] : 0;
  const stageZ = [...css.matchAll(/([^{}]*(?:#stage|#ring|#gwrap|#gmat|#gimg)[^{}]*)\{([^}]*)\}/g)].map((m) => [m[1].trim(), /z-index:\s*(\d+)/.exec(m[2])]).filter(([sel, z]) => z && !/#top|#frame:has/.test(sel) && /#stage\b|#ring|#gwrap|#gmat|#gimg/.test(sel.split(/\s+/).pop()));
  ok(zTop > 0, 'TOURNEY1B ground HUD: no rule lifts #top above the stage on the ground (#gwrap paints over names, health, breath, round, Reads)');
  ok(stageZ.every(([, z]) => +z[1] < zTop), 'TOURNEY1B ground HUD: a stage layer sits at or above the HUD: ' + stageZ.map(([s, z]) => s + ' ' + z[1]).join(', '));
}
console.log('bouts', bouts, '| logs equal to runMatch', sameLogs + '/' + bouts, '| first-card hit v logged ODDS', oddsLog, '|', ((Date.now() - t0) / 1000).toFixed(1) + 's');
for (const f of fails) console.log('FAIL', f);
console.log('MMAWEB CHECK: ' + pass + '/' + total + (V17 ? ' (rules v17)' : V16 ? ' (rules v16)' : V15 ? ' (rules v15)' : ''));
process.exitCode = pass === total ? 0 : 1;

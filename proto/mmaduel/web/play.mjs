// MMAWEB1 page controller: the pick screen, one bout on duel.mjs, the events played out one by one with their effects,
// then the question the engine asks (commit -> read -> react -> discard, the engine's own order, for MMAPORT3 to copy).
import { loadBrowser, currentRules, RULESETS, rulesTag, RULES_DEFAULT } from './loader.mjs';
import { kdWords, turnHint, boutNumber, pickNumber } from './reviewfix2.mjs';   // REVIEWFIX2: the REVIEW609 defects
import { Duel, FIGHTERS, snap } from './duel.mjs';
import { Stage } from './stage.mjs';
import { sceneFor } from './stage_art.mjs';   // MMAART1: the log -> the rendered clip
import { holoReady } from './holo.mjs';   // MMAART1: our holo (the panels, the cards)
import { initSound, play as sfx, hitSound, setSound, soundOn, warmSounds } from './sound.mjs';   // MMAART1: the old page's sounds
import { renderHud } from './hud.mjs';
import { renderBoard } from './board.mjs';
import { initTips, hideTip } from './tip.mjs';
import { initFx, ribbon, floatNum, wait, clearRibbons, setSpeed } from './fx.mjs';
import { VERSION, CHANGES } from './version.mjs';
import { cells, leftPanel, rightPanel, tipFor, numLine } from './turnui.mjs';
import { ansState } from './answer3.mjs';   // ANSWER3: a Read earns a second answer
import { placesOf, kdCostLine } from './kdcost.mjs';   // COMEBACK2: knockdowns worth more (TEST 1.5kd)
import { pickHTML, endHTML } from './screens.mjs';
import { initHudEdit } from './hudedit.mjs';
import { initHelp } from './help.mjs';
import { initMenu } from './menu.mjs';   // S607: intro, main menu, settings, pause (owner: 'build a proper intro/landing/menu')
import { logHTML } from './flog.mjs';
import { planOptions, forTarget, targetOpts, repair, cardNumbers, planAP, planSlots, whyNot, targetOf, answerOptions } from './options.mjs';
import { POS, fizzleWhy, does } from './words.mjs';
import { fizzleExtra, emptyWhy, refusedWhy } from './rulefix.mjs';   // RULEFIX1: taxed fizzles, empty cards, an answer that did nothing
import { makeLookahead } from '../engine/v12/bots.mjs';
import { defaultDiscard } from '../engine/v12/turn.mjs';
import { cardOf } from '../engine/v12/odds.mjs';
import { hashSeed } from '../engine/rng.mjs';
import { initArena, flashCrowd } from './arena.mjs';   // MMAART2: the crowd, the ropes, the truss, the flashes
import { initHitFx, impact, knockdownMoment, slotHit, push, release } from './hitfx.mjs';   // MMAART2: hits you feel
import { initShow, opening, roundSlam, roundCard, finish } from './show.mjs';   // MMAART2: tale of the tape, round cards, finishes
import { boardFx, resetBoardFx } from './cardfx.mjs';   // MMAART2: cards that move
import { initGauntlet, gauntletOpen, gauntletOver, gauntletTip, startRun } from './gauntlet.mjs';   // DECKPICK1: the gauntlet mode
import { difficulty, learnerBot, noteBout, coachOn, coachDone, coachAgain, coachHTML, savedSpeed, saveSpeed, rangeFacts } from './fivefix.mjs';   // FIVEFIX1

const $ = (s) => document.querySelector(s);
const QS = new URLSearchParams(location.search);
const SHORT = { boxer: FIGHTERS[0], kickboxer: FIGHTERS[1], wrestler: FIGHTERS[2], bjj: FIGHTERS[3] };
const shortOf = (fid) => Object.keys(SHORT).find((k) => SHORT[k] === fid);
const seedNum = (s) => (/^\d+$/.test(String(s)) ? Number(s) >>> 0 : hashSeed(String(s)));
const DELAY = { START: 320, SLOT: 430, READ: 700, REACT: 560, CONTEST: 560, MISS: 560, DMG: 600, KNOCKDOWN: 1200, CONTROL_OK: 760, FAILED: 560,
  FIZZLE: 620, BAITED: 620, REF_STANDUP: 1200, ROUND_END: 1600, CLINCH_BREAK: 480, PIVOT_OUT: 420, END: 380, LIMPING: 520, RIDE_ADVANCE: 520,
  GUARD_SET: 420, GUARD_SOAK: 420, METER: 260, METER_PAY: 380 };   // V15MIX1: the Guard pips drain one by one, the meters move
export const U = { C: null, duel: null, human: 0, ids: null, names: null, R: null, seed: '', speed: 1, skip: false, shown: 0, decor: null,
  draft: [], focus: -1, pickT: null, hints: (() => { try { return localStorage.getItem('pc_hints') === '1'; } catch (e) { return false; } })(), handOpen: false, msg: null, pending: null, busy: false, auto: null, ghost: null, q: null, goLines: {}, pick: null, freeze: QS.has('freeze') };
let stage = null;
const fresh = () => ({ pi: -1, cur: -1, curK: -1, stamps: {}, answers: {}, odds: {}, lines: {}, crit: false });

function fit() {
  const k = Math.min(innerWidth / 1920, innerHeight / 1080), f = $('#frame');
  f.style.transform = 'scale(' + k + ')';
  f.style.left = Math.max(0, (innerWidth - 1920 * k) / 2) + 'px';
}
async function boot() {
  fit(); addEventListener('resize', fit);
  const { C, version } = await loadBrowser('../engine/');
  C.rulesVersion = version; C.rulesKey = currentRules(); U.C = C;
  await holoReady;
  if (C.rules.sigStyle || C.rules.guardPool) $('#frame').classList.add('v15');   // V15MIX1: the meter / Guard row under each panel
  stage = new Stage($('#stage'), (t) => onTarget(t));
  initArena($('#frame'), { freeze: U.freeze }); initHitFx($('#frame'), stage, U, { freeze: U.freeze }); initShow($('#frame'), stage);
  await initGauntlet({ U, start, showPick, setRules });
  initTips($('#frame'), (k) => (k.startsWith('g') ? gauntletTip(k) : k === 'res:CHANGES' ? { title: 'WHAT CHANGED', rows: CHANGES.map((c) => ['v' + c[0], '']), foot: CHANGES[0][1] } : k === 'res:RULESET' ? { title: 'RULES', rows: [], foot: 'Which rules the fight uses. LIVE is the game as it plays now; TEST is the next rules being tried. Your pick stays in the address, so a link plays the same rules.' } : k.startsWith('rv:') ? { title: 'RULES ' + rulesTag(RULESETS.find((r) => r.v === k.slice(3)) || { v: k.slice(3) }), rows: [], foot: (RULESETS.find((r) => r.v === k.slice(3)) || {}).line || '' } : k === 'res:SEED' ? { title: 'BOUT No.', rows: [], foot: 'The number deals the cards and the computer\'s dice. The same number and the same choices play the same bout.' } : tipFor(U, k)));
  initFx($('#frame'), { freeze: U.freeze });
  initHudEdit($('#frame'));
  initHelp($('#frame'));   // S607: HOW TO PLAY
  $('#frame').addEventListener('coach-again', () => { coachAgain(); U.coach = 0; if (U.q) rerender(); });   // FIVEFIX1
  initMenu($('#frame'), { U, showPick, start, gauntletOpen, setRules, rerender: () => U.q && rerender() });   // S607: the front end
  initSound($('#frame'));
  $('#frame').addEventListener('click', onClick);
  addEventListener('keydown', onKey);
  $('#ver').textContent = 'v' + VERSION;
  U.speed = savedSpeed();   // FIVEFIX1: SPEED remembered between bouts
  if (QS.has('fast')) U.speed = 40;
  setSpeed(U.speed);
  U.pick = { you: SHORT[QS.get('you')] || FIGHTERS[0], him: SHORT[QS.get('him')] || FIGHTERS[3], seed: QS.get('seed') || String(Math.floor(Math.random() * 900000) + 100000) };
  $('#loading').remove();
  if (QS.has('gauntlet')) { const g = SHORT[QS.get('gauntlet')] || FIGHTERS.find((f) => f === 'fighter_' + QS.get('gauntlet')); if (QS.get('go') === '1') startRun(g || FIGHTERS[0], seedNum(QS.get('seed') || '1')); else gauntletOpen(g, QS.has('seed') ? seedNum(QS.get('seed')) : null); return; }
  if (QS.get('go') === '1' || QS.has('auto')) start(U.pick.you, U.pick.him, U.pick.seed); else showPick();
}
function warmArt(you, him) { warmSounds(); return stage.art.ready.then(() => stage.art.warmBout([...(U.C.decks[you] || []), ...U.C.basics], [...(U.C.decks[him] || []), ...U.C.basics])); }   // MMAART1: the frames a bout needs
// REVIEWFIX2 6 (REVIEW609: a rules click on the pick screen reloaded the page to the title): the rules switch in place - the
// content is loaded again, the address keeps the set (url), the pick screen and both picks stay.
export async function setRules(v, url = true) {
  if (!RULESETS.some((r) => r.v === v) || (U.C && v === U.C.rulesKey)) return U.C;
  const { C, version } = await loadBrowser('../engine/', v);
  C.rulesVersion = version; C.rulesKey = v; U.C = C;
  $('#frame').classList.toggle('v15', !!(C.rules.sigStyle || C.rules.guardPool));
  if (url) { const p = new URLSearchParams(location.search); if (v === RULES_DEFAULT) p.delete('rules'); else p.set('rules', v); p.delete('go'); history.replaceState(null, '', '?' + p.toString()); }
  return C;
}
const newNo = () => String(Math.floor(Math.random() * 900000) + 100000);
const keepNo = () => { const i = $('#seedIn'), t = i ? i.value.trim() : ''; if (t && t !== U.pick.seed) { U.pick.seed = t; U.pick.typed = true; } };   // a typed number survives a click on a fighter or the rules
function showPick() { if (!U.pick.typed) U.pick.seed = pickNumber(U.pick.seed, U.fought, newNo); warmArt(U.pick.you, U.pick.him); $('#end').classList.add('hidden'); $('#pick').classList.remove('hidden'); $('#pick').innerHTML = pickHTML(U.C, U.pick); }
function showEnd() { if (!U.counted && !U.auto) { U.counted = true; noteBout(); coachDone(); } if (U.gauntlet) return gauntletOver(U.duel.st); $('#end').classList.remove('hidden'); $('#end').innerHTML = endHTML(U, U.duel.st); }

// opts (DECKPICK1, the gauntlet): { duel, names, gauntlet } - a prepared Duel (run deck, his boosters) and the names shown
export async function start(you, him, seed, opts = {}) {   // REVIEWFIX2 10: U.fought - the pick screen never offers this number again by itself
  U.seed = String(seed); U.ids = [you, him]; U.fought = U.seed; if (U.pick) U.pick.typed = false; U.names = opts.names || [U.C.fighters[you].name, U.C.fighters[him].name];
  U.gauntlet = opts.gauntlet || null;
  U.bio = opts.bio || null;   // S610: a Gauntlet opponent's nickname / country / ring intro (the tale of the tape)
  // FIVEFIX1 item 3: the very first bout (and DIFFICULTY Learner) is against the one-step bot (GREEDY); Fighter = LOOKAHEAD
  U.diff = QS.get('diff') || (QS.has('auto') ? 'fighter' : difficulty());
  U.duel = opts.duel || new Duel(U.C, { fa: you, fb: him, seed: seedNum(seed), human: 0, makeBot: U.diff === 'learner' ? () => learnerBot() : null });
  U.coach = !U.gauntlet && !QS.has('auto') && (QS.has('coach') || (!QS.has('fast') && coachOn())) ? 0 : -1; U.drops = []; U.lastT = null; U.counted = false;
  U.ghost = makeLookahead(hashSeed(seedNum(seed), 'a'));
  U.auto = QS.has('auto') ? U.ghost : null;
  if (!U.gauntlet) history.replaceState(null, '', '?you=' + shortOf(you) + '&him=' + shortOf(him) + '&seed=' + encodeURIComponent(seed) + '&go=1' + (QS.has('auto') ? '&auto=1' : '') + (U.freeze ? '&freeze=1' : '') + (U.C.rulesKey && U.C.rulesKey !== RULES_DEFAULT ? '&rules=' + encodeURIComponent(U.C.rulesKey) : ''));   // REVIEWFIX2 6: the rules shown, not the address it opened with
  U.shown = 0; U.decor = fresh(); U.draft = []; U.focus = -1; U.pending = null; U.refAns = null; U.notes = []; U.msg = null; U.handOpen = false;
  $('#pick').classList.add('hidden'); $('#end').classList.add('hidden'); clearRibbons();
  U.bell = true; U.opening = true; resetBoardFx(); warmArt(you, him);
  await advance(() => U.duel.run());
}
async function advance(fn) {
  U.busy = true; hideTip();
  const q = fn();
  U.R = U.duel.st.rules;
  await play();
  U.busy = false;
  return onQuestion(q);
}
async function play() {
  const log = U.duel.log, snaps = U.duel.snaps;
  for (; U.shown < log.length; U.shown++) {
    const ev = log[U.shown], s = snaps[U.shown], live = U.speed < 8 && !U.skip;
    // MMAART2: before the first turn of a round - the tale of the tape (round 1) and the ROUND n slam with the bell
    if (ev.t === 'START' && U.bell && live) { render(s, null); if (U.opening) await opening(U); await roundSlam(U, s.round); U.bell = false; }
    if (ev.t === 'START') U.opening = false;
    apply(ev, s, false);
    render(s, null);
    // MMAART1: a card that resolves plays its clip; the page goes on at the clip's contact (the stamps and numbers land with the hit)
    const job = U.speed < 8 && !U.skip ? sceneFor(stage.art.ANIM, log, snaps, U.shown, U.human) : null;
    if (job) {
      stage.art.speed = U.speed; const hj = slotHit(log, U.shown), h = stage.art.run(job); await Promise.race([h.contact, wait(2200)]);
      if (hj && !U.skip) fireHit(hj);   // MMAART2: the impact lands on the clip's contact frame
    }
    if (ev.t === 'ROUND_END' && live) await roundCard(U, s, ev.r);   // MMAART2
    if (ev.t === 'OVER' && live) await finish(U, U.duel.st);
    const d = (DELAY[ev.t] || 0) / U.speed;
    if (d && !U.skip) await wait(d);
  }
  if (!U.skip && U.speed < 8) await Promise.race([stage.art.chain, wait(3000)]);   // the men back in their guard before the question
  U.skip = false;
}
export function botAnswer(bot, q) {
  return q.t === 'commit' ? bot.commit(q.st, q.pi) : q.t === 'read' ? bot.read(q.st, q.pi, q.k) : q.t === 'react' ? bot.react(q.st, q.pi, q.k, q.opts) : defaultDiscard(q.st, q.pi);
}
async function onQuestion(q) {
  U.q = q;
  if (!q) { render(snap(U.duel.st, U.human), null); if (U.duel.over) showEnd(); return; }
  const st = q.st;
  if (U.auto) { render(snap(st, U.human), q); await wait(350 / U.speed); return answer(botAnswer(U.auto, q)); }
  const mine = U.pending && U.pending.act === st.actNo && U.pending.k === q.k;
  if (q.t === 'read') {
    const s = st.plan.cards[q.k];
    // The page stops at the first card of his turn (to Read ahead) and at each attack; elsewhere it goes on by itself.
    if (mine || st.f[q.pi].token <= 0 || (s.tell !== 'ATTACK' && q.k > 0)) return answer(null);
  }
  if (q.t === 'react' && mine) { const v = U.pending.iid; U.pending = null; return answerRx(q, v); }
  // FIVEFIX1 item 1: no "drop one" stop - the hand keeps 7, the engine's own pick drops one, said on screen and in the log
  if (q.t === 'discard') { const v = defaultDiscard(st, q.pi); U.drops.push({ at: U.duel.log.length, name: cardOf(st, v).name }); ribbon('DROPPED ' + cardOf(st, v).name.toUpperCase(), 'flat', 0, 'your hand holds ' + st.rules.handLimit, 900); return answer(v); }
  // FIVEFIX1 item 1: his turn with no attack anywhere on his strip plays itself (nothing to answer)
  if (q.t === 'read' && !st.plan.cards.some((x, j) => j >= q.k && x.tell === 'ATTACK')) return answer(null);
  U.pending = null;
  if (q.t === 'commit') { U.draft = []; U.focus = -1; U.pickT = null; U.msg = null; U.handOpen = false; }
  render(snap(st, U.human), q);
}
function answer(v) { if (U.busy) return; return advance(() => U.duel.answer(v)); }
// RULEFIX1 B: an answer the engine did not take (his hidden card forbade it) is noted and said once his card is shown
function answerRx(q, v) {
  if (v != null && !q.opts.includes(v)) U.refAns = { act: q.st.actNo, k: q.k, id: cardOf(q.st, v).id, why: refusedWhy(q.st, q.pi, q.k, v) };
  return answer(v);
}

// MMAART2: one hit's effects (impact, sweat, frame, shake, crit number; a knockdown: slow motion + push-in, the crowd's flashes)
function fireHit(hj) {
  const D = U.decor; (D.fx || (D.fx = {}))[hj.j] = true;
  const pt = impact(hj.victim, hj.zone, hj.d, hj.crit);
  if (hj.kd) { D.kdFx = true; knockdownMoment(pt); flashCrowd(10, 900); } else if (hj.crit) flashCrowd(4, 500);
}
// ---- events -> what the board, the stage and the panels show
const whoName = (a) => (a ? (a.by === U.human ? 'YOUR ' : 'HIS ') + U.C.cards[a.id].name.toUpperCase() : '');
const hpEl = (p, z) => document.querySelector((p === U.human ? '#pYou' : '#pHim') + ' [data-hp="' + z + '"]');
function finishSlot(s) {
  const D = U.decor, P = s.plan;
  if (!P || D.curK < 0 || !P.cards[D.curK]) return;
  const x = P.cards[D.curK];
  if (D.stamps[x.start]) return;
  const c = U.C.cards[x.id], f = s.f[P.pi], none = emptyWhy(c, D.before && D.before.f[P.pi], f, U.R);   // RULEFIX1 F (REVIEWFIX2 2: by the rule)
  if (none) { D.stamps[x.start] = { txt: none.toUpperCase(), cls: 'miss' }; return; }
  const t = c.kind === 'MOVE' ? (c.effect_id ? 'OFF THE CAGE' : s.clinch ? 'CLINCH' : 'RANGE ' + s.range)
    : c.kind === 'RECOVERY' ? '+' + (c.amount || 0) + ' BREATH' : c.kind === 'FEINT' ? 'NOT BITTEN · NEXT +1' : c.kind === 'DISENGAGE' ? 'STOOD UP'
    : c.kind === 'MOMENTUM' ? 'POWERED UP' : ['SETUP', 'SPECIAL'].includes(c.kind) ? 'SET' : 'DONE';
  D.stamps[x.start] = { txt: t, cls: c.kind === 'RECOVERY' ? 'sta' : 'set' };
  void f;
}
function apply(ev, s, quiet) {
  let D = U.decor;
  const H = U.human, P = s.plan, at = (k) => (P && P.cards[k] ? P.cards[k].start : -1);
  const ra = U.refAns;   // RULEFIX1 B: his card is shown now - your answer did nothing (the stamp); at the slot's end the ribbon and a log line say why
  if (ra && P && s.actNo === ra.act && P.cards[ra.k] && P.cards[ra.k].revealed && !ra.stamped) { ra.stamped = true; D.answers[at(ra.k)] = { id: ra.id, by: H, span: P.cards[ra.k].width, stamp: { txt: 'NO EFFECT', cls: 'bad' } }; }
  if (ra && ra.stamped && /^(SLOT|END|FIZZLE|ROUND_END|OVER)$/.test(ev.t)) {
    U.refAns = null; (U.notes || (U.notes = [])).push({ at: U.shown, html: 'your ' + U.C.cards[ra.id].name.replace(' (basic)', '') + ' did nothing: ' + ra.why });
    if (!quiet) ribbon('YOUR ANSWER DID NOTHING', 'flat', 1, ra.why, 2600);
  }
  switch (ev.t) {
    case 'START': U.decor = D = fresh(); D.pi = ev.p; if (!quiet && U.bell) sfx('bellStart', 0.8); U.bell = false; break;
    case 'COMMIT': D.pi = ev.p; if (ev.p === H) D.lines = U.goLines || {}; break;
    case 'SLOT': finishSlot(s); D.cur = at(ev.k); D.curK = ev.k; D.before = s; break;
    case 'READ': if (!quiet && ev.p !== H) ribbon('HE READ YOUR ' + U.C.cards[ev.card].name.toUpperCase(), 'flat', 1, 'a sure stop if his answer fits', 1300); break;
    case 'REACT': D.answers[at(ev.k)] = { id: ev.card, by: ev.p, span: P.cards[ev.k].width, read: ev.read, stamp: null }; break;
    case 'CONTEST': {
      const a = D.answers[D.cur];
      if (!a) break;
      a.res = ev.res;
      if (!quiet && ev.res === 'FULL') { D.snd = true; sfx(/slip|step_out|frame/.test(ev.card) ? 'miss' : 'block', 0.8); }
      const who = a.by === H ? 'YOU ' : 'HE ';
      a.stamp = ev.res === 'FULL' ? { txt: who + 'STOPPED IT', cls: 'good' } : ev.res === 'PARTIAL' ? { txt: who + 'TOOK SOME OFF', cls: 'mid' } : { txt: ev.fit ? who + 'WAS BEATEN' : who + 'GUESSED WRONG', cls: 'bad' };
      if (ev.res === 'FULL') D.stamps[D.cur] = { txt: 'STOPPED · ' + whoName(a), cls: 'stop', w: /slip|step_out|frame/.test(ev.card) ? 'SLIPPED' : 'BLOCKED' };
      break;
    }
    case 'ODDS': D.odds[D.cur] = ev.hit != null ? ev.hit : ev.chance; break;
    case 'CRIT': D.crit = true; break;
    case 'DMG': {
      if (P && ev.p === P.pi) {
        const a = D.answers[D.cur], cut = a && (a.res === 'FULL' || a.res === 'PARTIAL');
        const gs = D.gs && D.gs.zone !== 'CONTROL' ? ' · GUARD -' + D.gs.d : ''; D.gs = null; // V15MIX1 (the pips by the panel show what is left)
        D.stamps[D.cur] = ev.d > 0 ? { txt: (D.crit ? 'CRIT ' : 'HIT ') + ev.d + (cut ? ' · ' + whoName(a) + ' TOOK SOME' : '') + gs, cls: D.crit ? 'crit' : 'hit', w: D.crit ? 'CRIT' : 'LANDED' } : { txt: gs ? 'GUARD TOOK IT' : 'BLOCKED · ' + whoName(a), cls: 'stop', w: 'BLOCKED' };
        if (!quiet && ev.d > 0 && !(D.fx && D.fx[U.shown])) impact(1 - ev.p, ev.z, ev.d, D.crit);   // MMAART2 (no clip played it)
        if (!quiet && ev.d > 0) { stage.hit(1 - ev.p, ev.z, D.crit); floatNum(hpEl(1 - ev.p, ev.z), '-' + ev.d, 'dmg'); hitSound(ev.z, ev.d, D.crit); }
        else if (!quiet && !D.snd) sfx('block', 0.8);
        D.snd = false;
        D.crit = false;
      } else if (P) {
        const a = D.answers[D.cur];
        if (a) a.stamp = { txt: (ev.p === H ? 'YOU HIT BACK ' : 'HE HIT BACK ') + ev.d, cls: 'good' };
        if (!quiet) { impact(1 - ev.p, ev.z, ev.d, false); stage.hit(1 - ev.p, ev.z, false); floatNum(hpEl(1 - ev.p, ev.z), '-' + ev.d, 'dmg'); hitSound(ev.z, ev.d, false); }
      }
      break;
    }
    case 'MISS': if (!quiet && !D.snd) sfx('miss', 0.7); D.snd = false; D.stamps[D.cur] = { txt: (ev.p === H ? 'YOU MISSED' : 'HE MISSED') + ' · HAD ' + ev.hit + '% TO HIT', cls: 'miss', w: 'MISSED' }; break;
    case 'FAILED': D.stamps[D.cur] = { txt: (ev.p === H ? 'YOURS FAILED' : 'HIS FAILED') + ' · HAD ' + ev.ch + '% TO WORK', cls: 'miss' }; break;
    case 'FIZZLE': {
      finishSlot(s);
      const k = P ? P.cards.findIndex((x) => x.fizzled && !D.stamps[x.start]) : -1;
      if (k >= 0) { D.cur = at(k); D.curK = k; D.stamps[D.cur] = { txt: 'FIZZLED · ' + fizzleWhy(U.C.cards[ev.card], ev.at, s.range, s.f[ev.p].sta, s.f[ev.p].mom, fizzleExtra(U.R, s, ev.p, U.C.cards[ev.card], H)).toUpperCase(), cls: 'miss' }; }
      break;
    }
    case 'CONTROL_OK': {
      const c = U.C.cards[ev.card], mine = ev.p === H, side = mine ? 0 : 1;
      const name = { TAKEDOWN: 'TAKEDOWN', CLINCH: 'CLINCH', PULL_GUARD: 'GUARD PULLED', SUB: 'SUB ' + ev.sub + '/' + U.R.subMax, ESCAPE: 'ESCAPED', STANDUP: 'BACK UP', CAGE: 'ON THE CAGE', FOLLOW: 'FOLLOWED DOWN', GROUND: (POS[ev.pos] || ev.pos).toUpperCase() }[c.kind] || 'DONE';
      D.stamps[D.cur] = { txt: name, cls: 'ctl' };
      if (!quiet) {
        if (c.kind === 'TAKEDOWN') { sfx('fall', 0.6); flashCrowd(5, 600); }
        if (c.kind === 'TAKEDOWN') ribbon(mine ? 'YOUR TAKEDOWN' : 'HIS TAKEDOWN', 'slam', side, (POS[ev.pos] || '').toLowerCase());
        else if (c.kind === 'SUB') ribbon(c.name.toUpperCase() + ' ' + ev.sub + '/' + U.R.subMax, 'lock', side, ev.sub >= U.R.subMax ? '' : 'at ' + U.R.subMax + ' he taps');
        else if (c.kind === 'GROUND' || c.kind === 'PULL_GUARD') ribbon((POS[ev.pos] || ev.pos).toUpperCase(), 'slam', side, mine ? 'you' : 'him');
        else if (c.kind === 'STANDUP' || c.kind === 'ESCAPE') ribbon(name, 'flat', side);
      }
      break;
    }
    case 'BAITED': {
      D.stamps[D.cur] = { txt: (ev.p === H ? 'HE BIT · +1 MOMENTUM' : 'YOU BIT · +1 HIS MOMENTUM'), cls: ev.p === H ? 'good' : 'bad' };
      const a = D.answers[D.cur]; if (a) a.stamp = { txt: (a.by === H ? 'YOU WERE FOOLED' : 'HE WAS FOOLED'), cls: 'bad' };
      break;
    }
    case 'GUARD_SET': { const a = D.answers[D.cur]; if (a) a.stamp = { txt: (a.by === H ? 'YOUR' : 'HIS') + ' GUARD UP · ' + ev.n, cls: 'stop' }; break; } // V15MIX1
    case 'GUARD_SOAK': D.gs = ev; D.stamps[D.cur] = { txt: ev.zone === 'CONTROL' ? 'GUARD: ' + ev.ctrl + ' HARDER · ' + ev.left + ' LEFT' : 'GUARD TOOK ' + ev.d + ' · ' + ev.left + ' LEFT', cls: 'stop' }; break;
    case 'CLINCH_BREAK': D.stamps[D.cur] = { txt: 'BROKE FREE', cls: 'ctl' }; break;
    case 'PIVOT_OUT': D.stamps[D.cur] = { txt: 'OFF THE CAGE', cls: 'ctl' }; break;
    case 'RIDE_ADVANCE': if (!quiet) ribbon('RODE TO ' + (POS[ev.pos] || ev.pos).toUpperCase(), 'slam', ev.p === H ? 0 : 1); break;
    case 'KNOCKDOWN': if (!quiet && !D.kdFx) { knockdownMoment(null); flashCrowd(10, 900); } D.kdFx = false; if (!quiet) { sfx('fall', 0.9); sfx('oooh', 0.7); } if (!quiet) { const k = kdWords(U.duel.log, U.duel.log.indexOf(ev), H); ribbon(k.title, 'drop', ev.p === H ? 0 : 1, k.sub, 1800); } break;   // REVIEWFIX2 3
    case 'KD_COST': if (!quiet) { const k = kdCostLine(ev, H); ribbon(k.title, 'drop', ev.p === H ? 1 : 0, k.line, 2600); } break;   // COMEBACK2: what the knockdown cost
    case 'REF_STANDUP': if (!quiet) ribbon('STAND THEM UP', 'bell', -1, 'the referee: no progress on top', 1500); break;
    case 'LIMPING': if (!quiet) ribbon(ev.p === H ? 'YOU ARE LIMPING' : 'HE IS LIMPING', 'flat', ev.p === H ? 1 : 0, 'steps back cost more', 1200); break;
    case 'ROUND_END': U.bell = true; if (!quiet) sfx('bellEnd', 0.8); if (!quiet && (U.speed >= 8 || U.skip)) ribbon('END OF ROUND ' + ev.r, 'bell', -1, '', 1800); break;   // MMAART2: else the round card
    case 'END': finishSlot(s); D.cur = -1; break;
    case 'OVER': if (!quiet) { sfx('bellEnd', 0.8); sfx('cheer', 0.8); } break;
  }
}

// ---- drawing one moment
function labels(s, q) {
  const H = U.human, f = s.f;
  const tok = (p) => { if (!s.plan || s.plan.pi === p) return ''; const a = ansState(U.R, f[p]);   // ANSWER3: one shield an answer this turn, lit while left
    return Array.from({ length: a.max }, (_, i) => '<i class="shield' + (i < a.left ? ' on' : '') + '" data-tip="res:ANSWER"></i>').join(''); };
  return ['<b>HIM</b>' + tok(1 - H) + '<span data-tip="res:READ">' + f[1 - H].reads + ' READ</span>', '<b>YOU</b>' + tok(H) + '<span data-tip="res:READ">' + f[H].reads + ' READ</span>'];
}
function header(s, q) {
  if (q && q.t === 'commit') return '<span class="you">YOUR TURN</span> ' + turnHint(q.st, q.pi, planOptions(q.st, q.pi, []).map((o) => o.target)) + '<span class="r">he can answer one of your attacks</span>';   // REVIEWFIX2 4
  if (q && (q.t === 'read' || q.t === 'react')) return '<span class="him">HIS TURN</span> you defend · click a ? to Read it · Read + the right answer card = a counter: sure stop, 3 back<span class="r">' + (U.R.answersPerTurn > 1 ? 'one answer · a Read earns a second' : 'one answer covers his whole turn') + '</span>';
  if (q && q.t === 'discard') return '<span class="you">END OF YOUR TURN</span> too many cards in your hand';
  if (s.over) return '<span>THE FIGHT IS OVER</span>';
  return s.active === U.human ? '<span class="you">YOUR CARDS</span>' : '<span class="him">HIS CARDS</span>';
}
function badge(s, q) {
  const H = U.human, R = U.R;
  const ko = s.kd && s.over && /^(KO|TKO)/.test(s.over.method || '');   // REVIEWFIX2 3: the bout ended on it
  let pos = s.kd ? (ko ? 'KNOCKOUT' : 'KNOCKDOWN') : s.ground ? POS[s.ground.pos].toUpperCase() : s.clinch ? 'CLINCH' : 'STANDING';
  let sub = s.kd ? (s.kd.down === H ? (ko ? 'you are out' : 'you are down') : (ko ? 'he is out' : 'he is down')) : s.ground ? (s.ground.top === H ? 'you on top' : 'he is on top') + (/GUARD$/.test(s.ground.pos) ? (s.ground.top === H ? ', in his guard' : ', in your guard') : '') : s.clinch ? 'close: knees, throws, the cage' : s.range.toLowerCase() + ' range';
  let extra = '';
  if (s.sub) extra += '<div data-tip="res:SUB" class="bsub ' + (s.sub.att === H ? 'you' : 'him') + '">' + (s.sub.att === H ? 'YOUR ' : 'HIS ') + (s.sub.type === 'ARM' ? 'ARM LOCK' : 'CHOKE') + ' <b>' + s.sub.progress + '/' + R.subMax + '</b></div>';
  if (s.cage.on >= 0 && s.cage.n > 0) extra += '<div class="bsub" data-tip="res:CAGE">' + (s.cage.on === H ? 'YOU ARE' : 'HE IS') + ' ON THE CAGE <b>' + s.cage.n + '/3</b></div>';
  if (q && q.t === 'commit') {
    const F = rangeFacts(q.st, q.pi);   // REVIEWFIX2 1: an OFF RANGE strike is not "in reach"
    extra += '<div class="breach" data-tip="res:REACH">' + (F.reach.length ? 'YOU REACH: ' + F.reach.slice(0, 5).join(', ') : F.price.length ? 'ONLY OFF RANGE: ' + F.price.slice(0, 4).join(', ') : 'NO ATTACK REACHES FROM HERE') + '</div>';
  }
  const rng = s.ground || s.kd ? '' : '<div class="brange" data-tip="res:RANGE">' + (s.clinch ? ['CLINCH'] : ['LONG', 'MID', 'CLOSE']).map((r) => '<span class="' + (s.clinch || r === s.range ? 'on' : '') + '">' + r + '</span>').join('') + '</div>';
  $('#badge').innerHTML = '<div class="bpos" data-tip="pos:' + (s.kd ? 'KNOCKDOWN' : s.ground ? s.ground.pos : s.clinch ? 'CLINCH' : 'STANDING') + '">' + pos + '</div><div class="bwho">' + sub + '</div>' + rng + extra;
}
export function render(s, q) {
  renderHud($('#frame'), s, U);
  stage.draw(s, U.human);
  const armed = !!q && q.t === 'commit' && !U.auto;
  stage.arm(armed);
  if (armed) stage.enable(new Set(planOptions(q.st, q.pi, U.draft).map((o) => o.target).concat(['head', 'body', 'legs', 'self'])));
  badge(s, q);
  renderBoard($('#frame'), cells(U, s, q), labels(s, q));
  boardFx($('#frame'));   // MMAART2
  $('#hdr').innerHTML = header(s, q);
  $('#left').innerHTML = leftPanel(U, s, q);
  $('#right').innerHTML = rightPanel(U, s, q);
  const co = $('#coachbox'); if (co) co.innerHTML = q && q.t === 'commit' && U.coach >= 0 ? coachHTML(U.coach) : '';   // FIVEFIX1 item 3
  // the fight log stays: every card so far, newest at the bottom (S606)
  const upto = U.duel ? Math.min(U.shown + 1, U.duel.log.length) : 0;
  if (U.duel && (upto !== U.logUpto || U.duel !== U.logDuel)) {
    U.logUpto = upto; U.logDuel = U.duel;
    const el = $('#flog'); el.innerHTML = logHTML(U.duel.log, upto, U);
    const ls = el.querySelector('.flines'); if (ls) ls.scrollTop = ls.scrollHeight;
  }
}
const rerender = () => U.q && render(snap(U.q.st, U.human), U.q);

// ---- building your turn
function onTarget(t) {
  const q = U.q;
  if (!q || q.t !== 'commit' || U.busy) return;
  const st = q.st, pi = q.pi;
  U.handOpen = false; U.msg = null; U.lastT = t; if (U.coach === 0) U.coach = 1;
  if (planAP(st, U.draft) >= st.rules.ap || planSlots(st, U.draft) >= placesOf(st, pi)) { U.msg = { target: t, text: placesOf(st, pi) < st.rules.slots ? 'You were knocked down: ' + placesOf(st, pi) + ' places this turn. GO - or click a card on your row to swap it.' : 'Your turn is full (' + st.rules.ap + ' points). GO - or click a card on your row to swap it.' }; U.focus = -1; return rerender(); }
  const opts = forTarget(planOptions(st, pi, U.draft), t);
  if (!opts.length) { U.msg = { target: t, text: noneWhy(st, pi, t) }; U.focus = -1; return rerender(); }
  if (!U.hints) { U.pickT = t; U.focus = -1; return rerender(); }   // S607: no hint - you pick the card yourself
  U.pickT = null;
  U.draft.push({ iid: opts[0].iid, zone: opts[0].zone, target: t }); U.focus = -1;   // REVIEWFIX2 5: the next click adds; a click on the strip card swaps
  rerender();
}
function noneWhy(st, pi, t) {
  const out = [], seen = new Set();
  for (const iid of st.f[pi].hand.concat(st.f[pi].basics)) {
    const c = cardOf(st, iid);
    if (c.kind === 'REACTION' || seen.has(c.id) || !(c.zones.length ? c.zones : [null]).some((z) => targetOf(c, z) === t)) continue;
    seen.add(c.id); out.push('<b>' + c.name + '</b> ' + whyNot(st, pi, U.draft, iid));
  }
  return out.length ? (U.draft.length ? 'After your strip, nothing reaches here:<br>' : 'Nothing reaches now:<br>') + out.slice(0, 4).join('<br>') : 'No card for this in your hand.';
}
function goLines(st, pi, draft) {
  const out = {}; let x = 0;
  draft.forEach((d, i) => { const c = cardOf(st, d.iid), n = cardNumbers(st, pi, draft.slice(0, i), d.iid, d.zone); out[x] = numLine(c, n, d.zone); x += Math.max(1, c.ap); });
  return out;
}
function onClick(e) {
  const a = e.target.closest('[data-act]');
  if (!a) return;
  const [k, v, w] = a.dataset.act.split(':'), q = U.q;
  if (k === 'rules') { keepNo(); if (v !== U.C.rulesKey) setRules(v).then(() => showPick()); return; }   // S607: the pick screen's rule sets (REVIEWFIX2 6: in place)
  if (k === 'pick') { keepNo(); U.pick[v] = w; return showPick(); }
  if (k === 'gauntlet') return gauntletOpen(U.pick.you);
  if (k === 'reseed') { U.pick.seed = newNo(); return showPick(); }
  if (k === 'fight') { U.pick.seed = boutNumber(U.pick.seed, ($('#seedIn') || {}).value, U.fought, newNo); return start(U.pick.you, U.pick.him, U.pick.seed); }   // REVIEWFIX2 10
  if (k === 'endlog') { const b = $('#elog'); if (b) { b.classList.toggle('hidden'); b.closest('.ebox').classList.toggle('logon', !b.classList.contains('hidden')); b.innerHTML = logHTML(U.duel.log, U.duel.log.length, U, 400); const l = b.querySelector('.flines'); if (l) l.scrollTop = l.scrollHeight; } return; }   // FIVEFIX1: the log one click away
  if (k === 'rematch') return start(U.ids[0], U.ids[1], U.seed);
  if (k === 'again') return start(U.ids[0], U.ids[1], String(Math.floor(Math.random() * 900000) + 100000));
  if (k === 'picker') { U.pick = { you: U.ids[0], him: U.ids[1], seed: newNo() }; return showPick(); }   // REVIEWFIX2 10: a new number
  if (k === 'hint') { U.hints = !U.hints; try { localStorage.setItem('pc_hints', U.hints ? '1' : '0'); } catch (err) { /* private mode */ } if (q) rerender(); return; }
  if (k === 'sound') { setSound(!soundOn()); if (soundOn()) sfx('block', 0.5); if (q) rerender(); return; }   // MMAART1
  if (k === 'coachoff') { U.coach = -2; coachDone(); return rerender(); }
  if (k === 'speed') { U.speed = U.speed === 1 ? 2 : U.speed === 2 ? 4 : 1; setSpeed(U.speed); saveSpeed(U.speed); if (q) rerender(); return; }
  if (U.busy || !q) return;
  if (q.t === 'read' || q.t === 'react') {
    if (k === 'read' && q.t === 'read') return answer(+v);
    if (k === 'ans' || k === 'take') {
      const iid = k === 'ans' ? +v : null;
      if (q.t === 'read') {
        // RULEFIX1 B: the engine will not ask for an answer it cannot take (his hidden card forbade it): note it here
        if (iid != null && !answerOptions(q.st, q.pi, q.k).some((i) => q.st.inst[i] === q.st.inst[iid])) U.refAns = { act: q.st.actNo, k: q.k, id: cardOf(q.st, iid).id, why: refusedWhy(q.st, q.pi, q.k, iid) };
        U.pending = { act: q.st.actNo, k: q.k, iid }; return answer(null);
      }
      return answerRx(q, iid);
    }
    if (k === 'goon') return answer(null);
  }
  if (q.t === 'discard' && k === 'drop') return answer(+v);
  if (q.t !== 'commit') return;
  const st = q.st, pi = q.pi;
  if (k === 'tgt') return onTarget(v);
  if (k === 'pickadd' && U.pickT) {
    const t = U.pickT, o = targetOpts(planOptions(st, pi, U.draft), t, U.hints)[+v];
    if (o) { U.draft.push({ iid: o.iid, zone: o.zone, target: t }); U.focus = -1; if (U.coach >= 0) U.coach = 2; }   // REVIEWFIX2 5: ADD, not swap
    U.pickT = null; return rerender();
  }
  if (k === 'cancelpick') { U.pickT = null; return rerender(); }
  if (k !== 'tgt') U.pickT = null;
  if (k === 'slot') { U.focus = U.focus === +v ? -1 : +v; U.handOpen = false; U.msg = null; return rerender(); }
  if (k === 'alt' && U.focus >= 0) {
    const d = U.draft[U.focus], o = targetOpts(planOptions(st, pi, U.draft.slice(0, U.focus)), d.target, U.hints)[+v];
    if (o) { U.draft[U.focus] = { iid: o.iid, zone: o.zone, target: d.target }; U.draft = repair(st, pi, U.draft); if (U.focus >= U.draft.length) U.focus = -1; }
    return rerender();
  }
  if (k === 'back') { U.focus = -1; U.msg = null; return rerender(); }   // S608: close the slot panel, the card stays
  if (k === 'remove' && U.focus >= 0) { U.draft.splice(U.focus, 1); U.draft = repair(st, pi, U.draft); U.focus = -1; return rerender(); }
  if (k === 'hand') { U.handOpen = !U.handOpen; U.focus = -1; U.msg = null; return rerender(); }
  if (k === 'add') {
    const o = planOptions(st, pi, U.draft)[+v];
    if (o) { U.draft.push({ iid: o.iid, zone: o.zone, target: o.target }); U.focus = -1; U.handOpen = false; if (U.coach >= 0) U.coach = 2; }   // FIVEFIX1: the hand stays
    return rerender();
  }
  if (k === 'go') { if (U.coach >= 0) { U.coach = -2; coachDone(); } U.goLines = goLines(st, pi, U.draft); const plan = U.draft.map((d) => ({ iid: d.iid, zone: d.zone })); U.draft = []; U.focus = -1; return answer(plan); }
}
function onKey(e) {
  if (e.target && e.target.tagName === 'INPUT') return;
  if (e.code === 'Space') {
    e.preventDefault();
    if (U.busy) { U.skip = true; return; }
    const q = U.q;
    if (q && q.t === 'commit') {   // REVIEWFIX1 D7: Space plays a strip; with an empty strip it does nothing - PASS is a click
      if (!U.draft.length) { U.msg = { text: 'Your strip is empty: Space does nothing. To pass, click PASS.' }; return rerender(); }
      return onClick({ target: { closest: () => ({ dataset: { act: 'go' } }) } });
    }
    if (q && q.t === 'read' && q.st.plan.cards[q.k].tell !== 'ATTACK') return answer(null);
  }
  if (e.code === 'Escape' && U.q && U.q.t === 'commit') { U.pickT = null; U.focus = -1; U.handOpen = false; U.msg = null; rerender(); }
}

// ---- hooks for the headless screenshots and the check tools (window.MMA)
function settle() {
  U.decor = fresh();
  const log = U.duel.log, snaps = U.duel.snaps;
  for (let i = 0; i < log.length; i++) apply(log[i], snaps[i], true);
  U.shown = log.length; U.R = U.duel.st.rules;
}
window.MMA = {
  U, start, render, art: () => stage && stage.art,   // MMAART1: the film tool plays named clips showPick,
  // answer with the ghost bot (the human seat's own LOOKAHEAD) until pred(q) holds, then show that question as the page would
  stepUntil(pred, max = 3000) {
    let q = U.duel.q, n = 0;
    while (q && !pred(q, U.duel) && n++ < max) q = U.duel.answer(botAnswer(U.ghost, q));
    settle(); U.q = q; U.pending = null;
    if (q) { if (q.t === 'commit') { U.draft = []; U.focus = -1; U.pickT = null; U.msg = null; U.handOpen = false; } render(snap(q.st, U.human), q); } else { render(snap(U.duel.st, U.human), null); showEnd(); }
    return q ? q.t : 'over';
  },
  // show the board as it was at log event i, with that event's effect (for stills: freeze keeps the ribbon up)
  showAt(i) {
    const log = U.duel.log, snaps = U.duel.snaps;
    U.decor = fresh();
    for (let j = 0; j < i; j++) apply(log[j], snaps[j], true);
    apply(log[i], snaps[i], false); render(snaps[i], null); U.q = null;
  },
  // MMAART2: the film tool plays the show's pieces by name
  show: { opening: () => opening(U), roundSlam: (n) => roundSlam(U, n), roundCard: (i) => roundCard(U, U.duel.snaps[i], U.duel.log[i].r), finish: () => finish(U, U.duel.st),
    impact: (v, z, d, c) => impact(v, z, d, c), knockdown: (v, z, d) => knockdownMoment(impact(v, z, d, false)), flash: (n) => flashCrowd(n), push, release },
  answerGhost() { return answer(botAnswer(U.ghost, U.q)); },   // MMAART2 films: play the next answer with the page's own effects
  find(t, from = 0) { return U.duel.log.findIndex((e, i) => i >= from && e.t === t); },
};
boot().catch((e) => { const l = $('#loading'); if (l) l.textContent = 'LOAD FAILED: ' + e.message; console.error(e); });
void does; void forTarget; void hashSeed;

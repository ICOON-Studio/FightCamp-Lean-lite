// FIGHT4 SYNERGY1B (S601) - the first synergy set as SWITCHES, called from fight4_rules.mjs. Spec: docs/SYNERGY1_SHORTLIST.md "FIRST".
// Every number is a TUNE field (fight4_rules.mjs, the SYNERGY1B block). All three switches 0 = today's rules, byte for byte
// (proto/twohands/tools/synergy1b_test.mjs replays 228 seeded bouts against fingerprints taken on main before this file existed).
//   syMarks (A, THE OPENING): marks on HIM from set-up work - a landed Jab / Stiff Jab, a landed body punch, and his being hurt (where
//     the punch lands), out of stamina, on the ropes or guard-broken when it lands (TUNE.mk each, TUNE.mkCap at most). The marks are
//     cashed in by a medium / heavy punch of his own combination: +mkCash crit a mark; mkCap marks = a SURE crit (crit = hit), one a
//     round (mkSure). Then the six flat links cJab, cBody, cHurt, cGassed, cRopes, cBroken pay 0 (they ARE the mark sources now).
//   syPay (B, MAKE HIM PAY): a slip or roll that makes the leader's punch miss, or a step back that makes a Close punch fall short,
//     gives the DEFENDER mkDef marks (mkDefCap an exchange). With cooldowns on, the matching card of his comes off rest at once
//     (slip a straight -> his cooling medium / heavy straight; roll a hook -> his cooling hook / uppercut): defBack cards an exchange,
//     never two exchanges running. The flat counter crit cCounter pays 0 (the mark is its pay).
//   syClock (C, THE JAB CLOCK): cooldowns ON as if cd 1 (cdL / cdM / cdH = 0 / 1 / 2); a landed light punch takes jabClock exchanges
//     off ONE of his resting cards (the one with the most rest left), once an exchange, never below 0. force 1: a resting card may be
//     led anyway for forceCost stamina and -forceHit hit for each exchange it still had to rest.
// The marks (f.mk = the marks fighter f has on the OTHER man) are on while syMarks or syPay is on: the cash-in, the caps and the losses
// (a cash-in that is stopped loses them all; an exchange he lands nothing and earns no mark takes mkDecay off; each clean punch of the
// other man takes mkClean off; the bell clears them) are shared. A plan may name its cash-in (plan.cash = the index of a medium /
// heavy card, -1 = keep the marks this lead); without it the first medium / heavy of his combination thrown with mkAuto or more marks
// cashes in. The bout log says each mark gained / spent / lost, each card back, each cooldown cut and each forced card, as its own line
// (meta sy: 'gain' | 'spend' | 'lose' | 'back' | 'cut' | 'force').
import { TUNE, CARDS, hurtHead, hurtBody, hurtLegs, onRopes, cdLeft, dmgOf, say, stat } from './fight4_rules.mjs';

export const marksOn = () => !!(TUNE.syMarks || TUNE.syPay);
export const cdOn = () => !!(TUNE.cd || TUNE.syClock);   /* syClock switches the cooldowns on (cd 1) */
export const syAny = () => !!(TUNE.syMarks || TUNE.syPay || TUNE.syClock);
export const linkPay = () => (TUNE.syMarks ? 0 : 1);   /* odds(): the six flat crit links pay x this (0 while the marks replace them) */
export const ctrPay = () => (TUNE.syPay ? 0 : 1);      /* odds(): the flat counter crit pays x this */
export const forceOk = () => !!(TUNE.syClock && TUNE.force);
export const forceCostOf = (f, id) => (forceOk() ? TUNE.forceCost * cdLeft(f, id) : 0);
const exId = (G) => G.round * 1000 + G.ex;
const zoneHurt = (o, c) => (c.zone === 'head' ? hurtHead(o) && !o.covered : c.zone === 'legs' ? hurtLegs(o) : hurtBody(o));
const mkLine = (G, f, o, sy, k, n, extra, text) => say(G, text, { sy, k, n, mk: f.mk, ...extra });

// planWhy: '' or the reason a plan's cash-in flag is illegal
export function cashWhy(G, plan) { if (plan.cash === undefined || plan.cash === -1) return ''; const c = plan.combo, i = plan.cash;
  if (!marksOn()) return 'no marks to cash in'; if (i !== Math.floor(i) || i < 0 || i >= c.length || (plan.feint && i === (plan.fi || 0))) return 'the cash-in is a card of the combination';
  return CARDS[c[i]].w >= 2 ? '' : 'the cash-in is a medium or heavy punch'; }

// punch(), before the dice: what this punch is (a cash-in, a forced card) and the state its mark sources are read in. null = all off.
export function syBefore(G, k, id, ctx) { if (!syAny()) return null; const cur = G.cur, f = G.f[k], o = G.f[1 - k], c = CARDS[id], own = k === cur.k && 'def' in ctx && !ctx.press, x = { o: {} };
  if (marksOn() && own && !cur.syCashed && (f.mk || 0) > 0 && c.w >= 2) { const at = cur.i - 1, fl = cur.syCash;
    if (fl === undefined ? TUNE.mkAuto > 0 && f.mk >= TUNE.mkAuto : fl === at) { x.cash = Math.min(f.mk, TUNE.mkCap); x.sure = TUNE.mkSure && x.cash >= TUNE.mkCap && !f.mkSureR ? 1 : 0; x.o.syCash = x.cash; x.o.sySure = x.sure; } }
  if (own && forceOk() && cdLeft(f, id) > 0) { x.force = cdLeft(f, id); x.o.syForce = x.force; }
  if (TUNE.syMarks) x.src = [c.jab ? 'the jab' : '', c.zone === 'body' ? 'the body' : '', zoneHurt(o, c) ? 'he is hurt' : '', o.st <= 0 ? 'no stamina' : '', onRopes(G, 1 - k) ? 'the ropes' : '', o.broken ? 'guard broken' : ''].filter(Boolean);
  return x; }

// odds(): the cash-in's crit and a forced card's hit, as named parts. Returns 1 when the crit is SURE (crit = hit).
export function syOdds(ctx, hp, cp) { if (ctx.syForce) hp.push(['forced off rest', -TUNE.forceHit * ctx.syForce]); if (!ctx.syCash) return 0;
  if (ctx.sySure) { cp.push(['the opening: sure crit', TUNE.mkCash * ctx.syCash]); return 1; } cp.push([`the opening (${ctx.syCash} mark${ctx.syCash > 1 ? 's' : ''})`, TUNE.mkCash * ctx.syCash]); return 0; }

function gain(G, k, n, why) { const f = G.f[k], o = G.f[1 - k], was = f.mk || 0; f.mk = Math.min(TUNE.mkCap, was + n); const got = f.mk - was; if (got <= 0) return 0;
  G.cur['syG' + k] = 1; stat(G, 'sy_gain', got); stat(G, 'sy_gain' + (why === 'defence' ? 'D' : 'A'), got); mkLine(G, f, o, 'gain', k, got, { why }, `${f.n} puts ${got} mark${got > 1 ? 's' : ''} on ${o.n} (${why}) - ${f.mk} of ${TUNE.mkCap}`); return got; }
function lose(G, k, n, why) { const f = G.f[k], o = G.f[1 - k], was = f.mk || 0; f.mk = Math.max(0, was - n); const lost = was - f.mk; if (lost <= 0) return;
  stat(G, 'sy_lose', lost); mkLine(G, f, o, 'lose', k, lost, { why }, `${f.n} loses ${lost} mark${lost > 1 ? 's' : ''} on ${o.n} (${why}) - ${f.mk} left`); }

// punch(), after the dice (res): pay the force, spend / lose / gain marks, the defence's mark and card back, the jab clock.
export function syAfter(G, k, id, res, x) { if (!x) return; const cur = G.cur, f = G.f[k], o = G.f[1 - k], c = CARDS[id], land = res === 'hit' || res === 'crit';
  if (x.force) { f.st = Math.max(0, f.st - TUNE.forceCost * x.force); stat(G, 'sy_force'); if (land) stat(G, 'sy_forceLand'); say(G, `${f.n} forces his ${c.n} off rest (${x.force} to go): -${TUNE.forceCost * x.force} stamina, -${TUNE.forceHit * x.force} hit`, { sy: 'force', k, id, n: x.force }); }
  if (x.cash) { cur.syCashed = 1; const n = f.mk;
    if (land) { f.mk = 0; if (x.sure) { f.mkSureR = 1; stat(G, 'sy_sure'); } stat(G, 'sy_spend', n); stat(G, 'sy_cash'); mkLine(G, f, o, 'spend', k, n, { id, sure: x.sure, res }, `${f.n} cashes in ${n} mark${n > 1 ? 's' : ''} with the ${c.n}${x.sure ? ': a SURE crit' : ''}`); }
    else { stat(G, 'sy_cashStop'); lose(G, k, n, `the cash-in was ${res === 'miss' ? 'missed' : res === 'short' ? 'short' : res}`); } }
  else if (land && TUNE.syMarks && x.src.length) gain(G, k, TUNE.mk * x.src.length, x.src.join(', '));
  if (land && marksOn() && TUNE.mkClean && (o.mk || 0) > 0) lose(G, 1 - k, TUNE.mkClean, 'his clean punch');
  if (TUNE.syPay && k === cur.k && cur.ans && (res === 'slipped' || (res === 'short' && cur.ans.t === 'back' && Math.max(...c.reach) === 1))) { const d = 1 - k, D = G.f[d];
    if ((cur.syD || 0) < TUNE.mkDefCap) { const got = gain(G, d, Math.min(TUNE.mkDef, TUNE.mkDefCap - (cur.syD || 0)), 'defence'); cur.syD = (cur.syD || 0) + got; }
    if (res === 'slipped' && cdOn() && TUNE.defBack && !cur.syB && D.syBackX !== exId(G) - 1) { const want = (q) => (c.line === 'straight' ? q.line === 'straight' && q.w >= 2 : q.line === 'hook' || q.line === 'up');
      const ids = D.list.filter((q) => cdLeft(D, q) > 0 && want(CARDS[q])).sort((a, b) => cdLeft(D, b) - cdLeft(D, a) || CARDS[b].w - CARDS[a].w).slice(0, TUNE.defBack);
      if (ids.length) { const cd = { ...D.cd }; for (const q of ids) delete cd[q]; D.cd = cd; cur.syB = 1; D.syBackX = exId(G); stat(G, 'sy_back', ids.length);   /* a new object: the look-ahead copies a fighter shallowly */
        say(G, `${D.n} made him miss: his ${ids.map((q) => CARDS[q].n).join(', ')} ${ids.length > 1 ? 'are' : 'is'} back`, { sy: 'back', k: d, ids }); } } }
  if (TUNE.syClock && TUNE.jabClock && land && c.w === 1 && !cur['syC' + k]) { const ids = f.list.filter((q) => cdLeft(f, q) > 0).sort((a, b) => cdLeft(f, b) - cdLeft(f, a) || CARDS[b].w - CARDS[a].w);
    if (ids.length) { const q = ids[0], left = Math.max(0, cdLeft(f, q) - TUNE.jabClock), cd = { ...f.cd }; if (left) cd[q] = left; else delete cd[q]; f.cd = cd; cur['syC' + k] = 1; stat(G, 'sy_cut');
      say(G, `${f.n}'s ${c.n} lands: his ${CARDS[q].n} is back ${left ? `in ${left}` : 'now'}`, { sy: 'cut', k, id: q, left }); } } }

// finish(): an exchange in which he landed nothing and earned no mark takes mkDecay off his marks
export function syFinish(G, cur) { if (!marksOn() || !TUNE.mkDecay) return; for (const i of [0, 1]) if ((G.f[i].mk || 0) > 0 && !cur.landed[i] && !cur['syG' + i]) lose(G, i, TUNE.mkDecay, 'he landed nothing'); }
// the bell: every mark goes, the sure crit of the round comes back
export function syBell(G) { if (!marksOn()) return; for (const i of [0, 1]) { if (G.f[i].mk) lose(G, i, G.f[i].mk, 'the bell'); G.f[i].mkSureR = 0; } }

// THE HOUSE BOT's price (fight4_bots.mjs value()): marks are worth syMkVal each; a card that will sit out costs syCdVal x its expected
// damage for each exchange of rest (with the jab clock on). 0 when the switches are off.
const restOf = (G, i) => { const f = G.f[i]; let v = 0; for (const id in f.cd || {}) v += f.cd[id] * dmgOf(f, CARDS[id]) * CARDS[id].hit / 100; return v; };
export function syValue(G, C, k) { if (!syAny() || C.over) return 0; let v = 0;
  if (marksOn() && TUNE.syMkVal) v += TUNE.syMkVal * (((C.f[k].mk || 0) - (G.f[k].mk || 0)) - ((C.f[1 - k].mk || 0) - (G.f[1 - k].mk || 0)));
  if (TUNE.syClock && TUNE.syCdVal) v -= TUNE.syCdVal * ((restOf(C, k) - restOf(G, k)) - (restOf(C, 1 - k) - restOf(G, 1 - k)));
  return v; }

// SYNERGY2A: opt-in opposite-stance odds. Unspecified stance is orthodox; no state
// is changed here, so same-stance bouts (including their logs) are unchanged.
// The liver is on the defender's right: in an open stance an orthodox boxer
// reaches it with his lead left, a southpaw with his rear left.
export function stanceOdds(G, k, id, hp, cp) {
  if (!TUNE.stance) return;
  const f = G.f[k], o = G.f[1 - k], c = CARDS[id];
  const south = f.stance === 'southpaw', otherSouth = o.stance === 'southpaw';
  if (south === otherSouth || c.kb) return;
  if (TUNE.stOpen && (id === 'jab' || id === 'stiff' || id === 'bjab') && !(TUNE.stSparred && f.sparredSouthpaws))
    hp.push(['open stance jab', -TUNE.stOpen]);
  if (TUNE.stOpen && c.hand === 'rear' && c.line === 'straight') hp.push(['open stance rear straight', TUNE.stOpen]);
  if (TUNE.stLiver && c.zone === 'body' && c.hand === (south ? 'rear' : 'lead')) cp.push(['liver side', TUNE.stLiver]);
}

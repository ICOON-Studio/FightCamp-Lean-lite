// MMAWEB1 turn UI: the board cells, the left panel (alternatives for a slot, your answers with odds, the hand, the drop),
// the right panel (GO, points, stamina) and what each hover panel says. Numbers come from options.mjs (odds.mjs).
import { cardOf, familyOf, oddsFor } from '../engine/v12/odds.mjs';
import { pmod } from '../engine/v12/state.mjs';
import { opp } from '../engine/v12/state.mjs';
import { kindBand } from '../engine/v12/view.mjs';
import { planOptions, forTarget, targetOpts, bestFor, cardNumbers, whyNot, planAP, planSlots, readOptions, answerOptions, contestView, blindView, answerEffect, targetOf, projections, coverGone, chainBlocks } from './options.mjs';
import { cardFace } from './board.mjs';
import { soundOn } from './sound.mjs';   // MMAART1: the SOUND button
import { TARGET, ZONE, FAM, POS, POS_TIP, RES, does, answers } from './words.mjs';
import { ansState, secondWhy, counterHTML, answerTip } from './answer3.mjs';   // ANSWER3: a Read earns a second answer
import { offerOptions } from './options.mjs';   // RULEFIX1 B: the offer from public information only
import { heldOff } from './rulefix.mjs';        // RULEFIX1 C: an answer card you hold that cannot answer now says why
import { placesOf } from './kdcost.mjs';   // COMEBACK2: 2 places on the turn after a knockdown (TEST 1.5kd)
import { rangeSentence, DIFF } from './fivefix.mjs';   // FIVEFIX1: the range sentence
import { SWAP_LINE } from './reviewfix2.mjs';   // REVIEWFIX2 5: a strip card selected - this panel swaps; elsewhere a click adds
import { stretched } from '../engine/deadturn2/rc.mjs';
import { moveWords, guardCardRows } from './hudclean.mjs';   // HUDCLEAN1: a ground move in plain words, the Guard's meter   // DEADTURN2 (TEST 1.8): a strike one range out, at a price
// TEST 1.8: the off-range price on the card before it goes on the strip (the hit % shown already has the penalty in it)
let RC = null;
const rcTag = (c) => (RC && stretched(RC.st, RC.pi, c) ? ' <span class="oif" data-tip="card:' + c.id + '">OFF RANGE</span>' : '');

const pct = (v) => Math.round(v) + '%';
const list = (rows, max = 4) => '<div class="olist' + (rows.length > 10 ? ' two three' : rows.length > max ? ' two' : '') + '">' + rows.join('') + '</div>';
export function numLine(c, n, zone) {
  if (!n) return '';
  if (c.kind === 'STRIKE') return '<b>' + pct(n.hit) + '</b> · dmg <b class="dm">' + n.dmg + '</b>' + (zone ? ' · ' + ZONE[zone] : '');
  if (n.chance != null) return '<b>' + pct(n.chance) + '</b> · ' + (c.kind === 'SUB' ? 'sub' : c.kind.toLowerCase().replace('_', ' '));
  return '<span class="dw">' + does(c).split(' - ')[0] + '</span>';
}
const staTag = (n) => (n.sta ? '<span class="stag">' + n.sta + '</span>' : '') + (n.mom ? '<span class="mtag">' + n.mom + '</span>' : '');

// ---- the board cells
export function cells(U, s, q) {
  const H = U.human, rows = [[], []], C = U.C.cards, NS = U.C.rules.slots;   // NS: places on the strip (3 since S607)
  const empty = (num, hint) => ({ kind: 'empty', num, span: 1, hint });
  const lay = (list) => { const out = []; let x = 0; for (const c of list.sort((a, b) => a.start - b.start)) { while (x < c.start) out.push(empty(++x)); out.push(c); x += c.span; } while (x < NS) out.push(empty(++x)); return out; };
  const P = s.plan;
  if (P) {
    const own = P.pi === H ? 1 : 0, rd = q && q.t === 'read' ? readOptions(q.st, q.pi, q.k) : [];
    rows[own] = lay(P.cards.map((x) => {
      const show = P.pi === H || x.revealed, card = C[x.id], span = Math.min(x.width, NS - x.start);
      const st = U.decor.stamps[x.start];
      const live = P.pi !== H && x.revealed && !x.resolved && q && q.st && q.st.plan ? hisOdds(q.st, P.pi, card, x.zone) : '';
      const line = P.pi === H ? (U.decor.lines[x.start] || '') : live || (x.revealed && U.decor.odds[x.start] != null ? '<b>' + U.decor.odds[x.start] + '%</b>' + (x.zone ? ' · ' + ZONE[x.zone] : '') : x.zone && x.revealed ? ZONE[x.zone] : '');
      const c = { start: x.start, span, num: x.start + 1, kind: show ? 'card' : 'q', card: show ? card : null, tell: show ? null : x.tell, band: show ? null : bandOf(U.C.rules, x, card), line, stamp: st,
        cur: U.decor.cur === x.start, read: x.readBy ? (P.pi === H ? 'him' : 'you') : null };
      if (!show && rd.includes(x.start) && q && q.t === 'read') { c.act = 'read:' + x.start; c.hint = 'CLICK: READ'; }
      return c;
    }));
    rows[1 - own] = lay(Object.entries(U.decor.answers).map(([k, a]) => ({ start: +k, span: a.span || 1, num: +k + 1, kind: 'answer', card: C[a.id], stamp: a.stamp, line: a.line || '' })));
  } else if (q && q.t === 'commit') {
    let x = 0;
    rows[1] = U.draft.map((d, i) => {
      const c = cardOf(q.st, d.iid), span = Math.max(1, c.ap), n = cardNumbers(q.st, q.pi, U.draft.slice(0, i), d.iid, d.zone);
      const cell = { start: x, span, num: x + 1, kind: 'card', card: c, line: numLine(c, n, d.zone), sta: n.sta, act: 'slot:' + i, sel: U.focus === i };
      x += span; return cell;
    });
    rows[1] = lay(rows[1]);
    const np = placesOf(q.st, q.pi);   // COMEBACK2: a place lost to the count is shown shut
    for (const c of rows[1]) if (c.kind === 'empty') { c.hint = c.num > np ? 'KNOCKED DOWN' : c.num === x + 1 ? 'CLICK HIM' : ''; if (c.num > np) c.shut = true; }
    rows[0] = lay([]);
  } else { rows[0] = lay([]); rows[1] = lay([]); }
  return rows;
}

// TOURNEY1 (TEST 1.6, a hint on each ?): what the ? shows of his hidden card, the engine's own public strip rule (v12/view.mjs)
const BANDW = { STRIKE: 'STRIKE', GRAPPLE: 'GRAPPLE', PUSH: 'PUSH', HEAD: 'HEAD', BODY: 'BODY', LEGS: 'LEGS', SUBMIT: 'SUBMIT', PASS: 'PASS', TAKEDOWN: 'TAKEDOWN' }; // GROUNDLADDER1: tellGround's words
export function bandOf(R, x, card) {
  if (!R.tellBand || x.tell !== 'ATTACK') return null;
  return BANDW[R.tellBand === 'kind' ? kindBand(card, R) : x.zone || 'GRAPPLE'];
}
// ---- the left panel
// A card that only works if an earlier strip card works says so (else it fizzles: no breath spent, the card is lost).
const ifLine = (o) => o.ifWorks && o.ifWorks.drops ? ' <span class="oif">IF YOUR ' + o.ifWorks.name.toUpperCase() + ' DROPS HIM</span>' : o.ifWorks ? ' <span class="oif">ONLY IF ' + o.ifWorks.name.toUpperCase() + ' WORKS' + (o.ifWorks.chance != null ? ' ' + pct(o.ifWorks.chance) : '') + '</span>' : '';
const HTAG = '<span class="htag" data-tip="res:HINT">HINT</span>';   // S607: the card the HINT names (only with HINT on)
const same = (a, b) => !!a && !!b && a.iid === b.iid && a.zone === b.zone;
function optRow(o, act, sel, extra = '', tag = false) {
  const c = o.card;
  return '<div class="orow' + (sel ? ' sel' : '') + (tag ? ' hinted' : '') + '" data-act="' + act + '" data-tip="card:' + c.id + '"><div class="ocard">' + cardFace(c, { sta: o.n.sta }) + '</div><div class="otext"><div class="on">' + (tag ? HTAG : '') + c.name.toUpperCase() + (o.zone ? ' <small>' + ZONE[o.zone] + '</small>' : '') + ifLine(o) + rcTag(c) + '</div>'
    + '<div class="onums" data-tip="res:' + (c.kind === 'STRIKE' ? 'HIT' : o.n.chance != null ? 'WORKS' : '') + '">' + (c.kind === 'STRIKE' ? '<span><b>' + pct(o.n.hit) + '</b> hit</span><span><b class="dm">' + o.n.dmg + '</b> dmg</span><span><b>' + pct(o.n.crit) + '</b> crit <small>(' + o.n.critDmg + ')</small></span>' : o.n.chance != null ? '<span><b>' + pct(o.n.chance) + '</b> works</span>' : '<span class="dw">' + does(c) + '</span>')
    + '</div>' + extra + '</div></div>';
}
// FIVEFIX1 item 5: the same words in the same place on every turn (yours and his)
const rsent = (q) => '<div class="rsent" data-rsent="1">' + rangeSentence(q.st, q.t === 'commit' ? q.pi : q.pi) + '</div>';
export function leftPanel(U, s, q) {
  if (q && (q.t === 'commit' || q.t === 'read' || q.t === 'react')) return rsent(q) + leftPanel0(U, s, q);
  return leftPanel0(U, s, q);
}
// FIVEFIX1 item 1: your hand on screen - one click on a card puts it on the strip (at the target you last clicked on the stage
// when the card can go there, else its first); a card with more than one target shows them as chips (one click each).
function handPanel(U, st, pi) {
  const opts = planOptions(st, pi, U.draft), by = new Map(), seen = new Set(), off = [], ans = [];
  for (const o of opts) { if (!by.has(o.id)) by.set(o.id, []); by.get(o.id).push(o); }
  const rows = [...by.values()].map((os) => {
    const o = (U.lastT && os.find((x) => x.target === U.lastT)) || os[0];
    const chips = os.length > 1 ? '<div class="zchips">' + os.map((x) => '<span class="zc' + (x === o ? ' on' : '') + '" data-act="add:' + opts.indexOf(x) + '">' + (ZONE[x.zone] || TARGET[x.target]) + '</span>').join('') + '</div>' : '';
    return optRow(o, 'add:' + opts.indexOf(o), false, chips);
  });
  for (const iid of st.f[pi].hand) {
    const c = cardOf(st, iid);
    if (by.has(c.id) || seen.has(c.id)) continue; seen.add(c.id);
    if (c.kind === 'REACTION') ans.push('<span data-tip="card:' + c.id + '">' + c.name + '</span>'); else off.push('<span data-tip="card:' + c.id + '">' + c.name + ' <i>' + whyNot(st, pi, U.draft, iid) + '</i></span>');
  }
  const full = !opts.length && U.draft.length;
  return '<div class="ptitle">YOUR HAND <small>click a card: it goes on your strip</small></div>' + (full ? '<div class="pwhy">Your strip is full: GO.</div>' : list(rows))
    + (off.length ? '<div class="hoff"><b>NOT NOW</b> ' + off.join(' ') + '</div>' : '') + (ans.length ? '<div class="hoff ans"><b>ANSWERS</b> ' + ans.map((h, i) => (i < ans.length - 1 ? h.replace('</span>', ',</span>') : h)).join(' ') + '</div>' : '');
}
function leftPanel0(U, s, q) {
  RC = q && q.t === 'commit' ? { st: q.st, pi: q.pi } : null;
  if (!q) return '<div class="ptitle">' + (s.over ? 'FIGHT OVER' : s.active === U.human ? 'YOUR CARDS PLAY OUT' : 'HIS CARDS PLAY OUT') + '</div><div class="pnote">Space: faster</div>';
  if (q.t === 'discard') {
    const f = q.st.f[q.pi];
    return '<div class="ptitle">' + f.hand.length + ' CARDS · KEEP ' + q.st.rules.handLimit + '</div><div class="pnote">Drop one card.</div>'
      + list(f.hand.map((iid) => { const c = cardOf(q.st, iid); return '<div class="orow" data-act="drop:' + iid + '" data-tip="card:' + c.id + '"><div class="ocard">' + cardFace(c) + '</div><div class="otext"><div class="on">' + c.name.toUpperCase() + '</div><div class="onums"><span class="dw">' + (c.kind === 'REACTION' ? 'answer: ' + answers(q.st.rules, c).join(', ') : does(c)) + '</span></div></div></div>'; }));
  }
  if (q.t === 'read' || q.t === 'react') return answerPanel(U, q);
  // commit
  const st = q.st, pi = q.pi;
  if (U.handOpen) {
    const opts = planOptions(st, pi, U.draft), seen = new Set(), rows = [];
    for (const iid of st.f[pi].hand.concat(st.f[pi].basics)) {
      const c = cardOf(st, iid);
      if (seen.has(c.id) || (c.basic && c.kind === 'REACTION')) continue; seen.add(c.id);
      const o = forTarget(opts.filter((x) => x.id === c.id), opts.find((x) => x.id === c.id)?.target)[0];
      if (c.basic && !o) continue;
      rows.push(o ? optRow(o, 'add:' + opts.indexOf(o), false) : '<div class="orow off" data-tip="card:' + c.id + '"><div class="ocard">' + cardFace(c) + '</div><div class="otext"><div class="on">' + c.name.toUpperCase() + (c.basic ? ' <small>basic</small>' : '') + '</div><div class="onums"><span class="why">' + whyNot(st, pi, U.draft, iid).toUpperCase() + '</span></div></div></div>');
    }
    return '<div class="ptitle">YOUR HAND <small>' + st.f[pi].hand.length + ' cards + the basics you can use</small></div>' + list(rows);
  }
  if (U.focus >= 0 && U.draft[U.focus]) {
    const k = U.focus, d = U.draft[k], all = planOptions(st, pi, U.draft.slice(0, k)), alts = targetOpts(all, d.target, U.hints), best = U.hints ? bestFor(all, d.target) : null;
    return '<div class="ptitle">' + TARGET[d.target] + ' · SLOT ' + (slotStart(st, U.draft, k) + 1) + '</div><div class="pnote">' + (alts[0] && alts[0].ifWorks && alts[0].ifWorks.drops ? '<span class="oif">Only if your ' + alts[0].ifWorks.name + ' knocks him down - if he stays up, this card fizzles: no breath spent, the card is lost.</span> ' : alts[0] && alts[0].ifWorks ? '<span class="oif">Only if ' + alts[0].ifWorks.name + ' works' + (alts[0].ifWorks.chance != null ? ' (' + pct(alts[0].ifWorks.chance) + ')' : '') + ' - if it fails, this card fizzles: no breath spent, the card is lost.</span> ' : '') + SWAP_LINE + '</div>'
      + list(alts.map((o, i) => optRow(o, 'alt:' + i, o.iid === d.iid && o.zone === d.zone || (o.id === cardOf(st, d.iid).id && o.zone === d.zone), '', same(o, best)))) + '<div class="pbtns"><span class="btn ghost" data-act="back">BACK</span><span class="btn ghost" data-act="remove">TAKE IT OFF</span></div>';   // S608 owner: "add a back button to this menu"
  }
  if (U.pickT) {   // S607: HINT off - the cards that reach this target, in a plain order; the player picks one
    const alts = targetOpts(planOptions(st, pi, U.draft), U.pickT, false);
    return '<div class="ptitle">' + TARGET[U.pickT] + ' · PICK A CARD</div><div class="pnote">Click a card to put it on your strip. HINT (right) shows which card the computer would pick.</div>'
      + list(alts.map((o, i) => optRow(o, 'pickadd:' + i, false))) + '<div class="pbtns"><span class="btn ghost" data-act="cancelpick">BACK</span></div>';
  }
  if (U.msg) return '<div class="ptitle">' + (TARGET[U.msg.target] || 'YOUR TURN') + '</div><div class="pwhy">' + U.msg.text + '</div>' + handPanel(U, st, pi);
  return handPanel(U, st, pi);
}
const slotStart = (st, draft, k) => draft.slice(0, k).reduce((n, x) => n + Math.max(1, cardOf(st, x.iid).ap), 0);
function answerPanel(U, q) {
  const st = q.st, d = q.pi, k = q.k, s = st.plan.cards[k], atk = s.tell === 'ATTACK', rd = q.t === 'read' ? readOptions(st, d, k) : [];
  const bd = !s.revealed ? bandOf(st.rules, s, cardOf(st, s.iid)) : null;   // TOURNEY1: the hint on the ?
  const head = '<div class="ptitle">HIS SLOT ' + (s.start + 1) + ' · <span class="' + (atk ? 'atk' : 'noatk') + '">' + (atk ? 'ATTACK' + (bd ? ' · ' + bd : '') : 'NO ATTACK') + '</span></div>';
  const A = ansState(st.rules, st.f[d]);   // ANSWER3
  const earnNote = A.on && A.readEarns && !A.earned ? ' · <span class="a3earn">a Read also earns +1 answer this turn</span>' : '';
  const readLine = rd.length ? '<div class="readline" data-tip="res:READ"><span class="eyei"></span>READ: click a ? above to see his card <b>' + st.f[d].reads + ' left</b>' + earnNote + '</div>'
    + (U.hints && earnNote && A.used >= 1 ? '<div class="pnote a3hint">HINT: your answer is used - Read a ? to open a second one for this attack</div>' : '') : '';
  if (!atk) return head + '<div class="pnote">Nothing to answer here. GO ON, or Read a later ? first.</div>' + readLine;
  const known = s.revealed, c = known ? cardOf(st, s.iid) : null, opts = offerOptions(st, d, k);   // RULEFIX1 B: never q.opts (the engine's offer reads his hidden card)
  const gone = coverGone(st, d, k);
  const intro = known ? '<div class="pknown">' + cardFace(c) + '<div><b>HIS ' + c.name.toUpperCase() + '</b> <small>' + (FAM[familyOf(c, s.zone)] || '') + '</small><br>' + hisOdds(st, opp(d), c, s.zone) + ' if you take it</div></div>' : '<div class="pnote">You cannot see the card. Answer blind, Read it, or take it.</div>';
  // S607 HINT: the answer that stops most (a sure stop first, a wrong answer never), named only with HINT on
  const score = (iid) => { const v = known ? contestView(st, d, k, iid) : blindView(st, d, k, iid); if (v.guard) return 40 + v.guard; if (known) return v.fam === 'FEINT' || !v.fit ? -1 : v.sure ? 1000 : v.full + v.partial / 2; return v.full; };
  const bestA = U.hints && opts.length ? opts.reduce((a, b) => (score(b) > score(a) ? b : a)) : null;
  const rows = opts.map((iid) => {
    const rc = cardOf(st, iid), eff = answerEffect(st, d, iid, c);
    let nums;
    const gv = known ? contestView(st, d, k, iid) : blindView(st, d, k, iid);
    if (gv.guard) {
      nums = '<span class="gv"><b>' + gv.guard + '</b> on your whole body</span><span>each hit <b>-' + (gv.perHit || gv.guard) + '</b></span><span class="dw">takedown / sub ' + gv.ctrl + ' harder</span>';
    } else if (known) {
      const v = contestView(st, d, k, iid);
      nums = v.fam === 'FEINT' ? '<span class="why">A FEINT · answer it and he gets +1 momentum</span>'
        : !v.fit ? '<span class="why">WRONG ANSWER · does not stop a ' + (FAM[v.fam] || 'this') + '</span>'
        : v.sure ? '<span><b>100%</b> sure stop</span><span class="back">+' + v.back + ' to his head</span>'
        : '<span><b>' + v.full + '%</b> ' + eff.full + '</span><span><b>' + v.partial + '%</b> ' + eff.partial + '</span>' + (v.back ? '<span class="back">+' + v.back + ' back</span>' : '');
    } else {
      const b = blindView(st, d, k, iid);
      nums = '<span><b>' + b.fit + '%</b> fits</span><span><b>~' + b.full + '%</b> stops</span><span class="dw">' + answers(st.rules, rc).join(', ') + '</span>';
    }
    return '<div class="orow' + (iid === bestA ? ' hinted' : '') + '" data-act="ans:' + iid + '" data-tip="card:' + rc.id + '"><div class="ocard">' + cardFace(rc) + '</div><div class="otext"><div class="on">' + (iid === bestA ? HTAG : '') + rc.name.toUpperCase() + (rc.basic ? ' <small>basic</small>' : '') + '</div><div class="onums" data-tip="res:' + (gv.guard ? 'GUARD' : known ? 'STOPS' : 'FITS') + '">' + nums + '</div></div></div>';
  });
  const tok = st.f[d].token > 0, why2 = secondWhy(st.rules, st.f[d], chainBlocks(st, d, k));   // ANSWER3: the second answer's why
  const second = A.on && A.used >= 1 && rows.length ? '<div class="pnote a3sec">SECOND ANSWER · earned by your Read</div>' : '';
  const off = tok ? notNow(heldOff(st, d, k, opts)) : '';   // RULEFIX1 C
  if (why2 && !rows.length) return head + intro + readLine + '<div class="pwhy">' + why2 + '</div>' + off;
  return head + intro + readLine + (gone && tok ? '<div class="pwhy">' + gone + '</div>' : '') + second + (tok ? list(rows, known ? 3 : 4) + off : '<div class="pwhy">ANSWER USED this turn</div>');
}

// RULEFIX1 C: the answer cards you hold that cannot answer now - the hand's NOT NOW look, each with its reason
const notNow = (l) => (l.length ? '<div class="hoff ansoff"><b>NOT NOW</b> ' + l.map((x) => '<span data-tip="card:' + x.id + '">' + x.name.toUpperCase() + ' <i>' + x.why + '</i></span>').join(' ') + '</div>' : '');   // a space between the reasons: the line wraps instead of running out of the panel
// His card's numbers against you at this moment (oddsFor on the live state, the resolver's own function).
export function hisOdds(st, a, c, zone) {
  const od = oddsFor(st, a, c, zone);
  if (c.kind === 'STRIKE') return '<b>' + od.hit + '%</b> lands · <b class="dm">' + Math.max(0, c.dmg + pmod(st.f[a].s.power)) + '</b> dmg';
  if (c.kind === 'FEINT') return 'a fake - his next strike +1 to hit';
  return od && od.chance != null ? '<b>' + od.chance + '%</b> works' : '';
}
// ---- the right panel
export function rightPanel(U, s, q) {
  const speed = '<span class="btn ghost small hintb' + (U.hints ? ' on' : '') + '" data-act="hint" data-tip="res:HINT">HINT ' + (U.hints ? 'ON' : 'OFF') + '</span><span class="btn ghost small" data-act="speed" data-tip="res:SPEED">SPEED ' + U.speed + 'x</span><span class="btn ghost small' + (soundOn() ? ' on' : '') + '" data-act="sound" data-tip="res:SOUND">SOUND ' + (soundOn() ? 'ON' : 'OFF') + '</span>';
  if (q && q.t === 'commit') {
    const st = q.st, pi = q.pi, ap = planAP(st, U.draft), sl = planSlots(st, U.draft), P = projections(st, pi, U.draft)[0];
    return '<div class="gobox"><span class="btn go" data-act="go" data-tip="res:GO">' + (U.draft.length ? 'GO' : 'PASS') + '</span>'
      + '<div class="apline" data-tip="res:AP">' + Array.from({ length: st.rules.ap }, (_, i) => '<i class="' + (i < ap ? 'on' : '') + '"></i>').join('') + '<span>' + (st.rules.ap - ap) + (st.rules.ap - ap === 1 ? ' POINT' : ' POINTS') + ' LEFT · ' + (placesOf(st, pi) - sl) + (placesOf(st, pi) - sl === 1 ? ' SLOT' : ' SLOTS') + (placesOf(st, pi) < st.rules.slots ? ' (DOWN)' : '') + '</span></div>'
      + '<div class="staline" data-tip="res:STA">BREATH <b>' + st.f[pi].sta + '</b> → <b>' + P.f[pi].sta + '</b></div></div>'
      + '<div class="rbtns"><span class="btn ghost' + (U.handOpen ? ' on' : '') + '" data-act="hand" data-tip="res:HAND">YOUR CARDS · ' + st.f[pi].hand.length + '</span>' + speed + '</div>';
  }
  if (q && (q.t === 'read' || q.t === 'react')) {
    const st = q.st, d = q.pi;
    const tl = st.plan.cards[q.k].tell === 'ATTACK';
    return '<div class="hisbox"><div class="hb1">HIS TURN</div><div class="hb3 ' + (tl ? 'atk' : '') + '">SLOT ' + (st.plan.cards[q.k].start + 1) + ' · ' + (tl ? 'ATTACK' : 'NO ATTACK') + '</div>' + counterHTML(st.rules, st.f[d])
      + '<div class="hb2" data-tip="res:READ">READS <b>' + st.f[d].reads + '</b></div>'
      + (tl ? '<span class="btn take" data-act="take" data-tip="res:TAKE">TAKE IT</span><div class="hb4">no answer - keep it for a later attack</div>' : '<span class="btn go" data-act="goon" data-tip="res:GOON">GO ON</span>') + '</div><div class="rbtns">' + speed + '</div>';
  }
  if (q && q.t === 'discard') return '<div class="hisbox"><div class="hb1 you">DROP ONE</div><div class="hb2">a hand holds ' + q.st.rules.handLimit + ' cards at the end of your turn</div></div><div class="rbtns">' + speed + '</div>';
  return '<div class="hisbox"><div class="hb1 ' + (s.active === U.human ? 'you' : '') + '">' + (s.over ? '' : s.active === U.human ? 'YOUR CARDS' : 'HIS CARDS') + '</div></div><div class="rbtns">' + speed + '</div>';
}

// ---- hover panels
export function tipFor(U, key) {
  const [kind, a, b, c] = key.split(':');
  if (kind === 'res') {
    const X = { ...RES, ...(answerTip(U.C.rules) ? { ANSWER: answerTip(U.C.rules) } : {}), TURNS: { name: 'TURNS', does: 'Each round both men get 4 turns, one after the other (blue yours, red his).', get: '' },
      JUDGES: { name: 'THE JUDGES', does: 'Three judges score each round: damage, knockdowns, takedowns, positions, submission attempts. A level round goes to raw damage, then control, then momentum.', get: '' },
      SPEED: { name: 'SPEED', does: 'How fast the cards play out. Space skips ahead. The page remembers it.', get: '' },
      DIFF: { name: 'THE COMPUTER', does: 'LEARNER: ' + DIFF.learner.line + '. FIGHTER: ' + DIFF.fighter.line + '. Your first bout is against the Learner; SETTINGS changes it.', get: '' },
      SOUND: { name: 'SOUND', does: 'The bell, the punches, the blocks, the misses and the crowd. Click to turn it on or off; the page remembers.', get: '' },
      HINT: { name: 'HINT', does: 'Off: you pick every card yourself; nothing is chosen for you. On: clicking him puts in the card the computer would play, and a HINT tag marks the best card and the best answer. The numbers on the cards are the same either way.', get: '' },
      HAND: { name: 'YOUR CARDS', does: 'Every card you hold, and the basics you always have. Click to see them all - a card you cannot play now says why.', get: 'You draw ' + U.C.rules.drawPerAct + ' at the start of each turn; keep ' + U.C.rules.handLimit + ' at most.' } }[a];
    if (!X) return null;
    return { title: X.name, rows: [], foot: X.does + (X.get ? '<br><span class="tget">' + X.get + '</span>' : '') };
  }
  if (kind === 'sig') { // V15MIX1: a fighter's style meter
    const F = U.C.fighters[a], g = F && F.signature;
    if (!g) return null;
    const R = U.C.rules, k = g.kind, max = { COMBO: R.comboMax, CHOP: R.chopMax, CONTROL: R.ctlMax, THREAT: R.thrMax }[k], at = { COMBO: 1, CHOP: R.chopAt, CONTROL: R.ctlDrainAt, THREAT: R.thrMax }[k];
    return { title: g.name.toUpperCase() + ' - ' + F.name.toUpperCase(), rows: [['holds', max], ['pays from', at + ' (the red mark)']], foot: g.text };
  }
  if (kind === 'stat') { const X = RES[a]; return X ? { title: X.name + '  ' + b + ' / ' + c, rows: [], foot: X.does } : null; }   // HUDTOP1: an attribute meter's exact number
  if (kind === 'pos') { const t = POS_TIP[a]; return t ? { title: (POS[a] || a).toUpperCase(), rows: [], foot: t } : null; }   // S607
  if (kind === 'trait') { const F = U.C.fighters[a], t = F && F.traits && F.traits[b]; return t ? { title: (b === 'edge' ? 'EDGE' : 'GAP') + ' - ' + F.name.toUpperCase(), rows: [], foot: t } : null; }
  if (kind === 'q') return { title: 'HIS CARD - HIDDEN', rows: [], foot: (a === 'ATTACK' ? 'ATTACK: a strike, takedown, clinch or feint comes here.' : 'NO ATTACK: a step, set-up or breath.') + '<br>A Read uncovers it. The speed of the card stays hidden.' };
  if (kind === 'card') {
    const card = U.C.cards[a];
    if (!card) return null;
    const rows = [];
    const R = U.C.rules;
    const who0 = b === 'him' ? 1 - U.human : U.human;
    if (card.reaction && card.reaction.kind === 'GUARD') return { title: 'GUARD ' + R.guardPool, rows: guardCardRows(U, R, who0).concat([['on your whole body', R.guardPool + ' points'], ['each hit that lands', '-' + (R.guardPerHit || R.guardPool) + ' damage'], ['a takedown or submission', R.guardCtrl + ' harder']]), foot: RES.GUARD.does };
    const mv = moveWords(U, card, who0); if (mv) return mv;   // HUDCLEAN1 (owner: "what guard pass does, it has no tooltip")
    if (card.kind === 'REACTION') rows.push(['stops', answers(U.C.rules, card).join(', ')]);
    else {
      // S606: the real damage for the man who holds the card - the card's number + his power bonus (pmod), never "+ power"
      if (card.kind === 'STRIKE') {
        const who = b === 'him' ? 1 - U.human : U.human, pw = U.duel ? U.duel.st.f[who].s.power : 3, pb = pmod(pw), tot = Math.max(0, card.dmg + pb);
        rows.push(['damage', tot + ' <small>(' + card.dmg + (pb >= 0 ? ' + ' : ' - ') + Math.abs(pb) + ' power ' + pw + ')</small>', 'dm']);
        if (card.combo_bonus) rows.push(['in a combo', '+' + card.combo_bonus, 'dm']);
      }
      rows.push(['points', card.ap], ['breath', card.sta, 'sg']);
      if (card.mom) rows.push(['momentum', card.mom]);
      const where = card.source_positions.includes('STANDING') ? (card.ranges.length ? card.ranges.join(' / ').toLowerCase() : 'standing') : card.source_positions.map((p) => POS[p.replace(/_(TOP|BOTTOM)$/, '')] || p).filter((x, i, l) => l.indexOf(x) === i).slice(0, 3).join(', ');
      rows.push(['from', where]);
      const me = U.duel ? U.duel.st : null, who = b === 'him' ? 1 - U.human : U.human;
      if (me && me.rules.rangeCost && stretched(me, who, card)) rows.push(['off range', '+' + me.rules.rangeCost.sta + ' breath, ' + (7 * me.rules.rangeCost.hit) + '% less to hit', 'sg']);   // DEADTURN2
    }
    return { title: card.name.toUpperCase(), rows, foot: card.kind === 'REACTION' ? 'Your answer on his turn.' : does(card) };
  }
  return null;
}
export { targetOf, opp };

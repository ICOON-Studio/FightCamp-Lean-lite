/* fight4_hud.js (CARDHUD1, S594, owner Q-S294-365 "Yes, build it"): the fight screen of mock-up v3 as plain functions
   that return HTML - the picture cards (hand, combination slots, his cards), the beat box (two rows, a man each, a column
   a beat), his picks so far, the cooling-down pile, and the RINGSIDE line. fight4.html imports it; nothing here runs a rule. */
import { CARDS } from './core/fight4_rules.mjs';
import { faceRow, injectCardFace, shortLine } from './cardface.js';
import { verdict } from './f4_hudc6.js';   /* HUDC6: the verdict line names the man */
import { holoFig } from './f4_holo.js';   /* HOLOFIX1: our holo picture */
import { VW } from './f4_verdict.js';   /* RESOLVE4B: the one words table - the round count's caption comes from it (the .exe twin) */
/* CARDFACE2 (S597, his marks 2026-12-03-10): every picture card shows the small holo body in place of its kind line (a punch: where
   it hits, its power as the colour; a defence: what it covers) and the game fonts (.cf on the page: Bebas Neue names and numbers). */
if (typeof document !== 'undefined' && document.body) { injectCardFace(); document.body.classList.add('cf');
  /* RESOLVE4B: the round count's caption and HIS ANSWERS row (the two read-outs the RESOLVE3 critic's list left unbuilt). One
     small style block, owned here, so the .exe twin (scripts/ui/fight4/Fight4HudCount.gd) and this row have the same look. */
  const st = document.createElement('style'); st.textContent = `
.hex .jc{display:block;font-style:normal;font-size:13px;letter-spacing:2px;color:#c8cdd8;line-height:16px;margin-top:2px}
#habits .hbs{display:flex;gap:12px;justify-content:flex-end;align-items:flex-end;margin-top:4px}
#habits .hbi{display:flex;align-items:center;gap:5px;border:2px solid #55607a;border-radius:4px;padding:0 6px 0 0;background:#0b1020cc}
#habits .hbi.most{border-color:var(--gold);border-width:3px}
#habits .hbi img{width:30px;height:40px;object-fit:cover;display:block;border-right:2px solid #55607a}
#habits .hbi b{font:italic 700 24px Bahnschrift;color:#e6ebf5}
#habits .hbi .hw{font:700 16px Bahnschrift;color:#e6ebf5;padding:8px 4px}`;
  document.head.appendChild(st); }
/* what is left of a kind line once the figure says the speed and the target (a punch's COUNTER - YOU LEAD, FIRE BACK, PRESS) */
const kindRest = (k) => String(k || '').replace(/<span class="spd"[\s\S]*?<\/span>/, '').replace(/&middot;\s*<b>(HEAD|BODY)<\/b>/, '').replace(/^(\s|&middot;)+|(\s|&middot;)+$/g, '');

/* the card pictures by card id. HUDC1 (S597, look C): the look-B full-art paintings (img/cards_b/<file>.webp, 384x576, the
   Godot game's assets/fight4/cards_b) - the painting is the whole card. The Body Cross shows the Body Jab's painting. */
const ART = { lowk: 'kb_lowk', bodyk: 'kb_bodyk', headk: 'kb_headk', knee: 'kb_knee',   /* KICKFIGHT1: the kickboxing deck's paintings (DECKS2, our rig); the Teep has none yet */
  feint: 'feint', jab: 'jab', stiff: 'stiff', cross: 'cross', hook: 'hook', check: 'check', rhook: 'rhook', upper: 'upper', over: 'over', bjab: 'bjab', bhook: 'bhook', bcross: 'bjab',
  guard: 'guard', in: 'stepin', back: 'back', circle: 'circle', blockhigh: 'blockhigh', blocklow: 'blocklow', slip: 'slip', roll: 'roll', clinch: 'clinch', takeit: 'takeit' };
/* the paintings are fetched ONCE into blob URLs: the hand and the beat tiles are redrawn on every click and every log line, and
   the page server sends no-cache, so each redraw asked for every picture again (bursts the server refused, S597 play test) */
const BLOB = {};
/* two at a time, each tried 3 times: the page server takes a few connections at once and refuses the rest */
export const loadArt = async () => { const names = [...new Set(Object.values(ART))], one = async (n) => { for (let t = 0; t < 3 && !BLOB[n]; t++) { try { const r = await fetch(`img/cards_b/${n}.webp`); if (r.ok) BLOB[n] = URL.createObjectURL(await r.blob()); } catch (e) { await new Promise((ok) => setTimeout(ok, 150)); } } };
  for (let i = 0; i < names.length; i += 2) await Promise.all(names.slice(i, i + 2).map(one)); };
export const artOf = (id) => (ART[id] ? BLOB[ART[id]] || `img/cards_b/${ART[id]}.webp` : '');
/* the frame colour of a card by its family (look B): punch orange, trick purple, defence blue, move green */
const FAMC = { punch: '#ff7a45', trick: '#b48cff', defence: '#5fa8ff', move: '#5fe08e' };
export const famOf = (id) => (CARDS[id] ? 'punch' : id === 'feint' ? 'trick' : id === 'in' || id === 'circle' || id === 'back' ? 'move' : 'defence');
export const art = (id) => (artOf(id) ? `<div class="art"><img src="${artOf(id)}" alt="" draggable="false"></div>` : '<div class="art none"></div>');

/* the four numbers of a punch in boxes. c: the same punch with its combo - the crit shows the plain number struck through */
/* CARDFACE5 (critic item 1: "label the three numbers ... never three bare glyphs"): DMG (red), x crit damage (red) beside it, CRIT (gold) */
export const boxes = (o, c) => `<div class="nb"><span><i>HIT</i><b>${o.hit}%</b></span><span class="d" data-tip="Damage when it lands: ${o.dmg}"><i>DMG</i><b>${o.dmg}</b></span><span class="x" data-tip="A crit does ${o.critDmg}"><i>&times;</i><b>${o.critDmg}</b></span><span class="c" data-tip="Crit chance: ${c ? c.crit : o.crit}%"><i>CRIT</i>${c && c.crit !== o.crit ? `<b class="up" title="was ${o.crit}%: the combo raised it">${c.crit}%</b>` : `<b>${o.crit}%</b>`}</span></div>`;

/* A PICTURE CARD of the hand: picture on top, the cost gem top right, the order number top left, the name, one kind line,
   the body (number boxes or one big number), ONE effect line at the bottom; the rule's words live in the tooltip.
   o: { cls, attrs, tip, art (card id) | artHTML, cost, costStyle, num, numCol, name, kind, body, line, lineCls, pk } */
export function pcard(o) {
  const fr = o.art && !o.noFace ? faceRow(o.art, !o.artHTML) : '', rest = fr && CARDS[o.art] ? kindRest(o.kind) : '';
  const kindH = fr ? fr + (rest.replace(/<[^>]+>/g, '').trim() ? `<div class="k">${rest}</div>` : '') : o.kind ? `<div class="k">${o.kind}</div>` : '';
  return `<div class="ac ${o.cls || ''}${o.pk ? ' haspk' : ''}" ${o.attrs || ''} style="--f:${o.art ? FAMC[famOf(o.art)] : '#ffd200'}"${o.tip ? ` data-tip="${o.tip}"` : ''}>${o.artHTML || art(o.art)}${o.num ? `<div class="num"${o.numCol ? ` style="background:${o.numCol}"` : ''}>${o.num}${typeof o.num === 'number' ? `<small>${['ST', 'ND', 'RD'][o.num - 1] || 'TH'}</small>` : ''}</div>` : ''}${o.cost != null ? `<div class="cost"${o.costStyle || ''}>${o.cost}</div>` : ''}<h3>${o.name}</h3>${kindH}${o.body || ''}${o.pk ? `<div class="pk">${o.pk}</div>` : ''}${o.line ? `<div class="fx1 ${o.lineCls || ''}">${shortLine(o.line)}</div>` : ''}</div>`;   /* CARDFACE5 item 5: one short line, 18 characters at most; the hover keeps the sentence */
}
/* a SMALL picture card: a slot of your combination, or one of his cards when he leads. o: { cls, attrs, tip, art, n, name, sub, col } */
export const slot = (o) => `<div class="pc ${o.cls || ''}" ${o.attrs || ''} style="--c:var(--${o.col || 'blue'})"${o.tip ? ` data-tip="${o.tip}"` : ''}>${art(o.art)}${o.n ? `<div class="sn">${o.n}</div>` : ''}<h3>${o.name}</h3><div class="why">${o.sub || ''}</div></div>`;
export const emptySlot = (n) => `<div class="pc slot"><span>${n}</span></div>`;
export const faceDown = () => '<div class="pc back" data-tip="Not shown yet: it turns over when he throws it."><div class="art fd"><b>?</b></div><h3>hidden</h3><div class="why">not shown yet</div></div>';

/* HOLOFIX1 (S597): no page draws this badge any more (the plate is f4_strip.js holoC); kept so the pages' imports load, and it is
   OUR holo picture now (f4_holo.js), never the old circle-and-trapezoid figure. hurt = the part lit red, cH / cB = a fresh hit flashes */
export function holo(k, col, head, hmax, body, bmax, hurtH, hurtB, cH = 0, cB = 0, sex = 'm') {
  return holoFig({ sex, h: 160, lit: { head: hurtH ? 'red' : '', body: hurtB ? 'red' : '' }, flash: cH ? 'head' : cB ? 'body' : '' })
    + `<div class="n" style="top:14px;font-size:24px">${head}<small>/${hmax}</small></div><div class="n" style="top:80px;font-size:25px">${body}<small>/${bmax}</small></div>`; }

/* THE JUDGES BESIDE R1 (RESOLVE4B, critic item 2 - "the live round count in the score boxes"): the two boxes hold the judge's OWN
   count for the round (V.rd: the rules' roundDealt, on every log line) and become the judges' card (V.score) at the bell; the
   caption inside the hex says which number you are reading, from the one words table (VW). The .exe twin: Fight4HudCount.boxes.
   V: the page's V (bell 1 at the bell / the end line). TUNE, x: the round's own numbers. You are ME. */
export function judgeBoxes(V, TUNE, x) {
  const bell = !!V.bell, rd = V.rd || [0, 0], sc = V.score || [0, 0], n = (k) => (bell ? sc[k] : rd[k]);
  const tip = `The judges' cards (10 to the winner of a round). ${bell ? 'The card' : 'This round'}, ${TUNE.judge > 1 ? 'points' : 'clean punches'}: you ${rd[0]}, him ${rd[1]}.`;
  return `<div class="jd" style="left:770px" data-tip="${tip}">${n(0)}</div>`
    + `<div class="hex" data-tip="Round ${V.r} of ${TUNE.rounds}, exchange ${x} of ${TUNE.exch}."><b>R${V.r}</b><i>EXCH ${x} / ${TUNE.exch}</i><em class="jc">${bell ? VW.the_card : VW.round_so_far}</em></div>`
    + `<div class="jd" style="left:1090px" data-tip="${tip}">${n(1)}</div>`;
}
/* HIS PICKS SO FAR (mock right): RESOLVE4B (critic item 7) - his answers as COUNTS with the answer's own card painting, the one he
   uses most ringed in gold, and the share only on the hover (never on the row). The .exe twin: Fight4HudCount.answers. */
const PICK_ART = { 'block:head': 'blockhigh', 'block:body': 'blocklow', slip: 'slip', roll: 'roll', back: 'back', clinch: 'clinch', none: 'takeit' };
export function picksPanel(name, hab, names, extra) { const tot = Object.values(hab).reduce((a, b) => a + b, 0), keys = Object.keys(names).filter((k) => hab[k]).sort((a, b) => hab[b] - hab[a]);
  const one = (k, i) => { const id = PICK_ART[k], p = tot ? Math.round((100 * hab[k]) / tot) : 0, share = `${names[k]}: ${hab[k]} of ${tot} seen${tot ? ` (${p}%)` : ''}`;
    return `<span class="hbi${i ? '' : ' most'}" data-tip="${share}">${id && artOf(id) ? `<img src="${artOf(id)}" alt="${names[k]}" draggable="false">` : `<span class="hw">${names[k].toUpperCase()}</span>`}<b>${hab[k]}</b></span>`; };
  const rows = keys.slice(0, 4).map(one).join('');
  return `<div class="ph">${name.toUpperCase()}'S PICKS <small>${tot ? `${tot} seen` : ''}</small></div>${rows ? `<span class="hbs">${rows}</span>` : '<span class="hn">nothing seen yet</span>'}<div class="hx">${extra || ''}</div>`; }

/* COOLING DOWN (only with the cooldown switch on): the cards that sit out, with "back in N" */
export const cdPile = (list) => `<div class="cdh">COOLING DOWN <b>${list.length}</b></div>${list.map(([id, n]) => `<div class="cdc" data-tip="${CARDS[id].n}: back in ${n} exchange${n > 1 ? 's' : ''}.">${art(id)}<h4>${CARDS[id].n}</h4><span>back in ${n}</span></div>`).join('')}`;

/* RINGSIDE (the announcer): ONE short line after an exchange, from that exchange's log lines - who led, and the big thing
   (a knockdown, a crit, a slip that took the lead, a hurt, a feint that bit, a hold warned). Plain words, 16 at most, no
   numbers. names: the two men's names by side. Pure: the same lines give the same words. */
export function ringside(lines, names = ['You', 'Him']) {
  const L = (lines || []).filter(Boolean), P = L.filter((l) => l.p), nm = (k) => names[k] || 'He', pn = (l) => (l && CARDS[l.id] ? CARDS[l.id].n.replace(/^(Left|Right) /, '').toLowerCase() : 'punch');
  if (!L.length) return '';
  const ld = [...L].reverse().find((l) => l.lead != null), A = ld && ld.lk != null ? ld.lk : P.length ? P[0].k : (L.find((l) => l.k != null) || { k: 0 }).k, B = 1 - A;
  const kd = L.find((l) => l.kd), crit = [...P].reverse().find((l) => l.res === 'crit'), hurt = P.find((l) => / is HURT/.test(l.t || '')), fe = L.find((l) => l.feint && l.note), warn = [...L].reverse().find((l) => l.warn), cl = L.find((l) => l.clinch);
  const landedBy = (k) => P.filter((l) => l.k === k && (l.res === 'hit' || l.res === 'crit')), changed = ld && ld.was != null && ld.lead !== ld.was, nl = ld ? ld.lead : A;
  const s = [];
  if (kd) s.push(`${nm(kd.k)} drops ${nm(1 - kd.k)} with the ${pn(crit || landedBy(kd.k).at(-1))}!`);
  else if (crit) s.push(`${nm(crit.k)} lands a crushing ${pn(crit)} on ${nm(1 - crit.k)}!`);
  else if (changed && /made him miss/.test(ld.why)) s.push(`${nm(nl)} slips the ${pn(P.find((l) => l.k !== nl))} and makes him pay!`);
  else if (changed && /he made him miss|hit air/.test(ld.why)) s.push(`${nm(nl)} makes ${nm(1 - nl)} miss the ${pn(P.find((l) => l.k !== nl))}.`);
  else if (changed && /every punch was stopped/.test(ld.why)) s.push(`${nm(nl)} blocks everything ${nm(1 - nl)} throws.`);
  else if (changed && /trade landed|jab won/.test(ld.why)) s.push(`${nm(nl)} trades and lands first.`);
  else if (changed && /heavy/.test(ld.why)) s.push(`${nm(1 - nl)} swings big and misses.`);
  else if (changed && /threw nothing/.test(ld.why)) s.push(`${nm(1 - nl)} takes a breath.`);
  else if (fe && fe.bit) s.push(`${nm(fe.k)} sells the feint and ${nm(1 - fe.k)} bites.`);
  else if (hurt) s.push(`${nm(hurt.k)} hurts ${nm(1 - hurt.k)} with the ${pn(hurt)}!`);
  else if (cl) s.push(`${nm(cl.k)} ties him up to survive.`);
  else if (landedBy(A).length) s.push(`${nm(A)} lands the ${pn(landedBy(A)[0])}.`);
  else if (P.length) s.push(`${nm(A)} throws, nothing clean lands.`);
  else s.push(`${nm(A)} takes a breath.`);
  if (hurt && !kd && !/hurts/.test(s[0])) s.push(`${nm(1 - hurt.k)} is hurt!`);
  if (fe && !fe.bit && !/feint/.test(s[0])) s.push(`${nm(1 - fe.k)} does not bite on the feint.`);
  if (warn) s.push(warn.warn > 1 ? `The referee takes a point from ${nm(warn.k)}.` : `The referee warns ${nm(warn.k)} for holding.`);
  if (changed && !kd) s.push(`Now it is ${nm(nl)}'s lead.`);
  let out = s[0]; for (const x of s.slice(1)) if ((out + ' ' + x).split(/\s+/).length <= 16) out += ' ' + x;
  return out.replace(/\d+/g, ''); }

/* THE BEAT BOX (mock middle, "LAST EXCHANGE, BEAT BY BEAT"): two rows, one a man (yours on top), a column a beat in the
   order it happened - what each man did in that beat, the result word green (good for you) / red (bad for you) with the
   roll; the last column AFTER (who leads next and why, with the cause icon) and NOW (hurt / tired). The feint beat, the
   Trade sharing a beat with the punch it raced (TRADE 1ST / 2ND), the punches NOT THROWN greyed with why: all kept from
   v0.594.1 (S591-S594). X: the page's state and helpers. Returns { html, flips: his hidden cards now played, in order }. */
const TILES = { n: 0 };
export function lanesHTML(T, X) {
  if (!T.length || (T.length === 1 && !T[0].p && !T[0].mv && !T[0].fe)) TILES.n = 0;
  const { G, ME, HE, EXI, exOn, TUNE, pips, spdOf, kindOf, zoneTag, youSay, esc, whyIcon, RES_N, splitRoll, S } = X;
  const cols = [], col = () => { const c = { me: '', he: '', n: cols.length + 1 }; cols.push(c); return c; }; let byN = {}, ans = [null, null], end = '', again = [0, 0];   /* again: his ONE pick already shown this exchange - the next columns show only its new roll (S591) */
  const card = (cls, h, kind, stamp, sub, cost, tip, zt, art) => `<div class="lc ${cls}${zt ? ' hasz' : ''}"${art ? ` data-art="${art}"` : ''}${tip ? ` data-tip="${esc(tip)}"` : ''}>${zt || ''}<div class="l1"><h4>${h}</h4><small>${kind}</small></div><div class="l2"><b class="st">${stamp}</b><span class="bs">${sub}</span></div></div>`;
  const zt = (z, c = 'org') => zoneTag(z, c, 30, 1);
  const lk = EXI ? EXI.k : null, fo = EXI && EXI.feint ? 1 : 0; let lp = 0, raceCol = null, tradeCol = null, tradeId = null, bite = null;   /* lp counts his thrown punches; the Trade races the 2nd */
  const raced = () => (EXI ? EXI.combo[fo + 1] : null), rowOf = (k) => (k === ME ? 'me' : 'he');
  for (const t of T) {
    if (t.fe) { const e = t.fe, L = rowOf(e.k), O = rowOf(1 - e.k), c = CARDS[e.id], c0 = col(), mine = e.k === ME; if (e.bit) bite = 1 - e.k;   /* S594 (FEINTCRIT1-A 3): show the bite where it lands */
      c0[L] = card(`${L} fe`, `<em>FEINT</em>${c.n}`, 'shown, not thrown', 'FEINT', `costs ${TUNE.feintCost}`, 0, `A feint: the ${c.n} was shown and not thrown.`, zt(c.zone), 'feint');
      c0[O] = card(`${O} df ${e.bit ? (mine ? 'good' : 'bad') : mine ? 'bad' : 'good'}`, e.bit ? 'Bit' : 'Held', e.bit ? 'slip / roll on empty air' : 'did not bite', e.bit ? 'BIT' : 'NO BITE', e.bit ? `slip -${TUNE.feintPen}% on the rest` : '', 0, ''); continue; }
    if (t.nt || t.p) for (const x of t.p ? t.pre : [t.nt]) { const m = / answers: (.*)$/.exec(x.t); if (m && x.k != null) ans[x.k] = m[1].replace(/^Trade, .*/, 'Trade'); else if (x.k != null && / covers up$/.test(x.t || '')) ans[x.k] = 'Cover up'; }   /* HUDC6 (critic 5 fault 7): the react card replaces the first pick - the tile says what the booth says */
    if (t.p) { const e = t.p, mine = e.k === ME, on = exOn === e, land = e.res === 'hit' || e.res === 'crit', c = CARDS[e.id], L = mine ? 'me' : 'he', O = mine ? 'he' : 'me', isTr = !!(t.tr || t.pre.some((x) => / answers: Trade/.test(x.t))) && e.k !== lk;   /* only the man who traded carries TRADE */
      let c0; if (isTr && e.k !== lk) { c0 = raceCol && !raceCol[L] ? raceCol : (tradeCol = col()); tradeId = e.id; } else if (e.k === lk && ++lp === 2 && tradeCol && !tradeCol[L]) c0 = tradeCol; else c0 = byN[t.n] && !(byN[t.n][L]) ? byN[t.n] : (byN[t.n] = col()); if (e.k === lk && lp === 2) raceCol = c0;
      const rc = isTr && raced() ? CARDS[raced()] : null, first = rc ? (c.w <= rc.w ? '1ST' : '2ND') : '';
      const flag = isTr ? `TRADE${first ? ' ' + first : ''}` : t.pre.some((x) => / counters$/.test(x.t)) ? 'COUNTER' : t.pre.some((x) => / fires back$/.test(x.t)) ? 'FIRES BACK' : t.pre.some((x) => / presses$/.test(x.t)) ? 'PRESSES ON' : e.k === lk ? (lp === 1 ? 'LEADS' : 'THEN') : '';
      const word = e.res === 'slipped' && c.line === 'hook' ? 'ROLLED UNDER' : RES_N[e.res] || e.res.toUpperCase(), hit = /rolled (\d+) (under|over) (\d+)%/.exec(e.t.replace(/(his|your) (block|slip|roll) \d+%: rolled \d+/, '')), cr = /rolled (\d+) under crit (\d+)%/.exec(e.t);
      c0[L] += card(`${L} ${on ? 'on' : `${e.res === 'crit' ? 'crit ' : ''}${land ? (mine ? 'good' : 'bad') : mine ? '' : 'good'}`}`, `${flag ? `<em class="${/LEADS|THEN/.test(flag) ? 'q' : ''}">${flag}</em>` : ''}${c.n}${pips(c)}`, '', on ? '. . .' : word + (e.dmg ? `<u>-${e.dmg} ${c.zone}</u>` : '') + (/moved into it/.test(e.t) ? `<u style="color:var(--gold)" title="He slipped or rolled the wrong way and moved into it: +${TUNE.wrongDmg} damage, crit +${TUNE.cWrong}.">INTO IT</u>` : ''),
        on ? (rc ? `speed ${spdOf(c)} v his ${rc.n} ${spdOf(rc)}` : '') : cr ? `crit: rolled ${cr[1]}, needed ${cr[2]} or less` : hit ? `rolled ${hit[1]}, needed ${hit[3]} or less` : '', c.cost, youSay(e.t), zt(c.zone), e.id);
      const df = /(?:his|your) (block|slip|roll) (\d+)%: rolled (\d+)(, it comes through)?/.exec(e.t), a = ans[1 - e.k], nm = df ? (a && a.toLowerCase().startsWith(df[1]) ? a : df[1][0].toUpperCase() + df[1].slice(1)) : '';
      const ag = again[1 - e.k], sameH = (x) => (ag ? `<span class="same">the same ${x}</span>` : x); if ((df || (a && !t.tr && !flag.match(/TRADE|COUNTER|FIRES|PRESSES/))) && !c0[O]) again[1 - e.k] = 1;
      if (df && !c0[O]) c0[O] = card(`${O} df ${on ? '' : df[4] ? (!land ? '' : mine ? 'good' : 'bad') : mine ? '' : 'good'}`, sameH(nm), ag ? 'rolled again' : `ONE pick - ${df[2]}% a punch`, on ? `${df[2]}%` : df[4] ? 'FAILED' : df[1] === 'block' ? 'STOPS IT' : df[1] === 'slip' ? 'WORKS' : 'ROLLED UNDER', on ? '' : `rolled ${df[3]}, needed ${df[2]} or less${bite === 1 - e.k && df[1] !== 'block' ? ` (feint -${TUNE.feintPen})` : ''}`, 0, `Every punch is rolled on its own: ${df[2]}% each time. This one: rolled ${df[3]}.`, /^Block/.test(nm) ? zt(/low/.test(nm) ? 'body' : 'head', 'grn') : '');
      else if (!df && !c0[O] && !t.tr && !/TRADE|COUNTER|FIRES|PRESSES/.test(flag)) c0[O] = a && !/^(takes it|Trade|Clinch|Step back)/i.test(a) ? card(`${O} df`, sameH(a), ag ? 'the same pick' : 'ONE pick', on ? '' : 'NO COVER', on ? '' : /^Block/.test(a) ? `covers the ${/low/.test(a) ? 'body' : 'head'}, not the ${c.zone}` : /^Slip/.test(a) ? 'a slip beats straight punches only' : /^Roll/.test(a) ? 'a roll beats hooks only' : 'does not cover this punch', 0, '', /^Block/.test(a) ? zt(/low/.test(a) ? 'body' : 'head', 'grn') : '') : on || !land ? '' : '<div class="lc none">no defence</div>'; }
    else if (t.mv) { const e = t.mv, mine = e.k === ME, [a, r] = splitRoll(youSay(e.t)), j = a.lastIndexOf(' - '), body = (j > 0 ? a.slice(0, j) : a).replace(/^(You|\S+) /, '');
      col()[mine ? 'me' : 'he'] = card(`${mine ? 'me' : 'he'} mv`, body[0].toUpperCase() + body.slice(1), 'move', j > 0 ? a.slice(j + 3) : '', r, 0, youSay(e.t), '', e.clinch ? 'clinch' : e.step === 'back' ? 'back' : e.step === 'circle' ? 'circle' : e.step ? 'in' : ''); }
    else if (t.ld) { const e = t.ld;
      if (e.lead != null && e.left && e.left.length) e.left.forEach((id, i) => { const c = CARDS[id], L = rowOf(e.lk), brk = cols.length - i, why = { stopped: i ? 'the combination was stopped' : tradeId ? `${e.lk === ME ? 'his' : 'your'} ${CARDS[tradeId].n} went first` : 'the Trade landed first', clinch: 'tied up', slip: 'the slip ended it', counter: 'countered' }[e.ended] || 'too tired', c0 = col();   /* NARRATE2 (critic: "never rewrite a landed result"): the stopped punch gets its own tile - the trade punch that landed keeps its own */
        c0[L] = card(`${L} gh`, `${c.n}${pips(c)}`, kindOf(c), 'NOT THROWN', brk > 0 ? `broken at beat ${brk}` : why, 0, `Not thrown - ${brk > 0 ? `the combination was broken at beat ${brk}: ` : ''}${why}.`, zt(c.zone), id); });   /* RESOLVE3 (critic item 7): never a bare STOPPED */
      end += e.lead != null ? `<div class="le ${e.lead === ME ? 'me' : 'he'}" data-tip="${esc(e.why)} - ${e.lead === ME ? 'you lead next' : G.f[e.lead].n + ' leads next'}"><b>${verdict(e.why, e.lead === ME ? 'YOU' : G.f[e.lead].n.toUpperCase(), e.lead === ME ? G.f[HE].n.toUpperCase() : 'YOU')}</b></div>` : `<div class="le ${e.kd ? 'kd' : ''}" data-tip="${esc(e.t)}"><b>${e.kd ? 'KNOCKDOWN' : e.t.split(': ')[0]}</b><span>${e.kd ? e.t.split(' - ').slice(1).join(' - ') : e.round ? e.t.split(': ').slice(1).join(': ').replace(/ \([^)]*\)/, '').replace(/ - cards .*$/, '').replace(new RegExp('^' + G.f[ME].n + ' '), 'You ') : e.t.split(': ').slice(1).join(': ')}</span></div>`; } }
  if (!cols.length && !end) return null;
  /* HUDC1 round 2 (critic): under the big line ONE numbers line - what each man took this exchange, then who is hurt or tired */
  if (end && S) { const took = [0, 0], zn = [{}, {}]; for (const t of T) if (t.p && (t.p.res === 'hit' || t.p.res === 'crit')) { took[1 - t.p.k] += t.p.dmg || 0; zn[1 - t.p.k][CARDS[t.p.id].zone] = 1; }
    const nm = (k) => (k === ME ? 'You' : G.f[k].n), part = (k) => (took[k] ? `${nm(k)} -${took[k]}${Object.keys(zn[k]).length === 1 ? ' ' + Object.keys(zn[k])[0] : ''}` : `no damage to ${k === ME ? 'you' : nm(k)}`);
    const now = [ME, HE].map((k) => { const f = G.f[k], s = S[k], w = []; if (s[0] <= f.headMax * TUNE.hurt) w.push('head hurt'); if (s[1] <= f.bodyMax * TUNE.hurt) w.push('body hurt'); if (s[2] <= TUNE.tired) w.push(`tired, stamina ${Math.max(0, s[2])}`); return w.length ? `${nm(k)} ${w.join(', ')}` : ''; }).filter(Boolean);
    end += `<div class="le now"><span>${[part(ME), part(HE), ...now].join(' &middot; ')}</span></div>`; }
  const flips = T.filter((t) => t.p && t.p.k === HE && !t.tr && exOn !== t.p).slice(1).map((t) => t.p.id);   /* his hidden cards turn over as they are played */
  /* HUDC1 (look C frame b): one picture tile a beat - who did it and the beat number, the card's painting, what it was, the result
     big, the roll small; the other man's part of that beat (his block, his slip) as one line under it */
  const isDef = (s) => !s || /class="lc (?:me|he) df|class="lc none/.test(s), artB = artOf;
  const tiles = cols.map((c, i) => { const pm = !isDef(c.me), ph = !isDef(c.he), row = pm && ph ? (lk === HE ? 'he' : 'me') : pm ? 'me' : ph ? 'he' : c.me ? 'me' : 'he';
    const P = c[row] || '', O = c[row === 'me' ? 'he' : 'me'] || '', art = (/data-art="([^"]*)"/.exec(P) || [])[1], on = /class="lc [^"]*\bon\b/.test(P + O), gh = /class="lc [^"]*\bgh\b/.test(P);
    return `<div class="bt ${row}${on ? ' on' : ''}${gh ? ' gh' : ''}${i >= TILES.n ? ' nw' : ''}"><div class="w">${row === 'me' ? 'YOU' : G.f[HE].n.toUpperCase()} &middot; ${c.n}${on ? ' &middot; NOW' : ''}</div><div class="pic">${art && artB(art) ? `<img src="${artB(art)}" alt="" draggable="false">` : ''}</div>${P}${O ? `<div class="o">${O}</div>` : ''}</div>`; });
  TILES.n = tiles.length;   /* only a tile that is new slides in (the row is redrawn on every line) */
  return { flips, html: `<div class="lanes"><div class="tiles">${tiles.join('')}</div>${end ? `<div class="lend">${end}</div>` : ''}</div>` }; }
/* the lead ribbon's hover (owner S600: "the tooltip describes what it is but not how it is earned and what it does"): what the lead DOES first,
   then how it is kept, lost or taken - the live switches of fight4_rules finish(). The .exe twin: Fight4Watch.lead_help(). */
export const leadTip = (title, mine, nm, kb) => `<b>${title}</b><br>${mine ? 'You attack: you pick the punches, he can only answer.' : `${nm} attacks: he picks the punches, you can only answer.`}<br><b>${mine ? 'Keep it' : 'He keeps it'}:</b> ${mine ? 'land one clean punch.' : 'one clean punch of his lands.'}<br><b>${mine ? 'Lose it' : 'Take it'}:</b> ${mine ? 'every punch stopped, he makes you miss, a heavy punch misses, or you throw nothing' : 'stop every punch, make him miss, land your trade, or he misses a heavy punch'}${kb ? '; a landed Teep hands it over' : ''}.<br>A crit or a knockdown gives the lead to the man who landed it.`;

/* KICKUI1 bug 5 (S600, owner: "Ice and the towel - +0 head, you have 122 of 122"): only the corner picks that give something are
   offered (the body pick stays while it gives breath); never none. The .exe twin: Fight4Answer corner cards. */
export const cornerShown = (g, breath) => { const s = ['legs', 'body', 'cut'].filter((p) => g(p) > 0 || (p === 'body' && breath)); return s.length ? s : ['body']; };
/* KICKUI1 bug 8 (owner: "The range strip stayed CLOSE while the header said FROM MID after a queued step back"): the range tabs show
   the range the combination is thrown from - after the queued moves, the same range the header says. */
export function rangeTabs(box, d, moved) { [...box.children].forEach((el, i) => { el.className = Math.min(3, d) === 3 - i ? 'on' : ''; el.dataset.tip = (d >= 4 ? 'Out of reach: nothing lands from here.' : `${d} tile${d > 1 ? 's' : ''} apart.`) + (moved ? ' After your moves.' : ''); }); }

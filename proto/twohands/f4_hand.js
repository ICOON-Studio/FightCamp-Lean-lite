/* HUDC6 (S597): ONE ROW now - see groupHand (critic 5 item 6); the column / two-row text below is the history.
   THE HAND FOR BIG DECKS (S597, CARDFACE5 item 0, built by the main session).
   Round 1 (v0.597.18): kind tabs. Owner on the kickboxing hand, 14 cards squeezed to ~70 px: "this looks terrible can read
   anythiing from huds, you need to adjust the hud you need to figure it out because mma will ahve a lot of cards".
   Round 2 (v0.597.20): ZONE COLUMNS, from his idea "the player clicks on opponents head select the kind of card then step in then
   selects body and the kind of body shot" and the note he pasted with it: keep a tray, lay it out as the zones - HEAD / BODY /
   LEGS columns, each card still showing its live HIT / DAMAGE / CRIT (compare at a glance, one click a punch), and his figure as a
   shortcut that lights the matching column (here: his head / body / legs readouts in his corner panel - nothing is drawn on the
   fighters, owner S562). The sim already runs on those three bars, so the columns are the fight's own model.
   a. a card is never squeezed: full size (150 x 236) when the row has room, else the COMPACT face (150 x 112, two rows a column:
      name, HIT, DAMAGE, CRIT - the extra line goes to the hover panel; CARDFACE6B: the holo stays, 22 x 33);
   b. a card that does not reach from here leaves its column; ONE chip "N OUT OF RANGE" (hover lists them);
   c. still too wide: the columns' cards overlap like a held fan, the one under the mouse lifts;
   d. Feint / Guard (the .mv cards) stay at the right.
   groupHand runs after every render of #cards (fight4.html myLeadSeq); it only moves / shows / hides what is there. */
const ZONES = [['head', 'HEAD'], ['body', 'BODY'], ['legs', 'LEGS'], ['clinch', 'CLINCH'], ['ground', 'GROUND']];
/* CARDFACE5: MMA's grappling cards have no target - they get their own columns: CLINCH (what starts standing or in the tie-up:
   takedowns, the tie, pummel, trip, pull guard) and GROUND (what is played on top / underneath: passes, sweeps, submissions,
   escapes). A strike keeps its target column wherever it is thrown from (a ground punch to the head is HEAD). */
export const zoneKey = (c) => (c && c.zone && !c.g ? (ZONES.some(([k]) => k === c.zone) ? c.zone : 'head') : c && (c.at || []).some((a) => a === 'stand' || a === 'clinch') ? 'clinch' : c && c.g ? 'ground' : 'head');
import { jolt } from './cardface.js';
const W = 150, GAP = 10, CHIP = 78;
let lastRow = null, lastCards = null, lit = null, lastKey, pin = null;   /* KICKUI1 bug 9: pin = the hand's order while one combination is built */

function css() { if (document.getElementById('f4hand-css')) return; const s = document.createElement('style'); s.id = 'f4hand-css';
  s.textContent = '#cards.grp{gap:14px;align-items:flex-end}#cards.grp .ac{flex:0 0 ' + W + 'px;min-width:' + W + 'px;max-width:' + W + 'px}'
    + '#cards .zc{display:flex;flex-direction:column;gap:4px;flex:none}'
    + '#cards .zh{font-size:16px;font-style:italic;font-weight:700;letter-spacing:2px;color:#cfd6e6;padding:1px 10px;background:#0b1020d9;border-bottom:3px solid #ffffff38;cursor:pointer;white-space:nowrap}'
    + '#cards .zh i{font-style:normal;color:#9fb0d0;margin-left:8px;font-size:14px}#cards .zc.lit .zh{background:var(--gold,#f5c542);color:#111;border-color:#111}#cards .zc.lit .zh i{color:#111}'
    + '#cards .zc.lit .zg .ac{outline:3px solid var(--gold,#f5c542);outline-offset:-3px}'
    + '#cards .zg{display:flex;gap:' + GAP + 'px}'
    + '#cards.mini .zg{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,106px);gap:4px ' + GAP + 'px}'
    + '#cards.mini .zg .ac{height:106px;padding-bottom:3px}#cards.mini .zg .ac .fx1,#cards.mini .zg .ac .cfhit,#cards.mini .zg .ac .cffade{display:none}#cards.mini .zg .ac .nb{margin-right:8px;min-height:0}'
    + '#cards.mini .zg .ac h3{font-size:19px;line-height:20px;margin:0 6px 1px}#cards.mini .zg .ac .nb{gap:4px}#cards.mini .zg .ac .nb .x{display:none}'
    /* CARDFACE6B (his OK on Q-S294-395): the small face keeps our holo, 22 x 33 on the right edge under HIT, the landing place red; no notches */
    + '#cards.mini .zg .ac .cfseat{display:flex!important;zoom:.66;right:7px!important;bottom:6px!important;top:auto}#cards.mini .zg .ac .cfseat>.cfsp{display:none}'
    + '#cards .farchip{flex:0 0 ' + CHIP + 'px!important;min-width:' + CHIP + 'px!important;max-width:' + CHIP + 'px!important;justify-content:center;align-items:center;text-align:center;background:#0b1020;color:#ff8a80;font-size:15px;font-weight:700;font-style:italic;line-height:1.15;border:2px dashed #ff8a8077;cursor:default}'
    + '#cards .farchip b{display:block;font-size:34px;font-style:normal;color:#ff5a4f}'
    + '#cards.fan .ac[data-zt]~.ac[data-zt]{margin-left:calc(var(--ov) * -1)}#cards.fan .ac[data-zt]{position:relative}#cards.fan .ac[data-zt]:hover{z-index:4;transform:translateY(-16px)}'
    + '#cards .ac .ztag{position:absolute;left:0;top:-20px;z-index:3;font:700 13px/18px Bahnschrift;font-style:normal;letter-spacing:1px;color:#111;background:#ff9a3c;padding:0 7px;border-radius:2px;pointer-events:none}#cards .ac[data-zk=head] .ztag{background:#ff4a4a}#cards .ac[data-zk=legs] .ztag{background:#3ccf7a}#cards .ac[data-zk=clinch] .ztag{background:#c58cff}#cards .ac[data-zk=ground] .ztag{background:#5aa0ff}'
    + '#cards .zallc{flex:0 0 ' + CHIP + 'px!important;min-width:' + CHIP + 'px!important;justify-content:center;align-items:center;font:700 17px Bahnschrift;color:#111;background:var(--gold,#f5c542);cursor:pointer}#cards .zallc b{display:block;font-size:14px}'
    + '#ans:has(#cards.grp) #q{transform:translateY(-26px)}'
    + '#cards .zh .zall{margin-left:12px;padding:0 8px;background:#111;color:var(--gold,#f5c542);font-size:13px;cursor:pointer}'
    + '.f4zhot{cursor:pointer}.f4zhot:hover{outline:2px solid var(--gold,#f5c542);outline-offset:2px}'
    /* KICKFILTER1 (S602): the toggle row above the hand - small toggle buttons, the count first, an icon, our own hover panel
       (data-tip, never the browser's); flat, no glow anywhere */
    + '#f4filter{display:flex;gap:6px;justify-content:center;margin:8px 0 3px}'
    + '#f4filter .f4b{display:flex;align-items:center;gap:5px;padding:3px 8px 3px 7px;border:2px solid #39435a;background:#0d1424;color:#c9d3e8;font:700 13px/1 Bahnschrift,"Segoe UI",sans-serif;letter-spacing:1.5px;cursor:pointer;border-radius:3px;user-select:none}'
    + '#f4filter .f4b b{font-size:14px;color:#e9efff;margin-right:2px}'
    + '#f4filter .f4b svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}'
    + '#f4filter .f4b.on{background:var(--gold,#f5c542);color:#111;border-color:#111}#f4filter .f4b.on b{color:#111}'
    + '#f4filter .f4b:hover{outline:2px solid var(--gold,#f5c542);outline-offset:1px}'
    /* the row takes ~36 px of the panel: the hand gives it back (the panel is a fixed box at the bottom of the screen) */
    + '#cards.f4fbig{height:214px}#cards.f4fbig .ac{height:200px}';
  document.head.appendChild(s); }

export function groupHand(row, CARDS, key = lastKey) {
  css(); lastRow = row; lastCards = CARDS; lastKey = key;
  row.querySelector('.farchip')?.remove(); row.querySelector('.zallc')?.remove(); row.classList.remove('fan', 'mini');
  for (const zc of [...row.querySelectorAll('.zc')]) { for (const el of [...zc.querySelectorAll('.ac')]) row.insertBefore(el, zc); zc.remove(); }
  const leads = [...row.querySelectorAll('.ac.lead[data-id]')];
  row.classList.toggle('grp', leads.length > 0); if (!leads.length) { jolt(row); return; }
  const Z = new Map(), far = [];
  for (const el of leads) { el.style.display = ''; const id = el.dataset.id, c = CARDS[id] || {}, tip = el.dataset.tip || '';
    const m = /does not reach from (\w+) - it needs ([^<]+)/.exec(tip), kept = pin && key != null && pin.key === key && pin.order.includes(id);
    if (m && !el.classList.contains('pick') && !kept) { far.push([c.n || id, m[2]]); el.style.display = 'none'; continue; }
    const z = zoneKey(c); if (!Z.has(z)) Z.set(z, []); Z.get(z).push(el); }
  const anchor = row.querySelector(':scope > .ac.mv') || null;   /* the zone cards go before Feint / Guard */
  const only = lit && Z.has(lit) ? lit : null;   /* owner S597: "make it so cards are shown by area (headkicks , punches when i click oponent head etc)" */
  if (only) for (const [k, els] of Z) if (k !== only) { for (const el of els) el.style.display = 'none'; Z.delete(k); }
  /* HUDC6 (critic 5 item 6: "the hand changes shape ... one hand layout, always one row"): ONE ROW, every card the same size, the
     cards of a zone side by side with a small zone tag on each (HEAD red, BODY orange ...); too many: they overlap like a held fan */
  const inRow = [], same = !only && pin && key != null && pin.key === key;
  /* KICKUI1 bug 9 (owner: "the second click lands on a different card"): while one combination is built (the same key) every card keeps
     its place - a card a step took out of range stays where it was, greyed with its reason; a card a step brought in comes last */
  if (same) for (const [, els] of Z) els.sort((a, b) => ((pin.order.indexOf(a.dataset.id) + 1 || 1e3) - (pin.order.indexOf(b.dataset.id) + 1 || 1e3)));
  const zs = same ? [...ZONES].sort((a, b) => (pin.zones.indexOf(a[0]) + 1 || 1e3) - (pin.zones.indexOf(b[0]) + 1 || 1e3)) : ZONES;
  for (const [k, n] of zs) { const els = Z.get(k); if (!els || !els.length) continue;
    for (const el of els) { el.dataset.zt = n; el.dataset.zk = k; if (!el.querySelector(':scope > .ztag')) el.insertAdjacentHTML('afterbegin', '<i class="ztag">' + n + '</i>'); row.insertBefore(el, anchor); inRow.push(el); } }
  if (only) { const all = document.createElement('div'); all.className = 'ac zc zallc'; all.dataset.zall = '1'; all.dataset.tip = 'show every card again'; all.innerHTML = '<b>' + only.toUpperCase() + '</b>ALL'; row.insertBefore(all, inRow[0] || anchor); }
  if (far.length) { const chip = document.createElement('div'); chip.className = 'ac farchip';
    chip.dataset.tip = '<span class=no>OUT OF RANGE FROM HERE</span>' + far.map(([n, r]) => n + ' - needs ' + r).join('<br>');
    chip.innerHTML = '<b>' + far.length + '</b>OUT OF<br>RANGE';
    row.insertBefore(chip, anchor); }
  const room = row.clientWidth;
  const rest = [...row.children].filter((e) => e.classList.contains('ac') && e.style.display !== 'none' && !inRow.includes(e)).reduce((s, e) => s + (e.classList.contains('farchip') || e.classList.contains('zallc') ? CHIP : W) + 14, 0);
  const n = inRow.length, need = n * W + (n - 1) * 14 + rest;
  if (same && n === pin.n) { if (pin.ov) { row.classList.add('fan'); row.style.setProperty('--ov', pin.ov); } }
  else if (room > 0 && n > 1 && need > room) { row.classList.add('fan'); row.style.setProperty('--ov', Math.ceil((need - room) / (n - 1) + 2) + 'px'); }
  if (!only && key != null && !same) pin = { key, order: inRow.map((e) => e.dataset.id), zones: [...new Set(inRow.map((e) => e.dataset.zk))], n, ov: row.classList.contains('fan') ? row.style.getPropertyValue('--ov') : '' };
  else if (same && n !== pin.n) Object.assign(pin, { order: [...pin.order, ...inRow.map((e) => e.dataset.id).filter((i) => !pin.order.includes(i))], n, ov: row.classList.contains('fan') ? row.style.getPropertyValue('--ov') : '' });
  jolt(row);   /* CARDFACE5: the card just played flashes and shakes */
}

function light(k) { lit = lit === k ? null : k; if (lastRow) groupHand(lastRow, lastCards); }
/* his figure as the shortcut: his holo figure (head / torso / legs by where you click), his HEAD / BODY rings, his LEGS badge, all in
   his corner panel: a click shows ONLY that area's cards (again or ALL = every card; a throw resets it) */
function hotspots() { const P = document.getElementById('phim'); if (!P) return;
  const fig = P.querySelector('svg.fig'); if (fig && !fig.dataset.f4z) { fig.dataset.f4z = 'fig'; fig.classList.add('f4zhot'); }
  for (const e of P.querySelectorAll('.rg.rh, .rg.rb, [class*="leg"]')) { if (e.dataset.f4z) continue; e.dataset.f4z = e.classList.contains('rh') ? 'head' : e.classList.contains('rb') ? 'body' : 'legs'; e.classList.add('f4zhot'); } }
/* KICKFILTER1: the top-level listeners below only run in a browser - the pure filter (filterHand) is imported by the node test */
if (typeof document !== 'undefined') document.addEventListener('click', (e) => { const h = e.target.closest('[data-zh]'); if (h && lastRow) { e.stopPropagation(); light(h.dataset.zh); return; }
  if (e.target.closest('[data-zall]') && lastRow) { e.stopPropagation(); lit = null; groupHand(lastRow, lastCards); return; }
  if (e.target.closest('#throw')) lit = null;   /* a new exchange opens on every card */
  const f = e.target.closest('[data-f4z]'); if (f && lastRow) { e.stopPropagation(); let z = f.dataset.f4z;
    if (z === 'fig') { const r = f.getBoundingClientRect(), y = (e.clientY - r.top) / r.height; z = y < 0.21 ? 'head' : y < 0.56 ? 'body' : 'legs'; }
    light(z); } }, true);
if (typeof document !== 'undefined') document.addEventListener('mouseover', () => { if (lastRow) hotspots(); }, { passive: true });

/* DEFENCE BY AREA (owner S597: "my head shows hight guardn for example my torso low guard etc"): on his lead, a click on YOUR holo
   figure (top left: head / torso / legs) or your HEAD / BODY ring shows only the answers that cover that area - head: Block high,
   Slip / Roll, Step back, Clinch; body: Block low, Step back, Clinch; legs: Block low (it checks a low kick), Step back - and marks
   the matching Block button. It never picks for you (a Block button commits). Again or ALL = every answer. */
const COVER = { head: ['block:head', 'slip', 'roll', 'back', 'clinch'], body: ['block:body', 'back', 'clinch'], legs: ['block:body', 'back'] };
let dlit = null;
const ansKey = (el) => { try { const a = JSON.parse(el.getAttribute('data-ans') || '{}'); return a.t === 'block' ? 'block:' + (a.zone || 'head') : a.t; } catch (e) { return ''; } };
function defArea(row) { const cards = [...row.querySelectorAll(':scope > .ac[data-ans]')]; if (!cards.length) return false;
  row.querySelector('.dall')?.remove();
  for (const c of cards) { c.style.display = ''; c.classList.remove('dmark'); for (const b of c.querySelectorAll('button[data-ans]')) b.classList.remove('dmark'); }
  if (!dlit) return true; const keep = COVER[dlit];
  for (const c of cards) { const ks = [ansKey(c), ...[...c.querySelectorAll('button[data-ans]')].map(ansKey)]; const hit = ks.filter((k) => keep.includes(k));
    if (!hit.length) { c.style.display = 'none'; continue; } c.classList.add('dmark'); for (const b of c.querySelectorAll('button[data-ans]')) if (keep.includes(ansKey(b))) b.classList.add('dmark'); }
  const all = document.createElement('div'); all.className = 'dall'; all.dataset.dall = '1'; all.dataset.tip = 'show every answer again'; all.innerHTML = dlit.toUpperCase() + '<b>ALL</b>'; row.insertBefore(all, row.firstChild); return true; }
if (typeof document !== 'undefined') (function defCss() { const s = document.createElement('style'); s.textContent = '#cards .ac.dmark{outline:3px solid var(--gold,#f5c542);outline-offset:-3px}#cards button.dmark{outline:3px solid var(--gold,#f5c542)!important}'
  + '#cards .dall{flex:0 0 78px;align-self:stretch;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;background:#0b1020e6;color:var(--gold,#f5c542);font-size:17px;font-style:italic;font-weight:700;letter-spacing:1px;cursor:pointer;border:2px solid var(--gold,#f5c542)}'
  + '#cards .dall b{background:var(--gold,#f5c542);color:#111;padding:2px 10px;font-size:14px}'; document.head.appendChild(s); })();
function meHot() { const P = document.getElementById('pme'); if (!P) return; const fig = P.querySelector('svg.fig'); if (fig && !fig.dataset.f4d) { fig.dataset.f4d = 'fig'; fig.classList.add('f4zhot'); }
  for (const e of P.querySelectorAll('.rg.rh, .rg.rb')) if (!e.dataset.f4d) { e.dataset.f4d = e.classList.contains('rh') ? 'head' : 'body'; e.classList.add('f4zhot'); } }
if (typeof document !== 'undefined') document.addEventListener('mouseover', meHot, { passive: true });
if (typeof document !== 'undefined') document.addEventListener('click', (e) => { const row = document.getElementById('cards'); if (!row) return;
  if (e.target.closest('[data-dall]')) { e.stopPropagation(); dlit = null; defArea(row); return; }
  const f = e.target.closest('[data-f4d]'); if (!f || !row.querySelector(':scope > .ac[data-ans]')) return; e.stopPropagation();
  let z = f.dataset.f4d; if (z === 'fig') { const r = f.getBoundingClientRect(), y = (e.clientY - r.top) / r.height; z = y < 0.21 ? 'head' : y < 0.56 ? 'body' : 'legs'; }
  dlit = dlit === z ? null : z; defArea(row); }, true);
/* a new answer hand opens on every answer */
const watchRow = () => { const row = document.getElementById('cards'); if (!row || row.dataset.f4dw) return; row.dataset.f4dw = '1';
  new MutationObserver(() => { if (!row.querySelector(':scope > .ac[data-ans]')) dlit = null; }).observe(row, { childList: true }); };
if (typeof document !== 'undefined') document.addEventListener('mouseover', watchRow, { passive: true, once: false });

/* KICKFILTER1 (S602, the owner on the kickboxing fight page of 5 Dec: "way to many cards need to use toggle-button-like filters for
   the cards like head,body,kick or something like that"): a row of small TOGGLE buttons above the hand - All, Head, Body, Kicks
   (the legs zone and every kick card), Knees/Elbows/Clinch (the knee and elbow cards and the clinch / ground cards; a kickboxing or
   MMA hand only) and Moves (the steps, the Guard and the Feint). Each button shows its count of playable cards; several may be on
   at once and All clears them; a filtered-out card is HIDDEN, not greyed; the choice is kept for the rest of the bout (localStorage
   f4hand.filter); 1-6 toggle the buttons (with no text box focused). A card already put into the strip stays visible in the strip
   whatever the filter. The row shows only when the hand holds more than 8 playable cards - a boxing hand stays as it is.
   PURE (no DOM, run by the node test tools/kickfilter1_test.mjs): filterCats, filterHand, filterCounts, filterHandShown. */
export const FILTERS = [{ k: 'all', n: 'ALL' }, { k: 'head', n: 'HEAD' }, { k: 'body', n: 'BODY' }, { k: 'kicks', n: 'KICKS' }, { k: 'kne', n: 'KNEES' }, { k: 'moves', n: 'MOVES' }];
/* the categories a card belongs to: HEAD / BODY by where it lands (zoneKey, the hand's own grouping); KICKS = the legs zone plus
   every kick card; KNEES = the knee and elbow cards plus the clinch and ground cards; MOVES = the steps, the Guard and the Feint
   (the page's .mv cards - no deck card carries an id, so no card of these decks is one). */
export function filterCats(c) { const z = zoneKey(c), cats = []; if (z === 'head') cats.push('head'); else if (z === 'body') cats.push('body');
  if (z === 'legs' || c.line === 'kick') cats.push('kicks');
  if (c.line === 'knee' || c.line === 'elbow' || z === 'clinch' || z === 'ground') cats.push('kne');
  if (c.mv) cats.push('moves'); return cats; }
/* the ids shown: nothing toggled (or All) = every id in the order given; else the ids of the cards an on-button covers */
export function filterHand(cardIds, CARDS, on) { const keys = on ? Object.keys(on).filter((k) => on[k]) : []; if (!keys.length) return cardIds.slice();
  return cardIds.filter((id) => keys.some((k) => k === 'all' || filterCats(CARDS[id] || {}).includes(k))); }
/* the count of cards each button holds over the ids given (the page counts the playable cards of the hand it is showing) */
export function filterCounts(cardIds, CARDS) { const n = { all: cardIds.length, head: 0, body: 0, kicks: 0, kne: 0, moves: 0 };
  for (const id of cardIds) for (const k of filterCats(CARDS[id] || {})) n[k]++; return n; }
/* the page's rule: the cards shown in the hand = the filtered ones PLUS the cards already put into the strip (they stay visible in
   the strip, and their copy in the hand stays visible too, whatever the filter) */
export function filterHandShown(cardIds, CARDS, on, stripIds = []) { return [...new Set([...filterHand(cardIds, CARDS, on), ...stripIds])]; }

/* ---- the row on the page (DOM; nothing of this runs in the node test) ---- */
const F4F_KEY = 'f4hand.filter';
const F4F_ICONS = { all: '<rect x="2" y="2" width="4" height="4"/><rect x="10" y="2" width="4" height="4"/><rect x="2" y="10" width="4" height="4"/><rect x="10" y="10" width="4" height="4"/>',
  head: '<circle cx="8" cy="8" r="5"/>', body: '<path d="M5.5 2.5 V13.5 a2.5 2.5 0 0 0 5 0 V2.5"/>',
  kicks: '<path d="M2.5 9.5 V5.5 a2 2 0 0 1 2-2 H8 v8 a2.5 2.5 0 0 1-2.5 2.5 H3.5 a2.5 2.5 0 0 1-2.5-2.5 v-5.5 z"/>',
  kne: '<path d="M3 2 V7 l5 3.5 V14"/>', moves: '<path d="M2.5 8 H12 m-4.5-4.5 4.5 4.5-4.5 4.5"/>' };
const F4F_TIP = { all: 'ALL - show every card again and clear the filters. Key 1.', head: 'HEAD - the cards that land on his head. Key 2.',
  body: 'BODY - the cards that land on his body. Key 3.', kicks: 'KICKS - every kick card and the low kick to his legs. Key 4.',
  kne: 'KNEES - the knees, the elbows and the clinch and ground cards (a kickboxing or MMA hand). Key 5.', moves: 'MOVES - your steps, the Guard and the Feint. Key 6.' };
let f4f = null;
const f4fState = () => { if (!f4f) { f4f = { on: {} }; try { const s = localStorage.getItem(F4F_KEY); if (s) { const o = JSON.parse(s); if (o && typeof o === 'object' && !Array.isArray(o)) f4f.on = o; } } catch (e) {} } return f4f; };
const f4fSave = () => { try { localStorage.setItem(F4F_KEY, JSON.stringify(f4f.on)); } catch (e) {} };
export function f4fToggle(k) { const s = f4fState(); if (k === 'all') s.on = {}; else s.on[k] = s.on[k] ? 0 : 1; f4fSave();   /* All clears them */
  if (typeof document !== 'undefined') { const row = document.getElementById('cards'); if (row) f4fApply(row, lastCards); } }
const f4fRow = () => { let row = document.getElementById('f4filter'); if (row) return row; const ans = document.getElementById('ans'), cards = document.getElementById('cards');
  if (!ans || !cards) return null; row = document.createElement('div'); row.id = 'f4filter'; ans.insertBefore(row, cards); return row; };   /* above the hand */
function f4fApply(cards, CARDS) { const C = CARDS || {}; const row = f4fRow(); if (!row) return;
  const ids = [...cards.querySelectorAll(':scope > .ac[data-id]')];
  const play = ids.filter((el) => !el.classList.contains('off'));   /* a greyed card counts for no button */
  const cnt = filterCounts(play.map((el) => el.dataset.id), C);
  const mv = [...cards.querySelectorAll(':scope > .ac.mv')].filter((el) => !el.classList.contains('off'));
  cnt.moves += mv.length; cnt.all += mv.length;   /* All counts the moves too */
  const on = f4fState().on, any = Object.keys(on).length > 0;   /* nothing on = every card */
  row.style.display = play.length > 8 ? '' : 'none';   /* the row only on the big hands: a boxing hand stays as it is */
  cards.classList.toggle('f4fbig', play.length > 8);   /* and the hand gives the row its ~36 px back */
  if (!row.childNodes.length) { row.innerHTML = FILTERS.map((f) => `<button class="f4b" data-f4k="${f.k}" data-tip="${F4F_TIP[f.k]}"><b>${cnt[f.k]}</b>${f.n}<svg viewBox="0 0 16 16">${F4F_ICONS[f.k]}</svg></button>`).join(''); }
  for (const b of row.querySelectorAll('.f4b')) { b.classList.toggle('on', !!on[b.dataset.f4k]); b.firstChild.textContent = cnt[b.dataset.f4k]; }
  const shown = new Set(filterHandShown(play.map((el) => el.dataset.id), C, on, ids.filter((el) => el.classList.contains('pick')).map((el) => el.dataset.id)));   /* a card in the strip stays visible */
  for (const el of ids) el.style.display = shown.has(el.dataset.id) ? '' : 'none';   /* hidden, not greyed */
  for (const el of mv) el.style.display = !any || !!on.moves ? '' : 'none';
  const mvrow = document.querySelector('#coming .mvrow'); if (mvrow) mvrow.style.display = !any || !!on.moves ? '' : 'none'; }
function f4fInit() { const cards = document.getElementById('cards'); if (!cards) return; f4fState();   /* the choice is kept for the rest of the bout */
  new MutationObserver(() => f4fApply(cards, lastCards)).observe(cards, { childList: true });   /* re-applied after every draw of the hand */
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-f4k]'); if (b) { e.stopPropagation(); f4fToggle(b.dataset.f4k); } }, true);
  document.addEventListener('keydown', (e) => { if (e.key < '1' || e.key > '6') return;
    const a = document.activeElement; if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable)) return;   /* no toggle while a text box has the focus */
    f4fToggle(FILTERS[+e.key - 1].k); }, true);
  f4fApply(cards, lastCards); }
if (typeof document !== 'undefined') f4fInit();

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
    + '.f4zhot{cursor:pointer}.f4zhot:hover{outline:2px solid var(--gold,#f5c542);outline-offset:2px}';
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
document.addEventListener('click', (e) => { const h = e.target.closest('[data-zh]'); if (h && lastRow) { e.stopPropagation(); light(h.dataset.zh); return; }
  if (e.target.closest('[data-zall]') && lastRow) { e.stopPropagation(); lit = null; groupHand(lastRow, lastCards); return; }
  if (e.target.closest('#throw')) lit = null;   /* a new exchange opens on every card */
  const f = e.target.closest('[data-f4z]'); if (f && lastRow) { e.stopPropagation(); let z = f.dataset.f4z;
    if (z === 'fig') { const r = f.getBoundingClientRect(), y = (e.clientY - r.top) / r.height; z = y < 0.21 ? 'head' : y < 0.56 ? 'body' : 'legs'; }
    light(z); } }, true);
document.addEventListener('mouseover', () => { if (lastRow) hotspots(); }, { passive: true });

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
(function defCss() { const s = document.createElement('style'); s.textContent = '#cards .ac.dmark{outline:3px solid var(--gold,#f5c542);outline-offset:-3px}#cards button.dmark{outline:3px solid var(--gold,#f5c542)!important}'
  + '#cards .dall{flex:0 0 78px;align-self:stretch;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;background:#0b1020e6;color:var(--gold,#f5c542);font-size:17px;font-style:italic;font-weight:700;letter-spacing:1px;cursor:pointer;border:2px solid var(--gold,#f5c542)}'
  + '#cards .dall b{background:var(--gold,#f5c542);color:#111;padding:2px 10px;font-size:14px}'; document.head.appendChild(s); })();
function meHot() { const P = document.getElementById('pme'); if (!P) return; const fig = P.querySelector('svg.fig'); if (fig && !fig.dataset.f4d) { fig.dataset.f4d = 'fig'; fig.classList.add('f4zhot'); }
  for (const e of P.querySelectorAll('.rg.rh, .rg.rb')) if (!e.dataset.f4d) { e.dataset.f4d = e.classList.contains('rh') ? 'head' : 'body'; e.classList.add('f4zhot'); } }
document.addEventListener('mouseover', meHot, { passive: true });
document.addEventListener('click', (e) => { const row = document.getElementById('cards'); if (!row) return;
  if (e.target.closest('[data-dall]')) { e.stopPropagation(); dlit = null; defArea(row); return; }
  const f = e.target.closest('[data-f4d]'); if (!f || !row.querySelector(':scope > .ac[data-ans]')) return; e.stopPropagation();
  let z = f.dataset.f4d; if (z === 'fig') { const r = f.getBoundingClientRect(), y = (e.clientY - r.top) / r.height; z = y < 0.21 ? 'head' : y < 0.56 ? 'body' : 'legs'; }
  dlit = dlit === z ? null : z; defArea(row); }, true);
/* a new answer hand opens on every answer */
const watchRow = () => { const row = document.getElementById('cards'); if (!row || row.dataset.f4dw) return; row.dataset.f4dw = '1';
  new MutationObserver(() => { if (!row.querySelector(':scope > .ac[data-ans]')) dlit = null; }).observe(row, { childList: true }); };
document.addEventListener('mouseover', watchRow, { passive: true, once: false });

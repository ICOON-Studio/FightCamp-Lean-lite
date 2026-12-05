// RTMIX1 page: greybox figures on a canvas, the skill bar, the wind-up box. Rules live in rt_rules.mjs (never here).
import { D, FIGHTERS } from './rt_data.mjs';
import { newGame, step, canCast, castInfo, hurt, comboNext } from './rt_rules.mjs';
import { makeBot, PAGE } from './rt_bots.mjs';
import { holoFig } from '../f4_holo.js';   // OUR HOLO shows head and body damage (owner S599: "like the holos instead of bars")
const $ = id => document.getElementById(id), q = new URLSearchParams(location.search);
const BANDS = ['CLOSE', 'MID', 'LONG'];
const DEF = [{ id: 'bh', key: 'Q', name: 'Block high' }, { id: 'bl', key: 'E', name: 'Block low' }, { id: 'ev', key: 'R', name: 'Evade', cost: D.evade.cost },
  { id: 'ft', key: 'F', name: 'Feint', cost: D.feint.cost }, { id: 'cl', key: 'C', name: 'Clinch', cost: D.clinch.cost }];
const STA = [{ id: 'press', key: 'Z', name: 'Press' }, { id: 'hold', key: 'X', name: 'Hold' }, { id: 'box', key: 'V', name: 'Box' }];
const ABOUT = { boxer: 'Stays long. Quick straight punches.', slugger: 'Walks you down. Overhand and hooks, slow hands.', counter: 'Holds the middle. Cross and hooks.' };
let S = null, bot = null, auto = null, paused = false, acc = 0, last = 0, once = {}, held = null, hover = null, gap = 0, callT = 0, queue = null;   // queue: a punch key pressed a moment early (during his own wind-up) is kept for 1.2 s, so a combo can be typed ahead
const SPEED = +q.get('speed') || 0.6;   // the pace: the whole fight runs at 60% of the rules' clock (owner S599: "i want this lowd down")
const fl = [{ h: '', t: 0 }, { h: '', t: 0 }], hkey = ['', ''];   // a fresh hit flashes that part of the holo
const lvl = v => (v > 0.66 ? '' : v > 0.33 ? 'amber' : 'red');

// ---- icons: one drawn symbol a move, our own (a plain figure, the glove's path, the target lit red) ----
const MAN = (hd, bd) => `<circle cx="46" cy="15" r="7" fill="${hd ? '#c8343a' : 'none'}" stroke="#aab1bf" stroke-width="2"/><rect x="39" y="25" width="14" height="24" rx="3" fill="${bd ? '#c8343a' : 'none'}" stroke="#aab1bf" stroke-width="2"/>`;
const PATH = { cross: 'M6 17 L33 16', bcross: 'M6 38 L32 37', hook: 'M10 34 Q16 2 37 13', bhook: 'M10 52 Q14 26 34 36', upper: 'M14 58 Q26 46 42 25', overhand: 'M4 26 Q20 -8 41 8' };
const END = { cross: [35, 16], bcross: [34, 37], hook: [38, 14], bhook: [35, 37], upper: [43, 24], overhand: [42, 9] };
function icon(id) {
  const g = (d, x) => `<path d="${d}" fill="none" stroke="#eef0f4" stroke-width="4" stroke-linecap="round" ${x || ''}/>`;
  if (PATH[id]) return MAN(D.punches[id].h === 'head', D.punches[id].h === 'body') + g(PATH[id]) + `<circle cx="${END[id][0]}" cy="${END[id][1]}" r="5" fill="#eef0f4"/>`;
  if (id === 'bh') return MAN() + g('M30 4 Q22 15 30 26') + g('M24 6 Q16 15 24 24');
  if (id === 'bl') return MAN() + g('M30 26 Q22 38 30 50') + g('M24 28 Q16 38 24 48');
  if (id === 'ev') return `<g transform="rotate(24 46 50)">${MAN()}</g>` + g('M8 16 L30 16', 'stroke-dasharray="5 5"') + g('M30 44 Q20 52 12 44');
  if (id === 'ft') return MAN() + g('M6 20 L22 20', 'stroke-dasharray="5 5"') + g('M24 14 L34 26') + g('M34 14 L24 26');
  if (id === 'cl') return MAN() + `<circle cx="30" cy="17" r="7" fill="none" stroke="#eef0f4" stroke-width="2"/><rect x="22" y="27" width="14" height="24" rx="3" fill="none" stroke="#eef0f4" stroke-width="2"/>` + g('M30 34 L46 34');
  if (id === 'press') return g('M14 14 L30 28 L14 42') + g('M32 14 L48 28 L32 42');
  if (id === 'hold') return `<rect x="20" y="16" width="24" height="24" fill="none" stroke="#eef0f4" stroke-width="4"/>`;
  if (id === 'box') return g('M48 14 L32 28 L48 42') + g('M30 14 L14 28 L30 42');
  if (id === 'none') return MAN();
  return `<text x="32" y="44" text-anchor="middle" font-size="40" font-weight="700" fill="#eef0f4">?</text>`;
}
const svg = (id, w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 64 60">${icon(id)}</svg>`;
function button(o, cost) {
  const d = document.createElement('div'); d.className = 'sk'; d.dataset.id = o.id;
  d.innerHTML = svg(o.id, 70, 60) + `<span class="k">${o.key}</span><span class="c">${cost ?? ''}</span><span class="s"></span><span class="nm">${o.name}</span>`;
  d.onmousedown = e => { e.preventDefault(); press(o.id, true); }; d.onmouseup = d.onmouseleave = () => { press(o.id, false); if (hover === o.id) { hover = null; } };
  d.onmouseenter = () => { hover = o.id; }; return d;
}
for (const [id, p] of Object.entries(D.punches)) $('punches').appendChild(button({ id, key: p.key, name: p.name }, p.cost));
for (const o of DEF) $('defence').appendChild(button(o, o.cost));
for (const o of STA) $('stances').appendChild(button(o));
for (const k of Object.keys(FIGHTERS)) { const d = document.createElement('div'); d.innerHTML = `<b>${FIGHTERS[k].name}</b><span>${ABOUT[k]}</span>`; d.onclick = () => start(k); $('opp').appendChild(d); }

// ---- input ----
function press(id, down) {
  if (id === 'bh' || id === 'bl') { const h = id === 'bh' ? 'head' : 'body'; if (down) held = h; else if (held === h) held = null; return; }
  if (!down) return;
  if (D.punches[id]) queue = { id, t: performance.now() }; else if (id === 'ev') once.evade = true; else if (id === 'ft') once.feint = true; else if (id === 'cl') once.clinch = true; else if (D.stance[id]) once.stance = id;
}
const KEYS = { q: 'bh', e: 'bl', r: 'ev', f: 'ft', c: 'cl', z: 'press', x: 'hold', v: 'box' }; for (const [id, p] of Object.entries(D.punches)) KEYS[p.key] = id;
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === 'p') paused = !paused; else if (k === 'escape') { paused = true; $('menu').style.display = 'flex'; } else if (KEYS[k] && !e.repeat) press(KEYS[k], true); });
addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (KEYS[k]) press(KEYS[k], false); });

function start(b) {
  const a = q.get('a') || (b === 'boxer' ? 'counter' : 'boxer');
  S = newGame(+(q.get('seed') || (Date.now() % 100000)), a, b); bot = makeBot('reader', { seed: S.seed + 1, ...PAGE });
  auto = q.get('auto') ? makeBot('reader', { seed: S.seed + 2 }) : null; paused = false; acc = 0; once = {}; held = null; anim = null; ex[0] = ex[1] = null; $('actL').innerHTML = $('actR').innerHTML = ''; $('menu').style.display = 'none';
  $('n0').textContent = S.f[0].name; $('n1').textContent = S.f[1].name; $('s1').textContent = ABOUT[b].toUpperCase();
}
// ---- the exchange cards: your action on the LEFT, his on the RIGHT; the other man's answer and the result on his own side; they fade ----
const who = i => (i === 0 ? 'You' : S.f[1].name), ex = [null, null];
function card(side, id, title, sub, re) {
  const d = document.createElement('div'); d.className = 'ac' + (re ? ' re' : '');
  d.innerHTML = `<svg width="56" height="52" viewBox="0 0 64 60">${icon(id)}</svg><div class="w"><div class="a">${sub}</div><div class="n">${title}</div>${re ? '' : '<div class="p"><i></i><u></u><s></s></div>'}</div><div class="res"></div>`;
  const box = $(side === 0 ? 'actL' : 'actR'); box.appendChild(d); while (box.children.length > 3) box.firstChild.remove(); return d;
}
const setC = (d, id, title) => { d.querySelector('svg').innerHTML = icon(id); d.querySelector('.n').textContent = title; };
const res = (d, text, cls) => { const r = d.querySelector('.res'); r.textContent = text; r.className = 'res ' + (cls || ''); };
function fade(d) { if (!d || d.fading) return; d.fading = 1; setTimeout(() => d.classList.add('out'), 2600 / SPEED * 0.6); setTimeout(() => d.remove(), 2600 / SPEED * 0.6 + 800); }
function answer(att) { const x = ex[att]; if (!x.r) x.r = card(1 - att, 'none', 'No answer', att === 0 ? 'HIS ANSWER' : 'YOUR ANSWER', true); return x.r; }
function close(att) { const x = ex[att]; if (x) { fade(x.a); fade(x.r); ex[att] = null; } }
function call(t) { $('call').textContent = t; callT = performance.now() + 2200; }
function play(att, id, out) { const m = MOVE[id]; let run = `${att ? 'red' : 'blue'}_${m}_${out}`; if (!rowOf(run, 0)) run = `${att ? 'red' : 'blue'}_${m}_${out === 'short' ? 'missed' : 'landed'}`; const r = rowOf(run, att); if (r) anim = { run, k0: r.contact > 0 ? r.contact : Math.floor(r.files.length / 2), t0: performance.now(), ms: 95 }; }
function onEv(e) {
  const p = e.id ? D.punches[e.id] : null, nm = p ? p.name : '';
  if (e.type === 'jab' || e.type === 'clean') fl[1 - e.who] = { h: e.h, t: performance.now() }; else if (e.type === 'blocked') fl[e.who] = { h: p.h, t: performance.now() };
  if (e.type === 'windup') { close(e.who); ex[e.who] = { a: card(e.who, e.who === 0 ? e.id : '?', e.who === 0 ? nm + ' - ' + p.h.toUpperCase() : 'PUNCH COMING', e.k > 1 ? 'COMBO  ' + e.k + ' OF ' + D.combo.max : e.who === 0 ? 'YOU THROW' : 'HE THROWS'), k: e.k, r: null }; }
  else if (e.type === 'jab') { if (!anim && !S.f[0].cast && !S.f[1].cast) { const run = `${e.who ? 'red' : 'blue'}_${e.h === 'body' ? 'body_jab' : 'jab'}_${e.clean ? 'landed' : 'blocked'}`; if (rowOf(run, 0)) anim = { run, k0: 0, t0: performance.now(), ms: 70, jab: 1 }; } }
  else if (e.type === 'clean' && ex[e.who]) { const r = answer(e.who); setC(r, 'none', r.kind ? 'Wrong ' + r.kind : 'No answer'); res(r, '-' + Math.round(e.dmg), 'd'); if (e.cut && ex[1 - e.who]) { res(ex[1 - e.who].a, 'stopped', 'x'); close(1 - e.who); } play(e.who, e.id, 'landed'); close(e.who); }
  else if (e.type === 'blocked' && ex[1 - e.who]) { const r = answer(1 - e.who); setC(r, p.h === 'head' ? 'bh' : 'bl', e.late ? 'Late block  -' + D.block.offLate * 100 + '%' : 'CLEAN BLOCK  -' + D.block.off * 100 + '%'); res(r, '-' + Math.round(e.dmg), 'd'); play(1 - e.who, e.id, 'blocked'); close(1 - e.who); }
  else if (e.type === 'evaded' && ex[1 - e.who]) { const r = answer(1 - e.who); setC(r, 'ev', 'Evaded'); res(r, '+1 opening', 'o'); play(1 - e.who, e.id, e.id === 'cross' ? 'slipped' : e.id === 'hook' || e.id === 'overhand' ? 'rolled' : 'missed'); close(1 - e.who); }
  else if (e.type === 'short' && ex[e.who]) { res(ex[e.who].a, 'fell short', 'x'); play(e.who, e.id, 'short'); close(e.who); }
  else if (e.type === 'feint' && ex[e.who]) { setC(ex[e.who].a, 'ft', 'Feint'); res(ex[e.who].a, e.fooled ? '+1 opening' : '', 'o'); close(e.who); }
  else if (e.type === 'hurt') call(e.who === 1 ? 'HE IS HURT' : 'YOU ARE HURT');
  else if (e.type === 'knockdown') { call(e.who === 1 ? 'HE IS DOWN' : 'YOU ARE DOWN'); close(0); close(1); }
  else if (e.type === 'guardbreak') call(e.who === 1 ? 'HIS GUARD BROKE' : 'YOUR GUARD BROKE');
  else if (e.type === 'smother' && ex[1 - e.who]) { const r = answer(1 - e.who); setC(r, 'cl', 'Smothered  -' + Math.round((1 - D.clinch.smother) * 100) + '%'); res(r, '-' + Math.round(e.dmg), 'd'); }
  else if (e.type === 'clinch') { call('CLINCH'); close(0); close(1); }
  else if (e.type === 'bell') call('ROUND ' + e.round + ':  ' + e.card[0] + ' - ' + e.card[1]);
  else if (e.type === 'stance' && e.who === 0) call(STA.find(o => o.id === e.stance).name.toUpperCase() + ': HE WALKS TO ' + BANDS[D.stance[e.stance].band]);
}
function cards() {   // live: the wind-up bars, his punch showing itself, the answer as it is given
  for (const att of [0, 1]) { const x = ex[att], f = S.f[att], d = S.f[1 - att]; if (!x || !f.cast) continue; const ci = castInfo(S, f);
    W(x.a.querySelector('.p i'), 100 * ci.el / ci.dur);
    if (att === 1) { if (ci.known && !x.shown) { x.shown = 1; setC(x.a, ci.id, D.punches[ci.id].name + ' - ' + ci.h.toUpperCase()); } x.a.querySelector('.a').textContent = (x.k > 1 ? 'HIS COMBO ' + x.k + '   ' : 'HE THROWS   ') + (ci.left / SPEED).toFixed(1) + ' s';
      x.a.querySelector('.p u').style.width = 100 * D.evade.window + '%'; x.a.querySelector('.p s').style.left = 100 * D.reveal + '%'; }
    const kind = d.evadeAt >= f.cast.t0 ? 'evade' : d.block ? 'block' : '';
    if (kind) { const r = answer(att); if (r.kind !== kind + d.block) { r.kind = kind + d.block; r.kind = kind; setC(r, kind === 'evade' ? 'ev' : d.block === 'head' ? 'bh' : 'bl', kind === 'evade' ? 'Evade' : d.block === 'head' ? 'Block high' : 'Block low'); } } }
}
// ---- the panels ----
const W = (el, v) => { el.style.width = Math.max(0, Math.min(100, v)) + '%'; };
function setBtn(d, off, s, txt, hot, noStam) { d.classList.toggle('off', !!off); d.classList.toggle('hot', !!hot); const x = d.querySelector('.s'); x.textContent = s || ''; x.classList.toggle('txt', !!txt); d.querySelector('.c').classList.toggle('no', !!noStam); }
function reason(id) {
  const me = S.f[0], t = S.t;
  if (D.punches[id]) { const r = canCast(S, me, id); if (r === 'range') return ['range', D.punches[id].bands.map(b => BANDS[b]).join(' / ') + ' only']; if (r === 'wait' || r === 'cooldown') return [r, Math.max(me.wait, me.cd[id] || 0) - t]; return [r, '']; }
  if (id === 'bh' || id === 'bl') return me.cast ? ['busy', ''] : t < me.brokenT ? ['wait', me.brokenT - t] : ['', ''];
  if (id === 'ev') return t < me.evadeT ? ['wait', me.evadeT - t] : me.stam < D.evade.cost ? ['stamina', ''] : ['', ''];
  if (id === 'ft') return !me.cast ? ['none', 'while winding up'] : t - me.cast.t0 >= D.feint.until * me.cast.dur ? ['none', 'too late'] : t < me.feintT ? ['wait', me.feintT - t] : ['', ''];
  if (id === 'cl') return me.clinchLeft <= 0 ? ['none', 'none left'] : S.band > 1 ? ['range', 'CLOSE / MID only'] : ['', ''];
  return t < me.stanceT && me.stance !== id ? ['wait', me.stanceT - t] : ['', ''];
}
function hud(now) {
  if (!S) return; const [a, b] = S.f;
  [a, b].forEach((f, i) => {
    const lh = hurt(S, f) ? 'red' : lvl(f.head / D.hp.head), lb = lvl(f.body / D.hp.body), flash = now - fl[i].t < 260 ? fl[i].h : '', key = lh + '|' + lb + '|' + flash;
    if (key !== hkey[i]) { hkey[i] = key; $('holo' + i).innerHTML = holoFig({ sex: 'm', h: 150, lit: { head: lh, body: lb }, flash }); }
    $('hp' + i).className = 'num ' + lh; $('hp' + i).innerHTML = i ? Math.max(0, Math.ceil(f.head)) + '<small>HEAD</small>' : '<small>HEAD</small>' + Math.max(0, Math.ceil(f.head));
    $('bd' + i).className = 'num ' + lb; $('bd' + i).innerHTML = i ? Math.max(0, Math.ceil(f.body)) + '<small>BODY</small>' : '<small>BODY</small>' + Math.max(0, Math.ceil(f.body));
    const st = $('st' + i); W(st.children[0], f.stam); W(st.children[1], 100 - f.top); st.lastChild.textContent = 'STAMINA ' + Math.round(f.stam) + ' of ' + Math.round(f.top);
    for (let k = 0; k < 3; k++) $('o' + i + k).classList.toggle('on', f.open > k);
    $('h' + i).classList.toggle('bad', hurt(S, f)); $('k' + i).textContent = 'DOWNS ' + f.kd;
  });
  $('e1').classList.toggle('on', S.t >= b.evadeT); $('e1').textContent = S.t >= b.evadeT ? 'EVADE READY' : 'EVADE ' + ((b.evadeT - S.t) / SPEED).toFixed(1);
  $('rd').textContent = 'ROUND ' + S.round + ' OF ' + D.rounds; const left = Math.max(0, D.roundLen - S.roundT) / SPEED; $('ck').textContent = Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0');
  $('sc').innerHTML = a.card + ' - ' + b.card + '<small>JUDGES: 10 A ROUND TO THE BETTER MAN, 9 TO THE OTHER, 1 OFF A KNOCKDOWN</small><small>THIS ROUND ' + (a.tally === b.tally ? 'LEVEL' : a.tally > b.tally ? 'YOURS' : 'HIS') + '  ' + a.tally + ' - ' + b.tally + '</small>'; if (now > callT) $('call').textContent = S.phase === 'count' ? 'COUNT ' + Math.max(1, Math.ceil(S.phaseT - S.t)) : paused ? 'PAUSED' : '';
  cards();
  for (const d of document.querySelectorAll('.sk')) { const id = d.dataset.id, [r, x] = reason(id), hot = (a.cast && a.cast.id === id) || (id === 'bh' && a.block === 'head') || (id === 'bl' && a.block === 'body') || a.stance === id;
    const cb = D.punches[id] && !r && comboNext(S, a, id); d.classList.toggle('combo', !!cb); d.classList.toggle('queued', !!queue && queue.id === id);
    if (D.punches[id]) d.querySelector('.c').textContent = Math.round(D.punches[id].cost * (cb ? D.combo.cost : 1));
    setBtn(d, r && !hot, typeof x === 'number' ? (x / SPEED).toFixed(1) : x, typeof x !== 'number', hot, r === 'stamina'); if (id === 'cl') d.querySelector('.c').textContent = 'x' + a.clinchLeft; }
  const open = !a.cast && S.band <= 1 && S.t < (a.chainT || 0); $('mycast').classList.toggle('combo', open); $('combol').textContent = open ? 'COMBO OPEN: THROW A DIFFERENT PUNCH' : '';
  W($('mycast').firstChild, a.cast ? 100 * (S.t - a.cast.t0) / a.cast.dur : open ? 100 * (a.chainT - S.t) / D.combo.window : 0);
  [...$('range').children].forEach((d, i) => { d.classList.toggle('on', i === S.band); d.classList.toggle('to', i === D.stance[a.stance].band && i !== S.band); }); W($('ropes'), 100 * a.back / D.backRoom); $('ropel').textContent = 'ROOM BEHIND YOU: ' + Math.round(a.back * 2) + ' OF ' + D.backRoom * 2 + ' STEPS' + (a.back <= 0 ? '  -  ON THE ROPES, REFILL HALVED' : '');
  const cost = hover && (D.punches[hover] ? D.punches[hover].cost : (DEF.find(o => o.id === hover) || {}).cost), gh = $('ghost');
  gh.style.display = cost ? 'block' : 'none'; if (cost) { gh.style.left = Math.max(0, a.stam - cost) + '%'; gh.style.width = Math.min(cost, a.stam) + '%'; }
  tip();
}
function tip() {
  const T = $('tip'); if (!hover || !S) { T.style.display = 'none'; return; } const p = D.punches[hover], [r, x] = reason(hover); let h = '';
  if (p) h = `<h4>${p.name}</h4><p><span class="d">${p.dmg} ${p.h}</span> &nbsp; <span class="g">${p.cost} stamina</span> &nbsp; ${(p.wind / SPEED).toFixed(1)} s wind-up<br>${p.bands.map(b => BANDS[b]).join(' / ')}${p.cd ? ' &nbsp; waits ' + Math.round(p.cd / SPEED) + ' s' : ''}<br>each opening: +${D.open.dmg * 100}% and through ${D.open.pierce * 100}% of a block<br><span style="color:#e0b23c">combo:</span> right after another punch lands, ${(p.wind * D.combo.wind / SPEED).toFixed(1)} s wind-up, ${Math.round(p.cost * D.combo.cost)} stamina</p>`;
  else if (hover === 'bh' || hover === 'bl') h = `<h4>${hover === 'bh' ? 'Block high' : 'Block low'} (hold)</h4><p>up before his punch shows what it is: <span class="g">-${D.block.off * 100}%</span>, he scores nothing &nbsp; after: <span class="g">-${D.block.offLate * 100}%</span>, he scores a quarter point<br>at the wrong height when it shows: the guard is stuck ${D.block.wrongLock} s${D.block.wrong ? ' and the punch lands <span class="d">' + Math.round(D.block.wrong * 100) + '% harder</span>' : ''}; switching height takes ${D.block.switch} s<br>you pay <span class="d">${D.block.pay * 100}%</span> of his punch in stamina; refill halved while held, except while his punch is coming<br>at 0 stamina the guard breaks</p>`;
  else if (hover === 'ev') h = `<h4>Evade</h4><p><span class="g">${D.evade.cost} stamina</span> &nbsp; ${Math.round(D.evade.cd / SPEED)} s wait<br>press inside the green end of his bar: he misses, +1 opening, your next punch has no wait<br>too early: wasted</p>`;
  else if (hover === 'ft') h = `<h4>Feint</h4><p><span class="g">${D.feint.cost} stamina</span> &nbsp; ${(D.feint.cd / SPEED).toFixed(1)} s wait<br>cancels your own wind-up before ${Math.round(D.feint.until * 100)}% of it, half its stamina back<br>if his guard was up or he had evaded: all of it back, his guard opens and is locked for ${D.feint.lock} s, +1 opening</p>`;
  else if (hover === 'cl') h = `<h4>Clinch</h4><p><span class="g">${D.clinch.cost} stamina</span> &nbsp; ${D.clinch.pause} s, back to MID<br>before his punch shows what it is: both wind-ups are cancelled<br>after: his punch still lands at <span class="d">${Math.round(D.clinch.smother * 100)}%</span> and scores him a quarter point<br>${D.clinch.perRound} a round, CLOSE or MID only</p>`;
  else { const s = D.stance[hover]; h = `<h4>${STA.find(o => o.id === hover).name}</h4><p>he walks to ${BANDS[s.band]} &nbsp; a jab every ${(s.jab / SPEED).toFixed(1)} s<br>stamina refill ${s.refill >= 0 ? '+' : ''}${s.refill} a second${hover === 'box' ? '<br>backing up with a block held <span class="d">drains ' + D.stam.boxBlockDrain + '</span> a second' : ''}</p>`; }
  const why = { stamina: 'not enough stamina', busy: 'he is punching', stopped: '' }[r] || (typeof x === 'string' ? x : r === 'wait' || r === 'cooldown' ? 'ready in ' + (x / SPEED).toFixed(1) + ' s' : '');
  T.innerHTML = h + (r && why ? `<small>${why}</small>` : ''); T.style.display = 'block';
}
// ---- the ring: OUR fighters (the one-man picture layers of the card fight, img/layers), each man drawn from his own run ----
const MOVE = { cross: 'cross', bcross: 'body_cross', hook: 'lead_hook', bhook: 'body_hook', upper: 'rear_uppercut', overhand: 'overhand' }, M_PER_W = 152.429 / 480;
let LAY = null, anim = null; fetch('img/layers/frames.json').then(r => r.json()).then(j => { LAY = j.runs; });
function rowOf(run, i) { if (!LAY) return null; const sd = i ? 'red' : 'blue'; return (S && S.band === 0 && LAY[`${run}_r1_${sd}`]) || LAY[`${run}_${sd}`] || null; }
function frameOf(i, now) {   // -> [row, k] for man i
  const f = S.f[i], o = S.f[1 - i], sp = i ? 'red' : 'blue', op = i ? 'blue' : 'red', pick = (run, k) => { const r = rowOf(run, i); return r ? [r, Math.max(0, Math.min(r.files.length - 1, k))] : null; };
  if (anim) { const r = rowOf(anim.run, i); if (r) { const k = anim.k0 + Math.floor((now - anim.t0) / (anim.ms / SPEED * 0.6)); if (k < r.files.length) return [r, k]; } }
  if (S.phase === 'clinch') { const r = pick('blue_clinch', 99); if (r) return r; }
  if (f.cast) { const r = rowOf(`${sp}_${MOVE[f.cast.id]}_landed`, i); if (r) { const c = r.contact > 0 ? r.contact : Math.floor(r.files.length / 2); return [r, Math.min(c - 1, Math.floor((S.t - f.cast.t0) / f.cast.dur * c))]; } }
  if (S.t - f.evadeAt < 0.5) { const r = pick(`${sp}_ans_slip`, 3 + Math.floor((S.t - f.evadeAt) / 0.5 * 8)); if (r) return r; }
  if (f.block) { const r = pick(`${sp}_ans_block${f.block === 'head' ? 'high' : 'low'}`, 5); if (r) return r; }
  const r = rowOf('blue_guard_bob', i); return r ? [r, Math.floor(now / 170) % r.files.length] : null;
}
// The screen is laid out for 1920 x 1080; a smaller window shrinks the whole screen instead of squeezing the fighters under the panels.
let ZOOM = 1;
function fit() { ZOOM = Math.min(innerWidth / 1920, innerHeight / 1080); const b = document.body.style;
  b.width = innerWidth / ZOOM + 'px'; b.height = innerHeight / ZOOM + 'px'; b.transformOrigin = '0 0'; b.transform = `scale(${ZOOM})`; }
addEventListener('resize', fit); fit();
function draw(now) {
  const h = innerHeight / ZOOM, w = innerWidth / ZOOM, size = h * 0.86, box = $('ringbox'); if (!S || !LAY) return;
  if (anim) { const r = rowOf(anim.run, 0) || rowOf(anim.run, 1); if (!r || anim.k0 + Math.floor((now - anim.t0) / (anim.ms / SPEED * 0.6)) >= r.files.length) anim = null; }
  // the feet stand ON the canvas: the ring picture is placed so its floor (72% down the picture) is under the feet in any window shape
  const feet = h - 270, bgH = Math.max(h, w * 768 / 1344, feet / 0.72, 270 / 0.28), bgW = bgH * 1344 / 768, ar = $('arena').style;
  ar.backgroundSize = `${bgW}px ${bgH}px`; ar.backgroundPosition = `${(w - bgW) / 2}px ${feet - 0.72 * bgH}px`;
  box.style.cssText = `width:${size}px;height:${size}px;left:${w / 2 - size / 2 + 0.06 * size}px;top:${feet - size * 0.76}px`;
  const spot = [rowOf('blue_guard_bob', 0), rowOf('blue_guard_bob', 1)], far = S.band === 2 ? 0.14 : 0; gap += (far - gap) * 0.1;
  for (const i of [0, 1]) { const fr = frameOf(i, now), img = $('m' + i); if (!fr || !spot[i]) continue; const [r, k] = fr, src = 'img/layers/' + r.files[k];
    if (r.files[k] && img.dataset.f !== src) { img.dataset.f = src; img.src = src; }
    const dx = (spot[i].root[0] - r.root[0] + (i ? -gap : gap)) * M_PER_W * 100, f = S.f[i], down = S.phase === 'count' && f.safeT && S.t < f.safeT - D.kd.safe;
    img.style.transform = `translateX(${dx.toFixed(2)}%)`; img.classList.toggle('down', !!down); if (down) img.style.transform = ''; }
}
function finish() {
  const me = S.over.winner === 0; $('result').textContent = (me ? 'You win' : S.f[1].name + ' wins') + (S.over.how === 'stopped' ? ' - stopped' : ' on ' + S.over.how) + ', judges ' + S.f[0].card + ' - ' + S.f[1].card + ' (' + S.cards.map(c => c[0] + '-' + c[1]).join(', ') + '). Pick an opponent to go again.';
  $('menu').style.display = 'flex';
}
function frame(ts) {
  const dt = Math.min(0.1, (ts - last) / 1000) * (+q.get('fast') || 1) * SPEED; last = ts;
  if (S && !paused && !S.over) { acc += dt; while (acc >= D.tick && !S.over) { acc -= D.tick; if (queue && (performance.now() - queue.t > 1200 || canCast(S, S.f[0], queue.id) === '')) { if (performance.now() - queue.t <= 1200) once.cast = queue.id; queue = null; }
      const inp = auto ? auto(S, 0) : Object.assign({ block: held }, once); once = {}; step(S, [inp, bot(S, 1)]); for (const e of S.ev) onEv(e); } if (S.over) finish(); }
  draw(ts); hud(ts); requestAnimationFrame(frame);
}
if (q.get('b')) start(q.get('b')); requestAnimationFrame(frame);
window.RT = { get S() { return S; } };

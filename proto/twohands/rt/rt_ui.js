// RTMIX1 page: greybox figures on a canvas, the skill bar, the wind-up box. Rules live in rt_rules.mjs (never here).
import { D, FIGHTERS } from './rt_data.mjs';
import { newGame, step, canCast, castInfo, hurt } from './rt_rules.mjs';
import { makeBot } from './rt_bots.mjs';
import { holoFig } from '../f4_holo.js';   // OUR HOLO shows head and body damage (owner S599: "like the holos instead of bars")
const $ = id => document.getElementById(id), q = new URLSearchParams(location.search);
const BANDS = ['CLOSE', 'MID', 'LONG'];
const DEF = [{ id: 'bh', key: 'Q', name: 'Block high' }, { id: 'bl', key: 'E', name: 'Block low' }, { id: 'ev', key: 'R', name: 'Evade', cost: D.evade.cost },
  { id: 'ft', key: 'F', name: 'Feint', cost: D.feint.cost }, { id: 'cl', key: 'C', name: 'Clinch' }];
const STA = [{ id: 'press', key: 'Z', name: 'Press' }, { id: 'hold', key: 'X', name: 'Hold' }, { id: 'box', key: 'V', name: 'Box' }];
const ABOUT = { boxer: 'Stays long. Quick straight punches.', slugger: 'Walks you down. Overhand and hooks, slow hands.', counter: 'Holds the middle. Cross and hooks.' };
let S = null, bot = null, auto = null, paused = false, acc = 0, last = 0, once = {}, held = null, hover = null, gap = 250, callT = 0;
const fl = [{ h: '', t: 0 }, { h: '', t: 0 }], hkey = ['', ''];   // a fresh hit flashes that part of the holo
const lvl = v => (v > 0.66 ? '' : v > 0.33 ? 'amber' : 'red');
const an = [{ jab: -9, hit: -9, hh: 'head' }, { jab: -9, hit: -9, hh: 'head' }];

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
  if (D.punches[id]) once.cast = id; else if (id === 'ev') once.evade = true; else if (id === 'ft') once.feint = true; else if (id === 'cl') once.clinch = true; else if (D.stance[id]) once.stance = id;
}
const KEYS = { q: 'bh', e: 'bl', r: 'ev', f: 'ft', c: 'cl', z: 'press', x: 'hold', v: 'box' }; for (const [id, p] of Object.entries(D.punches)) KEYS[p.key] = id;
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === 'p') paused = !paused; else if (k === 'escape') { paused = true; $('menu').style.display = 'flex'; } else if (KEYS[k] && !e.repeat) press(KEYS[k], true); });
addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (KEYS[k]) press(KEYS[k], false); });

function start(b) {
  const a = q.get('a') || (b === 'boxer' ? 'counter' : 'boxer');
  S = newGame(+(q.get('seed') || (Date.now() % 100000)), a, b); bot = makeBot('reader', { seed: S.seed + 1, react: 0.5 });
  auto = q.get('auto') ? makeBot('reader', { seed: S.seed + 2 }) : null; paused = false; acc = 0; once = {}; held = null; $('log').innerHTML = ''; $('menu').style.display = 'none';
  $('n0').textContent = S.f[0].name; $('n1').textContent = S.f[1].name; $('s1').textContent = ABOUT[b].toUpperCase();
}
// ---- events -> the log, the call line, the figures ----
const who = i => (i === 0 ? 'You' : S.f[1].name);
function line(i, text, num, good) { const d = document.createElement('div'); d.className = 'ln ' + (i === 0 ? 'me' : 'him'); d.innerHTML = `<b>${who(i)}</b>${text}` + (num ? `<span class="${good ? 'g' : 'd'}">${num}</span>` : ''); const L = $('log'); L.prepend(d); while (L.children.length > 5) L.lastChild.remove(); }
function call(t) { $('call').textContent = t; callT = performance.now() + 1700; }
function onEv(e) {
  const nm = e.id ? D.punches[e.id].name : '';
  if (e.type === 'jab' || e.type === 'clean') fl[1 - e.who] = { h: e.h, t: performance.now() }; else if (e.type === 'blocked') fl[e.who] = { h: D.punches[e.id].h, t: performance.now() };
  if (e.type === 'jab') { an[e.who].jab = S.t; an[e.who].jh = e.h; }
  else if (e.type === 'clean') { an[e.who].hit = S.t; an[e.who].hh = e.h; line(e.who, nm, '-' + Math.round(e.dmg), e.who === 0); if (e.cut) call(e.who === 0 ? 'YOU STOPPED HIS PUNCH' : 'HE BEAT YOU TO IT'); }
  else if (e.type === 'blocked') { an[1 - e.who].hit = S.t; an[1 - e.who].hh = D.punches[e.id].h; line(e.who, e.late ? 'late block' : 'block', '-' + Math.round(e.dmg), e.who === 1); }
  else if (e.type === 'evaded') { an[1 - e.who].hit = S.t; an[1 - e.who].hh = D.punches[e.id].h; line(e.who, 'evaded ' + nm, '+1 opening', e.who === 0); }
  else if (e.type === 'short') line(e.who, nm + ' fell short');
  else if (e.type === 'feint') line(e.who, 'feint', e.fooled ? '+1 opening' : '', e.who === 0);
  else if (e.type === 'hurt') call(e.who === 1 ? 'HE IS HURT' : 'YOU ARE HURT');
  else if (e.type === 'knockdown') call(e.who === 1 ? 'HE IS DOWN' : 'YOU ARE DOWN');
  else if (e.type === 'guardbreak') call(e.who === 1 ? 'HIS GUARD BROKE' : 'YOUR GUARD BROKE');
  else if (e.type === 'clinch') call('CLINCH');
  else if (e.type === 'bell') call('END OF ROUND ' + e.round);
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
    $('hp' + i).className = 'num ' + lh; $('hp' + i).innerHTML = i ? Math.max(0, Math.round(f.head)) + '<small>HEAD</small>' : '<small>HEAD</small>' + Math.max(0, Math.round(f.head));
    $('bd' + i).className = 'num ' + lb; $('bd' + i).innerHTML = i ? Math.max(0, Math.round(f.body)) + '<small>BODY</small>' : '<small>BODY</small>' + Math.max(0, Math.round(f.body));
    const st = $('st' + i); W(st.children[0], f.stam); W(st.children[1], 100 - f.top); st.lastChild.textContent = 'STAMINA ' + Math.round(f.stam) + ' of ' + Math.round(f.top);
    for (let k = 0; k < 3; k++) $('o' + i + k).classList.toggle('on', f.open > k);
    $('h' + i).classList.toggle('bad', hurt(S, f)); $('k' + i).textContent = 'DOWNS ' + f.kd;
  });
  $('e1').classList.toggle('on', S.t >= b.evadeT); $('e1').textContent = S.t >= b.evadeT ? 'EVADE READY' : 'EVADE ' + (b.evadeT - S.t).toFixed(1);
  $('rd').textContent = 'ROUND ' + S.round + ' OF ' + D.rounds; const left = Math.max(0, D.roundLen - S.roundT); $('ck').textContent = Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0');
  $('sc').innerHTML = a.tally + ' - ' + b.tally + '<small>JUDGES</small>'; if (now > callT) $('call').textContent = S.phase === 'count' ? 'COUNT ' + Math.max(1, Math.ceil(S.phaseT - S.t)) : paused ? 'PAUSED' : '';
  const ci = castInfo(S, b), box = $('cast'); box.classList.toggle('on', !!ci);
  if (ci) { $('casti').innerHTML = icon(ci.known ? ci.id : '?'); $('castn').textContent = ci.known ? D.punches[ci.id].name + ' - ' + ci.h.toUpperCase() : 'PUNCH COMING';
    $('casta').textContent = ci.left.toFixed(1) + ' s'; W($('castp'), 100 * ci.el / ci.dur); W($('castw'), 100 * D.evade.window); $('castf').style.left = 100 * D.feint.until + '%'; }
  for (const d of document.querySelectorAll('.sk')) { const id = d.dataset.id, [r, x] = reason(id), hot = (a.cast && a.cast.id === id) || (id === 'bh' && a.block === 'head') || (id === 'bl' && a.block === 'body') || a.stance === id;
    setBtn(d, r && !hot, typeof x === 'number' ? x.toFixed(1) : x, typeof x !== 'number', hot, r === 'stamina'); if (id === 'cl') d.querySelector('.c').textContent = 'x' + a.clinchLeft; }
  W($('mycast').firstChild, a.cast ? 100 * (S.t - a.cast.t0) / a.cast.dur : 0);
  [...$('range').children].forEach((d, i) => d.classList.toggle('on', i === S.band)); W($('ropes'), 100 * a.back / D.backRoom);
  const cost = hover && (D.punches[hover] ? D.punches[hover].cost : (DEF.find(o => o.id === hover) || {}).cost), gh = $('ghost');
  gh.style.display = cost ? 'block' : 'none'; if (cost) { gh.style.left = Math.max(0, a.stam - cost) + '%'; gh.style.width = Math.min(cost, a.stam) + '%'; }
  tip();
}
function tip() {
  const T = $('tip'); if (!hover || !S) { T.style.display = 'none'; return; } const p = D.punches[hover], [r, x] = reason(hover); let h = '';
  if (p) h = `<h4>${p.name}</h4><p><span class="d">${p.dmg} ${p.h}</span> &nbsp; <span class="g">${p.cost} stamina</span> &nbsp; ${p.wind.toFixed(1)} s wind-up<br>${p.bands.map(b => BANDS[b]).join(' / ')}${p.cd ? ' &nbsp; waits ' + p.cd + ' s' : ''}<br>each opening: +${D.open.dmg * 100}% and through ${D.open.pierce * 100}% of a block</p>`;
  else if (hover === 'bh' || hover === 'bl') h = `<h4>${hover === 'bh' ? 'Block high' : 'Block low'} (hold)</h4><p>before it shows: <span class="g">-${D.block.off * 100}%</span> &nbsp; after: <span class="g">-${D.block.offLate * 100}%</span><br>you pay <span class="d">${D.block.pay * 100}%</span> of his punch in stamina; refill halved<br>at 0 stamina the guard breaks</p>`;
  else if (hover === 'ev') h = `<h4>Evade</h4><p><span class="g">${D.evade.cost} stamina</span> &nbsp; ${D.evade.cd} s wait<br>press inside the green end of his bar: he misses, +1 opening, your next punch has no wait<br>too early: wasted</p>`;
  else if (hover === 'ft') h = `<h4>Feint</h4><p><span class="g">${D.feint.cost} stamina</span> &nbsp; ${D.feint.cd} s wait<br>cancels your own wind-up (half its stamina back)<br>if he had already blocked or evaded: +1 opening</p>`;
  else if (hover === 'cl') h = `<h4>Clinch</h4><p>both +${D.clinch.stam} stamina, ${D.clinch.pause} s, back to MID<br>${D.clinch.perRound} a round</p>`;
  else { const s = D.stance[hover]; h = `<h4>${STA.find(o => o.id === hover).name}</h4><p>he walks to ${BANDS[s.band]} &nbsp; a jab every ${s.jab} s<br>stamina refill ${s.refill >= 0 ? '+' : ''}${s.refill} a second${hover === 'box' ? '<br>backing up with a block held <span class="d">drains ' + D.stam.boxBlockDrain + '</span> a second' : ''}</p>`; }
  const why = { stamina: 'not enough stamina', busy: 'he is punching', stopped: '' }[r] || (typeof x === 'string' ? x : r === 'wait' || r === 'cooldown' ? 'ready in ' + x.toFixed(1) + ' s' : '');
  T.innerHTML = h + (r && why ? `<small>${why}</small>` : ''); T.style.display = 'block';
}
// ---- the ring: two plain figures (greybox). Nothing is written on or beside them. ----
const cv = $('ring'), g = cv.getContext('2d');
function man(x, floor, dir, col, f, o, k, sc) {
  const t = S.t, down = S.phase === 'count' && f.kd > 0 && f.safeT && t < f.safeT - D.kd.safe, L = (a, b, c, d, w) => { g.lineWidth = w * sc; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); };
  g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round';
  if (down) { g.fillRect(x - 150 * sc * (dir > 0 ? 1 : 0), floor - 34 * sc, 150 * sc, 30 * sc); g.beginPath(); g.arc(x - dir * 170 * sc, floor - 20 * sc, 22 * sc, 0, 7); g.fill(); return; }
  let lean = 0; if (t - f.evadeAt < 0.45) lean = -dir * 46 * sc; else if (hurt(S, f)) lean = Math.sin(t * 9) * 14 * sc - dir * 10 * sc;
  const hipY = floor - 190 * sc, shY = floor - 330 * sc, shX = x + lean, hdY = shY - 34 * sc;
  L(x, hipY, x - 26 * sc, floor, 16); L(x, hipY, x + 30 * sc, floor, 16); L(x, hipY, shX, shY, 34);
  g.beginPath(); g.arc(shX + dir * 4 * sc, hdY, 27 * sc, 0, 7); g.fill();
  const reach = gap * sc - 46 * sc, Y = h => (h === 'head' ? hdY : shY + 70 * sc);
  let lead = [shX + dir * 52 * sc, hdY + 22 * sc], rear = [shX + dir * 30 * sc, hdY + 34 * sc];
  if (f.block === 'head') { lead = [shX + dir * 38 * sc, hdY - 4 * sc]; rear = [shX + dir * 30 * sc, hdY + 10 * sc]; }
  if (f.block === 'body') { lead = [shX + dir * 40 * sc, shY + 62 * sc]; rear = [shX + dir * 30 * sc, shY + 84 * sc]; }
  if (t - an[k].jab < 0.14) lead = [shX + dir * reach, Y(an[k].jh)];
  if (f.cast) { const pr = Math.min(1, (t - f.cast.t0) / f.cast.dur); rear = [shX - dir * 44 * sc * pr, hdY + (30 - 26 * pr) * sc]; }
  if (t - an[k].hit < 0.2) rear = [shX + dir * reach, Y(an[k].hh)];
  g.strokeStyle = '#e9ecf2'; for (const p of [rear, lead]) { g.strokeStyle = col; L(shX, shY + 6 * sc, p[0], p[1], 13); g.fillStyle = '#e9ecf2'; g.beginPath(); g.arc(p[0], p[1], 15 * sc, 0, 7); g.fill(); g.fillStyle = col; }
}
function draw() {
  const w = cv.width = innerWidth, h = cv.height = innerHeight, sc = h / 945, floor = h - 262 * sc;
  g.fillStyle = '#12151c'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1e27'; g.fillRect(0, floor, w, h - floor);
  g.strokeStyle = '#2a303c'; g.lineWidth = 3; for (const y of [floor - 150 * sc, floor - 250 * sc, floor - 350 * sc]) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  if (!S) return; const tg = [150, 250, 370][S.band]; gap += (tg - gap) * 0.12;
  const shift = (D.backRoom - S.f[0].back) * -40 * sc + (D.backRoom - S.f[1].back) * 40 * sc, cx = w / 2 + shift;
  man(cx - gap * sc / 2, floor, 1, '#3d7be0', S.f[0], S.f[1], 0, sc); man(cx + gap * sc / 2, floor, -1, '#c8343a', S.f[1], S.f[0], 1, sc);
}
function finish() {
  const me = S.over.winner === 0; $('result').textContent = (me ? 'You win' : S.f[1].name + ' wins') + (S.over.how === 'stopped' ? ' - stopped' : ' on points') + ', judges ' + S.f[0].tally + ' - ' + S.f[1].tally + '. Pick an opponent to go again.';
  $('menu').style.display = 'flex';
}
function frame(ts) {
  const dt = Math.min(0.1, (ts - last) / 1000) * (+q.get('fast') || 1); last = ts;
  if (S && !paused && !S.over) { acc += dt; while (acc >= D.tick && !S.over) { acc -= D.tick; const inp = auto ? auto(S, 0) : Object.assign({ block: held }, once); once = {}; step(S, [inp, bot(S, 1)]); for (const e of S.ev) onEv(e); } if (S.over) finish(); }
  draw(); hud(ts); requestAnimationFrame(frame);
}
if (q.get('b')) start(q.get('b')); requestAnimationFrame(frame);
window.RT = { get S() { return S; } };

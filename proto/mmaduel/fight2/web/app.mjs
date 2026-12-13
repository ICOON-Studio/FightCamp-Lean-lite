// FIGHT2 test page: the flow. The rules decide (engine/), this plays what they decided one thing at a time and waits for the player.
// ?go=1 starts at once, ?me= ?him= ?seed= pick the bout, ?auto=1 lets the bot play your side, ?fast=1 for the tools.
import { newFight, act, actor, options, blocked, has, where, cost, coverCost } from '../engine/fight.mjs';
import { helps } from '../engine/peek.mjs';
import { costWhy, dmgWhy } from '../engine/why.mjs';
import * as bots from '../engine/bots.mjs';
import { makeRng } from '../engine/rng.mjs';
import { TEXT } from '../engine/cards_text.mjs';
import { words, HINT, N, LABEL, LABEL_HIS, RANGE } from '../engine/words.mjs';
import { fighter, BUILDS } from '../engine/builds.mjs';
import { Scene } from './scene.mjs';
import { hud, snapMan, esc, says } from './hud.mjs';
import { buildScreen, rulesPanel, endScreen } from './screens.mjs';
import { roadScreen, rewardScreen, loadRun, saveRun } from './run.mjs';
import { newRun, foe, man, result } from '../engine/run.mjs';

const $ = q => document.querySelector(q), frame = $('#frame'), NAMES = { A: 'You', B: 'Blake' }, Q = new URLSearchParams(location.search);
// the screen's real size: a phone reports innerWidth / innerHeight of a zoomed-out page while the 1920 frame is wider than its screen,
// and the game was then drawn off the screen (owner S618: "3.1 doesn't open on my phone"). Held upright the game sits at the top.
const fit = () => { const d = document.documentElement, W = d.clientWidth || innerWidth, H = d.clientHeight || innerHeight, k = Math.min(W / 1920, H / 1080), tall = H > W * 1.2;
  frame.style.transform = `translate(${(W - 1920 * k) / 2}px,${tall ? 0 : (H - 1080 * k) / 2}px) scale(${k})`; document.body.classList.toggle('tall', tall); };
addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 300)); fit(); setTimeout(fit, 500);
const keep = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } };
const scene = new Scene($('#stage'), frame), wait = ms => scene.wait(ms);
const U = { live: false, lines: [], chain: [], turn: 'A', speed: 1, scene: scene.s };
let s = null, v = null, rng = null, at = 0, gen = 0, last = null, mind = bots.champion;
function setSpeed(n) { U.speed = n; scene.speed = n; try { localStorage.setItem('f2_speed', n); } catch (e) { /* private window */ } }
if (Q.has('fast')) { U.speed = 8; scene.speed = 8; } else setSpeed(+keep('f2_speed', 1) || 1);

const draw = () => { if (!s) return; U.scene = scene.s; $('#hud').innerHTML = hud(s, v, U); const l = $('#log .ll'); if (l) l.scrollTop = l.scrollHeight; };
const say = (t, c = '') => U.lines.push({ t, c });
function pop(t, [x, y], cls = '') { const d = document.createElement('div'); d.className = 'pop ' + cls; d.textContent = t; d.style.left = x + 'px'; d.style.top = y + 'px'; $('#fx').appendChild(d); setTimeout(() => d.remove(), 1300); }
function stamp(t, cls = '') { $('#fx').querySelectorAll('.stamp').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'stamp ' + cls; d.textContent = t; $('#fx').appendChild(d); setTimeout(() => d.remove(), 1500); return wait(620); }
const spot = (w, zone) => (scene.s.ground ? [960 + (w === 'A' ? -150 : 150), 330] : [w === 'A' ? 800 : 1120, { head: 225, body: 345, legs: 480 }[zone] || 300]);
const STRIKE = ['punch', 'kick', 'knee', 'elbow'], WIDE = /hook|overhand/;

// ---- one thing that happened: the picture, the bars, the number, the line ----------------------------------------------
async function show(e, L, i) {
  const V = v[e.w], next = L.slice(i + 1), tile = U.chain[U.chain.length - 1], mine = e.w === 'A', side = mine ? 'you' : 'him', line = words(e, 'A', NAMES);
  const mark = (r, c, d = 0) => { if (!tile) return; tile.hide = false; tile.r = r; tile.c = c; tile.d = (tile.d || 0) + d; };
  // his attack stays a hint until it lands or is stopped (Film Study shows the card)
  const p = s.pend, hidden = e.t === 'play' && !mine && s.phase === 'answer' && p && p.u === e.u && TEXT[e.id].type === 'Attack' && !has(s.f.A, 'Film Study') && (s.f.A.attrs.iq || 4) < 10;
  if (hidden) say(`${HINT[p.hint] || 'He attacks'} (${e.cost} breath).`, 'him');
  else if (line) say(line, e.t === 'round' || e.t === 'bell' || e.t === 'over' ? 'rnd' : e.t === 'turn' ? (mine ? 'ty' : 'th') : side);
  switch (e.t) {
    case 'round': for (const w of ['A', 'B']) v[w] = snapMan(s.f[w]); await scene.place({ range: 'mid', ground: null, clinch: null }); scene.sound('bellStart', 0.7); U.chain = []; draw(); await stamp('ROUND ' + e.n); break;
    case 'turn': U.turn = e.w; U.chain = []; draw(); await wait(mine ? 350 : 500); break;
    case 'play': V.breath = e.breath; V.hand--; U.chain.push({ id: e.id, name: N(e.id, e.where), at: e.where, w: e.w, hide: hidden, hint: hidden ? (p.hint || '').toUpperCase() : '' }); draw();
      if (TEXT[e.id].type !== 'Attack') { if (e.id === 'shoulder-feint' && e.where === 'feet') await scene.move(e.w, 'feint'); await wait(mine ? 260 : 800); } else await wait(hidden ? 200 : 260); break;
    case 'answer': V.breath -= e.cost; V.hand--; draw(); await wait(250); break;
    case 'cover': V.breath -= e.cost; draw(); await wait(120); break;
    case 'hit': {
      const o = mine ? 'B' : 'A', cut = next.findIndex(x => ['play', 'turn', 'bell'].includes(x.t)), near = cut < 0 ? next : next.slice(0, cut), ko = near.some(x => x.t === 'down' || (x.t === 'over' && ['ko', 'body', 'legs'].includes(x.how)));
      mark(e.dmg ? '-' + e.dmg : 'on the guard', e.dmg ? 'd' : 's', e.dmg);
      await scene.strike(e.w, e.card, ko && !scene.s.ground ? 'ko' : e.less ? 'blocked' : 'landed', e.less ? (e.zone === 'body' ? 'blocklow' : 'blockhigh') : null);
      pop(e.dmg ? '-' + e.dmg : 'BLOCKED', spot(o, e.zone), e.dmg ? (e.crit ? 'big' : '') : 'grey');
      scene.sound(e.dmg === 0 ? 'block' : e.crit || e.dmg >= 5 ? 'big' : e.zone === 'head' ? (e.dmg >= 3 ? 'power' : 'jab') : 'body', 0.8); if (e.crit) scene.sound('oooh', 0.5);
      draw(); if (!next.length || next[0].t !== 'hurt') await wait(300); break; }
    case 'hurt': V.hp = e.hp; if (e.why !== 'hit') { pop('-' + e.n, spot(e.w, e.zone)); scene.sound('body', 0.7); if (e.why === 'slam') mark('-' + e.n, 'd', e.n); } draw(); await wait(380); break;
    case 'stop': {
      const a = mine ? 'B' : 'A'; mark('stopped', 's');
      if (STRIKE.includes(e.kind)) { scene.sound('miss', 0.7); await scene.strike(a, e.card, WIDE.test(e.card || '') ? 'rolled' : 'slipped', WIDE.test(e.card || '') ? 'roll' : 'slip'); } else scene.sound('block', 0.5);
      draw(); await stamp(mine ? (e.clean ? 'STOPPED. YOUR TURN' : 'STOPPED') : e.clean ? 'HE STOPPED IT. HIS TURN' : 'HE STOPPED IT', side); break; }
    case 'breath': V.breath = Math.max(0, V.breath + e.n); if (tile && e.why === 'card' && tile.w === e.w) { tile.r = (tile.r ? tile.r + ' ' : '') + '+' + e.n + ' breath'; tile.c = tile.c || 'g'; } draw(); await wait(e.why === 'turn' ? 200 : 170); break;
    case 'draw': V.hand += e.n; draw(); await wait(120); break;
    case 'mark': V[e.k] = e.at; draw(); pop(e.k === 'dead' ? 'DEAD LEG' : 'WINDED', spot(e.w, e.k === 'dead' ? 'legs' : 'body'), 'mk'); await wait(350); break;
    case 'lock': V.lock = e.at; draw(); { const row = document.querySelector(e.w === 'B' ? '.lk.lkme' : '.lk.lkhim'); if (row) row.classList.add(e.n > 0 ? 'bump' : 'slip'); }
      if (e.n > 0) { pop(`LOCK ${e.at} OF ${s.R.lock}`, spot(e.w, 'body'), 'mk'); await wait(450); } else await wait(200); break;
    case 'cut': V.cut = e.n; draw(); await wait(200); break;
    case 'ground': {
      const fall = { shot: 'TAKEDOWN', trip: 'TAKEDOWN', slam: 'SLAM', sprawl: 'SPRAWL', sweep: 'SWEEP', pull: 'PULLS GUARD', matreturn: 'BACK DOWN' }[e.why];
      if (fall) { if (tile && !tile.r && e.w === U.turn) mark('takedown', 'g'); scene.sound('fall', 0.6); stamp(fall, side); } else if (tile && !tile.r) mark({ side: 'side control', mount: 'mount', back: 'the back', guard: 'guard' }[e.place], 'g');
      await scene.place({ ground: { top: e.w, place: e.place }, clinch: null, range: 'close' }); draw(); break; }
    case 'stand': if (tile && tile.name === 'Get up') mark('up', 'g'); await scene.place({ ground: null, clinch: null, range: e.range }); draw(); break;
    case 'step': if (e.w && e.d !== 'knocked') { scene.s = { ...scene.s, range: e.range }; if (e.d !== 'lean') V.breath = s.f[e.w].breath; await scene.move(e.w, e.d === 'in' ? 'step_in' : 'back_off'); } await scene.place({ range: e.range }); draw(); await wait(120); break;
    case 'push': await scene.place({ range: e.range }); draw(); await wait(250); break;
    case 'clinch': await scene.move(e.w, 'clinch'); await scene.place({ clinch: e.w, range: 'close' }); if (tile && !tile.r) mark('clinch', 'g'); draw(); await wait(350); break;
    case 'free': await scene.place({ clinch: null, range: 'mid' }); draw(); break;
    case 'down': scene.sound('fall', 0.9); scene.sound('oooh', 0.8); await stamp('KNOCKDOWN', 'big'); await scene.finished(); break;
    case 'return': case 'fetch': V.hand++; draw(); await wait(300); break;
    case 'try': V.breath -= 0; U.chain.push({ id: null, name: 'Get up', w: e.w, r: '' }); draw(); await wait(350); break;
    case 'bell': if (v.A.lock || v.B.lock) say('The bell breaks the hold: the Lock is gone.', 'rnd'); scene.sound('bellEnd', 0.7); draw(); await stamp('THE BELL'); await wait(700); break;
    case 'over': for (const w of ['A', 'B']) v[w] = snapMan(s.f[w]); draw(); scene.sound(mine ? 'cheer' : 'bellEnd', 0.9); await scene.finished(); await wait(1500); break;
    case 'end': if (!mine && e.why !== 'stopped') await wait(450); break;
    case 'take': break;
    default: draw(); await wait(line ? 280 : 0);
  }
}
async function pump() {
  const g = gen, auto = Q.has('auto'); U.live = false;
  for (;;) {
    const L = s.log.slice(at); at = s.log.length;
    for (let i = 0; i < L.length; i++) { await show(L[i], L, i); if (g !== gen) return; }
    for (const w of ['A', 'B']) v[w] = snapMan(s.f[w]);
    if (s.over) { draw(); finish(); window.f2done = true; return; }
    const w = actor(s);
    if (w === 'B' || auto) { await wait(w === 'B' && s.phase === 'main' ? 260 : 60); if (g !== gen) return; act(s, w === 'B' ? mind(s, rng) : bots.think(s, rng, { n: 16 })); continue; }
    if (s.phase === 'answer' && options(s).length === 1) { say(s.pend.kind === 'feint' ? `Reacting needs ${s.pend.pay} breath, you have ${s.f.A.breath}.` : s.pend.kind === 'hold' ? `Pulling free needs ${coverCost(s)} breath, you have ${s.f.A.breath}.` : `No answer card for it, and ${s.f.A.breath ? `only ${s.f.A.breath} breath` : 'no breath'} to cover up with.`, 'you'); draw(); await wait(700); if (g !== gen) return; act(s, { k: 'take' }); continue; }
    break;
  }
  U.live = true; if (s.phase !== 'main') tip(null); draw();
}
function choose(o) { if (!U.live) return; U.live = false; tip(null); act(s, o); pump(); }

// ---- clicks and hover --------------------------------------------------------------------------------------------------
// above the thing he points at; side = beside it, its top level with the thing
function tip(html, x = 0, y = 0, side = false) { const t = $('#tip'); t.hidden = !html; if (!html) return; t.innerHTML = html; t.style.left = Math.max(10, Math.min(1910 - t.offsetWidth, x)) + 'px'; t.style.top = (side ? Math.max(10, Math.min(1070 - t.offsetHeight, y)) : Math.max(10, y - t.offsetHeight - 14)) + 'px'; }
const inFrame = el => { const r = frame.getBoundingClientRect(), e = el.getBoundingClientRect(); return [(e.left - r.left) / r.width * 1920, (e.top - r.top) / r.height * 1080]; };
$('#hud').addEventListener('click', ev => {
  const sys = ev.target.closest('[data-sys]');
  if (sys) { const k = sys.dataset.sys; if (k === 'speed') { setSpeed({ 1: 1.5, 1.5: 2, 2: 1 }[U.speed] || 1); sys.textContent = `Speed ${U.speed}x`; } else if (k === 'rules') rulesPanel($('#screen')); else menu(); return; }
  if (!U.live) return;
  const b = ev.target.closest('[data-o]'), c = ev.target.closest('.card');
  if (b) { if (!b.disabled) choose({ k: b.dataset.o }); return; }
  if (!c) return; const u = +c.dataset.u; if (c.dataset.pick) { choose({ k: 'pick', u }); return; }
  const o = options(s).find(x => x.u === u); if (o) choose(o); else { c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); }
});
// every label printed on the card he points at, with what it means: read off the card itself, so the two cannot disagree
function labels(c, T, up, card) {
  const out = [...(up ? [['+ stronger', T.up]] : []), [T.type, LABEL[T.type]]], r = c.querySelector('.ty i'), d = c.querySelector('.dm small'), n = c.querySelector('.co');
  if (r) out.push([r.textContent, RANGE(r.textContent)]);
  if (d && LABEL[d.textContent]) out.push([d.textContent, LABEL[d.textContent]]);
  // a price or a damage number that is not the one in the card's words says why (owner S618: "is headkick cost calculayted correctly ?")
  const cw = costWhy(s, 'A', card), dm = c.querySelector('.dm'), dw = dm ? dmgWhy(s, 'A', card) : [], cap = t => t[0].toUpperCase() + t.slice(1);
  if (cw.why.length && n) out.push([`${n.textContent} breath`, `Normally ${cw.base}. ` + cw.why.map(([k, t]) => `${cap(t)}: ${Math.abs(k)} ${k < 0 ? 'less' : 'more'}`).join('. ') + '.']);
  const lb = c.querySelector('.lkb'); if (lb) { const to = +(lb.querySelector('small').textContent.match(/to (\d+)/) || [0, s.R.lock])[1]; out.push([`Lock ${lb.firstChild.textContent.trim()}`, `A hold. If it lands his Lock goes to ${to} of ${s.R.lock}; at ${s.R.lock} he taps out. He can pull free for breath: then it does not go up.`]); }
  if (dw.length) out.push([`${dm.firstChild.textContent.trim()} damage`, dw.map(([k, t]) => `${k > 0 ? '+' : ''}${k} from ${t}`).join(', ') + '.']);
  return out.map(([k, v]) => `<p class="lab"><b>${esc(k)}</b>${esc(v)}</p>`).join('');
}
// one of HIS cards (his hand is on show after Read Him): what it does where he is now, then elsewhere, and what its label means for you
function hisTip(card) {
  const T = TEXT[card.id], at = where(s, 'B'), POS = { feet: 'On the feet', top: 'On top', under: 'Underneath' }, seen = new Set();
  const rows = [at, ...['feet', 'top', 'under'].filter(k => k !== at)].filter(k => { const x = says(T, k); if (x === '-' || seen.has(x)) return false; seen.add(x); return true; });
  return `<h4>${N(card.id, at)}${card.up ? '+' : ''} <small>${cost(s, 'B', card)} breath for him now</small></h4><p class="why">His card: in its words "you" is ${esc(s.f.B.name)}.</p>${rows.length ? '' : '<p>Nothing where he is now.</p>'}${rows.map(k => `<p><b>${POS[k]}${k === at ? ', where he is now' : ''}${N(card.id, k) !== N(card.id, at) ? ': ' + N(card.id, k) : ''}</b>${esc(says(T, k))}</p>`).join('')}
  ${card.up ? `<p class="lab"><b>+ stronger</b>${esc(T.up)}</p>` : ''}<p class="lab"><b>${T.type}</b>${esc(LABEL_HIS[T.type])}</p>${T.where !== '-' && T.where !== 'any' && T.type !== 'Answer' ? `<p class="lab"><b>${esc(T.where)}</b>${esc(RANGE(T.where).replace('Step in or back to change it.', ''))}</p>` : ''}`;
}
$('#hud').addEventListener('mouseover', ev => {
  const c = ev.target.closest('#hand .card'), t = ev.target.closest('[data-tip]'), hu = ev.target.closest('[data-hu]');
  if (hu && s) { const card = s.f.B.hand.find(h => h.u === +hu.dataset.hu), [x, y] = inFrame(hu); if (card) { tip(hisTip(card), x + 196, y - 8, true); return; } }
  for (const h of document.querySelectorAll('#hand .fed')) { h.classList.remove('fed'); h.querySelector('.help').textContent = ''; }
  if (t) { const [x, y] = inFrame(t); tip(`<p>${esc(t.dataset.tip)}</p>`, x, y < 200 ? y + 130 : y); return; }
  const card = c && s && s.f.A.hand.find(h => h.u === +c.dataset.u); if (!card) { tip(null); return; }
  const T = TEXT[card.id], [x, y] = inFrame(c), main = s.phase === 'main' && s.turn === 'A', why = main && T.type !== 'Answer' ? blocked(s, 'A', card) : null;
  if (U.live && main) for (const [k, l] of Object.entries(helps(s, 'A', card))) { const n = document.querySelector(`#hand .card[data-u="${k}"]`); if (n) { n.classList.add('fed'); n.querySelector('.help').textContent = l.join(', '); } }
  const at = where(s, 'A'); tip(`<h4>${N(card.id, at)}${card.up ? '+' : ''}${N(card.id, at) !== T.name ? ` <small>${T.name}</small>` : ''}</h4>${why ? `<p class="why">${esc(why)}</p>` : ''}${[['feet', 'On the feet'], ['top', 'On top'], ['under', 'Underneath']].filter(([k]) => k !== at && says(T, k) !== '-' && says(T, k) !== says(T, at)).map(([k, n]) => `<p><b>${n}${N(card.id, k) !== N(card.id, at) ? ': ' + N(card.id, k) : ''}</b>${esc(says(T, k))}</p>`).join('')}${labels(c, T, card.up, card)}<p><b>Goes with</b>${esc(T.goes)}</p>`, x - 40, y);
});
$('#hud').addEventListener('mouseleave', () => tip(null));
addEventListener('keydown', e => {
  if (!U.live || !s) return;
  if (/^[1-9]$/.test(e.key)) { const c = s.f.A.hand[+e.key - 1], o = c && options(s).find(x => x.u === c.u); if (o) choose(o); } else if (e.key === ' ' && s.phase === 'main') { e.preventDefault(); choose({ k: 'end' }); }
});

// ---- start -------------------------------------------------------------------------------------------------------------
// a seed in the address is for the tools: every bout of a run still gets its own shuffle (S621, player P1: the same opening hand in bout 3 and bout 4)
const newSeed = run => { const q = +(Q.get('seed') || 0); return q ? q + (run ? 7919 * (run.bout + 4 * (run.lost || 0)) : 0) : Date.now() % 1e9; };
function start(cfg) {
  if (cfg.runNew) return runOn(newRun(cfg.runNew, newSeed())); if (cfg.runOn) return runOn(cfg.runOn);
  last = cfg; gen++; const seed = newSeed(cfg.run), x = cfg.run ? foe(cfg.run) : null; $('#screen').innerHTML = '';
  NAMES.B = x ? x.name : 'Blake'; mind = bots[x ? x.mind : cfg.mind || 'champion'];   // how well he plays: a run's man, or the level picked for one bout
  s = newFight({ A: x ? man(cfg.run) : fighter(cfg.me, cfg.build, 'You'), B: x ? fighter(x.art, x.build, x.name) : fighter(cfg.him, BUILDS[cfg.him], NAMES.B), seed }); rng = makeRng(seed ^ 0x55aa);
  at = 0; U.lines = []; U.chain = []; v = { A: snapMan(s.f.A), B: snapMan(s.f.B) }; scene.down = null; scene.sync({ range: 'mid', ground: null, clinch: null });
  scene.warm(['jab', 'cross', 'lead-hook', 'body-hook', 'overhand'], ['jab', 'cross', 'lead-hook', 'body-hook']);
  window.f2 = { s, U, scene, choose, get v() { return v; } }; window.f2done = false; pump();
}
const clear = () => { gen++; U.live = false; s = null; $('#hud').innerHTML = ''; tip(null); };
function menu() { clear(); buildScreen($('#screen'), start, loadRun()); }
// the bout is over: one bout offers it again; in a run a win pays out and a loss is fought again
function finish() {
  const run = last.run, host = $('#screen'); tip(null);
  if (!run) return endScreen(host, s, [['Fight again', () => start(last), 1], ['Change my fighter', menu]]);
  const won = s.over.w === 'A'; run.fresh = null; result(run, won); saveRun(run);
  return endScreen(host, s, won ? [[run.done ? 'The run is won' : 'Your reward', () => runOn(run), 1]] : [['Fight him again', () => start({ run }), 1], ['Give up the run', () => { saveRun(null); menu(); }]]);
}
function runOn(run) {
  clear(); saveRun(run); const host = $('#screen');
  if (run.owe) rewardScreen(host, run, runOn);
  else roadScreen(host, run, r => start({ run: r }), me => { saveRun(null); if (me) runOn(newRun(me, newSeed())); else menu(); });
}
scene.ready.then(() => { const me = Q.get('me') || 'box'; if (Q.has('run')) start({ runNew: Q.get('run') || 'box' }); else if (Q.has('go')) start({ me, him: Q.get('him') || (me === 'box' ? 'wres' : 'box'), build: BUILDS[me], mind: Q.get('mind') || 'champion' }); else menu(); window.f2ready = true; });

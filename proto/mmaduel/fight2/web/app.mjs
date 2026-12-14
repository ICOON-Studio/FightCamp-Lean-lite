// FIGHT2 test page: the flow. The rules decide (engine/), this plays what they decided one thing at a time and waits for the player.
// ?go=1 starts at once, ?me= ?him= ?seed= pick the bout, ?auto=1 lets the bot play your side, ?fast=1 for the tools.
import { newFight, act, actor, options, blocked, has, where, cost, price, coverCost } from '../engine/fight.mjs';
import { helps, playOut } from '../engine/peek.mjs';
import { holoReady } from '../../web/holo.mjs';
import { costWhy, dmgWhy } from '../engine/why.mjs';
import * as bots from '../engine/bots.mjs';
import { makeRng } from '../engine/rng.mjs';
import { TEXT } from '../engine/cards_text.mjs';
import { words, HINT, N, TY, LABEL, LABEL_HIS, RANGE } from '../engine/words.mjs';
import { fighter, BUILDS, RULES } from '../engine/twohands.mjs';
import { Scene } from './scene.mjs';
import { hud, pilesPanel, threatSays, risky, snapMan, esc, says } from './hud.mjs';
import { buildScreen, rulesPanel as rulesOld } from './screens.mjs';
import { pickScreen, rulesPanel5 } from './pick5.mjs';
import { mma, rival, keepsWord, RULES5, MEN } from '../engine/twodecks.mjs';
import { endScreen, WORD } from './end.mjs';
import { initFx2, link, placed, squeeze } from './fx2.mjs';
import { roadScreen, rewardScreen, loadRun, saveRun } from './run.mjs';
import { newRun, foe, man, result } from '../engine/run.mjs';

const rulesPanel = h => (s && !s.R.twoDecks ? rulesOld(h) : rulesPanel5(h));
const $ = q => document.querySelector(q), frame = $('#frame'), NAMES = { A: 'You', B: 'Blake' }, Q = new URLSearchParams(location.search);
// the screen's real size: a phone reports innerWidth / innerHeight of a zoomed-out page while the 1920 frame is wider than its screen,
// and the game was then drawn off the screen (owner S618: "3.1 doesn't open on my phone"). Held upright the game sits at the top.
const fit = () => { const d = document.documentElement, W = d.clientWidth || innerWidth, H = d.clientHeight || innerHeight, k = Math.min(W / 1920, H / 1080), tall = H > W * 1.2;
  frame.style.transform = `translate(${(W - 1920 * k) / 2}px,${tall ? 0 : (H - 1080 * k) / 2}px) scale(${k})`; document.body.classList.toggle('tall', tall && W < 800); frame.classList.toggle('phone', k < 0.5); };
addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 300)); fit(); setTimeout(fit, 500);
const keep = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } };
const scene = new Scene($('#stage'), $('#cam')), wait = ms => scene.wait(ms);
const U = { live: false, lines: [], chain: [], turn: 'A', speed: 1, scene: scene.s, n: 0, round: 1, first: 'A', open: false, aim: null };
let s = null, v = null, rng = null, at = 0, gen = 0, last = null, mind = bots.champion;
function setSpeed(n) { U.speed = n; scene.speed = n; try { localStorage.setItem('f2_speed', n); } catch (e) { /* private window */ } }
if (Q.has('fast')) { U.speed = 8; scene.speed = 8; } else setSpeed(+keep('f2_speed', 1) || 1);

// each piece of the page is drawn again only when it changed: the holo and the hand stand still while a bar moves
const SEC = {};
const draw = () => { if (!s) return; U.scene = scene.s;
  for (const [k, h] of hud(s, v, U)) { let d = SEC[k]; if (!d || !d.isConnected) { d = SEC[k] = document.createElement('div'); d.className = 'sec'; d.dataset.k = k; d.was = null; $('#hud').appendChild(d); } if (d.was !== h) { d.innerHTML = d.was = h; if (k === 'log' && U.open) d.firstChild.scrollTop = 1e6; if (k === 'hand') point(null); } } placed(); };
const snap = () => { const o = s.turn === 'A' ? 'B' : 'A', was = v[o].head; for (const w of ['A', 'B']) v[w] = snapMan(s.f[w], s); v[o].head = s.over ? was : s.f[s.turn].t.head || 0; };   // the last punch of a bout is not in the rules' count: keep what was shown
const say = (t, c = '') => U.lines.push({ t, c });
function pop(t, [x, y], cls = '') { const d = document.createElement('div'); d.className = 'pop ' + cls; d.textContent = t; d.style.left = x + 'px'; d.style.top = y + 'px'; $('#fx').appendChild(d); setTimeout(() => d.remove(), 1300); }
function stamp(t, cls = '') { $('#fx').querySelectorAll('.stamp').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'stamp ' + cls; d.textContent = t; $('#fx').appendChild(d); setTimeout(() => d.remove(), 1500); return wait(620); }
const spot = (w, zone) => { const b = scene.shot.b, m = (b[0] + b[2]) / 2, q = (b[2] - b[0]) / 3; return scene.s.ground ? scene.man(w, zone) || scene.at(m + (w === 'A' ? -q : q), b[1] + (b[3] - b[1]) * 0.3) : scene.stood(w, zone) || scene.at(w === 'A' ? 840 : 1090, { head: 280, body: 365, legs: 480 }[zone] || 300); };
const STRIKE = ['punch', 'kick', 'knee', 'elbow'], WIDE = /hook|overhand/;
initFx2(frame, $('#fx'), scene);

// ---- one thing that happened: the picture, the bars, the number, the line ----------------------------------------------
async function show(e, L, i) {
  const V = v[e.w], next = L.slice(i + 1), tile = U.chain[U.chain.length - 1], mine = e.w === 'A', side = mine ? 'you' : 'him', line = words(e, 'A', NAMES);
  const mark = (r, c, d = 0) => { if (!tile) return; tile.hide = false; tile.r = r; tile.c = c; tile.d = (tile.d || 0) + d; };
  // his attack stays a hint until it lands or is stopped (Film Study shows the card)
  const p = s.pend, hidden = e.t === 'play' && !mine && s.phase === 'answer' && p && p.u === e.u && TEXT[e.id].type === 'Attack' && !p.told && !s.f.A.sees && !has(s.f.A, 'Film Study') && (s.f.A.attrs.iq || 4) < 10;
  if (hidden) say(`${HINT[p.hint] || 'He attacks'} (${e.cost} breath).`, 'him');
  else if (line) say(line, e.t === 'round' || e.t === 'bell' || e.t === 'over' ? 'rnd' : e.t === 'turn' ? (mine ? 'ty' : 'th') : side);
  // HITFX2: what it changed is shown from where it happened, as soon as the bars are drawn (a strike: when it lands)
  const was = { A: { ...v.A }, B: { ...v.B } }, fx = () => { if (s) link(e, s, was, spot); }; if (e.t !== 'hit' && !(e.t === 'stop' && STRIKE.includes(e.kind))) queueMicrotask(fx);
  switch (e.t) {
    case 'round': U.round = e.n; U.n = 0; U.first = e.first;
      // what the bell does, from what the bars showed: the rules are already ahead of the log here (his hand read 12 cards, S622)
      for (const w of ['A', 'B']) { const f = s.f[w], x = v[w]; Object.assign(x, { breath: Math.min(f.max, Math.max(x.breath, s.R.start) + ((f.attrs.cond || 4) >= 10 ? 2 : 0)), dead: has(s.f[w === 'A' ? 'B' : 'A'], 'Chopping Wood') ? x.dead : 0, wind: 0, lock: 0, rhythm: 0, hand: 0, dmg: 0, ctrl: 0, downs: 0, head: 0 }); }
      await scene.place({ range: 'mid', ground: null, clinch: null }); scene.sound('bellStart', 0.7); U.chain = []; draw(); await stamp('ROUND ' + e.n); break;
    case 'turn': scene.speed = U.speed; U.turn = e.w; V.hand = s.f[e.w].hand.length; U.n = e.n; v.A.head = v.B.head = 0; U.chain = []; draw(); await wait(mine ? 350 : 500); break;
    case 'play': V.breath = e.breath; V.hand--; U.chain.push({ id: e.id, name: N(e.id, e.where), at: e.where, w: e.w, hide: hidden, hint: hidden ? (p.hint === 'shot' ? 'TAKEDOWN' : (p.hint || '').toUpperCase()) : '' }); draw();
      if (TEXT[e.id].type !== 'Attack') { if (e.id === 'shoulder-feint' && e.where === 'feet') await scene.move(e.w, 'feint'); await wait(mine ? 260 : 800); }
      else if (['shot', 'pass', 'escape'].includes(e.kind)) await scene.attempt(e.w, e.kind);   // the move starts, and holds where it can still be stopped
      else if (STRIKE.includes(e.kind) && s.phase === 'answer' && p && p.u === e.u) await scene.windup(e.w, e.id); else await wait(hidden ? 200 : 260); break;
    case 'answer': V.breath -= e.cost; V.hand--; draw(); await wait(250); break;
    case 'cover': V.breath -= e.cost; draw(); await wait(120); break;
    case 'hit': {
      const o = mine ? 'B' : 'A', cut = next.findIndex(x => ['play', 'turn', 'bell'].includes(x.t)), near = cut < 0 ? next : next.slice(0, cut), ko = near.some(x => x.t === 'down' || (x.t === 'over' && ['ko', 'body', 'legs'].includes(x.how)));
      mark(e.dmg ? '-' + e.dmg : 'on the guard', e.dmg ? 'd' : 's', e.dmg); V.dmg += e.dmg; if (e.zone === 'head') v[o].head += e.dmg;
      await scene.strike(e.w, e.card, ko && !scene.s.ground ? 'ko' : e.less ? 'blocked' : 'landed', e.less ? (e.zone === 'body' ? 'blocklow' : 'blockhigh') : null);
      fx(); pop(e.dmg ? '-' + e.dmg : 'BLOCKED', spot(o, e.zone), e.dmg ? (e.crit ? 'big' : '') : 'grey');
      if (e.dmg) { v[o].flash = e.zone; setTimeout(() => { if (v) v[o].flash = null; }, 600); }
      scene.sound(e.dmg === 0 ? 'block' : e.crit || e.dmg >= 5 ? 'big' : e.zone === 'head' ? (e.dmg >= 3 ? 'power' : 'jab') : 'body', 0.8); if (e.crit) scene.sound('oooh', 0.5);
      draw(); if (!next.length || next[0].t !== 'hurt') await wait(300); break; }
    case 'hurt': V.hp = e.hp; if (e.why !== 'hit') { pop('-' + e.n, spot(e.w, e.zone)); scene.sound('body', 0.7); if (e.why === 'slam') mark('-' + e.n, 'd', e.n); } draw(); await wait(380); break;
    case 'stop': {
      const a = mine ? 'B' : 'A'; if (U.countered) { U.countered = false; draw(); break; } mark('stopped', 's');
      if (STRIKE.includes(e.kind)) { scene.sound('miss', 0.7); await scene.strike(a, e.card, WIDE.test(e.card || '') ? 'rolled' : 'slipped', WIDE.test(e.card || '') ? 'roll' : 'slip'); fx(); } else { scene.sound('block', 0.5); if (!next.some(x => x.t === 'ground' || x.t === 'pull')) scene.untry(); }
      draw(); await stamp(mine ? (e.clean && !e.dear ? 'STOPPED. YOUR TURN' : 'STOPPED') : e.clean && !e.dear ? 'HE STOPPED IT. HIS TURN' : 'HE STOPPED IT', side); break; }
    case 'breath': V.breath = Math.max(0, V.breath + e.n); if (tile && e.why === 'card' && tile.w === e.w) { tile.r = (tile.r ? tile.r + ' ' : '') + '+' + e.n + ' breath'; tile.c = tile.c || 'g'; } draw(); await wait(e.why === 'turn' ? 200 : 170); break;
    case 'deck': U.chain = U.chain.slice(); V2(); draw(); { const h = $('#handt'); if (h) h.classList.add('swap'); } await stamp(e.at === 'mat' ? 'GROUND DECK' : 'STANDING DECK', 'deck'); break;
    case 'setupoff': if (!mine) { draw(); await stamp('YOU BROKE HIS PLAN', 'you'); } break;
    case 'setup': draw(); break;
    case 'load': if (!mine) { draw(); await stamp('HE LOADS A BIG ONE', 'him'); } else draw(); break;
    case 'knock': V.hand = s.f[e.w].hand.length; draw(); await stamp(e.why === 'hit' ? (s.R.warn ? `HIS ${N(e.id).toUpperCase()} IS GONE` : mine ? 'YOUR LOADED CARD IS GONE' : 'HIS LOADED CARD IS GONE') : mine ? 'YOU DROP A CARD' : 'HE DROPS A CARD', mine ? 'him' : 'you'); break;
    case 'dealdef': if (e.held) break; V.hand = s.f[e.w].hand.length; draw(); await wait(mine ? 380 : 0); break;   // his defence hand for this turn
    case 'counter': V.breath -= 2; draw();
      if (e.ok) { const a = mine ? 'B' : 'A'; mark('countered', 's'); await scene.strike(a, e.card, WIDE.test(e.card || '') ? 'rolled' : 'slipped', WIDE.test(e.card || '') ? 'roll' : 'slip'); await scene.strike(e.w, 'cross', 'landed'); U.countered = true; await stamp(mine ? 'COUNTER' : 'HE COUNTERS', side); } else { await stamp('TOO LATE', side); } break;
    case 'draw': V.hand = s.f[e.w].hand.length; draw(); await wait(120); break;
    case 'mark': V[e.k] = e.at; draw(); await wait(350); break;
    case 'lock': V.lock = e.at; if (e.n > 0) v[mine ? 'B' : 'A'].ctrl += e.n; draw(); { const row = document.querySelector(e.w === 'B' ? '.lk.lkme' : '.lk.lkhim'); if (row) row.classList.add(e.n > 0 ? 'bump' : 'slip'); }
      await wait(e.n > 0 ? 450 : 200); break;   // the chain round the men says it (fx2.mjs)
    case 'shell': draw(); await wait(450); break;
    case 'cut': V.cut = e.n; draw(); await wait(200); break;
    case 'ground': {
      const fall = { shot: 'TAKEDOWN', trip: 'TAKEDOWN', slam: 'SLAM', sprawl: 'SPRAWL', sweep: 'SWEEP', pull: 'PULLS GUARD', matreturn: 'BACK DOWN' }[e.why];
      if (fall) { if (tile && !tile.r && e.w === U.turn) mark('takedown', 'g'); scene.sound('fall', 0.6); stamp(fall, side); } else if (tile && !tile.r) mark({ side: 'side control', mount: 'mount', back: 'the back', guard: 'guard' }[e.place], 'g');
      await scene.place({ ground: { top: e.w, place: e.place }, clinch: null, range: 'close' }); draw(); break; }
    case 'stand': if (tile && tile.name === 'Get up') mark('up', 'g'); await scene.place({ ground: null, clinch: null, range: e.range }); draw(); break;
    case 'step': if (e.w && e.d !== 'knocked') { scene.s = { ...scene.s, range: e.range }; if (e.auto !== undefined) V.breath -= e.auto; else if (e.d !== 'lean') V.breath = s.f[e.w].breath; await scene.move(e.w, e.d === 'in' ? 'step_in' : 'back_off'); } await scene.place({ range: e.range }); draw(); await wait(120); break;
    case 'push': await scene.place({ range: e.range }); draw(); await wait(250); break;
    case 'clinch': await scene.move(e.w, 'clinch'); await scene.place({ clinch: e.w, range: 'close' }); if (tile && !tile.r) mark('clinch', 'g'); draw(); await wait(350); break;
    case 'free': await scene.place({ clinch: null, range: 'mid' }); draw(); break;
    case 'down': v[mine ? 'B' : 'A'].downs++; scene.sound('fall', 0.9); scene.sound('oooh', 0.8); await stamp('KNOCKDOWN', 'big'); await scene.finished(); break;
    case 'return': case 'fetch': V.hand++; draw(); await wait(300); break;
    case 'try': V.breath -= 0; U.chain.push({ id: null, name: 'Get up', w: e.w, r: '' }); draw(); await scene.attempt(e.w, 'escape'); break;
    case 'bell': if (v.A.lock || v.B.lock) say('The bell breaks the hold: the Lock is gone.', 'rnd'); scene.sound('bellEnd', 0.7); draw(); await stamp('THE BELL'); await wait(700); break;
    case 'over': snap(); draw(); scene.sound(mine ? 'cheer' : 'bellEnd', 0.9); await scene.finished(); stamp(WORD[s.over.how], 'big end'); await wait(1900); break;   // the big word over the man on the canvas, then the screen
    case 'end': if (scene.s.ground ? scene.s.ground.top === e.w : scene.s.clinch === e.w) V.ctrl++; if (!mine && e.why !== 'stopped') await wait(450); break;
    case 'take': break;
    default: draw(); await wait(line ? 280 : 0);
  }
}
const V2 = () => { for (const w of ['A', 'B']) v[w].hand = s.f[w].hand.length; };
async function pump() {
  const g = gen, auto = Q.has('auto'); U.live = false;
  for (;;) {
    const L = s.log.slice(at); at = s.log.length;
    for (let i = 0; i < L.length; i++) { await show(L[i], L, i); if (g !== gen) return; }
    snap();
    if (s.over) { draw(); finish(); window.f2done = true; return; }
    const w = actor(s);
    if (w === 'B' || auto) { await wait(w === 'B' && s.phase === 'main' ? 260 : 60); if (g !== gen) return; act(s, w === 'B' ? keepsWord(s, 'B', mind(s, rng)) : bots.think(s, rng, { n: 16 })); continue; }
    if (s.phase === 'answer' && options(s).length === 1) { say(s.pend.kind === 'feint' ? `Reacting needs ${s.pend.pay} breath, you have ${s.f.A.breath}.` : s.pend.kind === 'hold' ? `Pulling free needs ${coverCost(s)} breath, you have ${s.f.A.breath}.` : `No defence card for it, and ${s.f.A.breath ? `only ${s.f.A.breath} breath` : 'no breath'} to cover up with.`, 'you'); draw(); if (U.speed < 8) scene.speed = U.speed * 2; await wait(350);   // nothing for him to choose: the rest of this turn goes twice as fast (S623: 12 s of watching at 0 breath)
      if (g !== gen) return; act(s, { k: 'take' }); continue; }
    break;
  }
  scene.speed = U.speed; U.live = true; $('#fx').querySelectorAll('.stamp').forEach(x => x.remove()); draw();
}
function choose(o) { if (!U.live) return; U.live = false; point(null); act(s, o); pump(); }

// ---- clicks and hover --------------------------------------------------------------------------------------------------
// words open on the edge of the side he points at (his hand takes the right edge when it is on show), never over the men
const tip = (html, right = false) => { const t = $('#tip'); t.hidden = !html; frame.classList.toggle('reading', !!html && !(right && !$('#his'))); if (!html) return; t.innerHTML = html; t.style.left = right && !$('#his') ? '1480px' : '20px'; t.style.top = right && !$('#his') ? '250px' : '206px'; };
// what he points at (a card of his, one of the answer buttons) and what it would do: the stripes on the bars
let held = null;
function point(c) {
  if (held && held !== c) { held.classList.remove('up'); for (const h of document.querySelectorAll('#hand .fed')) { h.classList.remove('fed'); h.querySelector('.help').textContent = ''; } }
  if (!c) tip(null); held = c; if (c && c.matches('.card')) c.classList.add('up');
}
const aim = a => { if (JSON.stringify(a) === JSON.stringify(U.aim)) return; U.aim = a; draw(); };
function aimCard(card) {
  if (!U.live || s.phase !== 'main' || blocked(s, 'A', card)) return null;
  const { c, log: L } = playOut(s, 'A', card.u), hit = L.filter(e => e.t === 'hit' && e.w === 'A'), sum = (l, k) => l.reduce((n, e) => n + e[k], 0);
  return { risk: risky(s, card, { sure: L.some(e => e.t === 'sure') }), me: { breath: c.turn === 'A' ? c.f.A.breath : s.f.A.breath - price(s, 'A', card) }, him: { dmg: sum(hit, 'dmg') + sum(L.filter(e => e.t === 'hurt' && e.w === 'B' && e.why === 'slam'), 'n'), head: sum(hit.filter(e => e.zone === 'head'), 'dmg'), ...Object.fromEntries(['wind', 'dead'].map(k => [k, sum(L.filter(e => e.t === 'mark' && e.w === 'B' && e.k === k), 'n')])) }, lock: Math.max(0, sum(L.filter(e => e.t === 'lock' && e.w === 'B' && e.n > 0), 'n')) };
}
// the same in words, numbers first
function aimSays(a) {
  if (!a) return ''; const b = v.B, t = [];
  if (a.him.dmg) t.push(`If it lands: ${a.him.dmg} damage, he drops to ${Math.max(0, b.hp - a.him.dmg)}`); if (a.him.head && !s.ground) t.push(b.head + a.him.head >= s.R.kd ? `Head ${b.head + a.him.head} of ${s.R.kd}: HE GOES DOWN` : `Head ${b.head} to ${b.head + a.him.head} of ${s.R.kd}`);
  if (a.lock) t.push(`Lock ${b.lock} to ${Math.min(s.R.lock, b.lock + a.lock)} of ${s.R.lock}`); t.push(`Leaves you ${a.me.breath} breath${!a.me.breath && s.n < s.R.turns * 2 ? ': no defence' : ''}`);
  if (a.risk) t.push(`A big swing: he can counter it, ${s.R.counter2}%, ${s.R.stopCard ? 'and it is stopped' : 'and your turn ends'}`);
  return `<p class="do">${t.join('. ')}.</p>`;
}
// a finger has no pointer to hover with: the first touch stands the card up, the second plays it
let touch = false, wasUp = false;
$('#hud').addEventListener('pointerdown', ev => { touch = ev.pointerType === 'touch'; const c = ev.target.closest('#hand .card'); wasUp = !!c && c === held; });
$('#hud').addEventListener('click', ev => {
  const sys = ev.target.closest('[data-sys]');
  if (sys) { const k = sys.dataset.sys; if (k === 'speed') { setSpeed({ 1: 1.5, 1.5: 2, 2: 1 }[U.speed] || 1); sys.textContent = `Speed ${U.speed}x`; } else if (k === 'rules') rulesPanel($('#screen')); else if (k === 'piles') { if (s) pilesPanel($('#screen'), s); } else if (k === 'log') { U.open = !U.open; draw(); } else menu(); return; }
  if (!U.live) return;
  const ld = ev.target.closest('[data-load]'); if (ld) { choose({ k: 'load', u: +ld.dataset.load }); return; }
  const b = ev.target.closest('[data-o]'), c = ev.target.closest('.card');
  if (b) { if (!b.disabled) choose({ k: b.dataset.o }); return; }
  if (!c || (touch && !wasUp)) return; const u = +c.dataset.u; if (c.dataset.pick) { choose({ k: 'pick', u }); return; }
  const o = options(s).find(x => x.u === u); if (o) choose(o); else { c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); }
});
// every label printed on the card he points at, with what it means: read off the card itself, so the two cannot disagree
function labels(c, T, up, card) {
  const out = [...(up ? [['+ stronger', T.up]] : []), [TY(T.type), LABEL[T.type]]], r = c.querySelector('.ty i'), D = [...c.querySelectorAll('.dm small')], n = c.querySelector('.co');
  if (r) out.push([r.textContent, RANGE(r.textContent)]);
  for (const d of D) { const k = d.textContent, m = k.match(/^(\d+)% crit (\d+)$/); if (m) out.push([`${m[1]}% crit`, `Then it does ${m[2]}.`]); else if (LABEL[k]) out.push([k, LABEL[k]]); }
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
  return `<h4>${N(card.id, at)}${card.up ? '+' : ''} <small>${cost(s, 'B', card)} breath for him now</small></h4><p class="do">${threatSays(s, card)}</p><p class="who">Below, "you" means ${esc(s.f.B.name)}.</p>${rows.length ? '' : '<p>Nothing where he is now.</p>'}${rows.map(k => `<p><b>${POS[k]}${k === at ? ', where he is now' : ''}${N(card.id, k) !== N(card.id, at) ? ': ' + N(card.id, k) : ''}</b>${esc(says(T, k))}</p>`).join('')}
  ${card.up ? `<p class="lab"><b>+ stronger</b>${esc(T.up)}</p>` : ''}<p class="lab"><b>${TY(T.type)}</b>${esc(LABEL_HIS[T.type])}</p>${T.where !== '-' && T.where !== 'any' && T.type !== 'Answer' ? `<p class="lab"><b>${esc(T.where)}</b>${esc(RANGE(T.where).replace('Step in or back to change it.', ''))}</p>` : ''}`;
}
$('#hud').addEventListener('mouseover', ev => {
  if (!s) return; const c = ev.target.closest('#hand .card'), t = ev.target.closest('[data-tip]'), hu = ev.target.closest('[data-hu]'), b = ev.target.closest('#opts button, #acts button');
  if (c && c === held) return; point(c);
  if (hu) { const card = s.f.B.hand.find(h => h.u === +hu.dataset.hu); if (card) tip(hisTip(card)); return; }
  if (b && !b.disabled && b.dataset.cost) aim({ me: { breath: s.f.A.breath - b.dataset.cost } }); else if (!c) aim(null);
  if (t) { tip(`<p>${esc(t.dataset.tip)}</p>`, t.getBoundingClientRect().left > frame.getBoundingClientRect().left + frame.getBoundingClientRect().width / 2); return; }
  const card = c && ['hand', 'disc', 'pile'].map(k => s.f.A[k].find(h => h.u === +c.dataset.u)).find(Boolean); if (!card) return;
  const T = TEXT[card.id], main = s.phase === 'main' && s.turn === 'A', note = c.querySelector('.whyno'), why = main && T.type !== 'Answer' ? blocked(s, 'A', card) : note && note.textContent, a = aimCard(card); aim(a);   // when he attacks: what this card does against it
  if (U.live && main) for (const [k, l] of Object.entries(helps(s, 'A', card))) { const n = document.querySelector(`#hand .card[data-u="${k}"]`); if (n) { n.classList.add('fed'); n.querySelector('.help').textContent = l.join(', '); } }
  const at = where(s, 'A'), here = says(T, at); tip(`<h4>${N(card.id, at)}${card.up ? '+' : ''}${N(card.id, at) !== T.name ? ` <small>${T.name}</small>` : ''}</h4>${aimSays(a)}${why ? `<p class="why">${esc(why)}</p>` : ''}${here !== '-' ? `<p><b>Here</b>${esc(here)}</p>` : ''}${[['feet', 'On the feet'], ['top', 'On top'], ['under', 'Underneath']].filter(([k]) => k !== at && says(T, k) !== '-' && says(T, k) !== here).map(([k, n]) => `<p><b>${n}${N(card.id, k) !== N(card.id, at) ? ': ' + N(card.id, k) : ''}</b>${esc(says(T, k))}</p>`).join('')}${labels(c, T, card.up, card)}<p class="goes"><b>Goes with</b>${esc(T.goes)}</p>`);
});
$('#hud').addEventListener('mouseleave', () => { point(null); aim(null); });
addEventListener('keydown', e => {
  if (!U.live || !s) return;
  if (/^[1-9]$/.test(e.key)) { const c = s.f.A.hand[+e.key - 1], o = c && options(s).find(x => x.u === c.u); if (o) choose(o); } else if (e.key === ' ' && s.phase === 'main') { e.preventDefault(); choose({ k: 'end' }); }
});

// ---- start -------------------------------------------------------------------------------------------------------------
// a seed in the address is for the tools: every bout of a run still gets its own shuffle (S621, player P1: the same opening hand in bout 3 and bout 4)
const newSeed = run => { const q = +(Q.get('seed') || 0); return q ? q + (run ? 7919 * (run.bout + 4 * (run.lost || 0)) : 0) : Date.now() % 1e9; };
function start(cfg) {
  if (cfg.runNew) return runOn(newRun(cfg.runNew, newSeed(), true)); if (cfg.runOn) return runOn(cfg.runOn);
  last = cfg; gen++; const seed = newSeed(cfg.run), x = cfg.run ? foe(cfg.run) : null; $('#screen').innerHTML = '';
  if (cfg.mma) { TEXT['ground-and-pound'].ground = 'Punches to the head. Every place up (side control, mount, back) does 1 more.'; TEXT.choke.ground = 'From the back: Lock +4. From anywhere else: Lock +2, or +3 once his Lock is 3.'; TEXT.slip.feet = 'Stops a head punch. If it works your first punch next turn is free.'; TEXT.slip.ground = 'Stops a punch or an elbow. If it works your first punch next turn is free.'; TEXT['level-change'].feet = 'Your next takedown costs 1 less, or your next punch hits 2 harder. Draw a card.'; TEXT['cage-pressure'].feet = 'Walk him to the fence and draw a card. He draws 1 card fewer, stepping out costs him 1 more, and your takedowns cost 1 less there.'; NAMES.B = MEN[rival(cfg.mma)].name; mind = bots[cfg.mind || 'contender']; s = newFight({ A: mma(cfg.mma, 'You'), B: mma(rival(cfg.mma), NAMES.B, true), seed, rules: RULES5, first: 'A' }); } else {
  NAMES.B = x ? x.name : 'Blake'; mind = bots[x ? x.mind : cfg.mind || 'champion'];   // how well he plays: a run's man, or the level picked for one bout
  s = newFight({ A: x ? man(cfg.run) : fighter(cfg.me, cfg.build, 'You'), B: x ? fighter(x.art, x.build, x.name) : fighter(cfg.him, BUILDS[cfg.him], NAMES.B), seed, rules: RULES }); } rng = makeRng(seed ^ 0x55aa);
  at = 0; U.lines = []; U.chain = []; U.n = 0; U.round = 1; U.aim = null; U.open = false; v = { A: { ...snapMan(s.f.A, s), breath: 0 }, B: { ...snapMan(s.f.B, s), breath: 0 } }; scene.down = null; scene.sync({ range: 'mid', ground: null, clinch: null });
  scene.warm(['jab', 'cross', 'lead-hook', 'body-hook', 'overhand'], ['jab', 'cross', 'lead-hook', 'body-hook']);
  window.f2 = { s, U, scene, choose, draw, get v() { return v; } }; window.f2done = false; pump();
}
const clear = () => { gen++; U.live = false; squeeze(0, 6); s = null; $('#hud').innerHTML = ''; tip(null); };
function menu() { clear(); if (!Q.has('old')) { scene.sync({ range: 'mid', ground: null, clinch: null }); return pickScreen($('#screen'), start); } buildScreen($('#screen'), start, loadRun()); }
// the bout is over: one bout offers it again; in a run a win pays out and a loss is fought again
function finish() {
  const run = last.run, host = $('#screen'); tip(null);
  if (!run) return endScreen(host, s, [['Fight again', () => start(last), 1], [last.mma ? 'Change fighter' : 'Change my fighter', menu]]);
  const won = s.over.w === 'A'; run.fresh = null; result(run, won); saveRun(run);
  return endScreen(host, s, won ? [[run.done ? 'The run is won' : 'Your reward', () => runOn(run), 1]] : [['Fight him again', () => start({ run }), 1], ['Give up the run', () => { saveRun(null); menu(); }]]);
}
function runOn(run) {
  clear(); saveRun(run); const host = $('#screen');
  if (run.owe) rewardScreen(host, run, runOn);
  else roadScreen(host, run, r => start({ run: r }), me => { saveRun(null); if (me) runOn(newRun(me, newSeed(), true)); else menu(); });
}
Promise.all([scene.ready, holoReady]).then(() => { const me = Q.get('me') || 'box'; if (Q.has('go') && MEN[me]) start({ mma: me, mind: Q.get('mind') || 'contender' }); else if (Q.has('run')) start({ runNew: Q.get('run') || 'box' }); else if (Q.has('go')) start({ me, him: Q.get('him') || (me === 'box' ? 'wres' : 'box'), build: Q.has('rare') ? { ...BUILDS[me], deck: [...fighter(me).deck, 'read-him', 'read-him', 'patience', 'patience', 'kick-off-the-jab', 'switch-the-attack'] } : BUILDS[me], mind: Q.get('mind') || 'champion' }); else menu(); window.f2ready = true; });

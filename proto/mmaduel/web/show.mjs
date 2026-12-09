// MMAART2 (S607): the bout as a broadcast - the tale of the tape before round 1, the ROUND n slam and the bell, the round
// card between rounds (the three judges' scores flipping in, the damage each man took this round on our holo), and the finish
// of each method (a slow push, the loser greyed, the method slammed in, the winner's painting, the fight's numbers counting up).
// All from the engine's log and snapshots: nothing here decides anything. The round card and the finish sit over the board,
// below the ring, so nothing covers the men. Click or Space cuts a sequence short. Godot: one CanvasLayer scene per sequence
// (TapeCard, RoundCard, FinishCard) driven by an AnimationPlayer with the same timings (ms below, at speed 1).
import { STYLE } from './words.mjs';
import { FINISH } from './showdata.mjs';
import { holo } from './holo.mjs';
import { roundEdge } from '../engine/v13/judge13.mjs';
import { PROFILES } from '../engine/v11/judges.mjs';
import { RULESETS, rulesTag } from './loader.mjs';
import { play as sfx } from './sound.mjs';
import { push, release, shake } from './hitfx.mjs';
import { flashCrowd } from './arena.mjs';

let F = null, box = null, cut = false, stage = null;
export function initShow(frame, st) {
  F = frame; stage = st;
  box = document.createElement('div'); box.id = 'show'; box.className = 'hidden';
  box.addEventListener('click', (e) => { e.stopPropagation(); cut = true; });
  frame.appendChild(box);
}
const spd = (U) => Math.max(1, U.speed || 1);
// a wait that ends early on a click on the show or Space (U.skip)
const sw = (U, ms) => new Promise((r) => { const t0 = performance.now(), f = () => (cut || U.skip || performance.now() - t0 >= ms / spd(U) ? r() : setTimeout(f, 30)); f(); });
const open = (cls, html) => { cut = false; box.className = cls; box.innerHTML = html; void box.offsetWidth; box.classList.add('in'); };
async function close(U, ms = 320) { box.classList.add('out'); await new Promise((r) => setTimeout(r, ms / spd(U))); box.className = 'hidden'; box.innerHTML = ''; }
const SIDE = (U, p) => (p === U.human ? 'you' : 'him');
// a number that counts up from 0 (the bars race the same way, by CSS)
function countUp(root, ms) {
  for (const e of root.querySelectorAll('[data-to]')) {
    const to = +e.dataset.to, t0 = performance.now();
    const f = () => { const k = Math.min(1, (performance.now() - t0) / ms); e.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1 && e.isConnected) requestAnimationFrame(f); };
    f();
  }
}

// ---- 1. the tale of the tape (4.3 s), then ROUND 1 and the bell
const TAPE = [['power', 'POWER'], ['speed', 'SPEED'], ['accuracy', 'ACCURACY'], ['defense', 'DEFENSE'], ['cardio', 'CARDIO'], ['wrestling', 'WRESTLING'], ['grappling', 'GRAPPLING'], ['composure', 'COMPOSURE']];
export async function opening(U) {
  const st = U.duel.st, H = U.human, P = [H, 1 - H];
  const side = (p) => { const s = STYLE[U.ids[p]] || {}, b = p !== H && U.bio && U.bio.nickname ? U.bio : null;   // S610: the Gauntlet opponent's nickname / country / intro
    return '<div class="tp ' + SIDE(U, p) + '"><div class="tpaint" style="background-image:url(img/' + (s.paint || 'boxing') + '.webp)"></div>'
    + '<div class="tcorner">' + (p === H ? 'BLUE CORNER · YOU' : 'RED CORNER' + (b ? ' · ' + b.country.toUpperCase() : '')) + '</div><div class="tname">' + U.names[p].toUpperCase() + '</div><div class="tstyle">' + (b ? '"' + b.nickname.toUpperCase() + '" · ' : '') + (s.short || '') + '</div><div class="tline">' + (b ? '“' + b.intro + '”' : (s.line || '')) + '</div></div>'; };
  const rows = TAPE.map(([k, l], i) => { const a = st.f[P[0]].s[k], b = st.f[P[1]].s[k];
    return '<div class="trow" style="--i:' + i + '"><b class="v you' + (a > b ? ' up' : '') + '" data-to="' + a + '">0</b><i class="bar you"><u style="--w:' + (a / 5 * 100) + '%"></u></i><span>' + l + '</span><i class="bar him"><u style="--w:' + (b / 5 * 100) + '%"></u></i><b class="v him' + (b > a ? ' up' : '') + '" data-to="' + b + '">0</b></div>'; }).join('');
  const rv = RULESETS.find((r) => r.v === U.C.rulesKey) || {}, R = st.rules;
  open('tape', side(P[0]) + '<div class="tmid"><div class="thead">TALE OF THE TAPE</div><div class="trows">' + rows + '</div><div class="trules">' + ((rv.name || 'RULES') + ' ' + (rv.v ? rulesTag(rv) : String(U.C.rulesKey || '').replace('v1', '1.'))).toUpperCase() + ' · ' + R.rounds + ' ROUNDS · ' + R.slots + ' PLACES A TURN · ' + R.ap + ' POINTS</div></div>' + side(P[1]));
  setTimeout(() => { box.classList.add('race'); countUp(box, 900 / spd(U)); }, 650 / spd(U));
  await sw(U, 3400);
  await close(U, 280);
  await roundSlam(U, 1);
}
// ---- the ROUND n slam (1.1 s) with the bell, above the men's heads
export async function roundSlam(U, n) {
  sfx('bellStart', 0.8);
  const L = F.querySelector('#fxlayer'), e = document.createElement('div');
  e.className = 'rslam'; e.style.animationDuration = 1150 / spd(U) + 'ms';
  e.innerHTML = '<img src="img/fx/bell.svg" alt=""><span>ROUND ' + n + '</span>';
  L.appendChild(e);
  await sw(U, 900);
  setTimeout(() => e.remove(), 300 / spd(U));
}

// ---- 2. the round card (3.6 s): the round's three judges' scores flip in one by one, and each man's damage taken this round
function judgeRound(R, r) {
  return Object.entries(PROFILES).map(([name, w]) => {
    const e = roundEdge(R, r, w);
    if (e.win < 0) return { name, pts: [10, 10] };
    const big = r[e.win].kd >= 1 || e.gap >= R.tenEightMargin, pts = [0, 0];
    pts[e.win] = 10; pts[1 - e.win] = big ? 8 : 9;
    return { name, pts };
  });
}
const lit = (d) => ({ head: d.HEAD >= 4 ? 'red' : d.HEAD >= 1 ? 'amber' : null, body: d.BODY >= 4 ? 'red' : d.BODY >= 1 ? 'amber' : null, legs: d.LEGS >= 4 ? 'red' : d.LEGS >= 1 ? 'amber' : null });
export async function roundCard(U, s, n) {
  const R = U.R || U.duel.st.rules, r = s.score[n - 1], H = U.human;
  if (!r) return;
  const hurt = (p) => { const d = r[1 - p].dmg;   // what the other man did to p
    return '<div class="rhurt ' + SIDE(U, p) + '"><div class="rhname">' + U.names[p].toUpperCase() + '</div>' + holo({ h: 150, lit: lit(d), cls: 'rholo' })
      + '<div class="rz">' + ['HEAD', 'BODY', 'LEGS'].map((z) => '<span class="' + (d[z] ? 'on' : '') + '">' + z + ' <b>' + (d[z] ? '-' + d[z] : '0') + '</b></span>').join('') + '</div></div>'; };
  const J = judgeRound(R, r);
  const cards = J.map((j, i) => { const y = j.pts[H], h = j.pts[1 - H];
    return '<div class="jcard" style="--i:' + i + '"><div class="jback"></div><div class="jface"><div class="jn">' + j.name.toLowerCase() + ' judge</div><div class="js"><b class="' + (y > h ? 'you' : '') + '">' + y + '</b>-<b class="' + (h > y ? 'him' : '') + '">' + h + '</b></div></div></div>'; }).join('');
  const yw = J.filter((j) => j.pts[H] > j.pts[1 - H]).length, hw = J.filter((j) => j.pts[1 - H] > j.pts[H]).length;
  const verdict = yw >= 2 ? 'YOUR ROUND' : hw >= 2 ? 'HIS ROUND' : 'EVEN ROUND';
  open('rcard', hurt(H) + '<div class="rmid"><div class="rtitle">END OF ROUND ' + n + '</div><div class="jrow">' + cards + '</div><div class="rverdict ' + (yw >= 2 ? 'you' : hw >= 2 ? 'him' : '') + '">' + verdict + '</div></div>' + hurt(1 - H));
  for (let i = 0; i < 3; i++) setTimeout(() => { const c = box.querySelectorAll('.jcard')[i]; if (c) c.classList.add('flip'); }, (600 + i * 420) / spd(U));
  setTimeout(() => box.classList.add('verdict'), 1950 / spd(U));
  await sw(U, 3600);
  await close(U);
}

// ---- 3. the finish (4.6 s, a decision 5.4 s): a slow push, the loser greyed, the method slammed in, the winner's painting, the numbers
function totals(U, st) {
  const tot = (p, f) => st.score.reduce((a, r) => a + f(r[p]), 0), landed = [0, 0];
  for (const e of U.duel.log) if (e.t === 'DMG' && e.d > 0) landed[e.p]++;
  return [['STRIKES LANDED', landed], ['DAMAGE DONE', [0, 1].map((p) => tot(p, (x) => x.dmg.HEAD + x.dmg.BODY + x.dmg.LEGS))], ['KNOCKDOWNS', [0, 1].map((p) => tot(p, (x) => x.kd))], ['TAKEDOWNS', [0, 1].map((p) => tot(p, (x) => x.td))]];
}
export async function finish(U, st) {
  const o = st.over, H = U.human, fin = FINISH[o.method] || FINISH.DECISION, win = o.winner, lose = win < 0 ? -1 : 1 - win;
  const mid = stage && stage.contact ? [stage.contact(0, 'BODY'), stage.contact(1, 'BODY')] : null;
  const pt = mid && mid[0] && mid[1] ? { x: (mid[0].x + mid[1].x) / 2, y: (mid[0].y + mid[1].y) / 2 } : { x: 960, y: 420 };
  push(pt, 1.09, 2600 / spd(U), 0);
  const L = F.querySelector('#fxlayer'), grey = document.createElement('div');
  if (lose >= 0) {   // the loser greyed: his own box when he stands (the men can overlap at close range), else his half of the ring
    const b = stage && stage.manBox ? stage.manBox(lose) : null, c = stage && stage.contact ? [stage.contact(lose, 'BODY'), stage.contact(win, 'BODY')] : null;
    if (b) { grey.className = 'loser box'; grey.style.left = (b.x0 - 40) + 'px'; grey.style.width = (b.x1 - b.x0 + 80) + 'px'; }
    else if (!st.ground) {   // on the mat the men overlap: no grey there
      const left = c && c[0] && c[1] ? c[0].x < c[1].x : lose === H, cut = c && c[0] && c[1] ? (c[0].x + c[1].x) / 2 : 960;
      grey.className = 'loser ' + (left ? 'l' : 'r'); grey.style.width = (left ? cut + 60 : 1920 - cut + 60) + 'px';
    }
    if (grey.className) L.appendChild(grey);
  }
  if (fin.look !== 'dec') { flashCrowd(14, 1400); if (fin.look === 'ko') shake(12); }
  const wp = win >= 0 ? win : H, ws = STYLE[U.ids[wp]] || {};
  const who = win < 0 ? 'NO WINNER' : win === H ? 'YOU WIN' : 'HE WINS';
  const how = o.method === 'SUBMISSION' && st.sub ? (st.sub.type === 'ARM' ? 'arm lock' : 'choke') : fin.sub;
  const when = fin.look === 'dec' ? st.rules.rounds + ' ROUNDS' : 'ROUND ' + o.round;
  const nums = totals(U, st).map(([l, v]) => '<div class="fn"><b class="you" data-to="' + v[H] + '">0</b><span>' + l + '</span><b class="him" data-to="' + v[1 - H] + '">0</b></div>').join('');
  let judges = '', kind = '';
  if (fin.look === 'dec' && o.cards) {
    const votes = Object.values(o.cards).map((t) => (t[H] > t[1 - H] ? H : t[1 - H] > t[H] ? 1 - H : -1)), agree = votes.filter((v) => v === win).length;
    judges = '<div class="jrow fin">' + Object.entries(o.cards).map(([n, t], i) => '<div class="jcard" style="--i:' + i + '"><div class="jback"></div><div class="jface"><div class="jn">' + n.toLowerCase() + ' judge</div><div class="js"><b class="' + (t[H] > t[1 - H] ? 'you' : '') + '">' + t[H] + '</b>-<b class="' + (t[1 - H] > t[H] ? 'him' : '') + '">' + t[1 - H] + '</b></div></div></div>').join('') + '</div>';
    kind = win < 0 ? 'DRAW' : agree === 3 ? 'UNANIMOUS DECISION' : agree === 2 && votes.includes(-1) ? 'MAJORITY DECISION' : 'SPLIT DECISION';
  }
  const title = fin.look === 'dec' ? kind || fin.title : fin.title;
  open('fin ' + fin.look + ' w-' + (win < 0 ? 'even' : SIDE(U, win)),
    '<div class="fpaint ' + (win < 0 ? 'even' : SIDE(U, win)) + '" style="background-image:url(img/' + (ws.paint || 'boxing') + '.webp)"></div>'
    + '<div class="fmid"><div class="ficon"><img src="img/fx/' + fin.icon + '.svg" alt=""></div><div class="ftitle">' + title + '</div><div class="fsub">' + how + ' · ' + when + '</div>' + judges
    + '<div class="fwho">' + who + (win >= 0 ? ' · ' + U.names[win].toUpperCase() : '') + '</div></div>'
    + '<div class="fnums">' + nums + '</div>');
  if (fin.look === 'ko') { const f = document.createElement('div'); f.className = 'iframe1'; f.style.cssText = 'top:150px;height:490px;opacity:.7'; L.appendChild(f); setTimeout(() => { f.style.opacity = 0; }, 70); setTimeout(() => f.remove(), 400); }
  const jd = fin.look === 'dec' ? 1300 : 0;
  for (let i = 0; i < 3 && jd; i++) setTimeout(() => { const c = box.querySelectorAll('.jcard')[i]; if (c) c.classList.add('flip'); }, (500 + i * 380) / spd(U));
  setTimeout(() => { box.classList.add('slam'); if (fin.look !== 'dec') sfx('oooh', 0.6); }, (300 + jd) / spd(U));
  setTimeout(() => { box.classList.add('count'); countUp(box, 1100 / spd(U)); }, (1100 + jd) / spd(U));
  await sw(U, 4600 + jd);
  release(); grey.remove();
  await close(U);
}

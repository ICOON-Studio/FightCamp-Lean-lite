// What is drawn around the men: each man's corner (plate, our holo), the round, the log, his hand, this turn's cards, the buttons, the
// question and its answers, your hand. F2LAYOUT1 (S622): the fight is the screen, everything here hangs on an edge (layout.css).
import { TEXT, PERKS } from '../engine/cards_text.mjs';
import { penned, holdPct, clone, act, def, actor, options, cost, price, stepFirst, canCounter, bigSwing, isStrike as strikes, kindOf, blocked, stepCost, getupCost, letupCost, coverCost, coverSays, wrestled, isStrike, stopPct, answerWhy, top, handMax, has, where as spot } from '../engine/fight.mjs';
import { peek, trap, threat } from '../engine/peek.mjs';
import { loadHint, loadCard, canLoad, charged, kdAt } from '../engine/deckgame.mjs';
import { endSays } from '../engine/why.mjs';
import { STOP } from '../engine/terms5.mjs';
import { planOf, KIND, PERKSAY, PERKHIS } from '../engine/plan.mjs';
import { betterBy } from '../engine/twodecks.mjs';
import { statuses } from '../engine/status.mjs';
import { HINT, N, TY } from '../engine/words.mjs';
import { holo } from '../../web/holo.mjs';
import { ASSET } from '../../web/clips.mjs';
import { artOf } from './scene.mjs';

export const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const styleOf = f => KIND[f.kind] || ARTN[f.art];
export const ARTN = { box: 'Boxing', kick: 'Kickboxing', wres: 'Wrestling', bjj: 'BJJ', any: 'Any style' };
// steps of a bar: n full; the thing he points at would take or add some of them (aim: from - to)
const pips = (n, max, to = n) => Array.from({ length: max }, (_, i) => `<i class="${i < Math.min(n, to) ? 'on' : i < n ? 'use' : i < to ? 'add' : ''}"></i>`).join('');
// what the bars show: follows the log while it plays, then is set to the real state. head = what his head took this turn (9 drops a man)
// he may answer a strike on the feet with a counter: it is said before you swing (S626, played by hand: two counters out of nowhere)
export const counterReady = s => !!s.R.counter2 && s.turn === 'A' && !s.ground && s.f.B.breath >= 2 && s.f.B.countered !== s.round * 100 + s.n;
// this card of yours is a big swing he could counter now
export const risky = (s, c, p) => counterReady(s) && TEXT[c.id].type === 'Attack' && bigSwing(s, c.id) && strikes({ kind: kindOf(s, 'A', c) }) && !(p && p.sure);
export const snapMan = (f, s) => ({ hp: f.hp, breath: f.breath, dead: f.dead, wind: f.wind, lock: f.lock, rhythm: f.rhythm, cut: f.cut, hand: f.hand.length, dmg: f.dmg, ctrl: f.ctrl, downs: f.downs, head: 0, st: s ? statuses(s, f === s.f.A ? 'A' : 'B', f === s.f.A) : [] });

const POWERS = [['hips', 'Heavy Hips', 'On top: hits 1 harder, 1 more stamina a turn, his holds put 1 less Lock on you, his escapes cost 1 more.'], ['rubber', 'Rubber Guard', 'Ground punches hit 1 softer and tighten the Lock.'], ['shins', 'Conditioned Shins', 'Every Low Kick that lands gives 1 stamina back.'], ['trick', 'Old Trick', 'Once a turn a stopped card draws a card and gives 1 stamina back.']];
function marksOf(s, v, w) {
  const f = s.f[w], x = v[w], me = w === 'A', marks = [];
  for (const [k, n, t] of POWERS) if (f.powers[k]) marks.push([n, '', t]);
  // S621 (player P1: pointing at his perk opened a tip with one word, "Perk"): the perk's own words
  for (const p of f.perks) { const t = f.kind && PERKSAY[p] ? (me ? PERKSAY : PERKHIS)[p] : (PERKS.find(x => x[0] === p) || [])[2]; marks.push([p, '', t ? (me || f.kind ? t : `His perk. In its words "you" is ${f.name}: ${t}`) : 'Perk']); }
  return marks;
}
// a status: our icon, its name, its number; green = good for the man it is on, red = bad. Shown only while it is on (his rule, S610)
const chip = m => `<span class="stt ${m.good ? 'up' : 'down'}" data-tip="${esc(m.tip)}"><i style="-webkit-mask-image:url(img/status/${m.icon}.svg);mask-image:url(img/status/${m.icon}.svg)"></i>${m.name}${m.n !== '' ? ` <b>${m.n}</b>` : ''}</span>`;
// a man's plate: health, breath, what his head took this turn, what is on him. A = what the card or button he points at would do
function man(s, v, w, A = {}, g = s.ground) {
  const f = s.f[w], x = v[w], me = w === 'A', kd = kdAt(s, w), low = !!g && g.top !== w, most = g ? (low ? s.R.shell : 0) : kd, dmg = Math.min(x.hp, A.dmg || 0), head = Math.min(most, x.head), more = Math.min(most, head + (A.head || 0)), to = A.breath ?? x.breath;
  const his = me ? 'your' : 'his';
  return `<div class="man ${me ? 'you' : 'him'}"><div class="nm">${esc(f.name)} <small>${styleOf(f)}</small><b>${x.hp}${dmg ? ` <small>to</small> ${x.hp - dmg}` : ''}</b></div>
  <div class="hp" data-tip="Health."><i style="width:${100 * x.hp / s.R.health}%"></i>${dmg ? `<u style="${me ? 'left' : 'right'}:${100 * (x.hp - dmg) / s.R.health}%;width:${100 * dmg / s.R.health}%"></u>` : ''}</div>
  <div class="br"><em>${pips(x.breath, f.max, to)}</em><b>${x.breath}${to !== x.breath ? ` <small>to</small> ${to}` : ''}</b><span>stamina</span></div>
  <div class="pt"><p class="${head >= most - 2 && most ? 'red' : head && most ? 'amber' : ''}" data-tip="${g ? (low ? `Head damage this turn. At ${most}: -50% damage for the rest of the turn.` : 'No knockdowns on the ground.') : `Head damage this turn. ${kd} in one turn is a knockdown. Resets every turn.`}">${most ? `<em>${pips(head, most, more)}</em>${s.R.twoDecks && g && x.head >= most ? 'covering up: -50% damage' : `${g ? 'cover up' : 'knockdown'} ${x.head}/${most}`}${s.R.twoDecks && g && x.head >= most ? '' : g ? '' : ''}` : '<span>no knockdown on the ground</span>'}</p></div>
  <div class="mk">${x.st.map(chip).join('')}${marksOf(s, v, w).map(m => `<span class="perk" data-tip="${esc(m[2])}">${m[0]}${m[1] !== '' ? ` <b>${m[1]}</b>` : ''}</span>`).join('')}${me ? '' : `${counterReady(s) ? `<span class="ctr" data-tip="${esc(`Once a turn he can counter a power strike (base cost ${s.R.counterBig}+): ${s.R.counter2}% to stop it and deal 2 damage. Costs him 2 stamina.`)}">Counter ready</span>` : ''}${s.R.twoDecks ? '' : `<span class="plain" data-tip="${s.turn === 'A' ? 'Defence cards: he uses them to stop your attacks.' : 'His attack cards for this turn.'}">${x.hand} card${x.hand === 1 ? '' : 's'} in hand</span>`}`}</div></div>`;
}
// OUR HOLO (owner S622: "Yes, bring it back"): the bought muscle figure; a lit part is what the line beside it says
const figure = (v, w) => { const x = v[w]; return `<div class="holo ${w === 'A' ? 'you' : 'him'}">${holo({ h: 150, flash: x.flash || null, cls: 'pholo', lit: { head: x.head >= 7 ? 'red' : x.head ? 'amber' : null, body: x.wind ? 'amber' : null, legs: x.dead ? 'red' : null } })}</div>`; };
const PLACE = { guard: 'Full guard', side: 'Side control', mount: 'Mount', back: 'Back control', long: 'Long', mid: 'Mid', close: 'Close' };
// the hold: six steps to a tap, one row under the round whenever the men are down or a hold is on (owner S619: "make clear
// indication for lock-in in the hud")
function lockRow(s, v, on, more = 0) {
  const n = v[on].lock, mine = on === 'B', max = s.R.lock, spider = has(s.f[on === 'A' ? 'B' : 'A'], 'Spider'), free = 2 + Math.floor(n / 2);
  const tip = mine ? `Your submission. At ${max} he taps out. He can escape an attempt for ${free} stamina. ${spider ? 'Spider: never drops.' : 'Drops 1 at the start of each of your turns.'} Resets when both stand.`
    : `His submission. At ${max} you tap out. Escape an attempt for ${free} stamina. ${spider ? 'Spider: never drops.' : 'Drops 1 at the start of each of his turns.'} Resets when you stand up, which costs +1 for every 2 points.`;
  return `<div class="lk ${mine ? 'lkme' : 'lkhim'} ${n >= max - 2 ? 'hot' : ''} ${n ? '' : 'zero'}" data-tip="${esc(tip)}"><span>${mine ? 'YOUR SUBMISSION' : 'HIS SUBMISSION'}</span><em>${pips(n, max, n + more)}</em><b>${n}<small> of ${max}</small></b><u>${n >= max ? (mine ? 'HE TAPS' : 'YOU TAP') : n >= max - 2 ? (mine ? `${max - n} more to tap out` : `${max - n} more and you tap out`) : `tap out at ${max}`}${n && n < max ? ` · escape: ${free} stamina` : ''}</u></div>`;
}
// a man who can put a Lock on: one of his cards speaks of it (S621, player P1 as a Boxer underneath: "the biggest box says YOUR
// LOCK ON HIM 0 of 6. It cannot ever move")
const holds = f => [...f.hand, ...f.pile, ...f.disc].some(c => c.id !== 'heavy-hips' && /Lock/.test(TEXT[c.id].feet + TEXT[c.id].ground + (TEXT[c.id].under || ''))) || !!f.powers.rubber;
const locks = (s, v, sc, A) => { const g = sc.ground && !s.R.twoDecks, L = [v.B.lock || (g && holds(s.f.A)) ? lockRow(s, v, 'B', A.lock) : '', v.A.lock || (g && holds(s.f.B) && !holds(s.f.A)) ? lockRow(s, v, 'A') : ''].filter(Boolean); return L.length ? `<div id="locks" class="${L.length > 1 ? 'two' : ''}">${L.join('')}</div>` : ''; };
// the round: where they are, and who leads it. S623: the strip of the six turns and the bell's sentence are gone (owner: "it looks more like
// unecessary noise"); what the bell brings stands on End turn, on the last turn only (why.mjs endSays)
function where(s, v, sc, U) {
  const g = sc.ground, L = g ? ['guard', 'side', 'mount', 'back'] : ['long', 'mid', 'close'], at = g ? g.place : sc.range, T = s.R.turns, n = U.n || 1, first = U.first || s.first, last = U.round >= s.R.rounds;
  const who = g ? (g.top === 'A' ? 'top position' : 'bottom position') : sc.clinch ? (sc.clinch === 'A' ? 'your clinch control' : 'his clinch control')
    : s.fence ? (s.fence.by === 'B' ? 'you are against the cage' : 'he is against the cage') : 'on the feet';
  const a = v.A.dmg + v.A.ctrl + 6 * v.A.downs, b = v.B.dmg + v.B.ctrl + 6 * v.B.downs, lead = a === b ? 'this round: even' : a > b ? `this round: you 10-${a - b >= 16 ? 8 : 9}` : `this round: him 10-${b - a >= 16 ? 8 : 9}`, won = s.score.slice(0, U.round - 1);
  // how long to the bell is the one thing that must be read at a glance (owner S623: "i still do not know how long bvefore the end of the round")
  const now = Math.max(1, n), left = Array.from({ length: T * 2 }, (_, i) => i + 1).filter(i => i >= now && ((i % 2 === 1) === (first === 'A'))).length, myTurn = (now % 2 === 1) === (first === 'A');
  const clock = !left ? 'HIS LAST TURN' : left === 1 && myTurn ? 'LAST TURN' : `${left} TURN${left > 1 ? 'S' : ''} LEFT`;
  return `<div class="mid"><div id="round"><b>ROUND ${U.round || 1} <small>of ${s.R.rounds}</small></b><b class="clock ${left <= 1 ? 'last' : ''}" data-tip="Your turns left this round. ${last ? 'Then the judges decide.' : 'Between rounds: both stand, submissions reset, stamina recovers to ' + s.R.start + '.'}">${clock}</b></div>
  <div id="stand"><div class="pl ${g ? (g.top === 'A' ? 'good' : 'bad') : ''}">${L.map(x => `<span class="${x === at ? 'on' : ''}">${PLACE[x]}</span>`).join('')}</div>${who === 'on the feet' ? '' : `<em>${who}</em>`}${s.R.better ? betterSays(s, sc) : ''}<span data-tip="${esc(`This round - damage: you ${v.A.dmg}, him ${v.B.dmg}. Control: you ${v.A.ctrl}, him ${v.B.ctrl}. Knockdowns: you ${v.A.downs}, him ${v.B.downs}. Scoring: 1 per damage, 1 per turn of control, 1 per submission point, 6 per knockdown.`)}">${won.map((r, i) => `round ${i + 1}: <b>${r[0]}-${r[1]}</b> · `).join('')}<span class="${a > b ? 'good' : a < b ? 'bad' : ''}">${lead}</span></span></div></div>`;
}
// who is the better man where the fight is: he hits harder there (twodecks.mjs betterBy)
const betterSays = (s, sc) => { const x = { ...s, ground: sc.ground }, n = betterBy(x, 'A'), m = betterBy(x, 'B'); return n || m ? `<em class="${n ? 'good' : 'bad'}">${n ? 'your' : 'his'} ${sc.ground ? 'ground' : 'striking'} advantage: +${n || m} damage</em>` : ''; };
// your plan, in two or three steps with the numbers they stand at (engine/plan.mjs)
function planBox(s) { const p = planOf(s, 'A'); return `<div id="plan"><small>GAME PLAN</small><h3>${p.title}</h3>${p.steps.map((x, i) => `<div class="ps ${x.done ? 'done' : ''}"><i>${x.done ? '&#10003;' : i + 1}</i><b>${x.t}${x.pips ? `<em>${pips(Math.min(x.pips[0], x.pips[1]), x.pips[1])}</em>` : ''}</b><span>${x.note}</span></div>`).join('')}</div>`; }
// what he does first on his next turn: the card and its size, and what takes it from him, in the box itself
function nextBox(s) { const f = s.f.B, c = loadCard(s, 'B'), box = (h, t, r) => `<div id="next"><small>HIS NEXT ATTACK</small><h3>${h}</h3>${t ? `<b>${t}</b>` : ''}<span>${r}</span></div>`;
  if (f.wants === 'getup') return box('Stand Up', '', 'Save stamina to defend it.');
  if (!c) { const L = s.log, i = L.findLastIndex(e => e.t === 'turn'), off = L.slice(i + 1).some(e => e.w === 'B' && (e.t === 'setupoff' || (e.t === 'knock' && e.why === 'hit'))); return off ? box('Interrupted', '', 'He has no attack ready for next turn.') : box('None', '', 'He has no attack ready for next turn.'); }
  const x = threat(s, 'B', c), at = spot(s, 'B'), k = kindOf(s, 'B', c), what = x.lock ? `Submission +${x.lock}` : x.dmg ? `${x.dmg} damage` : '';
  const D = (f.held || []).length, mine = (s.f.A.held || []).filter(h => STOPKIND(s, h, c)).map(h => N(h.id))[0];
  return box(N(c.id, at), [k === 'shot' ? 'takedown' : k === 'pass' ? 'advances position' : (def(c).attack(s, 'B', c) || {}).kind === 'escape' ? 'stand-up' : '', what].filter(Boolean).join(', '), `Interrupt: ${s.R.loadBreak}+ damage in one hit${s.ground ? (top(s, 'B') ? ', or stand up' : '') : s.f.A.kind === 'grappler' ? ', or a takedown' : ''}.${mine ? ` Defence: <u>${mine}</u>.` : ''}`); }
// would this defence card stop the one he is showing?
function STOPKIND(s, h, c) { try { const d = def(c), p = d.attack(s, 'B', c) || {}; p.kind = p.kind || kindOf(s, 'B', c); p.by = 'B'; p.card = c.id; return !!def(h).stops(s, 'A', p, h); } catch (e) { return false; } }
// the words for where he is now: on the feet, on top, or underneath
export const says = (t, at) => (at === 'feet' ? t.feet : at === 'under' && t.under ? t.under : t.ground);
// one card, with what it does HERE and NOW (o.peek = engine/peek.mjs)
export function face(s, w, c, o = {}) {
  const t = TEXT[c.id], g = !!s.ground, at = spot(s, w), p = o.peek, txt = s.R.better && p && p.dmg ? says(t, at).replace(/^\d+(?= (head|body|leg) damage)/, p.dmg) : says(t, at), ans = t.type === 'Answer', n = p ? p.cost : cost(s, w, c), st = p && p.step, base = t.cost + (st ? st.step : 0);
  const line = txt === '-' ? `<span class="na">${at === 'under' ? 'Not from bottom position' : g ? 'Standing only' : 'Ground only'}</span>` : esc(txt);
  const lk = p && p.lock ? `<div class="lkb">+${p.lock}<small>${p.lockAt >= s.R.lock ? 'TAP OUT' : `Submission ${p.lockAt}/${s.R.lock}`}</small></div>` : '';
  const od = p && p.odds, pct = od && (od.lo === od.hi ? `${od.lo}%` : `${od.lo}-${od.hi}%`);
  const big = od ? `<div class="dm od ${od.lo === 100 ? 'sure' : ''}">${pct}<small>success</small>${p.dmg ? `<small>${p.dmg} damage</small>` : p.lock ? `<small>Submission +${p.lock}</small>` : ''}</div>` : lk ? lk : p && p.dmg ? `<div class="dm">${p.dmg}${p.crit ? '<small>critical</small>' : p.critPct ? `<small>${p.critPct}% crit ${p.critDmg}</small>` : ''}${p.sure ? '<small>unblockable</small>' : ''}</div>` : '';
  return `<div class="card ${t.art} ${o.off ? 'off' : ''} ${o.live ? 'live' : ''} ${n < base ? 'cheap' : ''} ${o.good ? 'n2' : o.why || o.warn ? 'n1' : ''}" ${o.attr || ''} data-u="${c.u}" data-id="${c.id}"><div class="pic" style="background-image:url(${artOf(c.id, at)})"></div><div class="co ${n > base ? 'dear' : ''}">${n}</div>${n !== base ? `<div class="was">was ${t.cost}</div>` : ''}${big}${st ? `<div class="stp">STEP ${st.d === 'in' ? 'IN' : 'OUT'}</div>` : ''}
  <div class="cn">${N(c.id, at)}${c.up ? '+' : ''}</div><div class="ty">${TY(t.type)}${!g && !ans && t.where !== '-' && t.where !== 'any' ? ` <i>${t.where}</i>` : ''}${!s.R.twoDecks && N(c.id, at) !== t.name ? ` <u>(${t.name})</u>` : ''}</div><div class="tx">${line}${c.up && txt !== '-' ? `<span class="upl">+ ${esc(t.up)}</span>` : ''}</div>${o.hot ? `<div class="hot">${o.hot}</div>` : ''}${o.load ? `<button class="ldb" data-load="${c.u}" data-tip="Keep it for next turn: 1 stamina cheaper and 2 harder. He sees what kind it is, and one hit of ${s.R.loadBreak} or more knocks it out of your hand.">LOAD</button>` : ''}<div class="help"></div>${o.why ? `<div class="whyno">${esc(o.why)}</div>` : o.good ? `<div class="whyno ok">${esc(o.good)}</div>` : o.warn ? `<div class="whyno warn">${esc(o.warn)}</div>` : ''}</div>`;
}
// a soft answer takes something off the hit and his turn goes on. S621 (player P1: "the panel says an answer card stops it 75 % and
// ends his turn", his only answer was Post and Frame): each card he holds is tried on a copy.
const softDmg = (s, c) => { const L = lands(s); if (!L.hit) return ''; const x = clone(s); x.R = { ...x.R, crit: -9999, kd: 9999 }; x.f.A.hp += 500; const h = x.f.A.hp; act(x, { k: 'answer', u: c.u }); return `-${h - x.f.A.hp} HP. `; };
const softens = (s, c) => { const d = def(c); if (!d.soft) return false; const x = clone(s); return d.soft(x, 'A', x.pend, x.f.A.hand.find(h => h.u === c.u)) !== false; };
const knows = s => s.f.A.sees || has(s.f.A, 'Film Study') || (s.f.A.attrs.iq || 4) >= 10;
// a kick that starts low may go high (the Question Mark Kick): which of the two is this answer card for?
const kickFor = (s, c) => { const p = s.pend; if (p.kind !== 'kick' || p.hint !== 'legs') return ''; const [lo, hi] = ['legs', 'head'].map(zone => def(c).stops(s, 'A', { ...p, zone }, c)); return lo === hi ? '' : lo ? 'low' : 'high'; };
// what one of your answer cards does against THIS attack, on the card
function answerSays(s, c) {
  const why = answerWhy(s, 'A', c), at = kickFor(s, c); if (why) return { why };
  if (at === 'high') return { warn: `Only against a head kick. Stamina left: ${s.f.A.breath - cost(s, 'A', c)}.` };
  const left = s.f.A.breath - cost(s, 'A', c), d = def(c); if (softens(s, c)) return { good: `${softDmg(s, c)}Stamina left: ${left}.` };
  return { good: `${d.sure ? 100 : stopPct(s, 'A')}% success${s.pend.kind === 'shot' && has(s.f.B, 'Chain Wrestler') && !s.f.B.t.chainW ? '. His next punch: unblockable' : s.pend.chain ? '' : s.R.stopCard ? `. His next attack: +${s.R.stopCard} cost` : '. Ends his turn'}. Stamina left: ${left}.` };
}
// where you are if it lands: worked out by letting it land on a copy. Only the place and the Lock: how hard his hit is stays hidden
// until it lands, unless the page already names his card (Film Study, Fight IQ 10)
function lands(s) {
  const c = clone(s), p = s.pend, k = (knows(s) || p.told) && p.card; c.R = { ...c.R, crit: -9999, kd: 9999 }; for (const w of ['A', 'B']) c.f[w].hp += 500;
  act(c, { k: 'take' }); const hit = k ? s.f.A.hp + 500 - c.f.A.hp : 0, lock = c.f.A.lock, g = c.ground;
  const at = p.kind === 'hold' ? (lock >= s.R.lock ? 'you TAP OUT' : `submission ${lock}/${s.R.lock}`) : p.kind === 'escape' ? `both standing${s.f.B.lock ? ', your submission is lost' : ''}`
    : g ? (g.top === 'A' ? 'top position' : { guard: 'bottom position, full guard', side: 'bottom position, side control', mount: 'bottom position, mount', back: 'bottom position, back control' }[g.place]) : c.clinch === 'B' ? 'his clinch control' : 'still standing';
  return { at, hit };
}
const cap = t => t[0].toUpperCase() + t.slice(1);
// what one of his cards would do to you, numbers first: how hard, from what distance, and does it reach you now
const FROM = w => (w === 'clinch' ? 'in the clinch' : /close|mid|long/.test(w) ? `from ${w.replace(', ', ' or ')} range` : w === 'feet' ? 'standing' : '');
export function threatSays(s, card) {
  const x = threat(s, 'B', card); if (x.type === 'Answer') return 'No damage: he keeps it to stop one of your attacks.'; if (x.type !== 'Attack') return 'No damage by itself.';
  const what = x.lock ? `Lock +${x.lock} if it lands` : x.dmg ? `${x.dmg} damage if it lands${x.critPct && x.critPct < 100 ? ` (${x.critPct}% chance of ${x.critDmg})` : ''}` : 'No damage: it moves the fight', far = s.ground ? '' : FROM(x.from);
  return `${what}${far ? `, ${far}` : ''}. ${x.here ? 'It reaches you NOW.' : x.step ? `He must step ${x.step < 0 ? 'in' : 'out'} first.` : 'It cannot be used where you are now.'}`;
}
const threatRow = (s, c) => { const x = threat(s, 'B', c), d = x.type !== 'Attack' ? (x.type === 'Answer' ? 'answer' : '') : x.lock ? `Lock +${x.lock}` : x.dmg ? `<i>${x.dmg}</i>` : 'move'; return `<em class="${x.here ? 'now' : ''}">${x.type === 'Attack' && !s.ground && /close|mid|long|clinch/.test(x.from) ? x.from.replace(', ', ' ') : ''}</em><u>${d}</u>`; };
// the question, low over the hand, and what each answer costs, its chance and what it leaves you
const ASSET_HOLD = { hold: 'mma_lock', shot: 'wr_tie', clinch: 'stiff', pass: 'mma_pull', sweep: 'mma_gbody', escape: 'mma_hhit' };
const OPTART = (o, p) => (o === 'take' ? (isStrike(p) ? 'takeit' : { shot: 'wr_shot', clinch: 'clinch', hold: 'mma_tsub', pass: 'mma_gbody', sweep: 'mma_hhit', escape: 'guard' }[p.kind] || 'takeit') : o === 'counter' ? 'kb_cross' : o === 'pay' ? (p.buck ? 'mma_hhit' : 'guard') : isStrike(p) ? { head: 'blockhigh', body: 'blocklow', legs: 'check' }[p.hint] || 'blockhigh' : o === 'hard' ? { shot: 'mma_tie', clinch: 'stiff', pass: 'mma_hhit', escape: 'mma_lock', sweep: 'mma_gpunch' }[p.kind] || 'stiff' : ASSET_HOLD[p.kind] || 'guard');
function askBox(s, f, can, at) {
  const p = s.pend, b = f.breath, btn = (o, name, n, does, after, on = true, no = '') => { const [, big, rest] = cap(does).match(/^(\d+%)? ?(.*)$/); return `<button class="opt ${isStrike(p) || p.kind === "feint" ? "hi" : ""}" data-o="${o}" data-cost="${n}" ${at()} ${on ? '' : 'disabled'}><div class="pic" style="background-image:url(${ASSET}img/cards_b/${OPTART(o, p)}.webp)"></div><div class="co">${n}</div><div class="cn">${name}</div><em>${on ? `${big ? `<b>${big}</b> ` : ''}${big ? rest : cap(rest)}` : no || 'Not enough stamina'}</em><small>${on ? after : `Stamina: ${b}`}</small></button>`; };
  const box = (h, t, B) => `<div id="ask"><h2>${h}</h2><p>${t}</p></div><div id="opts">${B}</div>`;
  if (p.kind === 'feint' && p.buck) return box('Bridge', `Stand-up setup.`, btn('pay', 'React', p.pay, 'you can defend his stand-up', `Stamina left: ${b - p.pay}`, can('pay')) + btn('take', 'Ignore', 0, 'his next stand-up is unblockable', `Stamina left: ${b}`));
  if (p.kind === 'feint') return box('Feint', `Strike setup.`, btn('pay', 'React', p.pay, 'you can defend his next strike', `Stamina left: ${b - p.pay}`, can('pay')) + btn('take', 'Ignore', 0, 'his next strike is unblockable', `Stamina left: ${b}`));
  const strike = isStrike(p), hold = p.kind === 'hold', w = wrestled(p);
  const [cn, cs, hn, hs, tn] = coverSays(s), L = lands(s), cc = coverCost(s), HP = d => `<span class="dmgin">${L.hit ? `-${Math.max(0, d)}` : '-?'}<i>HP</i></span>`, left = c => `Stamina left: ${b - c}`;
  const after = c => (strike ? left(c) : hold ? `Submission stays ${f.lock}/${s.R.lock}. ${left(c)}` : `<s>If it fails: ${L.hit ? `-${L.hit} HP, ` : ''}${L.at}. </s>${left(c)}`);
  return box(`${(knows(s) || p.told) && p.card ? `${N(p.card, spot(s, 'B'))}: ` : ''}${HINT[p.hint] || 'He attacks'}`,
    `${p.paid ? `His stamina: <b>${s.f.B.breath}</b>` : `His stamina: <b>${s.f.B.breath}</b>`}${p.hint === 'legs' ? '. May turn into a head kick.' : ''}${p.hot ? ' <b class="bsw">This is the one he loaded.</b>' : p.told ? '' : ''}${canCounter(s, 'A', p) ? ' <b class="bsw">Power strike: can be countered.</b>' : ''}`,
    btn('cover', cn, cc, strike ? HP(L.hit - s.R.guard) : cs, after(cc), can('cover')) + (w ? btn('hard', hn, s.R.hardCost, hs, after(s.R.hardCost), can('hard'), p.nohard ? 'Not after his hit' : '') : '')
    + (canCounter(s, 'A', p) ? btn('counter', 'Counter', 2, `${s.R.counter2}% +2 damage`, `<s>If it fails: ${L.hit ? `-${L.hit} HP` : 'full damage'}. </s>${left(2)}`) : '')
    + btn('take', tn || (strike && s.R.grit ? 'Walk through it' : 'No Defence'), 0, strike ? (s.R.grit ? `your next attack hits ${Math.min(s.R.grit, (f.next.grit || 0) + 1)} harder` : HP(L.hit)) : L.hit && !hold ? `-${L.hit} HP, ${L.at}` : cap(L.at), left(0)));
}
// what he loads, in two or three words; what a defence card is for, in one
const KINDS = { punch: 'PUNCH', kick: 'KICK', knee: 'KNEE', elbow: 'ELBOW', shot: 'TAKEDOWN', clinch: 'CLINCH', hold: 'HOLD', pass: 'PASS', sweep: 'SWEEP' }, LOADS = h => `<b>${KINDS[h.kind] || 'BIG MOVE'}</b>${['head', 'body', 'legs'].includes(h.zone) ? ` to the ${h.zone}` : ''}`;
const STOPS = (id, at) => { const t = TEXT[id], x = at ? says(t, at) : `${t.feet} ${t.ground}`, g = !at && t.feet === '-' ? 'ground: ' : ''; return g + ([...(at ? [[/getting up|way up/, 'getting up'], [/pass/, 'pass']] : []), [/takedown/, 'takedown'], [/kick/, 'kick'], [/head punch|punch to the head|to the head/, 'head'], [/body/, 'body'], [/punch/, 'punch'], [/clinch|tie-up|ties you/, 'clinch'], [/sweep/, 'sweep'], [/hold/, 'hold'], [/hit/, 'any hit']].filter(([r]) => r.test(x.split('.')[0])).map(q => q[1]).slice(0, 2).join(', ') || 'defence'); };
// the piles, opened (S626): every deckbuilder lets you look
export function pilesPanel(host, s) {
  let h = document.querySelector('#screen2'); if (!h) { h = document.createElement('div'); h.id = 'screen2'; host.parentElement.appendChild(h); }
  const list = (t, L, sub) => { const n = {}; for (const c of L) n[c.id] = (n[c.id] || 0) + 1; return `<div class="col pv"><h2>${t} <small>${L.length}${sub ? ', ' + sub : ''}</small></h2><div class="mcs">${Object.entries(n).sort((a, b) => TEXT[a[0]].name.localeCompare(TEXT[b[0]].name)).map(([id, k]) => `<div class="mc ${TEXT[id].art}"><div class="pic" style="background-image:url(${artOf(id)})"></div><i>${TEXT[id].cost}</i><b>${TEXT[id].name}${k > 1 ? ' x' + k : ''}</b></div>`).join('') || '<p>Empty.</p>'}</div></div>`; };
  const A = s.f.A, B = s.f.B, at = L => L.filter(c => TEXT[c.id].type !== 'Answer');
  h.innerHTML = `<div class="scr pview"><h1>The cards</h1>${list('Your draw pile', A.pile, '')}${list('Your discard pile', at(A.disc))}${list('His discard pile', at(B.disc))}<button data-x="1">Close</button></div>`;
  h.onclick = e => { if (e.target.closest('[data-x]') || !e.target.closest('.pv')) h.innerHTML = ''; };
}
// the whole page around the men, piece by piece: [name, html]. Only a piece that changed is drawn again.
export function hud(s, v, U) {
  const f = s.f.A, opts = U.live ? options(s) : [], mine = U.live && actor(s) === 'A', ask = mine && s.phase === 'answer', pick = mine && s.phase === 'pick', can = k => opts.some(o => o.k === k), A = U.aim || {}, out = [], add = (k, h) => out.push([k, h]);
  add('you', man(s, v, 'A', A.me, U.scene.ground)); add('him', man(s, v, 'B', A.him, U.scene.ground)); add('holoA', figure(v, 'A')); add('holoB', figure(v, 'B'));
  add('mid', where(s, v, U.scene, U)); add('locks', locks(s, v, U.scene, A));
  // the deck game (S626): what he is loading, on his side, all through your turn; what you can stop on his turn, on yours
  add('plan', s.R.warn && !s.over ? planBox(s) : ''); add('next', s.R.warn && !s.over && U.turn === 'A' ? nextBox(s) : '');
  const LH = s.over || s.R.warn || U.turn === 'B' ? null : loadHint(s, 'B');
  add('loadw', LH ? `<div id="loadw" data-tip="${esc(`He has one card ready for his next turn: it will cost him 1 less and hit harder. One hit of ${s.R.loadBreak} damage or more knocks it out of his hand.`)}"><small>HE IS LOADING</small>${LOADS(LH)}</div>` : '');
  add('held', s.over || U.turn === 'B' || !s.R.holdDef || !(f.held || []).length ? '' : `<div id="held" data-tip="Playable on his turn."><small>YOUR DEFENCE CARDS</small>${f.held.map(c => `<p>${N(c.id)}${c.up ? '+' : ''}<i>${s.R.twoDecks ? (STOP[c.id] || ['', ''])[s.ground ? 1 : 0] : STOPS(c.id, null)}</i></p>`).join('')}</div>`);
  add('log', U.open ? `<div id="log" class="open">${U.lines.slice(-90).map(l => `<p class="${l.c}">${esc(l.t)}</p>`).join('')}</div>` : '');
  add('his', f.reading ? `<div id="his" class="${U.turn === 'B' ? 'low' : ''}"><div class="lt">HIS HAND<small>from · damage · stamina</small></div>${s.f.B.hand.map(c => `<p data-hu="${c.u}"><span>${N(c.id, spot(s, 'B'))}${c.up ? '+' : ''}</span>${threatRow(s, c)}<b>${cost(s, 'B', c)}</b></p>`).join('') || '<p class="none">He holds no cards.</p>'}</div>` : '');
  // what each man played this turn, on his own side of the fight, newest at the bottom (owner S623: "you put things in wierd places")
  const C = U.chain.slice(-9), hurt = U.chain.reduce((a, c) => a + (c.d || 0), 0), open = ask ? U.chain.length - 1 : -1, n0 = U.chain.length - C.length;
  add('chain', `<div id="chain" class="${U.turn === 'A' ? 'you' : 'him'}"><div class="ct">${U.turn === 'A' ? 'YOUR TURN' : 'HIS TURN'}${hurt ? `: <b>${hurt}</b> damage` : ''}</div>${C.map((c, i) => `<div class="st ${i + n0 === open ? 'now' : ''}"><div class="pic" style="${c.hide ? '' : `background-image:url(${artOf(c.id || 'hip-escape', c.at)})`}">${c.hide ? '?' : ''}</div><b>${c.hide ? c.hint : c.name}</b><em class="${c.c || ''}">${c.r || ''}</em></div>`).join('')}</div>`);
  const picked = s.phase === 'answer' && mine, good = c => s.pend.kind !== 'feint' && answerWhy(s, 'A', c) === null, hand = picked ? [...f.hand.filter(good), ...(s.pend.kind === 'feint' ? [] : f.hand.filter(c => !good(c) && TEXT[c.id].type === 'Answer'))] : f.hand;   // a card that is no answer waits out of sight
  const nOpt = picked ? opts.filter(o => ['cover', 'hard', 'take', 'pay', 'counter'].includes(o.k)).length + (s.pend.kind === 'feint' ? (can('pay') ? 0 : 1) : (can('cover') ? 0 : 1) + (wrestled(s.pend) && !can('hard') ? 1 : 0)) : 0, nGood = picked ? hand.filter(good).length : 0;
  const span = picked ? hand.length + nOpt : 0, OW = Math.min(270, Math.floor((1880 - 10 * (span - 1)) / Math.max(1, span))), ox = i => Math.round(960 - (span * (OW + 10) - 10) / 2 + i * (OW + 10)); let k0 = nGood;
  add('ask', ask ? askBox(s, f, can, () => `style="left:${ox(k0++)}px;width:${OW}px"`) : pick ? `<div id="pickbar"><h2>${{ throw: 'Throw away what you do not need', kick: 'Take any kick', disc: 'Take any card back' }[s.pend.kind]}</h2>${s.pend.done ? '<button data-o="done">Done: draw</button>' : ''}</div>` : '');
  const main = mine && s.phase === 'main';
  add('acts', ask || pick || s.over || U.turn === 'B' ? '' : acts(s, f, opts, main, can, U));
  // the hand, or the cards to choose from
  const src = u => ['hand', 'disc', 'pile'].map(k => f[k].find(c => c.u === u)).find(Boolean), H = s.over ? [] : pick ? s.pend.from.map(src) : U.turn === 'B' && !ask ? hand.filter(c => TEXT[c.id].type === 'Answer') : ask ? hand : [...hand].sort((a, b) => (TEXT[a.id].type === 'Junk') - (TEXT[b.id].type === 'Junk')), n = H.length, room = pick || U.turn === 'B' ? 1880 : 1440, W = picked ? OW : Math.min(pick ? 220 : 226, Math.floor((room - 8 * (n - 1)) / Math.max(1, n))), x0 = 20 + (room - (n * (W + 8) - 8)) / 2;
  const two = !!s.R.twoHands, dh = U.turn === 'B';
  add('handt', s.over || pick || !two ? '' : `<div id="handt" class="${dh ? 'def' : 'atk'} ${s.R.twoDecks && U.scene.ground ? 'mat' : ''}" data-tip="${dh ? 'Defence cards.' : 'Unplayed cards stay in hand. Draw ' + (s.R.keepHand || 5) + ' per turn, hand limit ' + s.R.handCap + '.'}">${dh ? 'YOUR DEFENCE' : s.R.twoDecks ? (U.scene.ground ? 'GROUND DECK' : 'STANDING DECK') : 'YOUR ATTACK'}</div>`);
  add('hand', `<div id="hand" class="${ask ? 'asking' : pick ? 'picking' : main ? 'free' : ''} ${W < 170 ? 'many' : ''}">${H.map((c, i) => { const x = picked ? ox(i < nGood ? i : i + nOpt) : x0 + i * (W + 8), at = `style="left:${x.toFixed(0)}px;width:${W}px;--dx:${(Math.max(20, Math.min(1460 - 250, x + W / 2 - 125)) - x).toFixed(0)}px"`; if (pick) return face(s, 'A', c, { live: true, attr: 'data-pick="1" ' + at });
    const ok = opts.some(o => (o.k === 'answer' || o.k === 'card') && o.u === c.u), ans = ask && TEXT[c.id].type === 'Answer' && s.pend.kind !== 'feint' ? answerSays(s, c) : {};
    const pk = s.phase === 'main' && s.turn === 'A' ? peek(s, 'A', c) : null; return face(s, 'A', c, { peek: pk, live: ok, off: !ok, good: ans.good, why: ans.why || (main && !ok && says(TEXT[c.id], spot(s, 'A')) !== '-' ? blocked(s, 'A', c) : null), warn: ans.warn || (main && ok ? trap(s, 'A', c) || (risky(s, c, pk) ? `Power strike: ${s.R.counter2}% counter risk` : null) : null), attr: at, load: main && canLoad(s, 'A', c), hot: charged(s, 'A', c) ? 'LOADED' : f.load === c.u ? 'LOADING' : '' }); }).join('')}</div>`);
  add('piles', s.over ? '' : `<div id="piles" data-sys="piles" data-tip="Open the draw and discard piles.">${f.pile.length ? `${f.pile.length} draw pile` : '<b>0 draw pile</b>'} · ${f.disc.filter(c => !two || TEXT[c.id].type !== 'Answer').length} discard</div>`);
  add('top', `<div id="top"><button id="wholelog" data-sys="log">${U.open ? 'Close log' : 'Log'}</button><button data-sys="speed">Speed ${U.speed}x</button><button data-sys="rules">How to play</button><button data-sys="quit">Leave</button></div>`);
  return out;
}
// a grey step button says why (he cannot step in and straight back out: a card has to come between)
const stepSays = (s, f, k, to) => (/^already/.test(to) ? to : f.t.step === (k === 'in' ? 'out' : 'in') ? 'play a card first' : k === 'out' && penned(s, 'A') ? 'against the cage' : f.breath < stepCost(s, 'A') ? 'not enough stamina' : to);
const UP = { kind: 'escape', by: 'A' };
// the buttons that are not cards, low right
function acts(s, f, opts, main, can, U) {
  const B = (o, t, n, tip, sm = '') => `<button data-o="${o}" data-cost="${n}" ${can(o) && main ? '' : 'disabled'} data-tip="${esc(tip)}">${t} <b>${n}</b>${sm ? `<small>${sm}</small>` : ''}</button>`, none = main && !opts.some(o => o.k === 'card');
  let h = none ? nomove(s, f, opts) : '';
  if (f.t.cradle) h += B('uncradle', 'Break the cradle', f.t.cradle, 'You cannot play a card until you do.');
  else if (s.ground) h += top(s, 'A') ? (letupCost(s, 'A') ? B('letup', 'Stand Up', letupCost(s, 'A'), 'His submission is on: +1 cost for every 2 points.') : B('letup', 'Stand Up', 0, 'Both men stand, mid range.', s.R.twoDecks ? 'ends your turn' : '')) : B('getup', 'Stand Up', getupCost(s, 'A'), s.f.A.t.buck ? 'Unblockable.' : `He can defend it: ${holdPct(s, false, UP)}% for 1 stamina, ${holdPct(s, true, UP)}% for ${s.R.hardCost}, or a defence card.`,
      // S621 (P1: "when HE gets up the panel prints 50 % and 80 %; my button shows a price only"): his chance to hold you, on the button
      f.t.ridden ? 'Leg Ride: not this turn' : s.f.A.t.buck ? 'unblockable' : s.f.B.breath < 1 ? 'he cannot defend' : `${100 - holdPct(s, s.f.B.breath >= s.R.hardCost, UP)}% to ${100 - holdPct(s, false, UP)}% success if he defends`);
  else if (s.clinch) h += B('break', 'Break free', 2 + f.dead, 'Out of the clinch, back to mid range.');
  else { const R3 = ['close', 'mid', 'long'], i = R3.indexOf(s.range); h += B('in', 'Step in', stepCost(s, 'A'), 'One range closer.', stepSays(s, f, 'in', i ? `to ${R3[i - 1]} range` : 'already close')) + B('out', 'Step out', stepCost(s, 'A', 'out'), 'One range back. Takedowns and most punches do not reach long range.', stepSays(s, f, 'out', i < 2 ? `to ${R3[i + 1]} range` : 'already long')); }
  return `<div id="acts" class="${none ? 'tight' : ''}">${h}<button id="stop" class="${none ? 'next' : ''}" data-o="end" ${main ? '' : 'disabled'}>End turn<small class="${main && s.n < s.R.turns * 2 && (!f.breath || /TWICE/.test(endSays(s, 'A'))) ? 'warn' : ''}">${main ? endSays(s, 'A') : U.turn === 'B' ? 'his turn' : ''}</small></button></div>`;
}
// a turn with nothing left to play says so, and why (owner S619, a hand of three answers and an Armbar he could not pay: "i can't play anything here")
function nomove(s, f, opts) {
  const H = f.hand, att = H.filter(c => TEXT[c.id].type !== 'Answer'), all = H.length - att.length, ans = H.filter(c => TEXT[c.id].type === 'Answer' && says(TEXT[c.id], spot(s, 'A')) !== '-').length, dead = all - ans, short = att.filter(c => price(s, 'A', c) > f.breath);
  const needs = [...new Set(short.map(c => `${N(c.id, spot(s, 'A'))} needs ${price(s, 'A', c)} stamina`))], calm = att.length && f.t.calm ? 'no attacks after Recover' : '';
  const bits = [calm || (needs.length > 2 && short.length === att.length ? `the cheapest needs ${Math.min(...short.map(c => price(s, 'A', c)))} stamina and you have ${f.breath}` : needs.length ? `${needs.join(', ')} and you have ${f.breath}` : att.length ? 'none work in this position' : ''), ans ? `your ${ans === 1 ? 'defence card is' : ans + ' defence cards are'} for his turn` : '', dead ? `${dead === 1 ? 'one defence card does' : dead + ' defence cards do'} nothing ${s.ground ? 'on the ground' : 'on the feet'}` : ''].filter(Boolean);
  return `<div id="nomove">No playable card${bits.length ? ': ' + bits.join('; ') : ''}. ${opts.some(o => o.k === 'getup') ? `Stand up (${getupCost(s, 'A')}) or end your turn.` : opts.some(o => o.k === 'break') ? 'Break free, or end your turn.' : opts.some(o => o.k === 'in' || o.k === 'out') ? `Step ${['in', 'out'].filter(k => opts.some(o => o.k === k)).join(' or ')}, or end your turn.` : 'End your turn.'}</div>`;
}

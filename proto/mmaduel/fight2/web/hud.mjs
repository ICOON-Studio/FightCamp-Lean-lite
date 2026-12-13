// What is drawn around the men: each man's corner (plate, our holo), the round, the log, his hand, this turn's cards, the buttons, the
// question and its answers, your hand. F2LAYOUT1 (S622): the fight is the screen, everything here hangs on an edge (layout.css).
import { TEXT, PERKS } from '../engine/cards_text.mjs';
import { clone, act, def, actor, options, cost, blocked, stepCost, getupCost, letupCost, coverCost, coverSays, wrestled, isStrike, stopPct, answerWhy, top, handMax, has, where as spot } from '../engine/fight.mjs';
import { peek, trap } from '../engine/peek.mjs';
import { endSays } from '../engine/why.mjs';
import { HINT, N } from '../engine/words.mjs';
import { holo } from '../../web/holo.mjs';
import { artOf } from './scene.mjs';

export const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const ARTN = { box: 'Boxing', kick: 'Kickboxing', wres: 'Wrestling', bjj: 'BJJ', any: 'Any style' };
// steps of a bar: n full; the thing he points at would take or add some of them (aim: from - to)
const pips = (n, max, to = n) => Array.from({ length: max }, (_, i) => `<i class="${i < Math.min(n, to) ? 'on' : i < n ? 'use' : i < to ? 'add' : ''}"></i>`).join('');
// what the bars show: follows the log while it plays, then is set to the real state. head = what his head took this turn (9 drops a man)
export const snapMan = f => ({ hp: f.hp, breath: f.breath, dead: f.dead, wind: f.wind, lock: f.lock, rhythm: f.rhythm, cut: f.cut, hand: f.hand.length, dmg: f.dmg, ctrl: f.ctrl, downs: f.downs, head: 0 });

const POWERS = [['hips', 'Heavy Hips', 'On top: hits 1 harder, 1 more breath a turn, his holds put 1 less Lock on you, his escapes cost 1 more.'], ['rubber', 'Rubber Guard', 'Ground punches hit 1 softer and tighten the Lock.'], ['shins', 'Conditioned Shins', 'Every Low Kick that lands gives 1 breath back.'], ['trick', 'Old Trick', 'Once a turn a stopped card draws a card and gives 1 breath back.']];
function marksOf(s, v, w) {
  const f = s.f[w], x = v[w], me = w === 'A', marks = [];
  if (x.cut) marks.push(['Cut', x.cut, `Bleeds ${x.cut} at the start of each of ${me ? 'your' : 'his'} turns, for the rest of the fight.`]);
  if (x.rhythm && f.art === 'box') marks.push(['Rhythm', x.rhythm, 'Punches landed in a row. Lead Hook hits 1 harder for each.']);
  for (const [k, n, t] of POWERS) if (f.powers[k]) marks.push([n, '', t]);
  // S621 (player P1: pointing at his perk opened a tip with one word, "Perk"): the perk's own words
  for (const p of f.perks) { const t = (PERKS.find(x => x[0] === p) || [])[2]; marks.push([p, '', t ? (me ? t : `His perk. In its words "you" is ${f.name}: ${t}`) : 'Perk']); }
  return marks;
}
// a man's plate, and the three lines that say in words what our holo beside it lights up. A = what the card or button he points at would do
function man(s, v, w, A = {}, g = s.ground) {
  const f = s.f[w], x = v[w], me = w === 'A', kd = s.R.kd, dmg = Math.min(x.hp, A.dmg || 0), head = Math.min(kd, x.head), more = Math.min(kd, head + (A.head || 0)), to = A.breath ?? x.breath;
  const legs = `Getting up costs ${me ? 'you' : 'him'} ${x.dead} more, a takedown ${Math.min(2, x.dead)} more, and it is easier to resist.`, his = me ? 'your' : 'his';
  return `<div class="man ${me ? 'you' : 'him'}"><div class="nm">${esc(f.name)} <small>${ARTN[f.art]}</small><b>${x.hp}${dmg ? ` <small>to ${x.hp - dmg}</small>` : ''}</b></div>
  <div class="hp"><i style="width:${100 * x.hp / s.R.health}%"></i>${dmg ? `<u style="${me ? 'left' : 'right'}:${100 * (x.hp - dmg) / s.R.health}%;width:${100 * dmg / s.R.health}%"></u>` : ''}</div>
  <div class="br"><em>${pips(x.breath, f.max, to)}</em><b>${x.breath}</b><span>${to !== x.breath ? `then ${to}` : 'breath'}</span></div>
  <div class="pt"><p class="${head >= 7 ? 'red' : head ? 'amber' : ''}" data-tip="${g ? `What ${his} head took this turn. ${kd} in one turn knocks a man down, but only on the feet.` : `What ${his} head took this turn. ${kd} in one turn knocks ${me ? 'you' : 'him'} down. It starts again at 0 every turn.`}">${g ? `<span>head${x.head ? ` ${x.head} this turn` : ''}<s>: no knockdown on the ground</s></span>` : `<em>${pips(head, kd, more)}</em>head ${x.head} of ${kd} this turn`}</p>
  <p class="${x.wind ? 'amber' : ''}" ${x.wind ? `data-tip="${me ? 'You get' : 'He gets'} ${x.wind} less breath back each turn."` : ''}>${x.wind ? `<span>body: Winded ${x.wind}<s>, ${x.wind} less breath a turn</s></span>` : 'body'}</p>
  <p class="${x.dead ? 'red' : ''}" ${x.dead ? `data-tip="${legs}"` : ''}>${x.dead ? `legs: Dead Leg ${x.dead}` : 'legs'}</p></div>
  <div class="mk">${marksOf(s, v, w).map(m => `<span data-tip="${esc(m[2])}">${m[0]}${m[1] !== '' ? ` <b>${m[1]}</b>` : ''}</span>`).join('')}${me ? '' : `<span class="plain" data-tip="Some of them are answers.">${x.hand} card${x.hand === 1 ? '' : 's'} in hand</span>`}</div></div>`;
}
// OUR HOLO (owner S622: "Yes, bring it back"): the bought muscle figure; a lit part is what the line beside it says
const figure = (v, w) => { const x = v[w]; return `<div class="holo ${w === 'A' ? 'you' : 'him'}">${holo({ h: 150, lit: { head: x.head >= 7 ? 'red' : x.head ? 'amber' : null, body: x.wind ? 'amber' : null, legs: x.dead ? 'red' : null } })}</div>`; };
const PLACE = { guard: 'In guard', side: 'Side control', mount: 'Mount', back: 'Back', long: 'Long', mid: 'Mid', close: 'Close' };
// the hold: six steps to a tap, one row under the round whenever the men are down or a hold is on (owner S619: "make clear
// indication for lock-in in the hud")
function lockRow(s, v, on, more = 0) {
  const n = v[on].lock, mine = on === 'B', max = s.R.lock, spider = has(s.f[on === 'A' ? 'B' : 'A'], 'Spider'), free = 2 + Math.floor(n / 2);
  const tip = mine ? `Your hold on him. Every hold card that lands tightens it; at ${max} he taps out. He can pull free of a hold card for ${free} breath: then it does not go up. ${spider ? 'Spider: it never slips.' : 'It slips 1 at the start of each of your turns.'} If the men stand up, or the bell rings, it is gone.`
    : `His hold on you. Every hold card he lands tightens it; at ${max} you tap out. Pull free for ${free} breath when he goes for one: then it does not go up. ${spider ? 'Spider: it never slips.' : 'It slips 1 at the start of each of his turns.'} Standing up clears it, and costs 1 more for every 2 Lock; the bell clears it too.`;
  return `<div class="lk ${mine ? 'lkme' : 'lkhim'} ${n >= max - 2 ? 'hot' : ''} ${n ? '' : 'zero'}" data-tip="${esc(tip)}"><span>${mine ? 'YOUR LOCK ON HIM' : 'HIS LOCK ON YOU'}</span><em>${pips(n, max, n + more)}</em><b>${n}<small> of ${max}</small></b><u>${n >= max ? (mine ? 'HE TAPS' : 'YOU TAP') : n >= max - 2 ? (mine ? `${max - n} more and he taps` : `${max - n} more and you tap`) : `${mine ? 'he taps' : 'you tap'} at ${max}`}${n && n < max ? ` · ${mine ? 'he pulls' : 'you pull'} free of a hold for ${free} breath` : ''}</u></div>`;
}
// a man who can put a Lock on: one of his cards speaks of it (S621, player P1 as a Boxer underneath: "the biggest box says YOUR
// LOCK ON HIM 0 of 6. It cannot ever move")
const holds = f => [...f.hand, ...f.pile, ...f.disc].some(c => /Lock/.test(TEXT[c.id].feet + TEXT[c.id].ground + (TEXT[c.id].under || ''))) || !!f.powers.rubber;
const locks = (s, v, sc, A) => { const g = sc.ground, L = [v.B.lock || (g && holds(s.f.A)) ? lockRow(s, v, 'B', A.lock) : '', v.A.lock || (g && holds(s.f.B) && !holds(s.f.A)) ? lockRow(s, v, 'A') : ''].filter(Boolean); return L.length ? `<div id="locks" class="${L.length > 1 ? 'two' : ''}">${L.join('')}</div>` : ''; };
// the round: where they are, the six turns up to the bell and what the bell does, and who leads the round as it stands
function where(s, v, sc, U) {
  const g = sc.ground, L = g ? ['guard', 'side', 'mount', 'back'] : ['long', 'mid', 'close'], at = g ? g.place : sc.range, T = s.R.turns, n = U.n || 1, first = U.first || s.first, last = U.round >= s.R.rounds, him = s.f.B.name;
  const who = g ? (g.top === 'A' ? 'you are on top' : 'you are underneath') : sc.clinch ? (sc.clinch === 'A' ? 'you hold the clinch' : 'he holds you in the clinch')
    : s.fence ? (s.fence.by === 'B' ? 'your back is on the fence' : 'he is on the fence') : 'on the feet';
  const back = Math.max(s.R.start, 0) + ((s.f.A.attrs.cond || 4) >= 10 ? 2 : 0), turns = Array.from({ length: T * 2 }, (_, i) => { const me = (i % 2 === 0) === (first === 'A'); return `<i class="${me ? 'y' : 'h'} ${i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}">${me ? 'YOU' : 'HIM'}</i>`; }).join('');
  const a = v.A.dmg + v.A.ctrl + 6 * v.A.downs, b = v.B.dmg + v.B.ctrl + 6 * v.B.downs, lead = a === b ? 'even so far' : a > b ? `you lead it 10-${a - b >= 16 ? 8 : 9}` : `he leads it 10-${b - a >= 16 ? 8 : 9}`, won = s.score.slice(0, U.round - 1);
  return `<div class="mid"><div id="round"><b>ROUND ${U.round || 1} <small>of ${s.R.rounds}</small></b><span>turn ${Math.min(T, Math.ceil(n / 2))} of ${T}</span><div class="pl ${g ? (g.top === 'A' ? 'good' : 'bad') : ''}">${L.map(x => `<span class="${x === at ? 'on' : ''}">${PLACE[x]}</span>`).join('')}</div><span>${who}</span></div>
  <div id="order" data-tip="${esc(`The turns of this round, in order; the gold frame is now. ${last ? 'After the bell the judges add up the rounds.' : `At the bell you get breath back up to ${back}, the men stand up, every hold and Winded is gone, and ${first === 'A' ? him + ' starts' : 'you start'} the next round: ${first === 'A' ? 'he has' : 'you have'} the last turn of this one and the first of the next.`}`)}">${turns}<span><b>the bell</b>${last ? ': the judges decide' : `: breath back to ${back}, holds clear`}</span>${last ? '' : `<i class="nx ${first === 'A' ? 'h' : 'y'}">${first === 'A' ? 'HIM' : 'YOU'}</i><span class="tw">${first === 'A' ? 'he goes' : 'you go'} twice</span>`}</div>
  <div id="stand" data-tip="On top: 1 for each turn a man ends on top or holding the clinch, and 1 for each step of Lock he puts on. A knockdown counts 6. Damage and time on top added up decide the round.">${won.map((r, i) => `round ${i + 1}: <b>${r[0]}-${r[1]}</b> · `).join('')}this round: damage <b>${v.A.dmg}-${v.B.dmg}</b> · on top <b>${v.A.ctrl}-${v.B.ctrl}</b>${v.A.downs + v.B.downs ? ` · knockdowns <b>${v.A.downs}-${v.B.downs}</b>` : ''} · <span class="${a > b ? 'good' : a < b ? 'bad' : ''}">${lead}</span></div></div>`;
}
// the words for where he is now: on the feet, on top, or underneath
export const says = (t, at) => (at === 'feet' ? t.feet : at === 'under' && t.under ? t.under : t.ground);
// one card, with what it does HERE and NOW (o.peek = engine/peek.mjs)
export function face(s, w, c, o = {}) {
  const t = TEXT[c.id], g = !!s.ground, at = spot(s, w), txt = says(t, at), p = o.peek, ans = t.type === 'Answer', n = p ? p.cost : cost(s, w, c);
  const line = txt === '-' ? `<span class="na">${at === 'under' ? 'Nothing from underneath' : g ? 'Nothing on the ground' : 'Only on the ground'}</span>` : esc(txt);
  const lk = p && p.lock ? `<div class="lkb">+${p.lock}<small>${p.lockAt >= s.R.lock ? 'TAP' : `Lock ${p.lockAt - p.lock} to ${p.lockAt}`}</small></div>` : '';
  const big = lk ? lk : p && p.dmg ? `<div class="dm">${p.dmg}${p.crit ? '<small>sure crit</small>' : p.critPct ? `<small>${p.critPct}% crit ${p.critDmg}</small>` : ''}${p.sure ? '<small>no answer</small>' : ''}</div>` : '';
  return `<div class="card ${t.art} ${o.off ? 'off' : ''} ${o.live ? 'live' : ''} ${n < t.cost ? 'cheap' : ''} ${o.good ? 'n2' : o.why || o.warn ? 'n1' : ''}" ${o.attr || ''} data-u="${c.u}" data-id="${c.id}"><div class="pic" style="background-image:url(${artOf(c.id, at)})"></div><div class="co ${n > t.cost ? 'dear' : ''}">${n}</div>${n !== t.cost ? `<div class="was">was ${t.cost}</div>` : ''}${big}
  <div class="cn">${N(c.id, at)}${c.up ? '+' : ''}</div><div class="ty">${t.type}${!g && !ans && t.where !== '-' && t.where !== 'any' ? ` <i>${t.where}</i>` : ''}${N(c.id, at) !== t.name ? ` <u>(${t.name})</u>` : ''}</div><div class="tx">${line}${c.up && txt !== '-' ? `<span class="upl">+ ${esc(t.up)}</span>` : ''}</div><div class="help"></div>${o.why ? `<div class="whyno">${esc(o.why)}</div>` : o.good ? `<div class="whyno ok">${esc(o.good)}</div>` : o.warn ? `<div class="whyno warn">${esc(o.warn)}</div>` : ''}</div>`;
}
// a soft answer takes something off the hit and his turn goes on. S621 (player P1: "the panel says an answer card stops it 75 % and
// ends his turn", his only answer was Post and Frame): each card he holds is tried on a copy.
const softens = (s, c) => { const d = def(c); if (!d.soft) return false; const x = clone(s); return d.soft(x, 'A', x.pend, x.f.A.hand.find(h => h.u === c.u)) !== false; };
const knows = s => has(s.f.A, 'Film Study') || (s.f.A.attrs.iq || 4) >= 10;
// a kick that starts low may go high (the Question Mark Kick): which of the two is this answer card for?
const kickFor = (s, c) => { const p = s.pend; if (p.kind !== 'kick' || p.hint !== 'legs') return ''; const [lo, hi] = ['legs', 'head'].map(zone => def(c).stops(s, 'A', { ...p, zone }, c)); return lo === hi ? '' : lo ? 'low' : 'high'; };
// what one of your answer cards does against THIS attack, on the card
function answerSays(s, c) {
  const why = answerWhy(s, 'A', c), at = kickFor(s, c); if (why) return { why };
  if (at === 'high') return { warn: `Only if the kick goes high: no use against a low one. Leaves you ${s.f.A.breath - cost(s, 'A', c)} breath.` };
  const left = s.f.A.breath - cost(s, 'A', c), d = def(c); if (softens(s, c)) return { good: `Softens it, his turn goes on. Leaves you ${left} breath.` };
  return { good: `${d.sure ? 100 : stopPct(s, 'A')}% stops it${s.pend.chain ? '' : ' and ends his turn'}. Leaves you ${left} breath.` };
}
// where you are if it lands: worked out by letting it land on a copy. Only the place and the Lock: how hard his hit is stays hidden
// until it lands, unless the page already names his card (Film Study, Fight IQ 10)
function lands(s) {
  const c = clone(s), p = s.pend, k = knows(s) && p.card; c.R = { ...c.R, crit: -9999, kd: 9999 }; for (const w of ['A', 'B']) c.f[w].hp += 500;
  act(c, { k: 'take' }); const hit = k ? s.f.A.hp + 500 - c.f.A.hp : 0, lock = c.f.A.lock, g = c.ground;
  const at = p.kind === 'hold' ? (lock >= s.R.lock ? `Lock ${s.f.A.lock} to ${lock}: you TAP` : `the Lock goes ${s.f.A.lock} to ${lock} of ${s.R.lock}`) : p.kind === 'escape' ? `he is up, ${c.range} range${s.f.B.lock ? ', your Lock is gone' : ''}`
    : g ? (g.top === 'A' ? 'you stay on top' : { guard: 'under him, in guard', side: 'under him, side control', mount: 'under him, in mount', back: 'he has your back' }[g.place]) : c.clinch === 'B' ? 'he holds you in the clinch' : 'still on your feet';
  return { at, hit };
}
const cap = t => t[0].toUpperCase() + t.slice(1);
// the question, low over the hand, and what each answer costs, its chance and what it leaves you
function askBox(s, f, can) {
  const p = s.pend, b = f.breath, btn = (o, name, n, does, after, on = true) => `<button data-o="${o}" data-cost="${n}" ${on ? '' : 'disabled'}><span>${name} <b>${n} breath</b></span><em>${on ? cap(does) : 'Not enough breath'}</em><small>${on ? after : `You have ${b}.`}</small></button>`;
  const box = (h, t, B) => `<div id="ask"><div class="q"><h2>${h}</h2><p>${t}</p></div>${B}</div>`;
  if (p.kind === 'feint' && p.buck) return box('He BUCKS under you', `Pay ${p.pay} breath to keep your balance, or you cannot stop him getting up this turn.`, btn('pay', 'Ride it out', p.pay, 'you can still hold him down', `Leaves you ${b - p.pay} breath.`, can('pay')) + btn('take', 'Do nothing', 0, 'you cannot stop his next get-up', `You keep ${b} breath.`));
  if (p.kind === 'feint') return box('He FAKES with the shoulder', `Pay ${p.pay} breath, or you cannot answer his next punch.`, btn('pay', 'React', p.pay, 'you can answer his next punch', `Leaves you ${b - p.pay} breath.`, can('pay')) + btn('take', 'Stay still', 0, 'no answer to his next punch', `You keep ${b} breath.`));
  const all = f.hand.filter(c => answerWhy(s, 'A', c) === null), usable = all.filter(c => kickFor(s, c) !== 'high'), high = all.find(c => !usable.includes(c)), soft = usable.filter(c => softens(s, c)).length, n = usable.length - soft, strike = isStrike(p), hold = p.kind === 'hold', w = wrestled(p);
  const [cn, cs, hn, hs, tn] = coverSays(s), L = lands(s), cc = coverCost(s), drop = d => (L.hit ? ` You drop to ${Math.max(0, f.hp - d)}.` : '');
  const after = c => (strike ? `Leaves you ${b - c} breath.${drop(Math.max(0, L.hit - s.R.guard))}` : hold ? `Leaves you ${b - c} breath. The Lock stays at ${f.lock} of ${s.R.lock}.` : `Leaves you ${b - c} breath. If it fails: ${L.at}.`);
  return box(`${knows(s) && p.card ? `${N(p.card, spot(s, 'B'))}: ` : ''}${HINT[p.hint] || 'He attacks'}`,
    `${p.paid ? `He paid <b>${p.paid} breath</b> for it and has ${s.f.B.breath} left.` : `It cost him nothing. He has ${s.f.B.breath} breath left.`} ${n ? `An answer card stops it ${stopPct(s, 'A')}% of the time${p.chain ? '' : ' and ends his turn'}.${soft ? ' A card that only softens it lets his turn go on.' : ''}` : soft ? `Your answer ${soft === 1 ? 'card softens' : 'cards soften'} it: his turn goes on.` : 'You hold no answer card for it.'}${p.hint === 'legs' ? (high ? ` A kick that starts low may go high: ${N(high.id, spot(s, 'A'))} is only for that.` : ' A kick that starts low may go high: a head answer is allowed against it too.') : ''}`,
    btn('cover', cn, cc, cs, after(cc), can('cover')) + (w ? btn('hard', hn, s.R.hardCost, hs, after(s.R.hardCost), can('hard')) : '')
    + btn('take', tn || 'Take it', 0, strike ? 'the hit lands in full' : cap(L.at), `You keep ${b} breath.${strike ? drop(L.hit) : ''}`));
}
// the whole page around the men, piece by piece: [name, html]. Only a piece that changed is drawn again.
export function hud(s, v, U) {
  const f = s.f.A, opts = U.live ? options(s) : [], mine = U.live && actor(s) === 'A', ask = mine && s.phase === 'answer', pick = mine && s.phase === 'pick', can = k => opts.some(o => o.k === k), A = U.aim || {}, out = [], add = (k, h) => out.push([k, h]);
  add('you', man(s, v, 'A', A.me, U.scene.ground)); add('him', man(s, v, 'B', A.him, U.scene.ground)); add('holoA', figure(v, 'A')); add('holoB', figure(v, 'B'));
  add('mid', where(s, v, U.scene, U)); add('locks', locks(s, v, U.scene, A));
  const lines = U.open ? U.lines.slice(-90) : U.lines.filter(l => !/^(ty|th)$/.test(l.c) && !/^ROUND \d/.test(l.t)).slice(-3);   // what happened, not whose turn it is: the strip on top says that
  add('log', `<div id="log" class="${U.open ? 'open' : ''}">${lines.map(l => `<p class="${l.c}">${esc(l.t)}</p>`).join('')}</div>`);
  add('his', f.reading ? `<div id="his"><div class="lt">HIS HAND</div>${s.f.B.hand.map(c => `<p data-hu="${c.u}">${N(c.id, spot(s, 'B'))}${c.up ? '+' : ''} <b>${cost(s, 'B', c)}</b></p>`).join('') || '<p class="none">He holds no cards.</p>'}</div>` : '');
  const all = U.chain.filter(c => c.id).length, C = U.chain.slice(-8), hurt = U.chain.reduce((a, c) => a + (c.d || 0), 0);
  add('chain', `<div id="chain" class="${U.turn === 'A' ? 'you' : 'him'}"><div class="ct">${U.turn === 'A' ? 'YOUR TURN' : 'HIS TURN'}${all ? `: ${all} card${all > 1 ? 's' : ''}, <b>${hurt}</b> damage` : ''}</div>${C.map(c => `<div class="st"><div class="pic" style="${c.hide ? '' : `background-image:url(${artOf(c.id || 'hip-escape', c.at)})`}">${c.hide ? '?' : ''}</div><b>${c.hide ? c.hint : c.name}</b><em class="${c.c || ''}">${c.r || ''}</em></div>`).join('')}</div>`);
  add('ask', ask ? askBox(s, f, can) : pick ? `<div id="pickbar"><h2>${{ throw: 'Throw away what you do not need', kick: 'Take any kick', disc: 'Take any card back' }[s.pend.kind]}</h2>${s.pend.done ? '<button data-o="done">Done: draw</button>' : ''}</div>` : '');
  const main = mine && s.phase === 'main';
  add('acts', ask || pick || s.over ? '' : acts(s, f, opts, main, can, U));
  // the hand, or the cards to choose from
  const src = u => ['hand', 'disc', 'pile'].map(k => f[k].find(c => c.u === u)).find(Boolean), H = s.over ? [] : pick ? s.pend.from.map(src) : f.hand, n = H.length, room = pick ? 1880 : 1440, W = Math.min(pick ? 220 : 226, Math.floor((room - 8 * (n - 1)) / Math.max(1, n))), x0 = 20 + (room - (n * (W + 8) - 8)) / 2;
  add('hand', `<div id="hand" class="${ask ? 'asking' : pick ? 'picking' : main ? 'free' : ''} ${W < 170 ? 'many' : ''}">${H.map((c, i) => { const x = x0 + i * (W + 8), at = `style="left:${x.toFixed(0)}px;width:${W}px;--dx:${(Math.max(20, Math.min(1460 - 250, x + W / 2 - 125)) - x).toFixed(0)}px"`; if (pick) return face(s, 'A', c, { live: true, attr: 'data-pick="1" ' + at });
    const ok = opts.some(o => (o.k === 'answer' || o.k === 'card') && o.u === c.u), ans = ask && TEXT[c.id].type === 'Answer' && s.pend.kind !== 'feint' ? answerSays(s, c) : {};
    return face(s, 'A', c, { peek: s.phase === 'main' && s.turn === 'A' ? peek(s, 'A', c) : null, live: ok, off: !ok, good: ans.good, why: ans.why || (main && !ok && says(TEXT[c.id], spot(s, 'A')) !== '-' ? blocked(s, 'A', c) : null), warn: ans.warn || (main && ok ? trap(s, 'A', c) : null), attr: at }); }).join('')}</div>`);
  add('piles', s.over ? '' : `<div id="piles"><span>${f.pile.length ? `${f.pile.length} cards to draw` : '<b>0 cards to draw: a card that draws gives nothing this turn</b>'}, ${f.disc.length} used, hand of ${handMax(s, f)}</span></div><button id="wholelog" data-sys="log">${U.open ? 'Close the log' : 'Whole log'}</button>`);
  add('top', `<div id="top"><button data-sys="speed">Speed ${U.speed}x</button><button data-sys="rules">How it plays</button><button data-sys="quit">Leave</button></div>`);
  return out;
}
// a grey step button says why (he cannot step in and straight back out: a card has to come between)
const stepSays = (s, f, k, to) => (/^already/.test(to) ? to : f.t.step === (k === 'in' ? 'out' : 'in') ? 'play a card first' : k === 'out' && s.fence && s.fence.by !== 'A' ? 'the fence is behind you' : f.breath < stepCost(s, 'A') ? 'not enough breath' : to);
// the buttons that are not cards, low right
function acts(s, f, opts, main, can, U) {
  const B = (o, t, n, tip, sm = '') => `<button data-o="${o}" data-cost="${n}" ${can(o) && main ? '' : 'disabled'} data-tip="${esc(tip)}">${t} <b>${n}</b>${sm ? `<small>${sm}</small>` : ''}</button>`, none = main && !opts.some(o => o.k === 'card');
  let h = none ? nomove(s, f, opts) : '';
  if (f.t.cradle) h += B('uncradle', 'Break the cradle', f.t.cradle, 'You cannot play a card until you do.');
  else if (s.ground) h += top(s, 'A') ? (letupCost(s, 'A') ? B('letup', 'Tear free and stand up', letupCost(s, 'A'), 'He has a hold on you: standing up out of it costs 1 breath for every 2 Lock.') : B('letup', 'Let him up', 0, 'Back to the feet at mid range.')) : B('getup', 'Get up', getupCost(s, 'A'), s.f.A.t.buck ? 'He cannot stop this one.' : `He can try to hold you down: ${s.R.hang}% for 1 breath, ${Math.min(95, s.R.hang + s.R.hard)}% for ${s.R.hardCost}. An answer card of his can stop it too.`,
      // S621 (P1: "when HE gets up the panel prints 50 % and 80 %; my button shows a price only"): his chance to hold you, on the button
      s.f.A.t.buck ? 'he cannot stop it' : s.f.B.breath < 1 ? 'he has no breath to hold you' : `he can hold you: ${s.f.B.breath >= s.R.hardCost ? Math.min(95, s.R.hang + s.R.hard) : s.R.hang}% at most`);
  else if (s.clinch) h += B('break', 'Break free', 2 + f.dead, 'Out of the clinch, back to mid range.');
  else { const R3 = ['close', 'mid', 'long'], i = R3.indexOf(s.range); h += B('in', 'Step in', stepCost(s, 'A'), 'One range closer.', stepSays(s, f, 'in', i ? `to ${R3[i - 1]} range` : 'already close')) + B('out', 'Step out', stepCost(s, 'A'), 'One range back. Takedowns and most punches do not reach long range.', stepSays(s, f, 'out', i < 2 ? `to ${R3[i + 1]} range` : 'already long')); }
  return `<div id="acts">${h}<button id="stop" class="${none ? 'next' : ''}" data-o="end" ${main ? '' : 'disabled'}>End turn<small class="${main && s.n < s.R.turns * 2 && (!f.breath || /TWICE/.test(endSays(s, 'A'))) ? 'warn' : ''}">${main ? endSays(s, 'A') : U.turn === 'B' ? 'his turn' : ''}</small></button></div>`;
}
// a turn with nothing left to play says so, and why (owner S619, a hand of three answers and an Armbar he could not pay: "i can't play anything here")
function nomove(s, f, opts) {
  const H = f.hand, att = H.filter(c => TEXT[c.id].type !== 'Answer'), all = H.length - att.length, ans = H.filter(c => TEXT[c.id].type === 'Answer' && says(TEXT[c.id], spot(s, 'A')) !== '-').length, dead = all - ans, short = att.filter(c => cost(s, 'A', c) > f.breath);
  const needs = [...new Set(short.map(c => `${N(c.id, spot(s, 'A'))} needs ${cost(s, 'A', c)} breath`))], calm = att.length && f.t.calm ? 'you are catching your breath after Deep Breath, so your attacks wait until next turn' : '';
  const bits = [calm || (needs.length ? `${needs.join(', ')} and you have ${f.breath}` : att.length ? 'the cards you hold do not work from here (point at one to see why)' : ''), ans ? `your ${ans === 1 ? 'answer card is' : ans + ' answer cards are'} for his turn` : '', dead ? `${dead === 1 ? 'one answer card does' : dead + ' answer cards do'} nothing ${s.ground ? 'on the ground' : 'on the feet'}` : ''].filter(Boolean);
  return `<div id="nomove">No card to play now${bits.length ? ': ' + bits.join('; ') : ''}. ${opts.some(o => o.k === 'getup') ? `Get up for ${getupCost(s, 'A')} breath, or end your turn.` : opts.some(o => o.k === 'break') ? 'Break free, or end your turn.' : opts.some(o => o.k === 'in' || o.k === 'out') ? `Step ${['in', 'out'].filter(k => opts.some(o => o.k === k)).join(' or ')}, or end your turn.` : 'End your turn.'}</div>`;
}

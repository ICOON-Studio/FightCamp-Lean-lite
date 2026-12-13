// What is drawn around the men: both fighters, the place they are in, the log, your hand, this turn's cards, the buttons.
import { TEXT, PERKS } from '../engine/cards_text.mjs';
import { clone, def, actor, options, cost, blocked, stepCost, getupCost, letupCost, coverCost, coverSays, wrestled, stopPct, answerWhy, top, handMax, has, where as spot } from '../engine/fight.mjs';
import { peek, trap } from '../engine/peek.mjs';
import { HINT, N } from '../engine/words.mjs';
import { artOf } from './scene.mjs';

export const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const ARTN = { box: 'Boxing', kick: 'Kickboxing', wres: 'Wrestling', bjj: 'BJJ', any: 'Any style' };
const pips = (n, max) => Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
// what the bars show: follows the log while it plays, then is set to the real state
export const snapMan = f => ({ hp: f.hp, breath: f.breath, dead: f.dead, wind: f.wind, lock: f.lock, rhythm: f.rhythm, cut: f.cut, hand: f.hand.length });

const POWERS = [['hips', 'Heavy Hips', 'On top: hits 1 harder, 1 more breath a turn, his holds put 1 less Lock on you, his escapes cost 1 more.'], ['rubber', 'Rubber Guard', 'Ground punches hit 1 softer and tighten the Lock.'], ['shins', 'Conditioned Shins', 'Every Low Kick that lands gives 1 breath back.'], ['trick', 'Old Trick', 'Once a turn a stopped card draws a card and gives 1 breath back.']];
function man(s, v, w) {
  const f = s.f[w], x = v[w], me = w === 'A', marks = [];
  if (x.dead) marks.push(['Dead Leg', x.dead, `Getting up costs ${me ? 'you' : 'him'} ${x.dead} more, a takedown ${Math.min(2, x.dead)} more, and it is easier to resist.`]);
  if (x.wind) marks.push(['Winded', x.wind, `${me ? 'You get' : 'He gets'} ${x.wind} less breath back each turn.`]);
  if (x.cut) marks.push(['Cut', x.cut, `Bleeds ${x.cut} at the start of each of ${me ? 'your' : 'his'} turns, for the rest of the fight.`]);
  if (x.rhythm && f.art === 'box') marks.push(['Rhythm', x.rhythm, 'Punches landed in a row. Lead Hook hits 1 harder for each.']);
  for (const [k, n, t] of POWERS) if (f.powers[k]) marks.push([n, '', t]);
  // S621 (player P1: pointing at his perk opened a tip with one word, "Perk"): the perk's own words
  for (const p of f.perks) { const t = (PERKS.find(x => x[0] === p) || [])[2]; marks.push([p, '', t ? (me ? t : `His perk. In its words "you" is ${f.name}: ${t}`) : 'Perk']); }
  return `<div class="man ${me ? 'you' : 'him'}"><div class="nm">${esc(f.name)} <small>${ARTN[f.art]}</small></div>
  <div class="hp"><i style="width:${100 * x.hp / s.R.health}%"></i><b>${x.hp}</b></div>
  <div class="br"><span>BREATH</span><em>${pips(x.breath, f.max)}</em><b>${x.breath}</b></div>
  <div class="mk">${marks.map(m => `<span data-tip="${esc(m[2])}">${m[0]}${m[1] !== '' ? ` <b>${m[1]}</b>` : ''}</span>`).join('')}${me ? '' : `<span class="plain" data-tip="Some of them are answers.">${x.hand} cards in hand</span>`}</div></div>`;
}
const PLACE = { guard: 'In guard', side: 'Side control', mount: 'Mount', back: 'Back', long: 'Long', mid: 'Mid', close: 'Close' };
// the hold: six steps to a tap, shown under the place they are in whenever the men are down or a hold is on (owner S619: "make clear
// indication for lock-in in the hud")
function lockRow(s, v, on) {
  const n = v[on].lock, mine = on === 'B', max = s.R.lock, spider = has(s.f[on === 'A' ? 'B' : 'A'], 'Spider'), free = 2 + Math.floor(n / 2);
  const tip = mine ? `Your hold on him. Every hold card that lands tightens it; at ${max} he taps out. He can pull free of a hold card for ${free} breath: then it does not go up. ${spider ? 'Spider: it never slips.' : 'It slips 1 at the start of each of your turns.'} If the men stand up, or the bell rings, it is gone.`
    : `His hold on you. Every hold card he lands tightens it; at ${max} you tap out. Pull free for ${free} breath when he goes for one: then it does not go up. ${spider ? 'Spider: it never slips.' : 'It slips 1 at the start of each of his turns.'} Standing up clears it, and costs 1 more for every 2 Lock; the bell clears it too.`;
  return `<div class="lk ${mine ? 'lkme' : 'lkhim'} ${n >= max - 2 ? 'hot' : ''} ${n ? '' : 'zero'}" data-tip="${esc(tip)}"><span>${mine ? 'YOUR LOCK ON HIM' : 'HIS LOCK ON YOU'}</span><b>${n}<small> of ${max}</small></b><em>${pips(n, max)}</em><u>${n >= max - 2 ? (mine ? `${max - n} more and he taps` : `${max - n} more and you tap`) : `${mine ? 'he taps' : 'you tap'} at ${max}`}${n ? ` · ${mine ? 'he pulls' : 'you pull'} free of a hold for ${free} breath` : ''}</u></div>`;
}
// a man who can put a Lock on: one of his cards speaks of it (S621, player P1 as a Boxer underneath: "the biggest box says YOUR
// LOCK ON HIM 0 of 6. It cannot ever move")
const holds = f => [...f.hand, ...f.pile, ...f.disc].some(c => /Lock/.test(TEXT[c.id].feet + TEXT[c.id].ground + (TEXT[c.id].under || ''))) || !!f.powers.rubber;
function where(s, v, sc) {
  const g = sc.ground, L = g ? ['guard', 'side', 'mount', 'back'] : ['long', 'mid', 'close'], at = g ? g.place : sc.range;
  const who = g ? (g.top === 'A' ? 'You are on top' : 'You are underneath') : sc.clinch ? (sc.clinch === 'A' ? 'You hold the clinch' : 'He holds you in the clinch')
    : s.fence ? (s.fence.by === 'B' ? 'Your back is on the fence' : 'He is on the fence') : 'On the feet';
  return `<div class="mid"><div class="rd">ROUND ${s.round} <small>of ${s.R.rounds}</small></div><div class="tn">turn ${Math.min(s.R.turns, Math.ceil(s.n / 2))} of ${s.R.turns}</div>
  <div class="pl ${g ? (g.top === 'A' ? 'good' : 'bad') : ''}">${L.map(x => `<span class="${x === at ? 'on' : ''}">${PLACE[x]}</span>`).join('')}</div><div class="wh">${who}</div>${v.B.lock || (g && holds(s.f.A)) ? lockRow(s, v, 'B') : ''}${v.A.lock || (g && holds(s.f.B) && !holds(s.f.A)) ? lockRow(s, v, 'A') : ''}</div>`;
}
// the words for where he is now: on the feet, on top, or underneath
export const says = (t, at) => (at === 'feet' ? t.feet : at === 'under' && t.under ? t.under : t.ground);
// one card, with what it does HERE and NOW (o.peek = engine/peek.mjs)
export function face(s, w, c, o = {}) {
  const t = TEXT[c.id], g = !!s.ground, at = spot(s, w), txt = says(t, at), p = o.peek, ans = t.type === 'Answer', n = p ? p.cost : cost(s, w, c);
  const line = txt === '-' ? `<span class="na">${at === 'under' ? 'Nothing from underneath' : g ? 'Nothing on the ground' : 'Only on the ground'}</span>` : esc(txt);
  const lk = p && p.lock ? `<div class="lkb">+${p.lock}<small>${p.lockAt >= s.R.lock ? 'TAP' : `Lock ${p.lockAt - p.lock} to ${p.lockAt}`}</small></div>` : '';
  const big = lk ? lk : p && p.dmg ? `<div class="dm">${p.dmg}${p.crit ? '<small>sure crit</small>' : p.sure ? '<small>no answer</small>' : ''}</div>` : '';
  return `<div class="card ${t.art} ${o.off ? 'off' : ''} ${o.live ? 'live' : ''} ${n < t.cost ? 'cheap' : ''}" ${o.attr || ''} data-u="${c.u}" data-id="${c.id}"><div class="pic" style="background-image:url(${artOf(c.id, at)})"></div><div class="co ${n > t.cost ? 'dear' : ''}">${n}</div>${n !== t.cost ? `<div class="was">was ${t.cost}</div>` : ''}${big}
  <div class="cn">${N(c.id, at)}${c.up ? '+' : ''}</div><div class="ty">${t.type}${!g && !ans && t.where !== '-' && t.where !== 'any' ? ` <i>${t.where}</i>` : ''}</div><div class="tx">${line}${c.up && txt !== '-' ? `<span class="upl">+ ${esc(t.up)}</span>` : ''}</div><div class="help"></div>${o.why ? `<div class="whyno">${esc(o.why)}</div>` : o.warn ? `<div class="whyno warn">${esc(o.warn)}</div>` : ''}</div>`;
}
function askBox(s, f, can) {
  const p = s.pend, know = has(f, 'Film Study') || (f.attrs.iq || 4) >= 10;
  if (p.kind === 'feint' && p.buck) return `<div id="ask"><h2>He BUCKS under you</h2><p>Pay ${p.pay} breath to keep your balance, or you cannot stop him getting up this turn.</p><div>${can('pay') ? `<button data-o="pay">Ride it out <b>${p.pay} breath</b></button>` : ''}<button data-o="take">Do nothing<small>keep your breath</small></button></div></div>`;
  if (p.kind === 'feint') return `<div id="ask"><h2>He FAKES with the shoulder</h2><p>Pay ${p.pay} breath, or you cannot answer his next punch.</p><div>${can('pay') ? `<button data-o="pay">React <b>${p.pay} breath</b></button>` : ''}<button data-o="take">Stay still</button></div></div>`;
  // S621 (player P1: "the panel says an answer card stops it 75 % and ends his turn", his only answer was Post and Frame, which
  // takes 2 off the hit and lets the turn go on): the line is about the answer cards he HOLDS. Each is tried on a copy.
  const softens = c => { const d = def(c); if (!d.soft) return false; const x = clone(s); return d.soft(x, 'A', x.pend, x.f.A.hand.find(h => h.u === c.u)) !== false; };
  const usable = f.hand.filter(c => answerWhy(s, 'A', c) === null), soft = usable.filter(softens).length, n = usable.length - soft;
  const [cn, cs, hn, hs, tn] = coverSays(s), cover = can('cover');
  return `<div id="ask"><h2>${know && p.card ? `${N(p.card, spot(s, 'B'))}: ` : ''}${HINT[p.hint] || 'He attacks'}</h2>
  <p>${p.paid ? `He paid <b>${p.paid} breath</b> for it.` : 'It cost him nothing.'} ${n ? `An answer card stops it ${stopPct(s, 'A')}% of the time${p.chain ? '' : ' and ends his turn'}.${soft ? ' A card that only softens it lets his turn go on.' : ''}` : soft ? `Your answer ${soft === 1 ? 'card softens' : 'cards soften'} it: his turn goes on.` : 'You hold no answer card for it.'}${p.hint === 'legs' ? ' Any kick that starts low may go high: a head answer is allowed against it too.' : ''}</p>
  <div><button data-o="cover" ${cover ? '' : 'disabled'}>${cn} <b>${coverCost(s)} breath</b><small>${cover ? cs : 'not enough breath'}</small></button>${wrestled(p) ? `<button data-o="hard" ${can('hard') ? '' : 'disabled'}>${hn} <b>${s.R.hardCost} breath</b><small>${can('hard') ? hs : 'not enough breath'}</small></button>` : ''}<button data-o="take">${tn || 'Take it'}<small>keep your breath</small></button></div></div>`;
}
export function hud(s, v, U) {
  const f = s.f.A, opts = U.live ? options(s) : [], mine = U.live && actor(s) === 'A', ask = mine && s.phase === 'answer', can = k => opts.some(o => o.k === k);
  let h = man(s, v, 'A') + man(s, v, 'B') + where(s, v, U.scene);
  h += `<div id="log"><div class="lt">FIGHT LOG</div><div class="ll">${U.lines.slice(-90).map(l => `<p class="${l.c}">${esc(l.t)}</p>`).join('')}</div></div>`;
  if (f.reading) h += `<div id="his"><div class="lt">HIS HAND</div>${s.f.B.hand.map(c => `<p data-hu="${c.u}">${N(c.id, spot(s, 'B'))}${c.up ? '+' : ''} <b>${cost(s, 'B', c)}</b></p>`).join('') || '<p class="none">He holds no cards.</p>'}</div>`;
  const C = U.chain.slice(-9), n0 = U.chain.filter(c => c.id).length;
  h += `<div id="chain" class="${U.turn === 'A' ? 'you' : 'him'}"><div class="ct">${U.turn === 'A' ? 'YOUR TURN' : 'HIS TURN'}</div>${C.map(c => `<div class="st"><div class="pic" style="${c.hide ? '' : `background-image:url(${artOf(c.id || 'hip-escape', c.at)})`}">${c.hide ? '?' : ''}</div><b>${c.hide ? c.hint : c.name}</b><em class="${c.c || ''}">${c.r || ''}</em></div>`).join('')}${n0 ? `<div class="sum"><b>${U.chain.reduce((a, c) => a + (c.d || 0), 0)}</b> damage<br>${n0} card${n0 > 1 ? 's' : ''}</div>` : ''}</div>`;
  if (ask) h += askBox(s, f, can);
  if (mine && s.phase === 'pick') {
    const p = s.pend, src = u => ['hand', 'disc', 'pile'].map(k => f[k].find(c => c.u === u)).find(Boolean);
    h += `<div id="pick"><h2>${{ throw: 'Throw away what you do not need', kick: 'Take any kick', disc: 'Take any card back' }[p.kind]}</h2><div class="row">${p.from.map(u => face(s, 'A', src(u), { live: true, attr: 'data-pick="1"' })).join('')}</div>${p.done ? '<button data-o="done">Done: draw</button>' : ''}</div>`;
  }
  // the buttons that are not cards
  const main = mine && s.phase === 'main', B = (o, t, n, tip, sm = '') => `<button data-o="${o}" ${can(o) && main ? '' : 'disabled'} data-tip="${esc(tip)}">${t} <b>${n}</b>${sm ? `<small>${sm}</small>` : ''}</button>`;
  h += '<div id="acts">';
  if (f.t.cradle) h += B('uncradle', 'Break the cradle', f.t.cradle, 'You cannot play a card until you do.');
  else if (s.ground) h += top(s, 'A') ? (letupCost(s, 'A') ? B('letup', 'Tear free and stand up', letupCost(s, 'A'), 'He has a hold on you: standing up out of it costs 1 breath for every 2 Lock.') : B('letup', 'Let him up', 0, 'Back to the feet at mid range.')) : B('getup', 'Get up', getupCost(s, 'A'), s.f.A.t.buck ? 'He cannot stop this one.' : `He can try to hold you down: ${s.R.hang}% for 1 breath, ${Math.min(95, s.R.hang + s.R.hard)}% for ${s.R.hardCost}. An answer card of his can stop it too.`,
      // S621 (P1: "when HE gets up the panel prints 50 % and 80 %; my button shows a price only"): his chance to hold you, on the button
      s.f.A.t.buck ? 'he cannot stop it' : s.f.B.breath < 1 ? 'he has no breath to hold you' : `he can hold you: ${s.f.B.breath >= s.R.hardCost ? Math.min(95, s.R.hang + s.R.hard) : s.R.hang}% at most`);
  else if (s.clinch) h += B('break', 'Break free', 2 + f.dead, 'Out of the clinch, back to mid range.');
  else h += B('in', 'Step in', stepCost(s, 'A'), 'One range closer.') + B('out', 'Step out', stepCost(s, 'A'), 'One range back. Takedowns and most punches do not reach long range.');
  h += `<button id="stop" class="${main && !opts.some(o => o.k === 'card') ? 'next' : ''}" data-o="end" ${main ? '' : 'disabled'}>End turn<small>${main ? `keep ${f.breath} breath to defend with` : ask ? 'answer him first' : U.turn === 'B' ? 'his turn' : ''}</small></button></div>`;
  // the hand
  const H = f.hand, n = H.length, W = n <= 7 ? 252 : 214, gap = Math.min(W + 12, (1880 - W) / Math.max(1, n - 1)), x0 = 960 - (gap * (n - 1) + W) / 2;
  h += `<div id="hand" class="${ask ? 'asking' : ''}">${H.map((c, i) => { const ok = opts.some(o => (o.k === 'answer' || o.k === 'card') && o.u === c.u); return face(s, 'A', c, { peek: s.phase === 'main' && s.turn === 'A' ? peek(s, 'A', c) : null, live: ok, off: !ok, why: main && !ok && says(TEXT[c.id], spot(s, 'A')) !== '-' ? blocked(s, 'A', c) : null, warn: main && ok ? trap(s, 'A', c) : null, attr: `style="left:${(x0 + i * gap).toFixed(0)}px;width:${W}px"` }); }).join('')}</div>`;
  // a turn with nothing left to play says so, and why (owner S619, a hand of three answers and an Armbar he could not pay: "i can't play anything here")
  if (main && !opts.some(o => o.k === 'card')) {
    const att = H.filter(c => TEXT[c.id].type !== 'Answer'), all = H.length - att.length, ans = H.filter(c => TEXT[c.id].type === 'Answer' && says(TEXT[c.id], spot(s, 'A')) !== '-').length, dead = all - ans, short = att.filter(c => cost(s, 'A', c) > f.breath);
    const needs = [...new Set(short.map(c => `${N(c.id, spot(s, 'A'))} needs ${cost(s, 'A', c)} breath`))], calm = att.length && f.t.calm ? 'you are catching your breath after Deep Breath, so your attacks wait until next turn' : '';
    const bits = [calm || (needs.length ? `${needs.join(', ')} and you have ${f.breath}` : att.length ? 'the cards you hold do not work from here (point at one to see why)' : ''), ans ? `your ${ans === 1 ? 'answer card is' : ans + ' answer cards are'} for his turn` : '', dead ? `${dead === 1 ? 'one answer card does' : dead + ' answer cards do'} nothing ${s.ground ? 'on the ground' : 'on the feet'}` : ''].filter(Boolean);
    h += `<div id="nomove">No card to play now${bits.length ? ': ' + bits.join('; ') : ''}. ${opts.some(o => o.k === 'getup') ? `Get up for ${getupCost(s, 'A')} breath, or end your turn.` : opts.some(o => o.k === 'break') ? 'Break free, or end your turn.' : opts.some(o => o.k === 'in' || o.k === 'out') ? 'Step in or out, or end your turn.' : 'End your turn.'}</div>`;
  }
  h += `<div id="piles">${f.pile.length ? `${f.pile.length} cards to draw` : '<b>0 cards to draw: a card that draws gives nothing this turn</b>'}, ${f.disc.length} used, hand of ${handMax(s, f)}</div>`;
  return h + `<div id="top"><button data-sys="speed">Speed ${U.speed}x</button><button data-sys="rules">How it plays</button><button data-sys="quit">Leave</button></div>`;
}

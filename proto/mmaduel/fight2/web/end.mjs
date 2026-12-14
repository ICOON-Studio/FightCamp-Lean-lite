// The end of a fight, a whole screen (S623, owner, on the strip at the bottom: "you need to make a screen for the end fight with the stats etc").
// First the big word over the man on the canvas (app.mjs, 'over'), then this: who won and how, both men with our holo lit by what they took,
// the rounds, the numbers as bars that face each other, each man's best turn as its cards, and one line on what decided it.
import { stats } from '../engine/stats.mjs';
import { N } from '../engine/words.mjs';
import { holo } from '../../web/holo.mjs';
import { artOf } from './scene.mjs';
import { esc, styleOf } from './hud.mjs';

export const WORD = { ko: 'KNOCKOUT', body: 'BODY SHOT', legs: 'LEG KICKS', tap: 'SUBMISSION', points: 'DECISION', draw: 'A DRAW' };
const HOW = { ko: 'by knockout', body: 'stopped by a body shot', legs: 'stopped on leg kicks', tap: 'by submission', points: 'on points', draw: 'level on points' };
const PAINT = { box: 'boxing', kick: 'kickboxing', wres: 'wrestling', bjj: 'bjj' };
const heat = n => (n >= 12 ? 'red' : n >= 4 ? 'amber' : null);

export function endScreen(host, s, btns) {
  const X = stats(s), w = s.over.w, won = w === 'A', pts = ['points', 'draw'].includes(s.over.how), fin = X.finish, names = { A: s.f.A.name, B: s.f.B.name };
  const man = (k, took) => { const f = s.f[k], me = k === 'A', b = X[k].best;
    return `<div class="em ${me ? 'you' : 'him'} ${w === k ? 'won' : w ? 'lost' : ''}"><div class="ep" style="background-image:url(img/${PAINT[f.art]}.webp)"></div><div class="eh">${holo({ h: 250, lit: { head: heat(took.head), body: heat(took.body), legs: heat(took.legs) } })}</div>
    <div class="en">${esc(names[k])}<small>${styleOf(f)}</small></div><div class="el">${f.hp > 0 ? `${f.hp} health left` : 'no health left'}</div>
    <div class="et"><b>Best turn: ${b.dmg} damage${b.lock ? `, Lock +${b.lock}` : ''}</b><div>${b.cards.slice(0, 7).map(c => `<i title="" style="background-image:url(${artOf(c.id, c.at)})"><u>${esc(N(c.id, c.at))}</u></i>`).join('')}</div></div></div>`; };
  const row = r => { const m = Math.max(r.a, r.b, 1), sub = /^to the/.test(r.name); return `<div class="er ${sub ? 'sub' : ''}"><b class="${r.a > r.b ? 'up' : ''}">${r.A}</b><span class="l"><i style="--w:${100 * r.a / m}%"></i></span><em>${r.name}</em><span class="r"><i style="--w:${100 * r.b / m}%"></i></span><b class="${r.b > r.a ? 'up' : ''}">${r.B}</b></div>`; };
  const rounds = s.score.map((r, i) => `<div class="${r[0] > r[1] ? 'y' : r[0] < r[1] ? 'h' : ''}"><small>Round ${i + 1}</small><b>${r[0]}-${r[1]}</b></div>`).join('') + (pts ? `<div class="tot"><small>Judges</small><b>${s.over.total.join('-')}</b></div>` : `<div class="tot"><small>Round ${s.over.round}</small><b>${WORD[s.over.how]}</b></div>`);
  host.onclick = host.onmouseover = null;
  host.innerHTML = `<div class="scr fin ${won ? 'win' : w ? 'loss' : ''}"><h1>${won ? 'You win' : w ? 'You lose' : 'A draw'}</h1>
    <h2>${HOW[s.over.how]}${s.over.level ? `: level ${s.over.total.join(' to ')}, and ${w === 'A' ? 'you have' : 'he has'} more health left` : pts ? ` ${s.over.total.join(' to ')}` : `, round ${s.over.round}`}${fin ? `: ${esc(N(fin.id, fin.at))}` : ''}</h2>
    ${man('A', X.B)}<div class="ec"><div class="rnds">${rounds}</div><div class="rows">${X.rows.map(row).join('')}</div><p class="why">${esc(X.why)}</p></div>${man('B', X.A)}
    <div class="bt">${btns.map((b, i) => `<button ${b[2] ? 'class="go"' : ''} data-b="${i}">${b[0]}</button>`).join('')}</div></div>`;
  host.onclick = e => { const x = e.target.closest('[data-b]'); if (x) btns[+x.dataset.b][1](); };
}

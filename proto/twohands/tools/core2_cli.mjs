// CLAUDE'S SIDE of a core2 bout (S582, owner: "can you play vs me ?"). Shows only what side 1 may see.
//   node proto/twohands/tools/core2_cli.mjs state            my hand, both fighters, range, the last exchange
//   node proto/twohands/tools/core2_cli.mjs wait              blocks until it is my turn to plan (he has planned, or a new bout)
//   node proto/twohands/tools/core2_cli.mjs shapes "AS|AG|D"   step 1: A attack, AG attack+guard, AS attack+step, D defence, S step
//   node proto/twohands/tools/core2_cli.mjs plan "stepin+jab|high|slip+cross"   step 2: beats split by |, a combined beat by +
import { CARDS, RANGE_N } from '../core/core2_rules.mjs';
const URL0 = 'http://127.0.0.1:' + (process.env.C2PORT || 8801), SIDE = 1, [cmd, arg] = process.argv.slice(2);
const get = async () => (await fetch(`${URL0}/state?side=${SIDE}`)).json();
const nm = (id) => CARDS[id]?.n || id;
function show(s) { if (s.none) return console.log('no bout yet');
  const me = s.f[SIDE], him = s.f[1 - SIDE], bar = (f) => `head ${f.head}/${f.headMax} body ${f.body}/${f.bodyMax} stamina ${f.st}/${f.stMax} guard ${f.gm}${f.broken ? ' BROKEN' : ''}${f.cool.length ? ' resting ' + f.cool.map((c) => nm(c.id)).join(',') : ''}`;
  console.log(`bout ${s.bout} seq ${s.seq} | round ${s.round} exchange ${s.ex + 1} | score me ${s.score[SIDE]} him ${s.score[1 - SIDE]} | ${RANGE_N[s.d]} (${s.d}) x=${s.x} | over ${s.over}${s.over ? ' winner ' + s.winner + ' ' + s.how : ''}`);
  console.log(`ME  ${me.n} (${me.style}) ${bar(me)}\nHIM ${him.n} (${him.style}) ${bar(him)} | his hand ${him.hand} cards | he has planned: ${s.planned[1 - SIDE]}`);
  console.log(`SHAPES mine ${s.myShapes ? s.myShapes.join(' ') : '-'} | his ${s.hisShapes ? s.hisShapes.map((x) => x || '?').join(' ') : s.shaped[1 - SIDE] ? 'set, hidden' : '-'} | I owe: ${!s.shaped[SIDE] ? 'SHAPES' : s.hisShapes && !s.planned[SIDE] ? 'PLAN' : 'nothing (waiting)'}`);
  console.log(`MY HAND: ${me.hand.map((id) => `${id}=${nm(id)}`).join(', ')} (+ basics stepin stepout high low rhand lhand)`);
  if (s.last) { console.log(`LAST: me ${s.last.plans[SIDE].map((b) => b.join('+')).join(' | ')}  ||  him ${s.last.plans[1 - SIDE].map((b) => b.join('+')).join(' | ')}`); for (const l of s.last.log) console.log(`  b${l.b + 1}: ${l.t}`); } }
if (cmd === 'state') show(await get());
else if (cmd === 'newbout') { const b0 = (await get()).bout || 0; let s; for (;;) { s = await get(); if ((s.bout || 0) > b0) break; await new Promise((r) => setTimeout(r, 1500)); } show(s); }   /* waits for the owner to start a bout */
else if (cmd === 'wait') { let s; for (;;) { s = await get(); if (!s.none && (s.over || !s.shaped[SIDE] || (s.hisShapes && !s.planned[SIDE]))) break; await new Promise((r) => setTimeout(r, 1500)); } show(s); }   /* returns when I owe a plan (or the bout is over) */
else if (cmd === 'shapes') { const sh = (arg || '').split('|').map((x) => x.trim()).filter(Boolean); const j = await (await fetch(`${URL0}/shapes`, { method: 'POST', body: JSON.stringify({ side: SIDE, shapes: sh }) })).json(); console.log(j.error ? 'ERROR ' + j.error : 'shapes set: ' + sh.join(' ')); }
else if (cmd === 'plan') { const plan = (arg || '').split('|').map((b) => b.split('+').map((x) => x.trim()).filter(Boolean)).filter((b) => b.length);
  const r = await fetch(`${URL0}/plan`, { method: 'POST', body: JSON.stringify({ side: SIDE, plan }) }); const j = await r.json(); if (j.error) console.log('ERROR', j.error); else { console.log('planned:', plan.map((b) => b.map(nm).join(' > ')).join(' | ')); } }
else console.log('state | wait | plan "a+b|c"');

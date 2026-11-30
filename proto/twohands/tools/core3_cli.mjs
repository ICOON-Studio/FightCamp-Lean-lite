// THE SEAT'S SIDE of a core3 bout (S586, DOLALIVE1): Claude, or a chat agent through a relay, in the corner opposite the owner.
//   node proto/twohands/tools/core3_cli.mjs help            the rules in ten lines (send once to a chat agent)
//   node proto/twohands/tools/core3_cli.mjs state           both boxers, the range, my cards, the last exchange
//   node proto/twohands/tools/core3_cli.mjs wait            blocks until I owe a plan (a new exchange or a new bout) or the bout is over
//   node proto/twohands/tools/core3_cli.mjs plan "slip+cross"        one beat; two cards joined by + (the order matters); beats split by |
// env: C3PORT (8803), C3WHO (the name shown in the corner: claude, dola)
import { CARDS, RANGE_N, TUNE, BEATS, TRAIT, reaches, cardCost, always, hurtHead, hurtBody } from '../core/core3_rules.mjs';
const URL0 = 'http://127.0.0.1:' + (process.env.C3PORT || 8803), WHO = process.env.C3WHO || 'claude', SIDE = 1, [cmd, arg] = process.argv.slice(2);
const get = async () => (await fetch(`${URL0}/state?side=${SIDE}&who=${WHO}`)).json();
const nm = (id) => CARDS[id]?.n || id, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const HELP = `PUNCHER'S CHANCE - a boxing card duel. You and he each choose ONE beat in secret, then both are shown.
A beat is one card, or two cards joined by + and the ORDER matters:
  stepin+jab = step, then punch from the new range | jab+stepout = punch, then step | high+jab = covered, the punch is your free hand
  slip+cross = a COUNTER: if his straight punch misses you, your cross lands +${TUNE.ctrPlus}
THE WHOLE FIGHT IS FIVE LINES:
1. A GUARD (high = head, low = body) stops the punches of its side. The hand that punches guards nothing against a cross, a hook or a heavy punch.
2. The FASTER punch lands first (jabs fast; cross, hooks medium; overhand, uppercut slow). A faster punch that lands stops his slow one.
3. SLIP beats straight punches, ROLL beats hooks: he misses and your punch behind it lands +${TUNE.ctrPlus}. Set for the wrong kind, his lands +${TUNE.missPlus}.
4. A FEINT uses up his Slip or Roll.
5. A punch at a man STEPPING IN lands +${TUNE.walkOnto}.
MOMENTUM pays for hooks (1) and the heavy punches (2); you earn it by landing jabs and making him miss. STAMINA pays for every card.
A counter or a heavy punch that leaves his head under the HURT mark is a KNOCKDOWN; three win the bout. Else the judges score 3 rounds.
Answer with ONE line: PLAN: <card>  or  PLAN: <card>+<card>   (card ids as listed under YOUR CARDS).`;
function cards(f, d) { const out = []; for (const id of [...f.hand, ...always()]) { const c = CARDS[id], cost = cardCost(f, id), why = cost > f.st ? 'no stamina' : (c.mo || 0) > f.mo ? 'no momentum' : c.t === 'S' && !reaches(f, c, d) ? `out of reach (needs ${c.reach.map((r) => RANGE_N[r]).join(' / ')})` : '';
    out.push(`${id} = ${c.n}${c.t === 'S' ? ` (${c.dmg} to the ${c.zone}, ${['', 'fast', 'medium', 'slow'][c.spd]}, ${c.line})` : c.t === 'R' ? ` (beats ${c.beats} punches)` : ''}, costs ${cost} stamina${c.mo ? ` + ${c.mo} momentum` : ''}${why ? ' - NOT NOW: ' + why : ''}`); }
  return out; }
function show(s) { if (s.none) return console.log('no bout yet');
  const me = s.f[SIDE], him = s.f[1 - SIDE], bar = (f) => `head ${f.head}/${f.headMax}${hurtHead(f) ? ' HURT' : ''}, body ${f.body}/${f.bodyMax}${hurtBody(f) ? ' HURT' : ''}, stamina ${f.st}/${f.stMax}, momentum ${f.mo}, guard ${f.gm}${f.broken ? ' BROKEN' : ''}`;
  console.log(`bout ${s.bout} | round ${s.round} of 3, beat ${s.ex + 1} of ${BEATS[s.beats].exch} | rounds won: me ${s.score[SIDE]}, him ${s.score[1 - SIDE]} | knockdowns scored: me ${s.kds[SIDE]}, him ${s.kds[1 - SIDE]} | RANGE: ${RANGE_N[s.d]}${s.over ? ` | BOUT OVER: ${s.winner < 0 ? 'a draw' : s.winner === SIDE ? 'I WON' : 'HE WON'} (${s.how})` : ''}`);
  console.log(`ME  ${me.n} (${me.style}; ${TRAIT[me.style]}): ${bar(me)}\nHIM ${him.n} (${him.style}; ${TRAIT[him.style]}): ${bar(him)}`);
  if (s.last) { console.log(`LAST EXCHANGE: I played ${s.last.plans[SIDE].map((b) => b.map(nm).join(' then ')).join(' | ') || 'nothing'}; he played ${s.last.plans[1 - SIDE].map((b) => b.map(nm).join(' then ')).join(' | ') || 'nothing'}`); for (const l of s.last.log) console.log(`  ${l.t}`); }
  if (s.over) return;
  console.log(`YOUR CARDS (range ${RANGE_N[s.d]}; a step in or out changes it before your punch if the step is first):\n  ${cards(me, s.d).join('\n  ')}`);
  console.log(`HE CAN THROW from here: ${him.hand.filter((id) => CARDS[id].t === 'S' && reaches(him, CARDS[id], s.d) && cardCost(him, id) <= him.st && (CARDS[id].mo || 0) <= him.mo).map(nm).join(', ') || 'nothing'}`);
  console.log(s.planned[SIDE] ? 'I have planned; waiting for him.' : `I OWE A PLAN (up to ${BEATS[s.beats].slots} beat${BEATS[s.beats].slots > 1 ? 's, split by |' : ''}).`); }
if (cmd === 'help') console.log(HELP);
else if (cmd === 'state') show(await get());
else if (cmd === 'wait') { let s; for (;;) { s = await get(); if (!s.none && (s.over || !s.planned[SIDE])) break; await sleep(1200); } show(s); }
else if (cmd === 'plan') { const plan = (arg || '').replace(/^\s*PLAN:\s*/i, '').split('|').map((b) => b.split('+').map((x) => x.trim().toLowerCase()).filter(Boolean)).filter((b) => b.length);
  const bad = plan.flat().find((id) => !CARDS[id]); if (bad) { console.log(`ERROR unknown card "${bad}" - use the ids listed under YOUR CARDS`); process.exit(2); }
  const j = await (await fetch(`${URL0}/plan`, { method: 'POST', body: JSON.stringify({ side: SIDE, who: WHO, plan }) })).json();
  if (j.error) { console.log('ERROR', j.error); process.exit(2); } console.log('planned:', plan.map((b) => b.map(nm).join(' then ')).join(' | ')); }
else console.log('help | state | wait | plan "slip+cross"');

# SETUP1 critic B (code-checked) - a mechanism for SETTING UP moves in a card fight (balance and depth only)

You are a fresh critic. Nobody has played this; DO NOT score fun. Score BALANCE (1-10) and DEPTH (1-10) only. The bar for a
mechanic to stay is 7 on depth.

## The game
Puncher's Chance is a boxing (later MMA) card fight inside a gym-management game. Two fighters, 3 rounds of ~10
exchanges. In an exchange one man LEADS: he plays up to 3 punch cards in order (a feint counts as one) with steps (in / out)
between them. The other DEFENDS: he sees the first punch and how many follow, and picks ONE answer for the exchange - block
high, block low, slip (beats straight punches), roll (beats hooks), step back, trade (punch back), clinch, take it - each costs
stamina and shows its odds. Every card shows numbers: hit %, crit %, damage, crit damage, stamina cost. Light punches (jab,
body jab, stiff jab) cost 1, medium 2, heavy 3. Head and body have health; under half head = hurt (crits easier); a crit on a
hurt head can knock down. Ranges Long / Mid / Close change which punches reach. Styles: out-fighter (reach, slips, a check
hook at Mid), pressure fighter (power, body work, stamina), counter-puncher (defence, counters). A bot reads habits. Owner
rules: the fight rewards THINKING, not guessing; something visible to react to; numbers on every option; icons + numbers, no
sentences on the fighters; no hidden simultaneous picks; few clicks. The MMA version adds kicks, a clinch with ties,
takedowns and a ground game with positions and submissions.

## The owner's ask
"maybe find a good mechanism for setting up moves , it is usefull for all disciplines".

## The mechanism
THE MARK (proposed; built only in a test copy, OFF in the game):
- A LIGHT punch of the leader (jab, body jab, stiff jab) that the defender answers with his defence - a Block of that zone,
  a Slip of a straight to the HEAD, a Roll of a hook - leaves a MARK on him, named for where his defence went: HIGH, LOW,
  SLIP, ROLL. It is set whether the defence worked or not.
- The mark opens its HOLE: HIGH -> body punches; LOW -> head punches; SLIP -> hooks and uppercuts; ROLL -> straights. A
  medium or heavy punch of the setter into the hole gets +10 crit, and the answer that covers the hole is 15 worse.
- Throwing into the hole cashes the mark (gone, landed or not). Light punches never cash, heavy ones never set.
- It lasts 2 exchanges after the one that set it; one mark on a man at a time; a successful Step back or a held Clinch
  clears it; the round bell clears it. An OFF option: the same mark set twice while live doubles (x2), never more.
- Screen: a chip on the marked man's panel (arrow icon + word + exchanges left, "LOW 2"); a gold edge and a "+10 he was set
  up" line on the setter's cards that cash it; "-15" on the defender's answer that covers the hole. No click is added.
- MMA on paper: low kick checked -> LOW -> head kick; jab blocked high -> HIGH -> takedown / body kick; sprawl -> LOW -> head
  kick / knee; pummel -> FRAMED -> knee / trip; on the ground a light strike blocked -> HIGH -> pass / arm lock. A position
  change also clears the mark.
Two other designs were considered and not picked: CONDITIONING (a visible strip of the last 3 first-punch kinds; a switch
after two the same pays +15) and THREAT PAIRS (a fixed table, jab <-> body jab, low kick <-> head kick: playing one makes its
partner cheaper and +10 crit next exchange).

## Numbers
Measured by bots (4 seeds, 180 bouts a seed, two bot strengths; a second-level bot "two-step" thinks one move deeper):
| | OFF, one-step bot | ON (tuned), one-step bot | OFF, two-step bot | ON (tuned), two-step bot |
|---|---|---|---|---|
| styles out / pressure / counter (bar 45-55) | 49.3 / 46.5 / 54.5 | 47.8 / 50.3 / 51.8 | 45.8 / 50.8 / 53.8 | 51.0 / 50.8 / 48.3 |
| pairings out v pressure / out v counter / pressure v counter | 53.0 / 45.3 / 45.5 | 47.0 / 49.0 / 47.3 | 47.8 / 43.3 / 49.0 | 53.8 / 48.5 / 54.8 |
| worst fixed line (bar under 10) | random 8.0 | random 9.0 | - | - |
| marks a bout: set / cashed / cashed and landed | - | 5.7 / 1.6 / 1.0 | - | 5.5 / 1.6 / 1.0 |
| marks cleared by a reset / expired, a bout | - | 0.1 / 1.9 | - | 0.2 / 1.8 |
| payoff's share of all damage | - | 4.8% | - | 4.8% |
| ending early | 33.8% | 36.8% | 36.8% | 41.0% |
| exchanges a bout | 27.2 | 27.0 | 27.2 | 26.7 |
A fixed habit "always set up" (every combination opens with a light punch, then throws into the hole when it can) beat the
plain bot 56% and 54% (bar under 55). A habit "never let him mark me" (never answers a light punch with the defence that
marks) lost: 33-39%. The thinking premium: the two-step bot beats the one-step bot 56% with the mark and 56% without; the
deep bot (plays the next exchange too) beats the one-step bot 44.5% with the mark, 37% without. First version (crit +15,
slipping a body jab also marked) put the pressure fighter at 44.5% and the out-fighter's / counter-puncher's hooks took 89%
of the payoffs; the tuned version above cut both.

## The rule as code (check it against the text above; name any place the code and the text disagree)
```js
export const HOLE = { high: (c) => c.zone === 'body', low: (c) => c.zone === 'head', slip: (c) => c.line !== 'straight', roll: (c) => c.line === 'straight' };
export const HOLEDEF = { high: (a) => a.t === 'block' && a.zone === 'body', low: (a) => a.t === 'block' && a.zone === 'head', slip: (a) => a.t === 'roll', roll: (a) => a.t === 'slip' };
export const cashes = (G, k, id) => { const m = markOn(G, 1 - k); return !!m && CARDS[id].w >= 2 && HOLE[m.kind](CARDS[id]); };
export const markKind = (c, a) => (!a ? null : a.t === 'block' && a.zone === c.zone ? (c.zone === 'body' ? 'low' : 'high')
  : a.t === 'slip' && c.line === 'straight' && (!TUNE.markSlipHead || c.zone === 'head') ? 'slip' : a.t === 'roll' && c.line === 'hook' ? 'roll' : null);
// in the odds of a punch: crit += markCrit * lv when it cashes; the covering answer's stop chance -= markPen * lv
// after a punch is thrown (not short): if it cashed -> the mark is removed; else if it is the leader's light punch and his answer
//   went for it -> o.mark = { kind, lv: 1 (x2 with markStack when the same kind is live), n: markN + 1 }
// end of every exchange: n - 1, gone at 0; a successful step back / held clinch / the round bell removes it
// the bots: value(state) += 2 x (mark level on the opponent - mark level on me)
```
Light cards: jab (straight, head), body jab (straight, body), stiff jab (straight, head). Medium/heavy: cross (straight head),
left hook / right hook (hook head), check hook (hook head, reaches Mid), overhand (hook head), uppercut (up head), left body
hook (hook body).

## Return
1. BALANCE x/10 and DEPTH x/10, each with the 2-3 reasons that decide it.
2. Which options this mechanism is missing, which are useless, and what each option changes for the player.
3. Does it work the same for kicks, the clinch and the ground? Where does it break?
4. The dominant line you would play against it, and the counter to that line.
5. **To reach 10/10**: the concrete changes, most important first, each specific enough to build.
Write in plain words. Do not copy text from any game.

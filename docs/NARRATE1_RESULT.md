# NARRATE1 - a narrator for the card fight (S597)

Owner S597, on the card fight: "i want you to improve the narration of what is happeniong the strip is too small and yo do
not have narrator maybe you can come up with some smart design".

## His rules that bind the design
- "deckbuilding games have a tone of effects the do not use the text like that" (S593): the narrator does not replace the
  effects. FX moments (crit slab, knockdown, lead change) stay as they are; the narrator is the booth beside them.
- "i told you do not put text or anything near the fighters" (S562): every narrator panel sits clear of the men (left of
  x 500, the bottom strip, or the right rail).
- "you do not need to spell everything out for the player" / "if more things are needed use the fucking tooltip" (S545):
  one short line each; the numbers go to the hover.
- "your tooltips are crap" (S596): our own styled hover panel (the page's data-tip), never the browser's title.
- "add a changelog with every fix showing which version we running" (S565): a version.js line with every page change.

## 1. Study - what makes commentary feel smart (numbers, not essays)
Sources: SOUND_BENCHMARK_S385 (reviews of FNC, Undisputed, EA UFC, SF6, FIFA), G97_BROADCAST_LAYER (real broadcast lines
and the CompuBox card), J49 (FM's match viewer). Labels as in those studies; INFERENCE = our reading.

| Game | What it does | What we take |
|---|---|---|
| Fight Night Champion | Two-man booth (play-by-play + colour), praised; reviews say the lines repeat far too often | two voices, a hard no-repeat rule |
| Undisputed (2024) | Commentary called repetitive, boring, sometimes WRONG or out of sync | every line bound to the rules' own text; never a guess |
| EA UFC 3 | 92 hours of one commentator's lines | we cannot buy volume, so we buy silence: talk less, never repeat |
| EA sports audio (Durity) | commentary must be right "99.9%" of the time | the analyst only speaks when a rule reason exists |
| Street Fighter 6 | Real Time Commentary: play-by-play + colour, colour can be switched off | a COMMENTARY on/off chip |
| Football Manager 26 | Text commentary + one bold key-moment line; Dynamic Highlights show MORE in dramatic games, fewer at 4-0 | big caption for the big moment, quiet in a dull exchange |
| G97 broadcast | the WHY lines are stats: "landed 8 of 21 jabs", "42% of landed were body shots"; cap 8 numbers on a card | round story = a reason + one number pair |
| Slay the Spire / Balatro (INFERENCE, play knowledge) | moments are effects + icons, the number pops; words only in hover | result icons on the rail rows; the effect layer untouched |
| Punch Club (J49) | cut interactive fighting, a log of what happened | the per-exchange row log (look C) |

Our edge (SOUND_BENCHMARK_S385 point 3): the bout is settled before it is shown, so the narrator can never say something
false and can know the big moment before it plays.

What makes it feel smart, as rules for narrate4.js:
1. It says WHY, from the rules: the crit's parts ("+15 counter", "he is punching", "a crit on a hurt head"), the answer that
   did not fit the punch (a slip beats straight punches only; a roll beats hooks; a block covers one zone), the habit (the
   same answer three times running, punished), tired / hurt crossings, a lead held three exchanges.
2. It foreshadows: "Iron is hurt - a crit on him now can put him down" (the rules' knockdown condition, said before it happens).
3. It varies: 2-4 spoken variants a line; no file plays twice in a round (measured: 0 repeats in 198 rounds).
4. It stops talking: the analyst speaks at most every second exchange unless the moment is big; a crit or knockdown speaks
   on its own beat and the exchange-end line then stays silent.

## 2. Design - three looks on his look C (board Q-S294-374, "Narrator: which look?")
Sheet: ops/previews/s597_narrate1/sheet_narrator_looks.png (each look mid-round and at the bell; frames *_ex.png / *_bell.png).
- A BOOTH SLABS: a big yellow play-by-play slab + an analyst card on the left of the ring; hover = the numbers.
- B BROADCAST BAR: a TV lower-third bar over the exchange cards + the analyst box on the right (replaces "HE MISSED...").
- C STORY RAIL: a rail on the right, one sofa-readable row per exchange (card pictures, result icon, one line); the newest
  row is open and says why. This is "the strip bigger" in its most literal form.
Every look: COMMENTARY ON/OFF chip, round story at the bell (who won it + why with one number pair), fight story on the end
panel (who and how / the turn / the pattern).

## The narrator (proto/twohands/narrate4.js, 200 lines, pure: no DOM)
newNarrator / onLine (a crit, knockdown, guard break or bitten feint speaks on its own beat) / onExchange (play-by-play +
analyst + the rail row) / onRound (bell) / fightStory (end). It reads the same log lines the strip reads and writes nothing
back (no feedback loop). Check: `node ops/previews/s597_narrate1/narrate4_check.mjs [show=1]` plays every fixture bout
(tests/fixtures/fight4: default, switches, corner, startlong, edge):

    bouts 91 exchanges 1788 rounds 198 | repeats in a round 0 | bad lines 0 | no play-by-play 0
    analyst lines 1129 (63% of exchanges) | voice lines 3405 (17.2 a round)
    NARRATE4 CHECK PASS

A sample (Silk v Iron, round 1): "Iron sells the feint - Cross, Body Jab lands!" / WHY "The feint pulled Silk's defence
early - the real punch found him." ... BELL "Round 1 to Silk, 10-9 | The heavier work won it - points 26 to 11." ... END
"Silk wins by the judges. / Iron went to slip 8 times."

## The voice
No commentator was in the kept cast (VOICE_CAST_S434: announcer Roger, corner Callum, guide Bill), so two new Ludo speech
presets, never real commentators: play-by-play **Eric** ("live boxing commentator, excited, fast"), analyst **George**
("boxing analyst, calm, knowing"). 51 keys, 106 lines (BANK in narrate4.js), made by
`ops/previews/s597_narrate1/make_voice.mjs` into proto/twohands/snd/voice/*.ogg + voice.json (the keys with files).
Cost 106 credits (balance 421.01 -> 315.01). Mono 48 kHz Vorbis, loudness-normalised to -20 LUFS (raw spread was -26 to
-16), true peak <= -1.9 dB, 1.1-4.3 s, no clipping. All UNHEARD by him: the voices are my pick; if one grates, the sound
board swap is one CAST line + a re-run.
Names are said only for Silk / Iron / Ghost (round, knockdown, win); any other boxer falls back to "he".

## 3. Page build
WAITING: HUDC1 phase 1 owns fight4.html / fight4_hud.js / version.js until it commits (no HUDC1 commit at 13:16).

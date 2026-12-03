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

## 3. Page build - v0.597.2 (fight4.html on HUDC1's look C, da6058d)
**Which look:** he has not answered Q-S294-374 yet. The brief's fallback (two fresh critics score clarity) could not run:
starting a critic session from this worker tab was refused by the permission check, and I did not work around it. So the
page builds ALL THREE on one narrator and one DOM - `fight4.html?narr=a` (booth slabs), `?narr=b` (broadcast bar), `?narr=c`
(story rail), `?narr=0` (off) - and the default is **C, the story rail**: it is the literal answer to "the strip is too small"
(one sofa-readable row per exchange with the cards as pictures and the result as an icon), it keeps the left of the ring
and the bottom strip as HUDC1 built them, and nothing of it sits near the men (x >= 1410, the men end ~1250). When he picks,
the default is one word in fight4.html (`|| 'c'`).

What is on the page (narrate4.js, 290 lines; fight4.html +6 lines: import, one booth, NAR.line(e) after each picture,
NAR.start in start(), the story under the result):
- PLAY-BY-PLAY: a crit, a knockdown, a guard break or a bitten feint is said the moment its picture has played; the
  exchange's line when the lead line comes ("Silk stops the combination with the Check Hook! Silk leads now.").
- ANALYST (WHY): under it, from the rules' own words; hover shows the numbers (the crit's parts, the roll, his answers so far).
- THE RAIL (look C): the exchange now playing on top, open, with its why; the 4 before it under it, each with the card
  pictures and a result icon. At the bell a gold row: "Round 1 to Iron, 10-9" + why ("The heavier work won it - points 26 to 11").
- END PANEL: the fight story under the result (who and how / the turn / the pattern).
- VOICE: two voices queued one at a time (a knockdown or crit cuts in, at most 3 waiting), volume 0.85 (the page has no
  punch sounds yet); COMMENTARY ON / OFF chip at the top right, remembered (localStorage f4comm). The rail and the slabs step
  back (opacity .12) while HUDC1's CRIT! slab or hit counter is up on their side.
- HUDC1's small ringside line is hidden while a narrator look is on (the narrator says it bigger); its punch caption stays.

Checks (all green):
- `node ops/previews/s597_narrate1/narrate4_check.mjs` -> 91 fixture bouts, 0 repeats in 198 rounds, NARRATE4 CHECK PASS.
- `python ops/previews/s597_narrate1/narr_play.py <out> <a|b|c> fast 80` (random legal clicks, whole bouts, Edge headless at
  1920x1080): c 12 bouts / 522 voice lines, a 12 / 534, b 14 / 551 - **repeats inside a round 0, page errors 0** in all three.
- Real speed: stills ops/previews/s597_narrate1/page_c_rail.png, page_a_booth.png, page_b_bar.png.
- FILM WITH THE VOICE: ops/previews/s597_narrate1/narrate1_film_c.mp4 (73.5 s, look C, real speed, 20 voice lines laid on
  at the times the page played them - the frames are screenshots, about 2.4 a second, so the motion is choppy; the timing of
  words to pictures is the real one). Not committed (ops/previews is git-ignored): it is on disk for the main session.
- The local page server (8797) refuses some animation frames under load (img/anim/*, img/layers/*): seen in every run,
  not from this change.

**Critic score (acceptance: "do I understand what happened and why", bar 7): NOT DONE** - the critic launch was refused
in this tab (see above). The main session should run one fresh critic on the film + the three stills.

## Phase 2 (.exe)
Waits on EXCHFLOW2 (no EXCHFLOW2 commit yet at 13:47). Plan, same lines and files: scripts/ui/fight4/Fight4Narrator.gd reads
the same log lines (the GDScript rules write the same fields - GODOTFIGHT1A's fixtures prove it), BANK copied as a const,
voice files copied to assets/audio/voice/narr/, one AudioStreamPlayer on the Voice bus under the punches; the hook is the
screen's per-line callback; tests/fight4_screen_test.gd + the parse gate.

## Where it stands (13:59)
- Steps 1-3 done and pushed (d4efd17): study, three looks on the board (Q-S294-374), page v0.597.2 with the voice, 0 repeats.
- Not done here: the fresh critic score (bar 7) - the critic launch was refused in this tab; the main session runs it on
  ops/previews/s597_narrate1/narrate1_film_c.mp4 + page_*.png.
- Phase 2 (.exe) not started: EXCHFLOW2 has no commit yet and is editing scripts/ui/fight4/* in this checkout right now
  (Fight4Screen.gd, Fight4Show.gd, Fight4Ring*.gd modified, uncommitted). The .exe already has a pure Fight4Ringside.gd and
  Fight4Sound.gd (EAR RULE: only kept files play), so the port is one pure Fight4Narrator.gd (BANK + the same rules), a
  match fixture against narrate4.js, and one call in the screen's line loop (Fight4Screen.gd ~line 395, beside sound.line(e)).
  Re-launch NARRATE1 phase 2 once EXCHFLOW2 lands.

NARRATE1 BLOCKED: phase 2 (.exe narrator) waits on EXCHFLOW2's commit; the critic score needs the main session (critic launch refused in this tab)

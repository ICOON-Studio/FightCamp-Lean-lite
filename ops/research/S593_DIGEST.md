# S593 digest (2 Dec 2026, Opus 5.5)

## His words, in order, and what each became
1. "free up some menory" (ArcheAge running, 1.2 GB free) -> stopped six finished console workers (FIGHT4PIC3/4,
   LAYERCLEAN1, ANIMOANS1, FIGHT4MMA0, RUNDESIGN1; all archived DONE) -> 5.3 GB free. First try was refused by the
   permission check; his "Yes, stop them" cleared it.
2. Q-S294-364 answer: "where is the resolution of the cards shown , i wnat to see the resolution per beat formboth
   fighters what they played"; C529 "where is the discard/cooldown pile ?"; "you cut the announcer and the text box that
   was describing the fight" -> mock-up v3 (`ops/previews/s591_cardart/mock/fight_screen_v3.*`): ringside line, LAST
   EXCHANGE BEAT BY BEAT (a column a beat, a row for each man), cooldown pile at the end of the hand; then "remove the word
   answer" -> done. Board Q-S294-365.
3. C528 "rear hook is wrong", then "wtf is this on the glove ?", "stillnot right and goloves are terrible", "the blue guy
   is way taller", "wtf is this hump" -> final `ops/previews/s591_cardart/picks2/rhook.png` (from rawg/rhookG2-v1).
   ROOT CAUSE: `--reference-image jab_cel.png` made Ludo copy the JAB composition on every repaint. METHOD that works:
   render our rig so the arm shape shows (`tools/pics2d_anim.gd only=blue_rear_hook_landed offs=0.0 south=blue range=2
   yaw=-20 set=e`; set e = red 183 cm v blue 179 cm, added to `tools/pics2d_set.gd`), crop + mirror, `ludo image edit
   --image-type generic` with NO reference (restyle only), then a second edit naming WHO is hit, then fix faults (the hump)
   with one-change edits. Lead hook / uppercut tried the same way: NOT sent (the lead hook arm is ~140 deg in our clip, the
   uppercut leans back) - they need a better pose of our animation (CARDPOSE2). Memory updated.
4. "these needs to be shown with visual special effects deckbuilding games have a tone of effects the do not use the text
   like that" -> FX1: `proto/twohands/fx.js` + `fx_demo.html` (http://127.0.0.1:8797/fx_demo.html): a slammed title ribbon
   above the fighters, flash, burst, shake, sparks, hurt pulse; choice cards rise and glow; the rule as icon badges and the
   cost as a gem; words in tooltips. Stills with headless Edge `?m=<kind>&t=<s>`. Memory feedback_effects_not_text_s593.
5. "can you explain why the exhange cut ..." / "where are the rest of my punches ? how he countered? i still see no speed
   indicator , why i have the lead again ?" -> explained (the press window after a crit; a TRADE lands before a punch no
   lighter than it and stops the combination; a crit takes the lead). Page fixes written: `ops/research/FIGHT4CLEAR1_S593.md`.
6. "where is the feint card ?" -> FEINT1 built OFF and measured (`docs/FEINT1_RESULT.md`): B with one feint a round:
   readLine 53 -> 44, feinter 48, styles 49/53/48 and 51/51/48, pairings 48-53.
7. "the guy who clinch should not have the lead" then "THEN YOU HAVE NOT DESIGN THE MECHANISM CORRECTLY" -> he was right:
   the clinch's only reward was the lead. CLINCH2: a survival move (stops the combination, the holder gets his breath and
   4 head back, the leader keeps the lead, the referee warns at the 2nd hold and takes a POINT at the 3rd); bot prices the
   point. Four seeds n=60: every style 42-58, clinches 1.7 a bout. Chosen with the feint; both ON with the page.
8. "WHY YOU DO NOT USE CONSOLE-CODE" / "you opened console windows on the previous session" -> the auto-mode check had
   refused the launch earlier this session; on his explicit word the same command went through. MMACRIT1-B and
   RUNDESIGN2 launched (tabs "MMACRIT1-B critic", "RUNDESIGN2 worker").

## Collected
- ROADCRIT1-A: balance 3, week 4/5, road 5/5 (dangerous 24% belts, rest-when-hurt always right, premium +5.5). With B
  (DONE S592) both under 8 -> RUNDESIGN2 (brief `TASK_RUNDESIGN2.md`, running).
- MMACRIT1-A: balance 4, whole 6/5 (shoot-under-every-strike 80% v the boxer; Catch dead). B running.
- Arena FIGHT4ST1 (PR 480, closed): BOT.stVal / breathVal OFF; PLAN candidate NO; the deep bot 66.5 -> 45.5 against it.
  Three-way merge with FEINT1/CLINCH2 (line endings differ - normalize to LF before `git merge-file`).
- The roll at half size (`ops/research/ROLLHALF_S593.md`): Mid reads, Close still overlaps; not merged (page owner).

## Traps
- Python `/tmp` is not bash `/tmp` on this PC (`cygpath -w /tmp/x`).
- `review_add.py --supersedes` is a PREFIX: "2026-12-02_07" marked three unrelated posts older (fixed by hand in their
  manifest.json). Use the full batch name.
- `git merge-file` across CRLF / LF files gives one whole-file conflict: strip `\r` first, write back with CRLF.
- The level-2 sims take ~15 min each at n=30; a level-1 study at n=60 x 4 seeds ~25 min for two configs in parallel.

## Running at the end
ANSWERPICS1 (owns fight4.html + version.js, uncommitted edits in the tree), MMACRIT1-B, RUNDESIGN2. John's research
queue (seat out until 3 Dec).

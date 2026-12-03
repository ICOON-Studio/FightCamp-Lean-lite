# HOLOHUD1 - the fight screen's HEAD / BODY bars are the holo fighter now (S596)

Owner, board Q-S294-367 ("Needs changes"): "remove the bars and put the holo gfighter and link the numbers to head and body".
Worked in the main checkout (E:\FightCamp\Lean): the screen test was green there, so no separate worktree was needed.

## What changed
- Each side plate (his left, the opponent's right, y 436-620) shows the boxer's muscle holo (BodyHolo) on the ring side of
  the plate, where the two bars were. Men's bout: holo_m; women's bout (Fight4Set.women, career or forced): holo_f.
  The figure is shown head to mid-thigh, larger, above the chips row, so no chip covers it.
- "HEAD 71 / 122" and "BODY 65 / 67" stand beside the holo, each with a thin line to its part (head / ribs), all inside the
  plate (nothing in the ring). The head and torso glow by what is left (BodyFigure's way: calm when full, then warm, then
  red; the HURT band starts exactly at the rules' hurt line, where the HEAD HURT / BODY HURT chips appear). The number and the
  word turn red at the hurt line.
- A hit: the number runs down (0.35 s tween), swells once, and the part blinks on the holo (BodyFigure.hit, blink).
- Hover the number or the part itself: the help the bar had (head_tip / body_tip, same words, Fight4Tip panels).
- Chips (STAMINA, GUARD, HEAD HURT, TIRED, FEINT, HOLDS, DOWN), the knockdown, the end panel, career mode and TITLE > NEW
  FIGHT are unchanged.
- WHAT IT COST (result page): the figure's body is picked by the boxer's sex (ResultRounds.body_of): a man's body handed to a
  woman gives way to her own, and the other way. BodyHolo.holo_for / portrait take an optional sex that wins over the stem.
  Note: on today's tree Lucy's result page already drew holo_f (the still below); I could not reproduce the S596 male holo,
  so this is a guard that makes it impossible, with a test.

## Files (lines)
- scripts/ui/fight4/Fight4Holo.gd - NEW, 191 (the holo per side, kept across refreshes so the numbers tween)
- scripts/ui/fight4/Fight4Hud.gd - 377 (bars out: _bar removed, body_tip added, holos built and fed; name and style text kept
  clear of the holo column)
- scripts/ui/BodyHolo.gd - 61 (sex pick only)
- scripts/ui/ResultRounds.gd - 335 (WHAT IT COST figure pick: body_of)
- tests/fight4_holo_check.gd - NEW, 130 (the HOLO checks)
- tests/fight4_screen_test.gd - 471: ONE added line (calls the holo check at the pick) plus the STATEHELP check reading the
  HEAD help off the holo's HEAD number (two lines changed: the loop also walks hud.holos[1], and meta "part" before "bar").
  Nothing reordered.
- tools/holohud_still.gd - NEW, 180 (the stills below; hidden desktop only)

## Pass lines
- tests/fight4_screen_test.gd ->
  - `HOLO cost lucy_from_male=mh_boxer_11 lucy=mh_boxer_11 josh_from_female=mh_boxer_01 holo=holo_f`
  - `HOLO sides=2 bars=0 checks=16 bad=0 pulses=30 figure=holo_m,holo_m` (numbers = G.f[k].head / body at every lead and at the end)
  - `HOLO women figure=holo_f,holo_f checks=3 bad=0`
  - `STATEHELP tired=1 head=1 cannot_kd=1`, `TIPS builtin=0 overlap=0 outside=0 ring=0 hovers=366`
  - `RUNS missing=0 ...`, `RUNS women missing=0 ...`
  - `FIGHT4_SCREEN failures=0 exchanges=30 rounds=3` (BOUNDS at 1080 and his 945: none outside)
- tests/fight4_career_test.gd -> `FIGHT4_CAREER failures=0`
- tests/fight4_she_test.gd -> `FIGHT4_SHE failures=0`
- tests/fight4_rules_match_test.gd -> `FIGHT4_RULES_MATCH failures=0 bouts=33 lines=6203`
- tests/result_tabs_test.gd (touches ResultRounds) -> `RESULT_TABS failures=0`
- Red before: on the old tree the holo check has no hud.holos to read (no holo, the bars), so the HOLO line cannot print.
- Feedback loop check: the same seed plays the same log (the screen test's SOUND_OFF and women's bout match the first bout's
  log and exchanges); no rules file touched.

## Stills (hidden desktop, opened and checked)
- ops/previews/s596_holohud/holohud_a_lead.png - men's house bout at the first lead (both holo_m, full numbers, calm)
- ops/previews/s596_holohud/holohud_b_head_shot.png - right after a head shot took Silk to 71 / 122 (under the hurt line):
  HEAD word and number red, the head flashing red on the holo, HEAD HURT chip
- ops/previews/s596_holohud/holohud_c_women_career.png - Lucy v Maria, career fight night: both holo_f
- ops/previews/s596_holohud/holohud_d_result_cost.png - that bout's result page: WHAT IT COST draws holo_f for Lucy

## What I fixed after looking
- First stills: the full-height holo stood beside the chips row, and on a busy plate (BODY HURT, FEINT READY, DOWN) the chips
  ran over the holo's legs on both sides. Now the figure is shown head to mid-thigh, bigger, in a column above the chips row;
  the chips row has its full width again.
- First head-shot still caught a bout that ended on a body shot (no head hurt): the still tool now tries further seeds until
  a head shot takes a head under the hurt line (seed 4339).

## Not done / notes
- No export (the main session exports). No rules file edited.
- The house stills came out 1920x1030 (the hidden desktop's window); the stage is centred the same as at 1080.

HOLOHUD1 DONE

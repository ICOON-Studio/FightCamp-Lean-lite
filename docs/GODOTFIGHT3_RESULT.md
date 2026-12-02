# GODOTFIGHT3 - the fight screen in the .exe, third pass: it SOUNDS like a fight, and the two panels he reads (S596)

The game screen (TITLE > NEW FIGHT) now has sound (punches at the frame they land, steps, bells, the crowd, the corner, the
button clicks) and the two page panels that were missing: RINGSIDE (top left) and HIS PICKS (top right). Rules, bot and the
flow did not change (scripts/rules/fight4, scripts/audio, assets/audio, proto/twohands not touched).

## Files (lines; none over 500)
- scripts/ui/fight4/Fight4Sound.gd (142) - new: which sound for which moment, through Sfx / SoundBank only; counts every
  sound asked for (played) and every id with no kept file (missing); pace 0 = count only, nothing plays.
- scripts/ui/fight4/Fight4Ringside.gd (128) - new: pure port of fight4_hud.js ringside() + the page's exchange-start rule.
- scripts/ui/fight4/Fight4Panels.gd (208) - new: the RINGSIDE panel and the HIS PICKS panel (picksPanel + its two calls).
- scripts/ui/fight4/Fight4Ring.gd (332, was 311) - `cues`: a punch's sound waits for the run's contact frame (Pics contact
  index) or the plan step marked contact; what is left plays when the scene ends.
- scripts/ui/fight4/Fight4Show.gd (187, was 177) - cues the punch sounds (single run, trade = both punches, answer scene,
  knockdown), the crowd on a crit, the steps and the clinch.
- scripts/ui/fight4/Fight4Screen.gd (490, was 467) - creates sound + panels, feeds them each log line, corner sounds, the
  crowd bed start / end / stop; the 1920 stage is centred in a wider window (see Fixed after looking).
- scripts/ui/fight4/Fight4Kit.gd (276, was 269) - every Kit button and card clicks (ui_click).
- tests/fight4_screen_test.gd (213, was 160) - SOUNDS / PANELS lines, BOUNDS at his 1920x945 window, a mid-bout BOUNDS with
  both panels full, and the control arm (same seed, sound off).
- tests/fight4_ringside_test.gd (33) - new: 9 cases whose expected words came from running the page's own ringside() in node
  on the same lines, plus the exchange-start rule.
- tools/fight4_still.gd (257, was 241) - stills (k), (l), (m).

## Pass lines
- `FIGHT4_SCREEN failures=0 exchanges=30 rounds=3` (bot decisions=33, worst 255 ms on the thread)
- `RUNS missing=0 played=61 punches=62 trades=6 answers=15 fallbacks=5 knockdowns=0`
- `SOUNDS played=91 missing=0 kinds=14 punches=62` (bell_round_start 3, bell_round_end 3, corner_stool / water_spray /
  towel 2 each, crowd_arena_loop 1, crowd_roar 11, footwork_canvas 5, punch_big 11, punch_blocked 17, punch_body 6,
  punch_jab_head 11, punch_miss 15, punch_power_head 2) - one punch sound for every punch played (62 = 62)
- `PANELS ringside=30 habits=63` (a ringside line for each of the 30 exchanges; the habits panel redrawn 63 times)
- `BOUNDS` clean at 1920x1080 (pick, lead, answer, react, corner, mid-bout lead with both panels full, end) and at 1920x945
  (the game stretches canvas_items / expand: the visible rect is 2194 x 1080 and every Control is inside it)
- `SOUND_OFF log=178 exchanges=30 (on: log=178 exchanges=30) played=0` - the same bout with the sound off
- `FIGHT4_RINGSIDE failures=0 cases=9`
- `FIGHT4_RULES_MATCH failures=0 bouts=33 lines=6203`

## Which sound plays on what (only kept sounds: SoundBank serves the owner's heard-and-kept files)
- A punch, at its contact frame: landed jab / light head punch -> punch_jab_head; medium or heavy head punch -> punch_power_head;
  body punch -> punch_body; a CRIT or the knockdown punch -> punch_big; blocked -> punch_blocked; missed / slipped / rolled /
  fell short -> punch_miss. Loudness by weight (light 0.35, medium 0.6, heavy 0.85, crit 1.0 through SoundBank.intensity).
  A trade plays both punches' sounds at the scene's contact steps.
- A step (his or yours) -> footwork_canvas. The clinch -> clinch_grapple, then clinch_break 0.7 s later.
- A knockdown -> knockdown_fall at the fall + crowd_roar; a knockout -> a second crowd_roar after the count.
- A CRITICAL -> crowd_roar (its 2 s cooldown keeps a run of crits from stacking).
- The bout -> crowd_arena_loop under everything (fades out 4 s after the end, stops at once on BACK / FIGHT AGAIN), and
  bell_round_start; END OF ROUND / the end -> bell_round_end once a round; the next round's first line -> bell_round_start.
- The corner between rounds -> corner_stool, corner_water_spray (0.9 s), corner_towel (1.8 s).
- Every button / card of the fight screen -> ui_click.
- NOT played, on purpose: the referee's count (ref_count_one .. ten), ref_box, menu_click, crowd_club_oooh, crowd_swell,
  crowd_groan, punch_block, punch_miss_whoosh - SoundBank has NO kept file for any of them (heard-and-kept 0 of 3 or no files),
  so asking for them would be "missing". The count is the big number on screen only, as before. The kept stand-ins are named
  above (ui_click for menu_click, crowd_roar for the swell, punch_blocked / punch_miss for block / whoosh). When the owner keeps
  a ref voice on the sound board, the count gets one line in Fight4Sound.knockdown.

## The panels
- RINGSIDE (24,14 600x96, top left, beside the TV bug): "waiting for the first exchange" before the first; the announcer's line
  when an exchange's lead line plays (same words as the page, test-checked against the page's own function); grey with a LAST
  chip while the next exchange plays.
- HIS PICKS (1290,14 606 wide, top right; its height follows its content, never past y 370, so never on the plates): "IRON'S
  PICKS SO FAR  n seen", a bar + % for each way he answered your leads (highest first). When you lead: his read of you
  ("He slips your straight punches and rolls under your hooks: 4 of 6", gold, as the page's hisRead), his guard and stamina.
  When he leads: "After his Jab he threw: Cross 50% - ..." (top 3), "He has N stamina - tired: his hit % is down 15", "Your
  picks so far (he sees them too): ..." and, when the house bot reads it, "He has seen it: ...".
- Both sit in the ring's top corners, outside the men (the men stay inside x 780-1150 at every range in the stills).

## Stills (hidden desktop, 1920x1080) - ops/previews/s596_fight4c/
fight4_a..j as before (now with the panels), plus fight4_k_panels_answer (his lead in round 1, exchange 10: LAST line, his
habits with "tired"), fight4_l_panels_lead (your lead in round 2: the new ringside line, his read in gold), fight4_m_window945
(the same screen in his 1920x945 window). The brief's "(h)" letter was taken by the slip still (GODOTFIGHT2), so the new ones
are (k), (l), (m).

## Fixed after looking
- The habits panel was a fixed 356 px tall and mostly empty - it now ends under its last line.
- In his 1920x945 window the whole screen sat at the left with a black strip on the right (canvas_items / expand widens the
  view to 2194 px): the 1920 stage is now centred and the background fills the window (still m). The test's 945 BOUNDS line
  checks every Control against what he sees.
- The page's gold read line nested inside the white bold of the other values and came out white - its own markup now.
- The ringside port first special-cased "he made him miss"; the page's /made him miss/ catches both, so the port does too
  (the test runs the page's own words).

## Decisions
- The panels go in the top corners (the page's places were the ring's middle-left / right; here that is beside the men and
  under the plates).
- Sounds wait for the contact frame through Ring.cues (no timer guess); at pace 0 they are counted, never played, so the
  test never makes an audio node and the bout cannot change.
- ui_click is wired in Fight4Kit (every fight button and card), not per button.

## What the page still has that the screen does not
- The action caption under RINGSIDE (#acap: "Iron leads: Jab", the result after the punch).
- The guide, versus a second human, other seat bots, the version / changelog line.
- The fx.js big titles over the ring (on the lead tab on purpose) and the card badges (FX.badges).
- The film-tool hooks (window.f4Trades etc.).
- A spoken referee count - waits for a kept ref voice (see above).

GODOTFIGHT3 DONE

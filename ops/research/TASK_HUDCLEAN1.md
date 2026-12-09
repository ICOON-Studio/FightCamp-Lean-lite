# TASK HUDCLEAN1 - the fight scene, not the menus: lower ropes, bigger fighters, panels into tooltips / modals (S610)

Kind: UI (page + game). Model: Opus 5.5, high. Discipline: the fight screen layout (proto/mmaduel/web: hud.mjs, play.mjs, turnui.mjs,
flog.mjs, arena.mjs, stage*.mjs, mmaduel.css; the game: scripts/ui/mmaduel/PC*.gd).

## Why (the owner, S610, word for word, on a still of the fight screen)
"why the ropes are so high , the fight scene is covered by menus, fix this , use tooltips or modals for things that can be hidden"
and, on the same still, a white rectangle and a circle floating between the two men ("wtf is this"). REVIEW609 Fable agrees
(docs/review609/fable/REVIEW609_FABLE.md s3): "five grey status chips a side that are off almost all bout: show a status only when
it is on"; the hover panel covers the header; the fight screen "a wall of small text under a stage"; its 10/10 drawing
(docs/review609/fable/REVIEW609_FABLE_10of10.png) shows the target.

## Do - each with a before still (red) and an after still, page AND .exe, 1920x1080
1. THE WHITE RECTANGLE AND CIRCLE between the men: find what draws them (a click target, a debug outline, the HINT ghost, a stale
   hit box) and fix it - a click target is invisible until hovered and sits ON his head / body / legs.
2. THE STAGE: the ropes and the men lower and bigger - the men's heads at about 40% of the screen height, their feet near the bottom
   panel's top edge, the top rope above their heads, not across the top third. The ring painting, the arena and the waiting take
   move with it (one transform, so IDLEFIX1's take and the MMA pictures stay aligned).
3. PANELS OFF THE STAGE: the left STANDING / range / cage / reach panel becomes one slim line under the top bar (position · range
   chips · ON THE CAGE 1/3 only when on), details in its tooltip. The FIGHT LOG becomes a modal (a LOG button + key L; the last line
   only, small, at the stage's edge). Status chips (RATTLED / WINDED / LIMPING / GASSED / CAGE) show only when ON. The trait chips
   ("+ Takes you down and keeps you there", "- Plain hands") move into the profile card (HUDTOP2) - a tooltip on the name.
4. NOTHING the player needs this turn is lost: the reach line, the range, his ? strip, your strip, the hand, the answer counter stay
   on screen; everything else is one hover or one click away. Owner's rules: no default Godot tooltips (our own styled panel), no glow,
   no pop-up that stays open over the next page, nothing cut by the 1080 bottom (tools/jump_snapshot.gd BOUNDS).
6. EVERY CARD SAYS WHAT IT DOES (the owner, S610: "what guard pass dfoes, it has no tooltip"): every card has our hover in every
   place it shows (hand, NOT NOW list, strip, his revealed card, reward, deck), page and .exe. A ground move says it in plain words:
   "Guard Pass: on top in his guard -> half guard (a step toward mount). Works X% (your grappling v his). On top, your ground strikes
   land harder and submissions open up" - from the card's own fields (source / destination position), never a hand-written guess.
7. A GUARD METER (the owner, S610: "there is no meter for guard anywhere"): the Guard answer's points show as a clear meter beside
   the defender's figure while it is up (points left, draining hit by hit, the hit it soaked named), and the Guard card's hover shows
   the same meter. When no Guard is up, nothing shows (no grey placeholder).
5. Measure: the share of the 1920x1080 stage (between the top bar and the bottom panel) covered by panels, before and after (target:
   under 10%), and the men's height in pixels.

## Feedback loops
None: layout only; no rule, bot or number changes.

## VISUAL GATE
- Red first: the fight screen at LONG, MID, CLOSE and on the ground, page and .exe, today (same tool and size as the after stills).
- After: the same eight stills + one with the LOG modal open + one hover tooltip; both men head to feet; opened by you with the file
  tool only (nothing on his monitors); nothing cut by 1080.
- Closed only by his eye (his review board).

## Not allowed
No rule / balance change; no new mechanic. No default Godot tooltip, no glow. Never `git add -A`, `reset --hard`, `checkout .`,
`clean` or a bare stash. Godot through ops/Tools/godot_slot.py; windowed only on the hidden desktop, one windowed render at a time.
REVIEWFIX2 edits some of the same files (play.mjs, turnui.mjs, flog.mjs, PC*.gd): start from main AFTER it is merged.

## Work
The worktree Claude names in the launch prompt. Branch hudclean1 from origin/main (after REVIEWFIX2's merge).

## Contract
- OWNS: proto/mmaduel/web/{hud.mjs,play.mjs,turnui.mjs,flog.mjs,arena.mjs,stage.mjs,stage_art.mjs,mmaduel.css,version.mjs},
  scripts/ui/mmaduel/PC*.gd (layout), docs/HUDCLEAN1_RESULT.md, docs/hudclean1/
- RED_TEST: proto/mmaduel/web/check_hudclean1.mjs (stage coverage over 10% and the stray box present on main - red)
- REGRESSION: proto/mmaduel/web/check_web.mjs, tests/mmaduel_screen_test.gd, tests/fight4_screen_test.gd
- VISUAL: docs/hudclean1/*_before.png / *_after.png (opened)

## Result
docs/HUDCLEAN1_RESULT.md: the coverage % and the men's height before / after, the stray box's cause, each panel's new home.
Last line `HUDCLEAN1 DONE`.

## Prior research
HUDTOP1 / HUDTOP2 (top panels, profile card), HUDFX_SCOPE_S596, REVIEW609 Fable (s3, s4 LOOK, its 10/10), MMAART2 (the arena),
feedback: tooltips designed (S596), no pop-up for "what changed" (S545), nothing cut by 1080 (S544).

## What would a human do?
A UI lead clears the play space: the fight is the hero, the HUD keeps only what this turn needs, the rest lives behind a hover or a
button - then checks every range and the ground at 1080.

## Prefab check
None: our own page and game.

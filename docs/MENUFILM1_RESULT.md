# MENUFILM1 - the menu background as a looping film of OUR 3D fighters (page + .exe) (S614, 11 Dec): result

**For the owner, in one line:** behind the menus there is now a 20 s film of our two fighters in MMA kit in the cage, trading
what a real bout decided (jabs, a cross, a hook, a teep, a knee, a head kick, a spinning back kick), dark and soft so the menu
words read. SETTINGS > Menu background: **FILM** (new, the default), **PAINTED** (the fight-night painting) or **STILL**. Put it
beside free stock footage and pick.

Task: ops/research/TASK_MENUFILM1.md (his Q-S294-452: "try our 3d fighters first then we see if free footqage is better").
Branch menufilm1 (not merged). Prior research followed: MENUBG2 (the painted fight night stays as it is, as the PAINTED mode),
CAGE3D1 / CAGEWALK1 (the real cage and the v2 3D player, staged as tools/cagewalk1_stills.gd stages the fight screen),
MMAGEAR1D (our men in MMA kit), our own art only, no glow, motion filmed before he sees it (S600 sliding).

## 1. The film (tools/menufilm1_film.gd, new)
- The real fight screen (PunchersChance.tscn) is started as the game starts a bout; its 3D view (PC3D: the cage, the v2
  player, PC3D.fire) plays a stretch of a real bout. **No new animation, no HUD in the film**: the frames are read from the 3D
  view's own SubViewport, sized 1920x1080, so nothing of the 2D screen is in them.
- The stretch: the tool searches the fixture bouts (tests/fixtures/mmaduel/v19t21.json) for a run of turns from a round's
  start that stays standing (no takedown, ground, knockdown or bell) for 23 s or more, and takes the one with the most
  different strikes. It found bout 35, log lines 0-100: jab, md_teep, md_knee_short, lead_hook, md_head_kick, cross, md_spin_back_kick. The beats fired
  (film clock): 0.95 s red jab (lands); 2.33 s red step_in (misses); 3.03 s red setup (misses); 5.43 s blue md_teep (blocked); 6.38 s blue md_knee_short (blocked); 7.33 s blue tired (misses); 9.73 s red tired (misses); 10.33 s red lead_hook (misses); 10.81 s red md_teep (misses); 13.56 s blue md_head_kick (blocked); 14.51 s blue tired (misses); 16.91 s red cross (misses); 17.39 s red cross (lands); 17.87 s red jab (blocked); 20.15 s blue md_spin_back_kick (blocked).
- The lens (its own node, after PC3D's lens each frame, the game's _place_lens): **inside the cage** (2.35 m from the pair,
  never more than 2.4 m from the middle - no wire between the lens and the men), low (0.72 m, looking up a little at 0.95 m),
  62 deg, side-on with blue (you) on the left and 7 deg toward his back. It drifts after the pair's middle over 1.6 s (no snaps),
  orbits +-13 deg and pushes in 0.25 m, **both on a 20 s period, so the lens at 20 s + x is the lens at x**. The pair sits a
  little left of the middle: on the main menu both men show between the menu list and the face-off card.
- Fight-night light: the stage's own arena light, plus a blue lamp high behind the blue man and a red one behind the red man
  (no glow, nothing emissive).
- 21 s rendered at 60 fps, every 2nd frame kept: 630 frames at 30 fps (JPG), on the never-shown desktop through godot_slot.

## 2. Loop and grade (docs/menufilm1/encode.sh)
- **Loop:** the last 1 s (frames 600-629) is cross-faded onto the first 1 s; the film is frames 0-599 (20.0 s). The lens is
  the same at both ends; the poses blend over 1 s. docs/menufilm1/loop_seam.jpg: frame 599 and frame 0 side by side.
- **Grade:** soft (Gaussian blur 1.4 px), darker (gamma 0.8, whites capped at 74%), 80% colour, a vignette, and a mild
  darkening toward the menu words' side (left). No glow, no text.
- **The words' contrast, measured on all 600 frames** (the words' column x 110-870, y 84-1040; brightest frame = the one with the
  highest 95th-percentile brightness there, frame 279): menu white (#e8edf5) against the 95th percentile of the background there
  **5.5:1** on the bare film, **6.8:1** under the page's main-menu shade; the dim (50%) menu items 3.3:1 / 3.9:1. The single
  brightest pixel there (the blue man's lit shoulder, when the lens swings toward him) gives 2.6:1 against white. That point sits right of the
  list's short words (beside the one-line description of the item in focus), and the menu blurs the film a little more on top.
- **A defect found and fixed on the way:** the first webm did not play in Edge (PIPELINE_ERROR_DECODE): the JPG frames carry full
  colour range and VP9 kept it. All three files are now limited range (tv) with bt709 tags; Edge plays the webm (its clock moved
  0.75 -> 10.90 s over the 10 s capture).

## 3. Files and sizes
| file | what | size |
|---|---|---|
| proto/mmaduel/web/img/menufilm1.webm | the page's film, VP9, 1920x1080, 30 fps, 20.0 s, no sound | 1.4 MB (cap 8) |
| proto/mmaduel/web/img/menufilm1.mp4 | the page's fallback, H.264 | 3.3 MB (cap 8) |
| assets/video/menufilm1.ogv | the game's film, Ogg Theora | 5.6 MB (cap 12) |

## 4. Wired as a background mode (painted stays as it was)
- **Page** - menubg.mjs: a film mode (initFilm, setMode, bgMode): a `<video muted loop playsinline autoplay>` UNDER the canvas;
  in film mode the canvas clears each frame and draws only the air over it (haze, dust, grain, vignette); the paintings, corner
  washes, beams, flashes, impact washes and the clash sound stay with PAINTED. It plays while the menu is open, pauses when it
  closes or the tab hides. menu.css: #mfilm takes #mbg's place, size and per-screen blur / dim. menu.mjs: the switch.
- **Game** - PCFrontBg.gd: a VideoStreamPlayer (loop) under every other layer; in film mode the paintings and the back washes
  are hidden and the air layer draws only the haze and dust; grain and blur stay over it. PCFront.gd reads / sets it.
- **The switch, in SETTINGS > Screen:** "Menu background: FILM / PAINTED / STILL". **It took the Motion row's place:** the
  Screen column already reached the 1080 edge in the game (its lowest control now ends at y 980), so a fifth row would have
  been cut. STILL is the old REDUCED (motion reduced: the painted still, no intro moves) and sets the same setting
  (pc_motion / "motion"), so nothing that reads reduced motion changed. FILM is the default.
- version.mjs 0.609.29 (the line above 0.609.28); PCText.gd (gen_pc_text.mjs) and PCText4.gd (gen_pc_front.mjs, the settings
  row's words) regenerated.

Files outside the brief's OWNS list, and why: proto/mmaduel/web/menu.mjs (the settings rows live there, not in options.mjs,
which is the fight's card options), scripts/ui/mmaduel/PCFront.gd (+10 lines: reads / sets the mode),
scripts/ui/mmaduel/PCFrontParts.gd (the settings row), scripts/ui/mmaduel/PCText4.gd (regenerated). Not touched: menubg's
painted timeline, the fight screen files, the fighters' takes.

## 5. Visual gate (all opened with the file tool; windowed Godot and Edge only on the never-shown desktop)
- docs/menufilm1/sheet_film.jpg - 8 frames of the film (every 2.5 s): both men head to feet in every frame, no feet-only shot.
- docs/menufilm1/feet_step.jpg - the feet through the step in (2.0-3.2 s, every 3rd frame): the feet step and plant, no slide.
- docs/menufilm1/loop_seam.jpg - the last frame and the first: the same lens, the same pose.
- docs/menufilm1/menu_web.mp4 (+ sheet_menu_web.jpg) - 10 s of the page's main menu with the film (headless Edge does not play
  a video, so Edge ran windowed on the hidden desktop: docs/menufilm1/film_web.py); no page errors. PAINTED and STILL checked the
  same way: the video hidden and paused, the painting as before.
- docs/menufilm1/menu_game.mp4 (+ sheet_menu_game.jpg) - 10 s of the game's main menu (tools/menubg2_film.gd, unchanged).
- docs/menufilm1/sheet_game_modes.jpg - the game's SETTINGS with the new row, and its main menu in PAINTED, STILL and FILM
  (tools/menufilm1_settings_still.gd: the switch round trip FILM -> PAINTED -> STILL -> FILM, film_on / playing as expected).
- What he may not like: on the main menu the red man stands at the face-off card's left edge (the card is frosted, he shows
  through it). The film is a background, so it is soft and dark by design; the sharp version is the raw frames (not kept).

## 6. Tests
RESULT: node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 15174/15174
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3894 checks, 0 failures (its "Lambda capture at index 2 was freed" lines are at teardown, as before)
RESULT: tests/mmaduel_data_sync_test.gd -> every PASS line, exit 0
Parse checks (--check-only): PCFrontBg, PCFront, PCFrontParts, PCText, PCText4, tools/menufilm1_film.gd, tools/menufilm1_settings_still.gd - all clean.

## 7. To remake it
```
python ops/Tools/godot_slot.py run --who menufilm1 -- python tools/hidden_desktop.py run --timeout=1500 <godot.exe> --path . \
  --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 60 --script res://tools/menufilm1_film.gd -- <frames_dir>
sh docs/menufilm1/encode.sh <frames_dir> <work_dir>
```
Not done here (Claude's): publishing the online copy, the export, merging.

MENUFILM1 DONE

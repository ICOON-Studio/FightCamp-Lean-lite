# NARRATE1 - a narrator for the card fight: what is happening, said and shown big (S597)

Kind: design + build (page first, then the .exe).
STEPS 1-2 NOW (study, voice bank, three looks drawn ON TOP of look C - his pick, ops/previews/s596_hudfx/mock/C_arcade_*). Do not edit fight4.html / fight4_hud.js / version.js until HUDC1 phase 1 has committed (it owns them first); then step 3. Model: claude-opus-5-5. Discipline: boxing (fight4).
Owner S597, on the card fight: "i want you to improve the narration of what is happeniong the strip is too small and yo do not
have narrator maybe you can come up with some smart design".
Read first: ops/research/WORKER_S566.md, this brief, proto/twohands/fight4.html + fight4_hud.js (the strip, the commentary
lines, RINGSIDE / HIS PICKS), fx.js, scripts/ui/fight4 (the .exe's screen: read only until EXCHFLOW2 has committed).

## HIS RULES THAT BIND THE DESIGN (quote them in the result)
- "Fight moments = deckbuilder effects + icons, never sentences" (S593): the narrator does not replace the effects.
- Nothing near the fighters (S562); little text, numbers on hover (S545); our own styled tooltips (S596).
- Every page change: a version line in version.js (S565).

## OWNED FILES
proto/twohands/fight4.html, fight4_hud.js, version.js, proto/twohands/narrate4.js (new), proto/twohands/snd/voice/ (new),
docs/NARRATE1_RESULT.md, ops/previews/s597_narrate1/. Phase 2 (after EXCHFLOW2 commits): scripts/ui/fight4/Fight4Narrator.gd
(new) + the smallest hook in the screen, assets/audio/voice/. NOT yours: site/*, agent4.html, watch4.html (FIGHTNET1).

## Do
1. STUDY (short, numbers not essays): how sports / fight games narrate - Fight Night Champion, EA UFC 5, Football Manager's
   text commentary + its key-moment highlights, FIFA/EA FC two-man booth, Punch Club, Slay the Spire / Balatro's moment
   effects. Start from SOUND_BENCHMARK_S385 (commentary repeats = the gap we beat), G97_BROADCAST_LAYER (real lines and what
   each tells), J49 (FM's match viewer). What makes commentary feel smart: it says WHY (the read, the setup, the tiredness),
   it foreshadows ("he keeps dropping the left after the jab"), it varies, it stops talking when the picture says it all.
2. DESIGN - a broadcast booth, three looks as 1920x1080 stills (tools/render_mockup.py) on the board for him to pick:
   - a PLAY-BY-PLAY line (short, the big caption in a lower third, timed to the picture: "Cross lands - clean!") and an
     ANALYST line (why: "He read the jab - third time Iron slipped it"), each bound to the rules' own reasons (odds parts,
     habits, hurt / tired, the read), never invented;
   - THE STRIP BIGGER: one row per exchange you can read from the sofa, the cards played as pictures, the result as an icon;
   - a VOICE: a spoken commentator. Make a bank of short lines (templates x 3-5 variants each, names said as "the
     out-fighter" / "Iron" etc.), generated with the `ludo` skill (voice / TTS; Ludo is paid until ~11 Dec) - check the
     sound bank and docs first for a kept voice; no line repeats inside a round; a sound toggle; volume under the punches;
   - a ROUND STORY at each bell (two lines: who won it and why) and a FIGHT STORY on the end panel.
   Post the three looks: `python ops/Tools/agent_comms.py ask "Narrator: which look?" --options "A|B|C" --attach <sheet>`.
3. BUILD on the page the board's pick (or, if he has not picked within the run, the look two fresh critics score highest
   for clarity - say so): narrate4.js reads the same beat results the strip reads. Version line + changelog.
4. Phase 2, only after EXCHFLOW2 has committed: the same narrator in the .exe (Fight4Narrator.gd), same lines, same voice
   files, the parse gate + tests/fight4_screen_test.gd green.

## Prior research
SOUND_BENCHMARK_S385.md, G97_BROADCAST_LAYER.md, J49_MECHANICS_MEET_PRESENTATION.md, G43_THE_FIGHT_CAMERA.md (pictures
under the words). `python ops/Tools/prior_research.py narrator commentary strip` before step 2.

## What would a human do?
A sports game hires a play-by-play voice + a colour analyst, records thousands of short lines keyed to game events, and plays
them with no-repeat rules and priority (a knockdown interrupts anything). Text sims (FM) show one bold key-moment line.

## Prefab check
The `ludo` skill (voice / sound generation), the existing snd/ bank. No licensed real commentator voices or names.

## Feedback loops
None: the narrator reads the bout and writes nothing back to it.

## Acceptance
Three looks on the board; the page built with version line; a 60 s screen film of one bout with the voice (tools as
EXCHFLOW1's film) and a fresh critic score for "do I understand what happened and why" (bar 7); repeats per round = 0.

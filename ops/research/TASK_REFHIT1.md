# REFHIT1 - our fight pictures beside real boxing footage: hit reactions first, then guard and punches (S600)

Kind: study with pictures (PC). Model: claude-opus-5-5. Discipline: fight animator who checks his work against film.
Read first, whole: `docs/REFVIDEO1_RESULT.md` (the owner's reference video, nine gaps), `docs/GROUNDLOCK1_RESULT.md` +
`docs/CASCREFINE1_RESULT.md` (the reaction batch that was rolled back), `ops/research/topics/hit_reactions.md`,
`ops/research/FIGHT_VIDEO_DATASET_S495.md` (26 free footage candidates already checked, none downloaded; what is on disk),
memory rules in NEXT_SESSION_PROMPT.md METHOD (takes, not timers; poses to his eye before anything is installed).

## The owner's words (5 Dec 2026)
On the twisted hit pictures: "i thought we bought animations to cover these...try to find real footqage from youtube,pinterest or
whaver source (check research too for footage) and compare your animations with the videos."
On the four gaps to his reference video (guard never still, the hit man moves before contact, whole-body punches, low close
camera): "fix all those to match their level you have footage to compare and reference now".

## The work
1. FOOTAGE. First what we have: `E:/eyes_cache` (the reference video is indexed there), the S495 candidate list, his Downloads.
   Then find real boxing footage where a clean punch lands, side-on or 3/4, ideally slow motion: at least 3 clips per family -
   jab to the head, cross to the head, hook to the head, body shot, uppercut, a knockdown - and 3 of a boxer waiting in his
   guard, 3 of a full-body cross / hook seen whole. Sources: YouTube (the `eyes` skill indexes a URL; a bot check = move on),
   Pinterest, the public-domain newsreels of S495. Adults, professional bouts only. Write each clip's URL, time and licence in a
   table. The frames are REFERENCE: they stay in `ops/previews/s600_refhit1/` (not in git, never in the game, never on the
   public copy).
2. SAMPLE. Per clip: the frames from 3 before contact to 8 after, at the clip's own rate (say the rate).
3. COMPARE. Per family, one sheet: the real frames on top, OUR frames below at the same times from contact (today's installed
   runs: `proto/twohands/img/anim/frames.json` `landed` runs, flipped as the page shows them; and the bought Animo take each was
   rendered from, named). Measure on both, by eye with a ruler on the sheet: when the head first moves (frames from contact), how
   far the head travels (in head widths), does the trunk turn, do the feet move, frames until the guard is back, does the
   puncher's rear heel and hip turn. Print the table.
4. VERDICT per family, one of: KEEP (ours reads like the film), RE-PICK (another take on disk is closer - name it and show it),
   RE-AUTHOR (no take on disk does it - say what the take needs, in numbers from the film). Same for the guard and for the
   whole-body punch. State plainly what the bought pack covers and what it does not.
5. Write `docs/REFHIT1_RESULT.md` (our own words and numbers; no real-footage frame in docs/, only OUR frames and drawn
   diagrams) and the scope it feeds: which families go into MOVEPUNCH (see the program below) and in what order.

## The program this feeds (decided S600, his go-ahead above)
LIVEGUARD1 (guard loops, phase A running) -> MOVEPUNCH (the hit man starts moving 3-5 frames before contact; whole-body punch
takes; every changed take compared with this study's film numbers) -> three camera mock-ups for his eye (lower, closer) -> the
KO crumple. Poses and contact sheets to his eye before anything is installed.

## OWNED FILES
docs/REFHIT1_RESULT.md, docs/refhit1/ (our frames and diagrams only, jpg under 300 KB), ops/previews/s600_refhit1/ (footage
frames and sheets, not in git), tools/refhit_*.py if a helper is needed. No file under proto/, assets/, scripts/, tests/ changes.
Worktree: a free seeded one (`git worktree list`; create none - E: is near its 20 GB floor), branch `refhit1` off origin/main.

## Test command
None (no game code). The proof is the sheets, opened by you with the file tool.

## Contract
- OWNS: the files above
- RED_TEST: none; the sheets show today's pictures beside the film
- REGRESSION: `git status` shows no change under proto/, assets/, scripts/, tests/
- VISUAL: every sheet opened by you; a family without 3 real clips is reported as thin, not judged

## Prior research
`python ops/Tools/prior_research.py real footage hit reaction`: FIGHT_VIDEO_DATASET_S495 (free footage list), G86 (physics hit
reactions), J49, R121 Undisputed study, REFVIDEO1. Say which verdict each choice follows.

## What would a human do?
An animator puts the film on the top row and his own frames underneath, at the same frame from contact, and marks where the
head, hips and feet are. He does it before touching a key.

## Prefab check
The bought Animo pack and 487 Mixamo clips are on disk: a RE-PICK verdict names a take from them (watch its preview first). No
purchase, no new download beyond the reference clips themselves (state each file's size; keep the total under 1.5 GB and
delete the videos once the frames are sampled).

## Feedback loops
None in the rules. In the method: judging our frames only against the one showcase reel would copy a game, not boxing - cap:
at least 3 REAL clips a family. One-rep trial: the jab family alone, sheet opened, before the rest.

## PC rules
Nothing opens on the monitors: videos are read as frames, pictures with the file tool. The watchdog before each heavy job (RED
= wait); CPU under 84 C. No Godot is needed; if it is, only through `python ops/Tools/godot_slot.py run --who REFHIT1 -- ...`.
No sign-in to any site, no personal detail in any request. No .exe export.

## Acceptance
Sheets for six hit families + guard + whole-body punch, the numbers table, a verdict each, the MOVEPUNCH order; committed by
pathspec and pushed on branch refhit1 (docs + tools only), NOT merged. End with REFHIT1 DONE or REFHIT1 FAILED: <reason>.

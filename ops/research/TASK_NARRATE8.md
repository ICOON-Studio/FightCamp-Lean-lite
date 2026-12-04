# NARRATE8 - the narrator adds up: every punch in the chain, a WHY that is never boilerplate (S597)
SUPERSEDED S597: folded into TASK_RESOLVE1.md (his 4 Dec ask: beat by beat, card against card). Do not launch.

Kind: narrator words + data, both homes (web first). Model: claude-opus-5-5.
START ONLY AFTER HUDC6 HAS LANDED ON MAIN (it moves the booth to one home, two lines + hover / H). Rebase onto it.
Why: NARRATE7 (112122705) made the WHY come from the rules' cause record. Its film critic (ops/previews/s597_narrate7/
narrate7_film_a.mp4.critic.md): understand what happened 7, why 6, sofa 7, not in the way 7 - overall 6.5, under the bar of 7.
The fault is ACCURACY, not layout: "the text can't be trusted to add up".

## Do (the critic's list is the spec)
1. THE CHAIN NEVER DROPS A LINE: at the verdict every punch that scored is listed, and the listed damage adds up to the headline
   (01:19.50 in the film: "IRON WINS IT 16-6" with only "Overhand -12" listed - the Jab -4 dropped, the Check Hook -6 never shown).
   When the booth is short, it shortens the WORDS, never drops a scoring line. A test: for 50 seeded bouts, at every verdict, the sum
   of the listed damage = the headline numbers (both sides), in both homes.
2. NO BOILERPLATE WHY: "You punched back instead of defending - Iron's X landed into it" came 6 times in 14 exchanges. A WHY names the
   cause that decided THIS exchange from the cause record (his punch came first / was heavier / was a crit / your trade card was
   slower...). A test: in 50 bouts no WHY sentence repeats word for word inside one round, and none contradicts its headline
   (EVEN TRADE 7-7 followed by "landed clean, so he keeps the lead").
3. THE HEADLINE SCORE READS AS DAMAGE, never as points: "IRON WINS IT 16-6" -> "IRON WINS IT - 16 TO 6 DAMAGE" or a damage icon
   beside it; the round card keeps "IRON 10-9".
4. The narrator says LEADS (if HUDC6 has not already done it).
5. A new film (the same NARRATE7 film tool), opened by you; a fresh critic brief that copies narrate3's critic_brief_a.md and writes
   ops/previews/s597_narrate8/narrate8_film_a.mp4.critic.md. Do not run it: print its line.
6. Version line + changelog (no apostrophes; node --check).

## OWNED FILES
proto/twohands/narrate4.js and its split files, proto/twohands/narrate_booth.js, scripts/rules/fight4/F4Narrate*.gd, tests for both,
proto/twohands/version.js (one line), ops/previews/s597_narrate8/, docs/NARRATE8_RESULT.md. NOT the booth's layout (HUDC6's).
Own worktree E:/FightCamp/wt/narrate8 off main. Commit by pathspec. Godot only through godot_slot.py. Nothing opens on the monitors.

## Test command
node proto/twohands/tools/narrate_check.mjs (or the NARRATE7 audit) + python ops/Tools/godot_slot.py run --who NARRATE8 -- <godot>
--headless --audio-driver Dummy --path . --script res://tests/fight4_narrate_test.gd (find the exact names in NARRATE7_RESULT.md).

## Prior research
NARRATE1-7 results and critics; METHOD NARRATE (the WHY from the rules); feedback_effects_not_text_s593.

## What would a human do?
A commentator who gets the score wrong once loses the room; check the sum before you say it.

## Prefab check
NARRATE7's cause record and audit.

## Feedback loops
None.

## Acceptance
The two tests (sum = headline; no repeated / contradicting WHY) green in both homes on 50 seeded bouts, the film, the critic line; pushed;
print NARRATE8 DONE.

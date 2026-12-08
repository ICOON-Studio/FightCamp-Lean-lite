# S609 handover (written 2026-12-08 by S608, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## DONE AT HANDOVER: the FIVEFIX1 merge (fd5d06b42) - check_web 15173 / 14602 (v15) / 16572 (v16, with check_ff1 inside), the
six mmaduel tests + golden_path PASS; page v0.608.8 published; .exe exported with it. Pick screen: LIVE 1.6 / TEST 1.7 / TEST 1.6kd /
TEST 1.5 / OLD 1.4.

## HIS DIRECTION (S607-S608, quote it)
- "the web page is just for me and friends to test you should be focus on building a AAA ufc6-like quality fight": the GODOT game is
  the product; page and .exe stay in step ("do the same for the exe").
- "Yes, make 1.6 default" (Q-442): rules 1.6 are LIVE for new fights and the Gauntlet; changes go to TEST sets, LIVE only with his yes.
- "Read earns a second" (Q-438), "Knockdowns worth more" (Q-440), "Yes, build all five" (Q-439), "different colour gloves for
  each fighter" (Q-441), "fix gloves if it is mma fight do not use the boxing gear".
- "i want smooth transition of the camera when the fight goes to the ground from top down and the same smoothness when they stand
  up" - built (GROUNDART1 / 1B). "add a back button to this menu" - built. "why there are 2 versions" - fixed (export.sh).
- "bothe fighters start to have shaky legs and their movement becomes erratic" - IDLEFIX1 running (measured on his .exe first).
- "the animated background barely move need something more lively" - MENUBG2 merged.
- He asked: are the mechanics done? Answer given: no - locked after dead turns round 2 + a second critic round at 7+ + his play.

## RUNNING (collect them; they are yours)
- MMAGEAR1 - LANDED PARTLY, HELD (branch mmagear1, a76a40257, $18.39): 183 of 271 men runs + all ground files in the MMA kit with
  corner-colour gloves; the cleaned glove is good (stills on 8787/review). NOT merged - 88 runs still in boxing gear would mix kits in a
  bout. NEXT: MMAGEAR1C = TASK_MMAGEAR1.md addendum 2 (finish the 88 on the same branch, a no-boxing-gear frame check), then merge whole.
- IDLEFIX1 - console tab c12, wt/idlefix1: the waiting motion measured frame by frame, the cause fixed in playback (page + game).
  Collect: before / after films opened, his eye.

## NEXT (in order)
1. DEADTURN2 (brief it from his question "is it rules or design or balance problem ?" - answer: design): two-range cards, a hand swap
   (a point to discard the dead and draw), range as a cost, fewer striking bands - measured on the READCARD1 instrument with the
   dead-turn count (tourney1/dead_t1.mjs) as the target, from TEST 1.7; the Boxer's own dead turns (65%) are the open case.
2. A second critic round (three seats, the REVIEW608 sheet) on the fixed build; lock the fight at 7+ and his play-through.
3. His filming session (round start, cage, head kick, bell walk-back) -> ANIM30C; the ground pieces ANIM30B.
4. The fighter scale-up (the approved order).

## FOR THE DESIGNER
His handover doc: https://claude.ai/artifact/PfXdLKjcsRZ9ThU7AQ1ymu (Claude Doc) and the same as HTML:
docs/handover/PUNCHERS_CHANCE_DESIGN_UPDATE_S608.html. Update both when a big item lands.

## NUMBERS (S608)
API credit used about $132 of $152.51 (MMAGEAR1B 18.39 included; about $20 left) (REVIEWFIX1 11.45, GROUNDART1 27.85, GROUNDART1B 7.10, TOURNEY1 24.55, TOURNEY1B 12.38,
MMAGEAR1 6.78, FIVEFIX1 16.58; MMAGEAR1B running). Weekly Claude limit ~85-90%, resets Thu 10 Dec 16:00. E: ~14-19 GB free.

## TRAPS (S608) - memory reference_s608_traps
- SDK workers only from Bash in the background (terminal Python lacks anyio); their log is empty until the end.
- Workers branch from an older main: every merge today clashed in version.mjs / loader.mjs / PCText.gd / MDContent.gd - keep both,
  bump the version on top, regenerate PCText with `node proto/mmaduel/engine/dump/gen_pc_text.mjs`.
- Heredocs drop backslash escapes in JS strings (an apostrophe broke loader.mjs): no apostrophes in heredoc-written JS.
- Claude-in-Chrome: own window only. Run records need worktree/branch fields for the retire job.

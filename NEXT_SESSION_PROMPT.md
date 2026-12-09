# S610 handover (written 2026-12-09 ~04:30 by S609, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: page + .exe v0.609.7, RULES 1.9 LIVE (his Q-447 "Yes, make 1.9 LIVE"). Pick list: LIVE 1.9 / TEST 1.6kd / OLD 1.6 /
OLD 1.5 / OLD 1.4. The ops board has a PLAY bar at the very top (PAGE / ONLINE / .EXE + "TRY TEST x.y" named after the newest
TEST row of proto/mmaduel/web/loader.mjs RULESETS - his "make a biutton with the test version as name").
S609 landed (all merged, tested, published): IDLEFIX1 shaky legs; RULECHECK1 + RULEFIX1 (hidden card no longer leaks, every grey
answer / fizzle / no-effect says why); DEADTURN2 (off-range strike +1 breath -2 hit; no-attack 13.6 -> 9.4%); CAGE1 (a clean close
shot walks him onto the cage, each point his strikes 7% less likely; cage x2.7); HUDTOP1 (top panels readable, no black plate);
HUDTOP2 (attributes off the fight screen into a profile card - click a fighter's portrait or name); MMAGEAR1C (MMA kit on all 269
runs + ground); CAMPAD1 (practice room: W away from the camera); a miss says "HAD 90% TO HIT / the 10% came up".

## RUNNING (yours - collect it)
- KD20 - Opus console, terminal tab c14 of S609, wt/kd20 branch kd20 (ops/research/TASK_KD20.md): TEST 2.0 = LIVE 1.9 + knockdowns
  worth more (his "Yes, make TEST 2.0"), re-measured on the instrument; page + game; the board's TRY button named TEST 2.0. Merge by
  diff after its checks; open its stills; publish + export.

## FIRST, IN ORDER
1. THE WAITING TAKE IS STILL IN BOXING GEAR (seen on docs/hudtop2/P_you_card_web.png: blue boxing gloves + boots while they wait).
   MMAGEAR1C left life_lg* (IDLEFIX1's take) on purpose. Brief MMAGEAR1D: re-render the waiting take (page wait_lg / wait_lg_r2 and
   the game's life_lg .. life_lg6, life_* moves) in the MMA kit, keeping the six pieces' boundaries and 242 pictures a man, then
   `python docs/idlefix1/make_docks.py`, the IDLEFIX1 checks, the frame scan (tools/mmagear1_scan.py) over the waiting set too.
   TRAP: import first in a fresh worktree (memory reference_mmagear1c_import_trap_s609) or the gloves are skipped silently.
2. His New World idea - DESIGN DECIDED, built only after the fight is locked: docs/NWBUILD1_COMPARE.md (five blind designs:
   Fable, Opus, Antigravity, Arena, Gemini 4 Neon) + his picks: Q-444 "Carry over (career)", Q-445 weigh-in "No, cut it", Q-446
   "Power Speed Grappling RingIQ Cardio". Claude's forks: no Reads bought with points, bars 1-10, thresholds 4/7/10, art pips,
   3x3 trees + capstone, 2 signature slots, 4 venues / 8 bouts. Memory project_nwbuild_picks_s609.
3. The second critic round (ops/research/TASK_REVIEW609.md, three FRESH seats) on v0.609.7 / LIVE 1.9 + his designer's beginner
   measures + knockdown numbers -> lock the fight at 7+ and his play-through.
4. Open for him: the striker mirror's breath problem
   (DEADTURN2: a balance change). For the designer: HIGH_KICK / PUSH have no specialist answer card (RULECHECK1 G).
5. His filming session (ANIM30C), the ground pieces (ANIM30B), then the fighter scale-up.

## HIS DESIGNER (S609)
docs/S608_RECONCILIATION_AND_NEXT_WORK.md is the method for the fight core. Our answers: docs/handover/PUNCHERS_CHANCE_DESIGN_UPDATE_S608.html
+ Claude Doc https://claude.ai/artifact/PfXdLKjcsRZ9ThU7AQ1ymu (both at v0.609.2 - add 1.9 LIVE, cage, profile card, NW picks).

## SEATS
- Grok bots (Kalli, John, Maria) OUT: gbot 401 "requires an Ultra subscription or a Premium self-serve team seat" (roster out_why).
- Arena works in the BUILT-IN browser pane (tab "seed", signed in, repo FightCamp-Lean-lite). Never his Chrome.
- Antigravity: CLI agy (file tools only, folder E:/FightCamp/wt/...) or the DESKTOP app (computer use; Gemini 4 Neon High;
  "/brainstorming" action; quota 99% weekly / 96% 5-hour on 9 Dec). It is on his second monitor (SHARP LCD).
- Console workers: launcher .ps1 run as `powershell -NoProfile -ExecutionPolicy Bypass -File <launcher>` in a terminal tab.

## PC
Froze 8 Dec 21:21 (no dump; 17:10 was a power cut). WinDbg installed (cdb path in memory reference_pc_crash_debug_s609), kernel
dumps + Ctrl+ScrollLock on. Last AMD driver TDR 7 Dec 02:07 (flip queue). E: ~21 GB free; retire done worktrees (cage1, agy_nwbuild1).
Nightly 9 Dec: pass 513 / fail 37, palette_guard the known red (NIGHTRED609).

## NUMBERS
Weekly Claude limit high (~90%+), resets Thu 10 Dec 16:00. API credit ~$0-9 left.

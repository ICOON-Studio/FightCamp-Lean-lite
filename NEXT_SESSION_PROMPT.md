# S611 handover (written 2026-12-09 ~20:20 by S610, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S610_DIGEST.md.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: page + .exe v0.609.14 (publish + export started 20:12 - check Builds/VERSION.txt + public_site.json say 0.609.14).
RULES 1.9 LIVE; TEST 2.0 (= 1.9 + knockdowns worth more). S610 shipped: KD20, BANDFIX (PUSH tell), GAUNTLETBIO, MMAGEAR1D,
FATMETER, banners removed, REVIEWFIX2 (Fable's 10 bugs). Details: the digest.

## FIRST: COLLECT THE MEASUREMENT (his play-through asks; rows E:/FightCamp/wt_tmp/BANDFIX/rows, KD20's instrument)
Rules keys (off by default, page + game: v12/turn.mjs, v12/state.mjs, MDTurn.gd, MDState.gd; arms in kd20/arms_k20.mjs):
- SND {standNoDmg 5} = HIS rule ("stands them up after 5 rounds that did not do damage"). SNDDMG (3 turns, damage only) failed:
  BJJ 33%, subs 12 -> 4.6%, gates 8/10. SNP3 (3 turns + progress) rows kept for the record.
- NOS {standAfter 999}: his other option ("or you can remove the standup rule completely") - no referee stand-up; measuring on 1.9
  (chain b62atvubn). Pick SND or NOS by the gates (watch the Wrestler riding on top and decisions).
- FLR {recFloor 1}: at least 1 breath back a turn (WINDED + the cage made it 0, two turns running - his screenshot).
- BRE: a BREATHE basic for everyone (1 point, +2 breath, once a turn; content added in kd20/load_k20.mjs only - the page / game
  content need it too if it ships). One-rep: Boxer v Kickboxer no-attack 11.8 -> 5.1%.
Running: background chain bz8vro715 of S610 (SND on 1.9, then BRM+SND+FLR+BRE) and bl7us6518 (FLR+BRE after FLR) - if gone, rerun
`sh kd20/measure_k20.sh a|b <ARM>` from proto/mmaduel/engine with MMA_ROWS set, then `node kd20/tables_k20.mjs k20_CTL,k20_SND,
k20_FLR,k20_FLR-BRE,k20_BRM,k20_BRM-SND-FLR-BRE`. What passes all 10 gates + READCARD1 7/7 with fighters 45-55 -> TEST 2.1 in both
homes (rules file / kd_test-like set + loader RULESETS + MDContent + fixtures + data sync, as KD20 did) for HIS play; FLR + BRE to
LIVE only on his yes.

## MEASURED SO FAR (docs/STANDUP_RESULT.md): his 5-turn rule SND 9/10 (only first-activator 53.4) - GOES IN; no stand-up NOS 7/10 - out.
Breath on 1.9: FLR 8/10 (W v K 63.3, strikers 45.3), FLR+BRE 7/10 (finishes 60.8, BJJ v W 65.5, BJJ beats all) but stuck turns
11.0 -> 4.2% and no-attack 10 -> 4.5% - grapplers stop gassing. Tuning measuring (chain br1wldl96): FLS (floor only standing) +
BRE1 (Breathe +1), alone and with SND. Pick the first arm with all gates (or 9/10 on first-activator only) -> TEST 2.1.
STRONG CANDIDATE ALREADY: BRM+SND+FLR+BRE (TEST 2.0 + his 5-turn rule + floor + Breathe +2) = 9/10, fighters 50.9 / 47.0 / 49.8 /
52.4, nobody beats all three, worst pairing W v K 58.2, finishes 60.0 (the likely miss - bar 45-60). TUNED ARMS DONE (1.9 base): FLS+BRE1 8/10 (BJJ v W 64.5, Boxer beats all), SND+FLS+BRE1 9/10 (W v K 61.3, Boxer beats all) -
not better. PICK for TEST 2.1 = BRM+SND+FLR+BRE (on TEST 2.0's knockdown costs). Build it in both homes (kd_test-like key set
{standNoDmg 5, recFloor 1} + the Breathe basic card in content_v19 / the game's content + loader RULESETS 'TEST 2.1' + fixtures).

## RUNNING (yours - collect; merge by diff after check_workflow; open stills; publish + export)
- FEETFIX1 - terminal c4, wt/kd20 branch feetfix1 (TASK_FEETFIX1.md): bare feet point down like a dancer's; fix the take, re-render.
- ANSWERROW1 - terminal c5, wt/answerrow1 (SPARSE: no assets/, node only) branch answerrow1 (TASK_ANSWERROW1.md): answers row, card
  trade, basic per position, D2 two answers, RS range odds, RB quiet-turn breath -> TEST 2.1 candidates. Coordinate with the above.
- HUDCLEAN1 - terminal c6, Lean/.claude/worktrees/judges1-830186 branch hudclean1 (TASK_HUDCLEAN1.md): lower ropes, bigger men,
  panels to tooltips / a log window, the stray white box, every card's hover (Guard Pass), a Guard meter.

## THE TOURNAMENT (REVIEW609) - finish it
Fable 6 (docs/review609/fable/), Dola 8 from stills (docs/review609/REVIEW609_DOLA.md, fact-checked), players (LLMPLAY_RESULT.md).
ZIVA not started: after HUDCLEAN1 / FEETFIX1 windowed renders end (never two windowed Godots); `ops/Tools/godot_hidden.ps1 -e --path
E:/FightCamp/wt/ZIVA_LEAN` (fresh branch from origin/main first), chat 127.0.0.1:7012 in the built-in pane, paste
E:/FightCamp/tmp/ziva_review609_prompt.txt (say the current version). Then docs/review609/SUMMARY.md + the designer doc.
Gemma has 4 of 8 bouts - the rest ALONE (12 GB): `node llmplay/run_llm.mjs --seat gemma --n 4`, then `ollama stop gemma4:12b`.

## OPEN ON THE BOARD
Q-S294-451 Pull Guard shows ATTACK - keep or "MOVE"? Q-S294-452 menu background footage: free stock / his clips / our 3D film?
His defend-twice / range-% / quiet-turn-breath asks are ANSWERROW1 arms. His filming clip (IMG_4443.MOV) judged: reshoot side-on,
fitted clothes, closer, landscape (ANIM30C list).

## SEATS / PC
Claude weekly limit ~95%+, resets Thu 10 Dec 16:00 (three workers running on his "Start now"). E: ~12 GB free (AMBER; RED < 10):
retire wt/answerrow1 and the kd20 worktree when their runs land. Strata quit (he plays); restart it from the Start menu when needed
(API :47831). Grok bots OUT. Traps: memory reference_s610_traps + reference_strata_install_s610.

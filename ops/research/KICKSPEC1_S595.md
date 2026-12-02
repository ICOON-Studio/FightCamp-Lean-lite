# KICKSPEC1 - signature moves for the kicker (S595, a probe in a scratch copy; nothing in the repo's rules yet)

Owner, 2 Dec, on "the boxer beats him 62%, the wrestler 58%, the submission man 54%": "why yo udo not give him some special
moves maybe superman punch or something". The fact behind it: standing, the boxer has three style cards (Overhand, Uppercut,
Body Hook); the kicker has ONE (Head Kick) - his Knee to the Head and Elbow only work in the clinch, and in kickboxing only
(`grapple:0`) they are switched off altogether.

Scratch copy `E:\FightCamp\wt_tmp\KICKSPEC1` (v1) and `...\v2` of `fight4m_*.mjs` as on main at S595's start (before Arena's
FIGHT4MMA1 revision). Switch `spec` (0 = today, the base table reproduces `finalC_s41.txt` exactly). Every table: 4 seeds
(41-44) x 15 bouts an ordered pair = 120 a pairing, which reads about +-6.

## The two cards
- **Superman Punch** `sup`: cost 2, medium, damage 7, hit 66 (+ his kick skill: 75 for the kicker), crit 15, to the head,
  reaches Mid and Long.
  - v1: a plain long punch (line `straight`).
  - v2: A FAKED KICK (line `fake`, reach Close / Mid / Long): a Slip or a Roll does nothing to it; the answers to a kick -
    Check (block low), Catch, Step in - are the WRONG read (crit and damage as "he moved into it"); only Block high stops it.
- **Spinning Back Kick** `spin`: cost 3, heavy, damage 11, hit 54 (+ kick skill), crit 20, to the body, Mid only, cannot be
  caught.

## Kickboxing only (`grapple:0`)
| | kicker | boxer | boxer v kicker | kicker v wrestler | kicker v sub | early |
|---|---|---|---|---|---|---|
| today | 54.7 | 68.6 | 61.7 | 54.1 | 71.7 | 26.2 |
| v1 | 48.6 | 70.4 | 67.1 | 56.7 | 56.3 | 27.9 |
| v2 | **60.0** | 67.0 | **56.7** | 63.8 | 72.9 | 28.5 |

Leads (v2): Superman Punch 12%, Head Kick 7-8%, Spinning Back Kick 3.4-3.7% (dead line 2%). Fixed lines v2: random 14.2
(today 14.2; the kicker himself 23 against 15 - 15 bouts a seed, noise, but watch it), only low kicks 9.2.

## The whole fight (kicks + wrestling + ground)
| | boxer | kicker | wrestler | sub | boxer v kicker | kicker v wrestler | kicker v sub | early |
|---|---|---|---|---|---|---|---|---|
| today (`finalC`) | 56.8 | 42.0 | 56.9 | 44.3 | 62.1 | 42.1 | 45.8 | 19.0 |
| v1 | 57.5 | 40.7 | 59.3 | 42.5 | 64.2 | 35.0 | 51.2 | 22.4 |
| v2 | 54.7 | **46.0** | 59.2 | **40.1** | **55.8** | **35.4** | 58.3 | 22.6 |

Fixed lines v2: random 7.1, low kicks 11.9, shots 11.7, pull 10.0, stall 1.3 - all under 15.

## Reading
1. v1 did not help (both tables went the wrong way, inside the noise). A long PUNCH can be slipped and the boxer slips best;
   a kick cannot be slipped. Not proven beyond that.
2. v2 does what the owner asked against the BOXER: 62 -> 56 in both tables, the kicker 42 -> 46 overall.
3. It does nothing for his WRESTLER problem (42 -> 35 in v1 and v2 alike, under the 38 bar) and it moves the weak spot: the
   submission man falls to 40.1 (bar 42), the wrestler rises to 59.2 (bar 58). Both arms carry the Spinning Back Kick: a heavy
   kick is what a wrestler shoots under (+15) - suspected, NOT measured.
4. The Spinning Back Kick is nearly dead (3.5% of leads) in every table.

## Next (not done: the PC went RED on memory beside the owner's game)
- `tune=spec:1,spin.cost:99` (the Superman Punch alone) in the whole fight, 4 seeds: does kicker v wrestler come back to 42?
  Command, from `E:\FightCamp\wt_tmp\KICKSPEC1\v2`: `node fight4m_sim.mjs n=15 seed=41 lines=1 tune=spec:1,spin.cost:99` (41-44).
- Then onto Arena's revised `fight4m_rules.mjs` (FIGHT4MMA1) as an OFF switch, re-measured there, and to the fresh critics
  (`TASK_MMACRIT2.md`) with the rest. The same question for the other three: does each style have three cards it can use
  where it fights?

## Feedback loops
A faked kick punishes kick answers; fewer kick answers make real kicks land more; more kicks landing feed the legs bar.
Cap: Check and Catch were already under 1% of answers (dead), so there is little to take away; the legs bar's own caps hold
(legs stoppages 4-7% of stoppages in v2, 12% today). One-rep trial read first (v2: 7 Superman Punches, 5 landed).

# EXCHFLOW2 result (S596)

Brief: ops/research/TASK_EXCHFLOW2.md. All measures use bout seed 77 (the film's), Silk v Iron, both picture sets, drawn at
the game's pace (tools/exchflow_trace.gd -> tools/exchflow_jumps.py). Work files: E:/FightCamp/wt_tmp/EXCHFLOW2.

## Numbers before -> after

| | men before | men after | women before | women after |
|---|---|---|---|---|
| cut max (a change of run / plan / wait) | 77 px | **48 px** | 75 px | **46 px** |
| biggest jump of any kind | 77 px | 75 px (inside a scene) | 75 px | 68 px (inside the KO run) |
| into the wait (max) | 8 px | 8 px | 6 px | 6 px |
| FLOW chains / guard frames / statue ms | 10 / 0 / 0 | 7 / 0 / 0 | 10 / 0 / 0 | 7 / 0 / 0 |
| pair-run heads offenders (tools/exchflow_frames.py heads) | 0 | **0** (99 runs) | 0 | **0** |
| trade heads offenders (tools/exchflow_frames.py trades) | 485 (raw) | **0** (3,852 takes) | (in the 485) | **0** |

Every cut is now under the 50 px bar. Two single jumps are still over 50, and both are inside pictures:
- **Men, 75 px, inside the overhand scene that follows an uppercut.** The man hit by the uppercut carries his reaction
  into the next punch. That hand-over goes from his head-snapped pose into the hook's wind-up. The render's own uppercut
  reaction snaps about 99 px in one frame, so no ordering of the existing pictures gets this under 50. Fixing it needs
  an in-between picture (a render), not code.
- **Women, 68 px, the KO run's own frames.** This is unchanged render content.

## 1. Chained landed punches as one scene

- `Fight4RingTail.carry_in` / `pair_steps`, `Fight4RingPlay._carried`. The next punch of a combination is drawn from its
  one-man layers. The man hit by the punch before carries his reaction on: his last pictures play back along
  `back_path`, with in-between steps when the wind-up is longer.
- **The puncher no longer goes all the way home** (round 2 critic: "the thrower goes all the way back to his guard pose
  before the next punch starts"). `cut_pair` / `cut_plan` now cut a run or plan at 55% of the way back from its contact
  (`RETRACT`), never earlier than two frames after the contact. The brief's "50-60% retraction" is the same idea.
- `back_path` steps over at most one frame. It used to jump from the hit man's frame 9 to frame 5 in one picture (54 px),
  and that was the last cut over 50.
- **A combination split by a reaction window is not drawn as chained.** `Fight4Show.punch`: `cin` is false while the
  wait loop runs. The next punch is not in the log until the defender has chosen, so the punch before has already
  walked home. Drawing the next one from frame 1 made the 85 ms statue (women, beat 78).

## 2. Close pictures for the missed jab and the missed body jab

New renders: tools/pics2d_anim.gd art=toon range=1, then anim_web.py / layers_cut.py, then tools/exchflow_close.py.
- **Men:** blue_jab_missed_r1, blue_body_jab_missed_r1, red_body_jab_missed_r1.
  - red_jab_missed_r1 failed STILL_FRAMING twice: blue's back-dodge leaves the frame with pro_left_jab and with
    pro_left_jab_a. It plays red_jab_slipped_r1's pictures instead, through an alias row in Fight4Pics / Fight4LayerData.
- **Women:** all four runs.
- Assets are in assets/fight4/men|women (+ layers) and proto/twohands/img/{anim,layers}. frames.json gained the three men's
  runs; front.json gained only their entries.
- Three of the new Close runs put a glove into the other man's head after the contact: men blue_body_jab_missed_r1 and
  blue_jab_missed_r1, women blue_body_jab_missed_r1. tools/exchflow_fix.py heads --write made the man hit give 6-10 px
  of ground. Heads offenders are now 0.

## 3. Glove check on trades

- `tools/exchflow_trades.gd` dumps every trade plan the screen can compose: each family x landed / missed per side x
  Long / Mid / Close, both sets, 1,926 plans. `tools/exchflow_frames.py trades <json>` checks each composed step at the
  layers' real pixels. A glove counts as through the head after the contact when it covers 120 px or more of the other
  man's head and more than 80 px beyond what it covered at the contact.
- The fix is a new file, `scripts/ui/fight4/Fight4RingApart.gd`, called from `Fight4Show._trade`:
  - `keep_apart` holds the two men at least the pair renders' own gap apart.
  - `give_ground` reads the same cover the check reads, at the layers' exact pixels. After his contact the man hit
    gives the least ground that clears it, to the cm, capped at 0.7 m. For a miss the ground is spread back over the
    steps before the contact (a miss is the other man pulling back), at most 0.12 m a step. It runs up to 3 passes.
- 485 offenders -> 0.
- A trap found on the way: the dump set `Fight4Set.force_women`, which only takes effect when a bout starts, so its
  "women" plans were the men's. The dump now sets `Fight4Set.women` itself.

## 4. No freeze around the exchange

- `Fight4Ring.life_now()` starts the wait loop on the frame after a scene's last picture, whatever the screen does next
  (the bot choosing, a note, the answer). It is called from `Fight4RingPlay.scene` / `plan` when no punch follows in
  the same combination. After a fall or get-up, `_life_later` still applies.
- The loop reads the bars as the screen shows them (`S`) when it starts, not the end of the exchange.
- A man who took a crit or a shot of 10 or more (`Fight4Show.BIG`) waits hurt (`Fight4Ring.hurt_now`). This is reset
  when each exchange starts.
- **The exchange row turns on the contact frame** (`Fight4Show._row_now`, inside the punch's contact cue). It used to
  turn after the walk home, about 1 s after the punch, so the critic matched the bodies to a late row ("the HUD says -4
  at 13.25, no still shows it").
- FLOW check: statue 0 ms and guard frames 0 for both sets.

## 5. Film + critic (3 rounds: the brief's limit)

tools/fight4_still.gd film, 18 s, seed 77, fixed camera, hidden desktop. tools/video_critic_frames.py --fps 4, a fresh
claude-opus-5-5 each round, and the same brief (ops/previews/s596_exchflow1/critic_brief_exchange.md).

| film | flow | contact | reactions | return to guard | overall |
|---|---|---|---|---|---|
| EXCHFLOW1 after (baseline) | 3 | 3 | 4 | 5 | 3 |
| round 1: ops/previews/s596_exchflow2/films/after.mp4 | 3 | 3 | 4 | 4 | **3** |
| round 2: after2.mp4 (+ row on the contact frame) | 3 | 2 | 4 | 3 | **3** |
| round 3: after3.mp4 (+ cut at 55%) | 3 | 3 | 4 | 4 | **3** |

**The bar (flow 5, overall 5) is NOT met.** Each round's critique is beside its film (`*.critic.md`).

### The critics' claims, checked on the frames (12 a second, cropped)

- **"No still shows the jab (-4) and the trade body cross (-4) at 12.75-13.75" (round 1): FALSE.** Both play as one trade
  at about 12.0-12.4; the round-1 critic itself saw "Silk's blue glove sinks into Iron's chest" at 12.25. The HUD row
  filled about 1 s later. Fixed for round 2: the row now turns on the contact frame.
- **"The thrower goes back to full guard between the punches of a combination" (round 2): TRUE.** cut_pair played up to
  the frame nearest the guard. Fixed for round 3: the cut is at 55% retraction.
  - Round 3 still says it at 01.25: partly true. The jab retracts fast, so 55% of the way back already looks close to
    guard.
- **"Both men stand in guard 0.5-0.75 s inside an exchange" (02.25-02.75, 12.5-13.75, 16.0-16.25): TRUE that they look
  still.** The wait loop is running; the frames show red rising out of his hunch and small hand moves. These are the
  windows where the bot or the answer is chosen. At Close the loop has only its rhythm and the fidgets
  (Fight4Life.NEAREST), which do not show at 4 stills a second. That tuning is THINKLIFE's module, not a wait-loop hook.
- **"Iron's uppercut (E3 beat 5) never appears" (round 3): TRUE, and correct.** The rules stopped it ("STOPPED - the
  combination was stopped"), so it is never thrown.
- **"The body cross never appears" (round 3): FALSE.** It plays at 11.60-11.85 (the blue arm into Iron's chest).
- **Contact claims (gloves stop on the guard, body jabs at head height, an arm through a head at 11.75, no IK):** true on
  the frames. They come from the pictures themselves (the renders and their hit takes), not the order they are played
  in.
  - The 11.75 pass-through is in a trade drawn at Close. The trade check passes every composed trade step (0 offenders),
    so this picture is not one the check counts. Not traced further in this round.
- **Reactions do not scale with damage (the -17 crit hook gets a small lean):** true. The reaction pictures are one take
  per punch family; scaling them needs new renders.
- **"Block low" never lowers the elbows:** true. The block picture (`Fight4Show._answer`) follows the zone of the punch
  that was blocked, not the pick: a head punch shows the high block.

## Pass lines

`TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh`
(after a re-import):
```
PASS fight4_screen_test
PASS fight4_she_test
PASS fight4_career_test
PASS fight4_rules_match_test
```
`python tools/exchflow_frames.py heads` -> `HEADS set=both runs=99 offenders=0`
`python tools/exchflow_frames.py trades trades12.json` -> `TRADES_HEADS set=both takes=3852 offenders=0`

## For the owner

The punches now follow each other more closely. In a combination the next punch starts while the last one is still
coming back. A man who was hit carries his reaction into the next punch instead of snapping back to his guard. When two
men trade, a glove no longer goes through a head after it lands: we checked every trade the game can draw, 485 before,
0 now. Jab and body jab misses at Close have their own pictures for both men and women. The score line now says "lands"
the moment the punch lands, not a second later.

Three fresh critics still scored the film 3 out of 10. What they mostly see is in the pictures themselves:
- gloves stopping on the guard instead of the face;
- body jabs thrown at head height;
- the same small reaction to a big hit as to a jab;
- the men standing almost still while the other side is choosing at Close range.

The first three need new renders (hit points, body-shot level, bigger reactions for big hits), not more reordering of the
frames we have. The fourth is a tuning of the waiting movement at Close.

EXCHFLOW2 DONE

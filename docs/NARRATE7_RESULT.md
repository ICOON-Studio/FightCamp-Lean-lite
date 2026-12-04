# NARRATE7 result (S597) - the WHY comes from the rules

**METHOD (TASK_NARRATE7):** the WHY is the rules' own record, written where the rolls are made; the narrator only words it. No new log-guessing layer was added: the old `analyst()` reading now runs only for old recordings that carry no record.

## What was built

### 1. The cause record, in both homes, with no roll changed
- **Where it lives:** `proto/twohands/core/fight4_rules.mjs` (`factOf`, `causeOf`, `CAUSE_RANK`) and `scripts/rules/fight4/F4Cause.gd`, with hooks in F4Rules / F4Feint / F4Finish.
- **What it holds:**
  - Every punch line carries `c`: what its dice met (the defence, hit %, stop %, crit % and its biggest reason, tired, smothered, the feint penalty, the press, a broken guard, a new hurt, a guard break).
  - Every exchange's lead line carries `cause`: the top record, then the first failure before it (or the next one), then one more. That is 3 records at most.
- **Priority:**
  1. the defence beat the punch type / the wrong defence / no defence
  2. the counter after a miss, or the trade
  3. the feint
  4. range
  5. tiredness (stamina 3 or less, the man named)
  6. hurt / tie-up
  7. the crit odds
- **Look-ahead copies** (`G.sim`, the bots' thinking) write nothing.
- **Rolls:**
  - The 50 audit bouts give 0 roll differences against the old rules.
  - All five rules fixtures were re-dumped and are identical apart from `c` / `cause`.
  - **`fight4_rules_match_test` now compares `c` and `cause` field for field: 0 failures, 33 bouts, 6,179 lines.**
- **Switches fixture:** `fight4_dump.mjs` keeps the switches set's recorded `tradeLead:1, blockKeep:1` (FIGHT4FIX1 turned them off in TUNE after the set was made, so a plain re-dump would have changed that set's bouts).

### 2. The narrator words the record
`narrate7.js` and its twin `F4NarrateCause.gd`, called from narrate4.js / F4Narrate*.gd.
- **WHY:** one line for the top cause. A defence (or a feint he did not bite on) and the counter it opened read as one line: "Iron slipped your Jab - a slip beats straight punches - and his Left Body Hook was a free counter." The second line is the next record.
- **Headline:** follows the net damage ("IRON WINS IT 13-0", "EVEN TRADE 12-12", "YOU WIN IT 5-0"). The hero punch goes under it as a subtitle, with a non-breaking -N.
- **NEXT:** third person with the winner named: "NEXT: IRON ATTACKS - Iron made you miss, so the lead is his".
- **Never thrown:** the punches that never came share one dim line ("Left Hook, Body Jab: never thrown").
- **Hurt choice:** a crit or a new hurt gets its own one-line WHY on the partial, before he clicks.
- **Round story:**
  - one pattern ("Iron won 5 trades.")
  - one turning point ("Iron won it on exchange 8: Iron's Uppercut crit, -26.")
  - one plan ("Next round: Iron is at stamina 1 - make him work: step back and counter.")
- **Small word fixes:**
  - "Again: iron" now keeps the capital.
  - A wrong slip reads "came from below / came round the side / was a kick", never "Iron's Uppercut is an uppercut".
  - GLOSS: "grabs him to stop the punches", "keeps his guard up as he punches".
- **Test:** **`fight4_narrate_test`: see the test block below.** It projects the new `part.why` and `pbp.hero` too.

### 3. The booth on the page
- **Where:** the booth moved out of narrate4.js into `narrate_booth.js` (500-line rule; narrate4.js re-exports it, so fight4.html's import is unchanged), plus `narrate_hist.js` and `narrate_css.js`.
- **SOFA:** headline 40, every body line 28 (chain, WHY, second WHY line, NEXT, round story, hero), notes 22-24 in light grey at 100%. This holds in compact and enlarged alike.
- **Fit steps** drop content, never size:
  - t1: the tag
  - t2: the total
  - t3: the second WHY line
  - t4: the chain cut to 3
  - t5: the chain cut to 2, and the hero line
- **Five lines:** at most 5 log lines, then "+N more - HISTORY (H)".
- **LAST:** the line is gone from the booth (it lives in HISTORY). The grey "deciding punch" line under NEXT is gone too.
- **IN THE WAY:**
  - The booth stays on the left edge. Its edge colour (blue you / red him) says who acts. His picks and the big moment words stay on the right.
  - A tooltip that would land on the booth moves past it, or hides.
  - The last round's card strip is cleared when the next round's first exchange starts.
  - The scoreboard changes on the bell and end lines only.
- **HISTORY:** a button on the booth and the H key open our modal over the fight. It shows every exchange so far, newest first:
  - the headline and the hero punch
  - the WHY (two lines)
  - the damage both ways
  - every punch, behind a "details" fold
  - the round story at each bell

  ESC or the button closes it; it never opens by itself. No glow anywhere.
- **version.js:** 0.597.28 with its changelog lines (rebased over HUDC5's 0.597.27).

#### fight4.html lines changed (booth lines only, each named)
1. `fx()` (line 166): in look A the moment words take the side away from the fixed booth (`NAR.fixed ? NAR.side`).
2. `nside()` (line 344): the same for the HITS / CRIT! slab edge.
3. The run loop (line 361): when a new exchange starts and the strip still holds a bell line, the strip is cleared (critic 18).
4. The run loop (line 377): `V.score` takes the line's score only on a bell / end line (critic 19).
5. The `mouseover` tooltip handler (line 502): a tooltip that would overlap the booth moves to its right, or hides (critic 16).

fx.js was not changed: the moment words were already 112 px from the edges (NARRATE6), and the measure found 0 at rest within 48 px.

## Evidence
- **Audit** (`docs/narrate7/AUDIT.md`): 50 bot bouts, seed 4242, 1,389 exchanges. The bar was right >= 90%, empty 0, wrong <= 5%.

  | | right | empty | wrong |
  |---|---|---|---|
  | before | 61.6% | 1.4% | 37.0% |
  | **after** | **100.0%** | **0** | **0** |

  The two classifier holes found and fixed on the way are written down in AUDIT.md.
- **DOM sizes at 1920x1080, compact and enlarged, before and after:** the table is in AUDIT.md (font px / cap height px / opacity).
  - **Compact before:** the chain and the WHY went down to 22 px (cap 16, the critic's "16 px"), the headline to 26, notes at 67%, the booth at 35% under the CRIT slab.
  - **After:** 40 / 28 / 22, all at 100%.
- **Real-speed film:** `ops/previews/s597_narrate7/narrate7_film_a.mp4` (1920x1080, 180 s, seed 3, voice on). Frames opened by me. Across 636 samples:
  - 0 cut lines
  - 0 words within 48 px of an edge
  - 0 gaps to the tray under 24 px
  - HISTORY opened with H and closed with ESC
- **Watch data:** `tests/data/fightnet1_bout.json` and `fightnet1_live.json` were remade from a clean `git archive HEAD` of proto/twohands (`f4_two_bots.mjs base=spawn seed=4242`). They now carry `c` / `cause` (30 cause lines). narrate.json was re-dumped from them. The public site was not pushed.

## Tests (run through ops/Tools/godot_slot.py, this worktree)
- `fight4_rules_match_test`: **FIGHT4_RULES_MATCH failures=0 bouts=33 lines=6179**. It now also compares every punch line's `c` and every lead line's `cause`.
- `fight4_narrate_test`: **FIGHT4_NARRATE failures=0 bouts=50 outputs=7229**, run on the final words and the remade watch data.
- **Not run here:** `fight4_watch_test` and `fight4_replay3d_test`. They load res://scenes/fight4/Fight4.tscn, and this sparse worktree has no scenes/ (the run printed "Cannot open file" and hung; I stopped it by PID). **The main session should run both on main after this push.**
  - The watch data's rolls come from the same rules as the 0-diff match test.
  - The JS rules replay every audit bout with 0 roll differences.
- `node --check` passes on every changed .js / .mjs. `narrate4_dump.mjs` output was byte-identical after the booth moved out of narrate4.js (a pure move).

## For the main session
- **The critic command:**

  ```
  python tools/video_critic_frames.py ops/previews/s597_narrate7/narrate7_film_a.mp4 --brief ops/previews/s597_narrate3/critic_brief_a.md --fps 2 --model claude-opus-5-5 --out ops/previews/s597_narrate7/narrate7_film_a.mp4.critic.md
  ```

  The bar is 7 on all four, with no fun score. The film is copied into the main checkout's ops/previews/s597_narrate7/ (it is not in git).
- **What NARREXE1 must re-sync in the .exe booth UI.** The words and records are already in step: the F4 narrator returns the same `part.why`, `pbp.hero`, `next`, `rule` and `story` as the web.
  1. Draw the net headline with the hero punch as its subtitle (`pbp.hero`).
  2. Draw NEXT as "NEXT: <WHO> ATTACKS - <rule>"; drop the grey deciding-punch line and the LAST line.
  3. Cap the chain at 5 lines plus "+N more - HISTORY (H)".
  4. Show `part.why` (the hurt-choice WHY) on the partial before the hurt choice.
  5. Sizes: 40 / 28 / 22. The fit steps drop content (tag, total, second WHY line, chain to 3, chain to 2 + hero), never size.
  6. The booth fixed on the left, with the edge colour for who acts.
  7. A HISTORY button plus the H key: a modal newest first (headline, hero, WHY two lines, damage both ways, the round story at each bell). ESC closes it.
  8. Tooltips never on the booth; the scoreboard at the bell only; the last round's strip cleared.
- **One word for whose turn (HUDC5 landed first).** HUDC5 0.597.27 made the fight page say "YOUR LEAD / IRON LEADS" and "no more ATTACKS". The narrator's NEXT (both homes) still says "NEXT: IRON ATTACKS - <rule>", and the "IRON attacks" opener does too.
  - I did not change those words here: they are HUDC5's call and in the brief's example, and changing them means a re-dump plus both GD tests.
  - If he wants one word everywhere, the change is small: narrate4.js `next` (line 143) and `onPartial` (line 181), the booth's `begin()`, and F4Narrate's `next` / partial. Then re-dump narrate.json and run fight4_narrate_test. That is for HUDC6 or the main session.
- **Board question:** the brief names none.

## Decisions taken without asking (WORKER_S566)
- **The strip:** the LAST exchange's strip stays while he chooses the next one (his S587 rule: "the last exchange stays in the strip until the new one has something to show"). Only the last round's strip is cleared, so the critic's "the round-1 strip returns in round 2" is fixed without breaking his rule.
- **The CRIT slab:** it no longer dims the booth. It always sits on the other edge now.
- **Old recordings** with no `cause` (anything made before today) keep the NARRATE6 reading, so the .exe replays of old files still narrate.

NARRATE7 DONE

# NARRATE4 result (S597 worker)

Web fight page only (proto/twohands). Version 0.597.7.

## Build items, item by item
1. **"Iron attacks" once.** The booth's NEXT line, with its reason, is the only place the words appear. The lead ribbon is now a glove icon in the leader's colour, with the words in its tooltip. The hold button keeps only its verb: ATTACK or DEFEND (or NEXT ROUND / THE RESULT). In look A the lead effect has no title. Over 7529 samples, "attacks / YOUR LEAD" was on screen at most 1 time at once. Before, it was up to 3.
2. **The picture freeze on a counter.** Cause: between scenes the ring held one guard frame while the player picked (counter / react windows and the holds between exchanges). Fix: an idle guard bob that loops the guard_bob run at 130 ms a frame, preloaded. It stops the moment a scene plays.

   | Real speed, 20 bouts each (excluding bell, knockdown, KO) | Longest still | Stills over 1.2 s |
   |---|---|---|
   | Before | 7078 ms | 578 |
   | After | 1159 ms | 0 |

   After round 2 of fixes, a further 2-bout check at 945: longest 1253 ms in the one sample counter (788 ms in the other), 0 over 1.2 s in the frame-diff count.
3. **Effect titles off the men's legs.** The titles moved to y 556 at the ring edge, at most 520 px wide. There are 0 titles inside the men's box (x 680-1260, y 300-860). Before, "NEXT: IRON ATTACKS" sat at y 604.
4. **Strip text.** Nothing in the strip is under 16 px:
   - names and results: 20-21 px;
   - roll lines: 16 px;
   - end-tile lines: 20 px.

   At 945 nothing is cut; the tile bottom is at about y 920.

   4a. **Pair tiles.** Each strip tile shows a snapshot of BOTH men at contact, taken from the live ring. There is one line per man in his colour (blue #8fbaff / red #ff8a92), with name chips. A strip tooltip opens only after a real mouse move since the strip was last drawn, so no tooltip is left open.

   4b. **Lead effect.** A thrown glove, 96 px, in the leader's colour, with 3 speed lines. It flies along the top rope above both heads (y 262) for 0.4 s, behind the men. There is no ring or burst.

   4c. **Holo.** A full figure of 78x132 (about 110 px drawn) beside the plate. HEAD and BODY rings (50 px) sit beside it, and the hurt part is lit red. This is in the new f4_strip.js `holoC`.
5. **Hold rule.** Kept as it was (Q-S294-377).

## Fixes after critic round 1 (narrate4.js / fight4.html)
- The booth no longer cuts the WHY card. It steps down a size (t1 / t2), and the chain gives way first.
- A crit's WHY names why it got through, read from the punch's own line, before the dice. This replaces a bare "its N% crit chance came up".
- The ghost "YOU ARE HURT" (chroma split) is off on the fight page.
- The STOPPED / NOT THROWN lines are lighter (#c8ced9), and ghost strip tiles are at 0.8 opacity.

## Checks
- 0 console errors in each run:
  - 20 real-speed bouts (10 at 1080, 10 at 945);
  - 20 fast bouts (10 + 10);
  - after the final edits, 20 fast bouts (10 + 10) and 2 real-speed bouts at 945.
- `node ops/previews/s597_narrate3/narrate4_check.mjs`: NARRATE3 CHECK PASS (chain missing an event 0, NEXT without a reason 0, WHY names a punch not in the chain 0).
- Real-speed films (Playwright video, 25 fps), which stay local because ops/previews is git-ignored:
  - ops/previews/s597_narrate4/narrate4_film_b.mp4;
  - ops/previews/s597_narrate4/narrate4_film_c.mp4 (after the fixes).

## Critic (fresh claude-opus-5-5 per round, critic_brief_a.md, 2 fps)

| Item | Round 1 (film b) | Round 2 (film c) |
|---|---|---|
| What happened | 7 | 7 |
| Why | 6 | 6 |
| Sofa | 6 | 6 |
| In the way | 7 | 7 |
| Overall | 6.5 | 6.5 |

Neither round complained about freezes, pair tiles, the holo, the glove or repeated "attacks". What holds the score down is the booth's text logic and sizes, which were outside this task's build items:
- The WHY sometimes names a defence the chain does not list. The chain shows only the last answer, such as a tie-up after a failed slip.
- Headlines have two subjects, such as "IRON WINS IT 16-6 - YOUR CHECK HOOK stops...". The damage tally "16-6" also reads like a score.
- Some NEXT reasons do not match the result, such as "IRON LANDED CLEAN" after you stopped him, or a NEXT on the last exchange instead of the bell.
- The booth lags about 0.5-1 s into a new exchange.
- The booth jumps sides every exchange.
- Second-level text is 18 px or less: LAST, TOTAL, the italic damage summary, IRON'S PICKS.
- The round story stays 13 s into the next round.

What would reach 7, from the critic's list:
- Build the chain from the same events as the WHY, listing every defence the player picked.
- Use one subject per headline and "Damage: you took 16 · Iron took 6".
- Make the NEXT reason say what decided it, with "NEXT: THE BELL" on the last exchange.
- Clear the booth to a one-line LAST the moment an exchange starts.
- Keep the booth on one side and mark who acts with the edge colour. This one is a taste call next to Q-S294-377.
- Set a 24 px floor in the booth.

This is a NARRATE5 for the booth (narrate4.js analyst / chain / nx).

## Files
- proto/twohands/fight4.html: idle bob, contact snapshots, the one-voice ribbon and button, CSS.
- proto/twohands/f4_strip.js (new, keeps fight4.html under 500 lines): `snapRing`, `pairTiles`, `holoC`.
- proto/twohands/fx.js: the glove lead effect; the title only when one is given.
- proto/twohands/narrate4.js: crit WHY source, booth fit.
- proto/twohands/version.js: 0.597.7.
- Not touched: cardface.js, fight4_hud.js, core/*.mjs, the .exe.
- Tools (local, ignored): ops/previews/s597_narrate4/narr_play.py (Playwright video) and narr_film.py (`noplay` re-cut).

**Main session: push the public test site (from a clean `git archive`), so his brother sees 0.597.7.**

NARRATE4 BLOCKED: critic 6.5 twice (bar 7). Every build item is done and measured (longest still 7.1 s -> 1.16 s, "attacks" once, 0 errors); what is left is the booth's text logic (WHY / chain / NEXT / sides) in narrate4.js, a NARRATE5.

# HUDC1 - the fight screen in look C "bold arcade" (S597)

Owner pick Q-S294-373 "C bold arcade" (3 Dec 01:03), built on the WEB page first (his brother plays it), then the .exe.

## Phase 1 - the web page (proto/twohands/fight4.html, v0.597.1) - DONE

What changed on screen (layout only, no rule touched - core/*.mjs untouched):
- **The ring fills the screen.** The stage is 1920x1080 (at his browser size 1920x945 it scales to 0.875 with dark side bars,
  exactly as the C mock's 945 frame). The ring background (assets/fight4/ring_bg) covers it; the men are drawn 1056 px tall
  (x2.58, mirrored as before) - about half the screen, as in the mocks. Every picture, layer and slide number of the page's
  picture code is unchanged: the 410 px picture box is scaled as one piece, so trades, answers and knockdowns land as before.
- **Top: the badges of look C.** Black slanted plates with the holo fighter in each top corner (head and body numbers on the
  body, each part filled with what is left; the part he is HURT in is lit whole in red; a white chunk + a red -N shows what the
  last punches took and drains after 1.6 s; the plate jolts on a hit), name in slanted bold, style, stamina + 12 pips, guard,
  the tags as skewed chips. Middle: R1 hexagon with EXCH x / 10, the judges' cards either side, the lead ribbon
  (YOUR LEAD / IRON LEADS; YOU THROW / IRON THROWS while it plays; NEXT: ... after).
- **Under the badges:** the ringside line on the left (the announcer + what is happening now), his picks on the right as
  one line (IRON'S PICKS 3 seen SLIP 67% - TRADE 33%) with his read and stamina under it.
- **Bottom: the full-art hand (look B).** The paintings of the game (assets/fight4/cards_b, copied to
  proto/twohands/img/cards_b) are the whole card: cost gem top left, HIT box top right, name, speed and target, DAMAGE / CRIT /
  CRIT DMG along the bottom, one effect line; frame by kind (punch orange, trick purple, defence blue, move green); a picked
  card rises with a gold frame and its order number. Answer cards keep their Block high/low, Slip/Roll and Trade buttons.
- **The combination** (bottom left): range tabs CLOSE / MID / LONG, small cut cards for your slots, **STEP IN -> CLOSE - 1 /
  STEP BACK -> LONG - 1** as green lines (they were cards in the hand), and the big yellow slanted **THROW - n STAMINA**.
- **While an exchange plays** the hand gives way to one picture tile a beat (who and the beat number, the painting, what it was,
  the result big, the roll small, the other man's block/slip as one line; the beat playing now is the yellow NOW tile). After
  it: the big slanted reason (EVERY PUNCH WAS STOPPED / A CLEAN PUNCH LANDED ...) with who leads next, and the big yellow
  **YOUR LEAD - PICK YOUR PUNCHES** (or IRON LEADS / NEXT ROUND / THE RESULT - CONTINUE) button; Space / Enter work as before.
- **Edge words:** a landed punch counts up at the edge of the man who threw it (HIT / 2 HITS, -19 HEAD, YOUR EXCHANGE); a crit
  slams the yellow **CRIT!** slab with "CROSS - -15 HEAD" in from his edge, with a short shake, speed lines and a 4% punch-in.
  The fx.js moments (YOUR LEAD, HE MISSED, FEINT ...) now play inside the arena, BEHIND the men, their words at the edge of the
  man they are about (S596 / S562: nothing written on the fighters). The press window no longer repeats CRITICAL over the slab.

Stills (Edge headless, real clicks, a whole bout each; `ops/previews/s597_hudc1/web/`):
Side-by-side sheets in git: docs/hudc1/compare_a.webp, compare_a945.webp, compare_b.webp, compare_c.webp (mock left, page right).

| C mock frame | the page | side by side |
|---|---|---|
| a - your lead (1080) | web/a_lead_1080.png | compare_a.png |
| a - your lead (945, his size) | web/a_lead_945.png | compare_a945.png |
| b - after the exchange | web/b_after_1080.png, web/b_after_945.png | compare_b.png |
| c - a crit | web/c_crit_1080.png, web/c_crit_945.png | compare_c.png |
| (also) his lead / your answer, the press / counter window, the result | web/answer_*.png, web/react_*.png, web/over_*.png | |

Played like a player: `python ops/previews/s597_hudc1/hudc1_play.py <out> 1920 945 9 1` - a whole bout, 36 turns at 1920x945
and 34 at 1920x1080, every card picture loaded, nothing outside the stage, **0 page errors, 0 console errors**
(HUDC1_PLAY ... ok; page errors 0).

Found on the way, NOT mine to fix (told to the main session):
- **The shared page server refuses connections under load.** proto/cardgame/serve.py (port 8797) is a ThreadingHTTPServer with
  the default listen queue of 5; the fight page asks for 10-20 animation frames at once, so Windows refuses some
  (ERR_CONNECTION_REFUSED on img/anim/*.webp, once on img/anim/frames.json = a ring with no men). It happened on the old page
  too. The same bout on a copy with `request_queue_size = 128` had 0 errors. One line in serve.py fixes it. On the page side I
  made what I own robust: frames.json is tried 3 times, the 21 card paintings are fetched ONCE (2 at a time, 3 tries) into
  blob URLs, so the hand and the tiles no longer re-ask the server on every redraw (it sends no-cache).
- **Picture sharpness:** the men's frames are 480 px renders now drawn 1236 px wide (x2.58). Seen at 1920x1080 they are soft at
  the edges but not blocky (the art is flat cel-shading). A 1024 px render of the men would be sharp - render-side work
  (img/anim, img/layers belong to the picture pipeline, EXCHFLOW2's area), not layout.
- **Old page tools that read the old screen:** proto/twohands/tools/fight4_page_hud.py looks for the four bars, the exchange
  pips and the two-row beat box (#beats .ll) - those are gone in look C, so it will report HUD missing. The step cards moved
  from #cards to #coming .mvb[data-mv]. ops/previews/s597_hudc1/hudc1_play.py is the play test for this screen.
- make_site: proto/twohands/tools/make_site.py copies the whole img/ folder, so img/cards_b/*.webp and img/ring_bg.webp go to
  the public copy with no change; only .webp and the same .js/.html types as before.

Owned files touched: proto/twohands/fight4.html, fight4_hud.js, version.js, img/cards_b/ (21 .webp, 0.55 MB), img/ring_bg_c.webp
(new, 40 KB re-encode of assets/fight4/ring_bg.webp - a new name: img/ring_bg.webp already exists, a 1920x480 strip another page
uses, untouched), docs/HUDC1_RESULT.md, docs/hudc1/ (the four side-by-side sheets, small .webp, because ops/previews/ is not in
git), ops/previews/s597_hudc1/ (full-size stills + the play test, local). fight4_layers.js needed no change (the scaling is on the picture box).

## Critics (fresh Opus 5.5, CRITIC_PACK + the C mocks + every still)

| Round | Page | MATCH to C | READABILITY / HIERARCHY | Review |
|---|---|---|---|---|
| 1 | v0.597.1 | 7 | 6 | docs/hudc1/critic1_review.md |
| 2 | v0.597.2 | **8** (bar 8: passed) | 6 | docs/hudc1/critic2_review.md |

Round 1 -> 2, built (v0.597.2 + two follow-ups): one big word at a time (the CRIT! slab clears the HIT counter and any fx
moment; it slams in at chest height, y 330, with a white-yellow burst at the glove); the lead ribbon follows the man whose punch
is playing (YOU THROW / IRON THROWS, from the moment his punch starts); at most 3 chips on a badge by weight (hurt, down, seeing
red, tired, ropes, holds, feint), the rest in a "+N MORE" chip with a tip; the -N on a badge stays until the next exchange; the
click order is a blue 1ST / 2ND tab on the card's top edge (the yellow coin is only the cost); a combo-raised crit shows green with
a small up arrow instead of a struck-through old number; card notes wrap to two lines instead of being cut off; the hand hint
reads "PICK UP TO 4 - CLICK ORDER IS THROW ORDER" (the rest in its tip); the opponent read is one line plus his habit, no repeat of
the badge numbers; under the big line one numbers line ("no damage to you - Iron -2 body", then who is hurt or tired); tile
pictures show the heads; TAKE A BREATH fits on two lines; the bout picker is folded to a small BOUT tab at the top (hover opens
it); the result is a full-width slanted slab in the winner's colour with the ribbon hidden. Stills: docs/hudc1/r2_*.webp.

Left from critic 2 for a later pass (none blocks the C match): the card faces are still denser than the mock (SPEED and CRIT DMG
could move to the hover card); several card paintings look alike at hand size (the look-B paintings are two-man shots - an art
question, not layout); a slam word can sit half off the left edge in the react frame; "+N MORE" and the read block share the right
edge with NARRATE1's new RINGSIDE panel (that worker's area; the two need one layout pass together once it lands); the critics
also flag the standing name/pronoun rules (S448 / S412) - the approved C mock uses names in the HUD, so it was kept as the mock.

Working beside NARRATE1: it edits fight4.html in the same working tree. My round-2 commits took only my own hunks (staged as
blobs built from HEAD + my edits), so its uncommitted lines (narrate4.js import, NAR.line / NAR.start / storyHTML) stay in the
working tree for it to commit.

## Phase 2 - the .exe (scripts/ui/fight4/*) - NOT STARTED

The brief says phase 2 starts only after EXCHFLOW2 has committed (it owns Fight4Ring*.gd, Fight4Show.gd, Fight4Screen.gd,
Fight4Life*.gd). At 13:56 on 3 Dec there is no EXCHFLOW2 commit on origin/main and no docs/EXCHFLOW2_RESULT.md (the last
mention is d0fc1850b "EXCHFLOW2 running"). Phase 2 is therefore waiting, ready to start from this page: the same layout
numbers (stage 1920x1080, picture box x2.5756 at 1488,-22 mirrored, plates 0-578 / 1342-1902, hex at 960, hand at x 466 y 800,
cards 150-170 x 236, tiles 236 x 218, big button 1270,926 580x84, slab y 330) go into the Kit tokens, Fight4CardArt and Fight4Holo
reused, tests/fight4_screen_test.gd, stills by tools/fight4_still.gd on the hidden desktop.

HUDC1 BLOCKED: phase 1 (web page, look C) done and pushed, critic MATCH 8; phase 2 (.exe) waits for EXCHFLOW2 to commit - relaunch HUDC1 phase 2 then.

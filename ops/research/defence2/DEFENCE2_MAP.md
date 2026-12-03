# DEFENCE2 - defence by body part (design map, S597)

His idea: one defence vocabulary for every turn and every discipline, aimed at a body part, shown on the holo body,
and a feint that throws you off rhythm when you guess wrong. Probe-only round: nothing here is in the game yet.
Numbers: docs/DEFENCE2_RESULT.md. Scratch code: ops/research/defence2/scratch.patch (vs proto/twohands/core).

## The vocabulary (four words, every turn, every ruleset)
| Word | What it stops | Price | Where |
|---|---|---|---|
| HIGH guard | head shots at his full block % (70 + 3 x defence) | 1 stamina; nothing else stopped | answer, and the leader's Guard card face |
| LOW guard | body shots at his full block % | 1 stamina; head open | answer, and the Guard card face |
| COVER | every zone, block % - coverPen (10 today; 20 suggested, only one seed measured) | 1 stamina; wears the guard meter on every touch | answer (new), Guard card face (= today's guard), hurt-window react (as today) |
| CHECK | leg kicks (48 + 5 x kick) | 1 stamina; kick rulesets only | answer; folded into LOW when mergeCheck 1 (today) |

- The leader's **Guard card** stops being one fixed "cover": he picks its face (HIGH / LOW / COVER, + CHECK on the kick deck).
  It still only meets a trade or a fire-back (never a counter), and still fades 10 a punch of his own combo (guardFade).
- PROBE WARNING: the face changes almost nothing today (the leader's guard stopped 0-0.1 punches a bout in every run), because it
  only meets trades and fire-backs. The face is worth building only if the guard also meets the counter (see the result).
- The answering man picks the same words (plus slip, roll, step back, trade, clinch, as today).
- **Off rhythm** (feint): a feint already bites a slip / roll that guessed it (-feintPen, 15). New: it also bites a BLOCK on the
  faked punch's zone - his block and his slips are -feintPen for the rest of that exchange, no counter window. A block on
  the other zone, COVER, step back and clinch are not bitten (COVER is the safe, weaker read). One feint per exchange (feintCap 1)
  and it costs stamina (feintAny), which caps the loop.

## Shown numbers (each real choice shows its numbers)
Every answer button shows stop % on each zone for the punch shown: HIGH "head 82% / body 0%", LOW "head 0% / body 82%",
COVER "all 62%", CHECK "legs 63%". When a feint was read wrong, the off-rhythm hit shows on the buttons it bites ("-15").
The holo body lights the zone each answer covers (head ring / body band / both dim for cover / shins for check) and marks
the target of the shown punch; nothing is drawn near the fighters (owner S562), it is the holo panel.

## Feedback loops
- Guard habit -> the bots' habit memory (hab.see, window by zone:line) reads it -> they aim at the open zone. Cap: the memory
  window; probe habit edges (ALWAYS-HIGH / LOW / COVER / CHECK) must stay 42-58.
- Feint -> off rhythm -> easier hits -> more feints. Cap: feintCap 1 a exchange + feint stamina; probe feinter (always feint) v noFeint.
- Cover -> fewer stoppages -> longer bouts -> more Cover. Cap: coverPen and the guard meter it wears (breaks).

## Menu table (every place it appears and what it is wired to)
| Place | Web prototype (proto/twohands) | .exe (scripts/ui/fight4, rules scripts/rules/fight4) | Wired to |
|---|---|---|---|
| Answer buttons | fight4_hud.js: blockhigh / blocklow -> HIGH / LOW; NEW cover button; kick page: check | Fight4Answer.gd buttons | setAnswer {t:'block',zone} / {t:'cover'}; odds() stop % per zone on each button |
| Guard card face | cardface.js + strip_ui.js (the Guard slot gets a 3-way / 4-way face toggle) | Fight4Hand.gd, Fight4CardFace.gd, Fight4CardArt.gd (face icon) | plan.guard = 'head' / 'body' / 'cover' (/ 'legs'); setLead -> cur.gz |
| Holo body | fight4.html holo (NARRATE4 4c, .exe size) | Fight4Holo.gd | lights cur.gz / the answer's zone; target marker on the shown card's zone |
| Off-rhythm mark | fx.js effect + icon on the bitten buttons (no sentence, S593) | Fight4Hud.gd | cur.feintPen; stat feint_bit / feint_bitB |
| Odds tooltips | our styled hover panel (S596), numbers first | Fight4Hud.gd tooltip panel | odds(): stop / hit / crit per zone |
| Agent page / watch page | agent4.html, watch4.html: the answer names "high guard / low guard / cover / check" | - | api /api/f4 answer schema gains {t:'cover'} and guard faces |
| Narrator | narrate4.js: "covers up", "high guard", "caught off rhythm" | narrator port | the same events |
| Kick deck (MMA) | fight4m page answers + Guard face incl. legs | MMA screen (when ported) | fight4m answers(): block legs = CHECK when mergeCheck 0 |
| Rules port | - | F4Rules.gd, F4Core.gd, F4Feint.gd, F4Bot.gd, F4Data.gd (TUNE keys guardZ / ansCover / rhythmBlock / coverPen) | JS and GD must match (re-dump + match tests) |
| Golden path | - | fight4_screen_test: one answer each of HIGH / LOW / COVER, one Guard face, one feint read wrong | end to end |

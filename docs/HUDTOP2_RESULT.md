# HUDTOP2 result (S609) - the attributes leave the fight screen and go into a fighter profile card

His words: "there is no need for these to be shown on the fight screen these should be inside the players profile card".

## What changed (page v0.609.7 and the game, the same card)
- PANELS: the eight attribute meters are gone from both top panels. FATIGUE / READ / MOMENTUM moved up under the status row; the
  panel boxes are unchanged (EDIT HUD layouts still fit), so the right half of each panel is now just statuses + the three tokens.
  The status tags (RATTLED, WINDED, LIMPING, GASSED, CAGE) stay on the fight screen (they change during the bout).
- PROFILE CARD: a click on a fighter's holo or name opens his card; our own hover says "YOUR CARD / HIS CARD - Click: ...".
  The card sits on his side (yours x 24-580, his x 1340-1896, y 182-636): beside the men (who use x 600-1320), above the bottom
  board, under the style-meter row. It shows: our painting of his style (img/<paint>.webp / assets/decks), YOU / CPU, his name,
  his style + its line, the edge and gap chips, the 8 attributes as pips with the number (POWER 4 /5, each with the existing
  stat hover: what it does), his style meter at its value now with where it pays and its first sentence (whole text in the
  hover), and his own kit cards (rules.kit, TEST 1.7 / LIVE 1.9) with their card hover. Opaque card, no glow.
- CLOSING: Esc, the X or a click outside. A click outside only closes (it does not also play a card). Nothing in the fight
  state is touched: the strip, the hand and the question are exactly as before. Esc on the card does not open the pause menu.
  A new bout closes a card left open. Works in the Gauntlet (his ladder name, his own kit).
- Page: proto/mmaduel/web/profile.mjs (new), hooked from hud.mjs renderHud (no change to play.mjs). Game:
  scripts/ui/mmaduel/PCProfile.gd (new), hooked from PCHud.panel (holo + name click, PROF.note on each render).
- No rule, card, number or bot touched (check_web: logs equal to runMatch 16/16, both LIVE 1.9 and v16).

## Evidence (all opened)
- Page (headless Edge, docs/hudtop2/shots_hudtop2.py): A_fight_web (+ crops), H_hint_holo_web, P_you_card_web,
  P_you_hover_power_web, P_him_card_web, G_gauntlet_him_card_web; shots_web.json: panelMeters 0, card inside the frame and
  clear of the men, nothing cut, no glow, Esc / outside keep {strip 1 card, question commit, log unchanged}, no pause.
- Game (hidden desktop, docs/hudtop2/stills_hudtop2.gd): A_fight_godot (+ crops), P_you_card_godot, P_you_hover_power_godot,
  P_him_card_godot; "attribute meters on the fight screen: 0", card rect beside the men, nothing past the card.
- Before / after (top = HUDTOP1, bottom = now): PAIR_web_you/him.png, PAIR_godot_you/him.png.

## Tests
- tests/mmaduel_hudtop_checks.gd (run by mmaduel_screen_test): no attribute meters in either panel; a click on the holo opens
  your card with all 8 attributes + numbers equal to his stats, each with a hover; the card inside the screen, beside the men,
  above the board, nothing cut; Esc closes with the question and strip unchanged and no pause; his name opens his card on his
  side; a click outside closes. RED without the feature: on main the panels carry attr_* meters (fails "no attribute meters");
  with the click / note hooks switched off the run gave "FAIL the holo in your panel takes a click", "FAIL a click on the holo
  opens YOUR profile card" (3824 checks, 2 failures).
- The 5 "Lambda capture at index 2 was freed" lines in mmaduel_screen_test are not from this change: the same 5 appear with
  the HUDTOP2 hooks switched off (they print near the REVIEWFIX1 / FIVEFIX1 parts).

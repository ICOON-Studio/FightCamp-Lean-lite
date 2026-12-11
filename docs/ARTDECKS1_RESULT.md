# ARTDECKS1 - four new fighters, one per art: interim result (S616, 11 Dec) - NOT finished

**For the owner: all four new fighters (Muay Thai, Judo, Karate, Sambo) hold their own with full decks after two rounds of
numbers (47-55% against the field); your traits version (a shared pool + a few own cards + three traits an art) is close
behind but leaves Judo too strong and Muay Thai too weak. Neither is ready for your board yet: next the full measurement and
two critics.**

## What exists (all OFF on main, behind rules.artDecks / rules.artTraits)
- Four fighters: Muay Thai Clincher (Thailand), Judo Thrower (Japan), Karate Point Striker (Okinawa, Japan), Combat Sambo Fighter
  (Russia) - docs/ARTDECKS1_DESIGN.md (Antigravity, part A) with Claude's changes at its end.
- Arm 1 FULL DECKS: 22-24 cards each, 17 new cards (proto/mmaduel/engine/artdecks1/content_arts.json).
- Arm 2 TRAITS (his "what if the different kind of fighter is defined by perks and traits"): a 20-card shared pool, 7-8 own
  cards an art, 12 traits with visible triggers (docs/ARTDECKS1_ARM2.md, content_arts_arm2.json, artdecks1/traits.mjs with
  guarded hooks in v12 odds / resolve / turn / state).
- check_artdecks1.mjs 62/62: off = byte-identical logs (16/16), fighters / decks / card schema, a bout each in both arms, every
  trait fires in 36 bouts an art (plum 9, zanshin 4, kime paid 1, lock paid 1 - four payoffs are rare).

## Screens (8 fighters, every ordered pairing; docs/artdecks1/screens.md has every grid)
| round | bouts | Thai | Judo | Karate | Sambo | Boxer | Kickboxer | Wrestler | BJJ | pairings > 65 |
|---|---|---|---|---|---|---|---|---|---|---|
| decks r0 | 1,600 | 42.5 | 55.8 | **68.0** | **36.8** | 58.5 | 45.5 | 49.0 | 43.5 | - |
| decks r1 | 1,600 | **40.5** | 55.2 | 51.8 | 50.5 | 60.0 | 47.2 | 50.0 | 44.0 | - |
| decks r2 | 6,400 | 47.1 | 54.8 | 55.1 | 49.1 | **56.0** | 46.8 | 48.4 | **42.3** | 7 |
| traits r1 | 1,600 | **39.8** | **59.8** | 51.2 | 54.2 | 56.2 | 46.8 | 46.2 | 45.8 | - |
| decks r2 real meters | 6,400 | 44.1 | 57.1 | 55.1 | 48.8 | **55.7** | 47.0 | 49.0 | **43.0** | 8 |
| traits r2 | 6,400 | **40.2** | **59.8** | 52.8 | 50.5 | 55.1 | 46.6 | 49.1 | 45.6 | 8 |
Bars: new fighters 42-58, old four 45-55, no fighter beats all seven (PASS in every round), no pairing above 65 (FAIL in both).
Round 1 (decks): karate speed 5 -> 4, reverse punch 3 -> 2 damage, snap kick +1 -> 0; sambo wrestling 4 -> 5, inside trip
2 -> 1 point, casting punch -1 -> 0; thai speed 3 -> 4. Round 2: thai jab + cross in, karate sprawl in (decks); thai jab in,
judo kuzushi cap 3 -> 2 (traits). Both re-size rounds are spent.

## What is left (part B)
1. DONE (S616): the three new meters run for real as their arm-2 traits (load_ad.mjs METER_TRAIT); the new four stay in band.
2. DONE for the full decks (docs/artdecks1/full_instrument_r2m.md, run on the laptop): gates 9/10, no fixed-plan farm (43% at worst), Read premium 12.3; 8 pairings above 65. The traits arm's full run is still to do.
3. Why BJJ falls to 42.3 with full decks (judo, sambo and karate all beat him 66-72): the grapplers' new throws.
4. Two fresh critics (DEPTH 7), then his board: which form, and which fighters.

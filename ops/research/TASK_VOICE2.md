# VOICE2 - two announcers that talk to each other, the same voice every line (owner S597)

Kind: asset production (voice lines) + wiring into the narrator (web first, then the .exe). Model: claude-opus-5-5.
Why: owner S597 "the voiceovers aare not consistent did you use the google tool ?" (NARRATE1's 106 lines were made one by one in
Ludo speech, voices Eric / George, so the delivery drifts line to line) and "make 2 annoubncer voices talking one like bispnh and
the other like dc ormioer".
LIKENESS RULE (decided): we never clone, name or copy a real commentator's voice or catchphrases. The two announcers are OUR
characters, written in the spirit of that pairing:
- RICKY VANE - play-by-play, a British former champion: quick, excitable, rising pitch on a big shot, short punchy lines ("Oh, he's
  hurt him! Body shot, and he felt that one!"). Calls what happens, now.
- MARCUS "BIG MAC" DELL - colour analyst, an American former heavyweight champion: deep, warm, slower, laughs, explains the WHY
  (technique, stamina, the read) and teases his partner.
They TALK TO EACH OTHER: a call from Ricky, an answer from Marcus (the narrator's WHAT then WHY, METHOD NARRATE: the WHY comes from the
cause record).

## Tool (his answer decides; default Google if he says so)
FOUND (S597): the earlier tool is ops/Tools/gemini_tts.py (S434, Google's Gemini speech, GEMINI_API_KEY, prebuilt voices). The
10-line sample script is docs/voice2/sample/lines.json (Ricky = Fenrir, Marcus = Algenib, one fixed style line each). The first run
failed: "Your prepayment credits are depleted" (Google AI Studio billing) - his money call: top up, or AI Studio's free page in
Chrome, or Ludo with one fixed voice.
CONSISTENCY is the bar: one fixed voice per announcer for EVERY line, the same style prompt, generated in batches, loudness -20 LUFS,
the same room tone. Candidates: Google AI Studio speech generation (two-speaker dialogue, a fixed prebuilt voice per speaker, his
Google sign-in in Chrome - a NEW Chrome window, never a tab in his main window), Ludo speech (fixed voice + one batch session), or
Higgsfield audio (credits low). Pick the one he names; if none, test 5 lines in each and pick by a blind listen (Claude + one critic).

## Do
1. Script: rewrite the 106 line keys of narrate4.js (snd/voice/*.ogg keys) as Ricky / Marcus pairs: every play-by-play key gets
   2-4 Ricky variants, every WHY key 2-3 Marcus variants, plus 20 back-and-forth pairs (round end, knockdown, kick to the legs, a
   counter, a bust / match line later). Plain words, no real names, no slogans of real people. docs/voice2/SCRIPT.md.
2. A 10-line sample of both voices first: docs/voice2/sample/*.ogg + a one-page listen sheet; post `python ops/Tools/agent_comms.py
   ask "Two announcers - sample: OK?" --options "OK|Needs changes" --attach docs/voice2/sample/README.md`. Wait for his OK.
3. Then the full set, normalised (-20 LUFS, the same fade), proto/twohands/snd/voice2/ + the narrator's key map (both homes: web
   narrate4.js and the .exe F4Narrate voice keys); the old set stays on ?voice=1 until he says it can go.
4. Check: every line plays, no two lines of one announcer differ in loudness by more than 2 LU, a listen of 20 random lines.

## OWNED FILES
docs/voice2/, proto/twohands/snd/voice2/, proto/twohands/narrate4.js (voice key map only), assets/audio/voice/narr2/,
scripts/rules/fight4/F4NarrateVoice*.gd (key map only), docs/VOICE2_RESULT.md. Own clean worktree off main. Commit by pathspec.

## Prior research
NARRATE1 study (two-voice commentary, 0 repeats in 198 rounds), NARRATE6 critic (WHY 5), NARRATE7 (the cause record).

## What would a human do?
A sports-game audio lead casts two voices, records them in one session with the same mic and direction, and writes the lines as a
conversation. Same here: one voice each, one direction, batches.

## Prefab check
The existing 106 keys and narrate4.js's line picker; the voice tools above.

## Feedback loops
None in the rules; the audio loop is repetition: the picker's no-repeat window covers both announcers.

## Acceptance
His OK on the sample, the full set wired in both homes, the loudness check, the old set behind ?voice=1.

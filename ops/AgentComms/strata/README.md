# Strata seat - local model drafts (S610)
Tool: `python ops/Tools/strata_seat.py <prompt.md> --json` (Strata desktop app, port 47831, Inkling-2-Mini; free, local).
Each task: `<ID>.prompt.md` -> `<ID>.out.json`. Drafts only: Claude reviews every one before anything enters the game.

| task | what | took | Claude's review |
|---|---|---|---|
| STRATA1_gauntlet | nickname, country, announcer intro for the 8 Gauntlet opponents (run/run_rules.json ladder) | 35 s | Good: short, plain, rising threat. Ready if the owner wants intros on the tale of the tape. |
| STRATA2_schools | 5 fighters for each of the 6 pilot schools (docs/ARTS_SCOPE_S601.md) | 65 s | Raw material for the scale-up: drop "Rustam Kadyrov" (a real political family name), trim bios over 16 words, redo odd nicknames ("Fourth Block", "Narrow Lace"). |

# S581 digest (2026-11-29, Opus 5.5) - the grid fight: 5 points with his ramp, his rules, agents, ChatGPT, the guide

## Owner calls this session (verbatim where short)
- "More points" (over cheaper punches) - built with HIS RAMP: "both fighters start with 2 points ... and then they have 3 points".
- "check cards for same effects, i do not want cards that do exactly the same thing" - Cross / Lead Hook / Low Kick made distinct, Jab & Move removed.
- Clinch: "wtf you cant do that its a basic action for all boxers" - ON for every boxer at Close.
- Referee: "letting the referee intervene and reset the fighter position and maybe impose some limitation on the movement" - built; the reset version hurt pressure, the no-reset version (Box! after 3 punchless turns, the runner cannot step away) is ON.
- Movement cost up with fatigue, accuracy as a variable - built as switches, measured, OFF (they sank the pressure fighters).
- Both plan at once: "you can try that too, what do you think ?" - SIMGRID1, own mode (grid.html?sim=1).
- Agents: "give the current setup to agents ... to get more ideas", "assign agents to build the fighter and deck build-up", "update the miro board [= our map] and tell agents to read from it", "use chatgpt on the league too".
- Live: "make the matches played on the league to be watched live by me", "add this option on the board and make it glow".
- "make a glossary ... as a guide to understand the active live rules" - guide.html.
- Grok bots back Thursday: "dont wait for that".

## Built (versions on the page)
- v0.581.1 Take the angle ON; Rocked back with chin deciding it; kickboxing deck behind ?kick=1 (unbalanced: Shin 11-15).
- v0.581.2 no twin cards; TUNE.ap switch.
- v0.581.3 punch preview by position (yellow numbers on the ring while a punch card is hovered; Move-tile tooltip).
- v0.581.4 5 points + ramp 2-3-4-5 ON, Cross Mid only, counters 2 for all, referee Box!, Iron power 9, Ghost chin 4, Metronome speed 8:
  fresh seeds 16 / 17 every fighter 44-57 (ap5_final2_s16/17.txt).
- v0.581.5 guide.html (live codex), watch.html (live league) + glowing board button, honest counter-puncher perk text.
- v0.581.6 both plan at once on the page (?sim=1). Bots: Iron 69, Silk 33-34 (steps resolve before punches).
- grid_sweep set= (attributes in the base), jobs 12 run (CPU 91% AMBER: 6-8 is the comfortable top beside workers).

## Measured and left OFF
tiredStep, lean, acc, referee reset, guardCap 2/3 (Silk 86-89), guardPer 2, backCost 2, ap 4. Counter-puncher edge 'Reads you'
(TUNE.ctrPerk 1: a set counter guards 2) - s18 Ghost 38 -> 51; s19 Snapshot 61: being trimmed (ctrperk2_s18/19).

## Agents
- BUILDER (Opus console, tab c6): proto/twohands/buildup/ greybox career + upgrades + corner + career_sim; report
  ops/research/gridideas1/BUILDUP1_BUILDER.md: build-up worth +15 win points, no runaway, no death spiral; own score depth 6 /
  fun 5; first fix = the drawn hand + Fatigue cards so Cut Habit / Drill mean something.
- FABLE (tab c7), OPUS (tab c5): TASK_GRIDIDEAS1 ideas measured in their own copies; Fable's first: a judges' eye for even
  rounds, worst 10 -> 5. DOLA: SQ350.
- CHATGPT: gpt_league_relay.py (its own Chrome profile E:/FightCamp/tmp/gpt_profile2 on CDP 9333, the owner signed in);
  1-1 v house:fair; CHATGPT_REPORT.md.

## Traps
- Google refuses sign-in in a Playwright-launched Chrome: start a normal chrome.exe with --remote-debugging-port and attach.
- This ChatGPT build has no message markers; long chats fold old messages: compare the LAST answer text.
- The chatgpt.com page cannot fetch a local server (CSP): relays run outside the page.
- Terminal tabs run a Python without the user site-packages: start Playwright jobs from the Bash tool.
- A sweep re-imports grid_rules.mjs per candidate: never edit it while one runs.

## Balance on the honest bot (end of S581)
- Honest bot ON (botBreathe 1, botCtr 3) + fixLate ON. Old v0.581.4 numbers on it: out-fighters 18-34, pressure 65-76.
- v0.581.7: outBack (the out-fighter's free step may go back), Cross at Long again (crossMid 0), Iron power 8 base 7 chin 7,
  Truck power 8, Silk chin 5: fresh seeds 33 / 34 every fighter 42-56 (worst 8 / 6); seeds 36 / 37 worst 11 / 4 (Metronome 61 on 36).
- Liveliness (grid_stats, s35, 90 bouts): punchless turns 42%, stoppages 88% (5 points hit hard - next), Mid 7% of turn ends.
- judgeBusy 2: punchless 38%, draws and even rounds 0, the man 2-0 down wins 25% (6) - but fresh seeds 36 / 37 worst 12 / 8
  (base 11 / 4; Iron 38-45): OFF, next session with an Iron lever.
- Opus change 1 (ctrAp1 + feintRead): counters x3 but 54% punchless, 24% out of reach: OFF.
- ctrPerk (counter-puncher edge): not needed on the honest bot (counters 44-52).
## Build-up (Builder, collected): proto/twohands/buildup/ + buildup_test PASS 52; run 2 with the ladder: 9.3-4.7, 22% win a
   title, no 4+ losing runs; depth 6 / fun 5 by its own read; the drawn hand is its first fix.

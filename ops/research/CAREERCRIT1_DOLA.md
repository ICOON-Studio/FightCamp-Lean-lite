# CAREERCRIT1 - Dola's critic answer on CAREERMAP1 (S611)
RAW CAPTURE of Dola's reply (brief ops/research/TASK_CAREERCRIT1_DOLA.md); design only, no play score.

DEPTH: 8/10 — Strong branching, distinct routes, carry-over progression, living ladder, and meaningful trade-offs between purse, health, mastery, and rank. Runs feel different from each other and across a whole career.
BALANCE: 9/10 — Every feedback loop has a clear brake; hard caps on stats/mastery, 75% wear floor, rising cut costs, and self-correcting ladder pressure prevent runaway or hopeless spirals. Only minor edge cases need tightening.
1. MISSING choices / screens
Table
Missing	Why players expect it	What it changes
Short-term goal system (e.g., "avenge loss to Callum" / "finish bout without knockdown")	Career modes thrive on personal stakes beyond the belt; Hades/Fight Night all use small, personal objectives	Gives each run 1–2 personal side goals; small rewards (stamp, bonus purse); makes losses feel meaningful instead of just −W
Optional bout negotiations (accept purse penalty for better judge panel / rest before next fight)	UFC/Fight Night: you don't always have to take the fight as offered; Slay the Spire: you can reroll nodes	Adds pre-bout flexibility; creates real "money vs advantage" decisions without breaking the 8-bout guarantee
Quick career stats snapshot (run W-L, route taken, belts won, wear average)	Football Manager / UFC: at-a-glance history; players want to see their style pattern across runs	1-line summary per run in Career Hub; helps players learn which routes work for their build
Retirement prep / legacy screen (pick 1 rival to mentor, leave a signature move for future rookies)	Hades: post-game closure; Fight Night: legacy is core to career end	Makes retirement feel earned; one permanent stamp/move unlocks for new fighters — no power creep, just flavour & pride
Emergency bout withdrawal (pull out, forfeit purse, skip to next camp — never lose rank/belt)	Real combat sports exist; players hate being forced into a fight they cannot win	One use per run; cost = that bout's purse + −1 judge reputation; no hopeless "I have to take this loss" moments
2. USELESS or overdone parts
Table
Item	Keep or Cut	Why
Three Chronic Mark zones (eye / knee / chin)	✂️ Cut → keep as single Chronic Wear counter	Zones add UI complexity; 3 marks → retirement is the rule, not where you got hurt. Keep flavour text ("bad knee") but remove mechanical zone penalties
15-fighter National Ladder → Top 15 all visible at once	✂️ Show Top 8 + your block only; rest hidden until approached	Most players only care about who's above them; full list is noise. Reveal new names as you climb
Scout ($30) vs Read	✂️ Merge Scout into Sparring / Film Study	Scout is a tiny info purchase that clutters Coach's table. Get 1 habit from Sparring or Rest→Film Study instead — same value, cleaner choices
Respec tiers ($200/$400/$800)	✂️ One price: $300; free in Local Hall	Doubling cost adds no interesting choice — just a punishment for waiting. Flat price is predictable and still expensive enough to be rare
"Since Last Run" — up to 5 updates	✂️ Max 3	More than 3 updates → information overload. Show the 3 most important moves/events; "see full ladder" button for the rest
3. TO REACH 10/10 — concrete changes, ordered by priority
Lock the Wear formula — exact values: knockdown = −8% Wear, TKO loss = −20%, Rest = full clear, Film Study = −40%. 75% floor applies before any bout penalty. Prove: at 75% wear, win rate stays 38–45% across all builds.
Rule Night data tables — finalize all 8 — legal tags, clinch timings, referee triggers, judge weightings. Rule swing per night: +4 to +7% max vs neutral; never >10%. Tie turns capped at <10% per round.
6 Grading Exam rulesets — write 1-page distinct rules for Boxing / Kickboxing / Muay Thai / Wrestling / BJJ / Judo. Each exam: 3 rounds, different win conditions, examiner AI with 1 clear habit. Pass = belt + +1 attribute; fail = purse loss only — never career loss.
Rival adaptation — exact rematch spec — after first loss to a rival: they gain 1 counter card in deck. After second loss: +1 signature slot swap. Visible in their file. Max +2 adjustments total — rivals don't infinitely scale.
Savings sink balancing — Recovery Camp = $180 (delays age drop 1 year; 2 uses/run max). Between-run respec = $300 flat. Bank = 50% purse; cap $1500 — stops hoarding and forces meaningful spending decisions.
Map readability pass — next 2 columns visible; wear bar always visible; Champion preview always visible. Every stop = 1 icon + 1 line text. Remove secondary stats from map view — move to hover tooltip only.
4. Map readability review
Verdict: No — not readable in 10 seconds. Too many numbers, too small text, repeated "Bout" labels, and the ladder table at bottom-right fights for attention.
What to REMOVE / simplify:
Remove all win/loss records and purse numbers from map nodes — hover only
Remove "Wear: X%" from every node — show Wear bar once at top + risk icon only on next nodes
Remove the full National Ladder table — move to separate tab; show only "You are #4 — Next: #3 Tarek" on map
Standardize 1 icon per stop type: 🥊 Bout / ⚡ Tough / 📚 Grading / 🏋️ Gym / 🎤 Coach / 🤝 Sparring / 🛏️ Rest / 👑 Champion
Remove duplicate "Stops 1–12" numbering — venues + flow are enough
Result: Player sees Venue → Rule Night → Next 2 nodes → Wear bar → Champion preview. Route choice reads in under 7 seconds.
CAREERCRIT1 DOLA DONE

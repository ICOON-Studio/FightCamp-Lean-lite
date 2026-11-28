# PCSTEAM1 - Dola (seat_queue SQ343, answered 2026-11-28 20:55; copied from AgentComms/seat_logs/SQ343_dola.txt)

🥊 Puncher's Chance — Steam Game Brainstorm (PCSTEAM1 · S577)
1. THE GAME ON STEAM
In your first 10 minutes you pick one of the three styles, learn to plan two actions in secret, watch them unfold round by round, and see exactly why each exchange went your way or against you — no wall of text, just the ring and the cards. One evening looks like: three or four fights, climbing a small regional ranking, tweaking your fighter between bouts, and unlocking one new card or trait. You come back next week because you want to settle a score with a rival you lost to by one exchange, reach the next weight class, and see how your favourite style plays against tougher opponents — every fight feels different, and every loss teaches you something you can actually fix.
Core loop — 5 steps:
Prepare — pick opponent, review their style, set your camp focus & coach tip
Plan — 3 rounds × 6 exchanges; secretly choose feet + lean + card for each action
Fight — steps resolve → check range → cards reveal → faster hits first → statuses update
Recover — carry minor injuries forward; rest to heal or train to improve
Advance — gain ranking, earn purse, unlock cards/traits → return to step 1
2. BETWEEN FIGHTS — Borrowing from FightCamp
What we take — as cards or simple choices:
Training Camp: 1 focus card per week (Power / Speed / Defence / Stamina) — +1 to one stat for the next 3 fights; succeeds ~70% like FightCamp, visible as a temporary card border.
Ranking Ladder: Regional → National → Contender belt; mandatory challenger triggers after 3–4 wins. No complex sim — just a list of opponents and your position.
Coaches: Equip 1 coach card between fights (e.g. Cutman: Cuts heal 1 round faster; Feint Master: Feints cost 1 less stamina). Simple passive effect only.
Injuries: Bruise = -1 max HP that fight; Cut = progress bar toward stoppage; both heal over 1–3 fights — permanent damage comes later, not now.
Weight Classes: Pick one before a season; ±1 weight allowance — miss it and you fight at -1 speed. No full weight-cut minigame yet.
What we leave out for later: Gym staff, sponsorships, detailed opponent scouting, multi-week injuries, and full career progression beyond the ranking ladder. Keep it light — this phase exists only to give meaning to your wins/losses without becoming a separate management game.
3. THE MAIN FIGHT — 5 Fixes to Hit 9/10
Table
#	Change	Problem Fixed	Exact Spec
1	Make Momentum do more, riskier — At 3 Momentum: your attacks +1 damage AND your feints cost -1 stamina. But if you get hit, Momentum drops to 0 instantly.	Momentum currently only affects damage, feels passive — now you build it to unleash pressure but risk losing it all if you miss.	Max 3; gain +1 on clean hit/feint success; lose all on taking any damage at 3.
2	HARD & COMMIT matter earlier — HARD: +1 damage / -1 speed ALSO breaks opponent's Momentum on hit. COMMIT: both punches resolve at same speed; if both hit, opponent loses 1 stamina.	Both mechanics rarely changed choices — now they reward aggressive timing and disrupt opponent's plan.	HARD: 3 stamina cost. COMMIT: 4 stamina cost, both cards must be Attacks.
3	Range safety check before you commit — When planning, show a small icon ✅/⚠️/❌: "Will land" / "May miss if they move" / "Out of range". Still hidden until reveal — just tells you why it will miss.	"Whole action does nothing" was the top frustration — players feel robbed, not outplayed.	No range change, just clear preview during planning phase.
4	Capped Counter swing — Counters still beat their target Attack, but maximum damage difference = 3. If your Counter would deal 4+ extra, cap it at +3 and instead gain +1 Momentum.	Counters can one-shot a fighter from full health — exciting but destroys the flow of rounds.	Cap at +3 damage; overflow → +1 Momentum instead.
5	Tell clarity limit — Winning a feint still shows "Attack/Feint" category, but only for 1 action, not both. And they see it after you finish planning, not before.	Knowing both actions removes the mind game; now it's one clue to exploit, not the whole solution.	Lead = see 1 category only; lasts until that first action resolves.
4. WHAT THE RUN WILL ADD — Design Space for Later
These are not in the first build — but the fight system leaves room so nothing breaks when they arrive:
Card Upgrades: Each card can be upgraded twice — e.g. Jab → Quick Jab (+1 speed) → Sharp Jab (+1 damage). Max 2 upgrades per card; you earn them one at a time between fights.
Body Cards (Breachway): Later, cards sit on body zones (Head / Chest / Lead Arm / Rear Arm / Legs). Damaged zones → equipped card there is disabled for 1 round. First build ignores zones — all cards work fine unassigned.
Persistent Injuries: After 3 Cuts in the same spot, unlock a permanent "Scarred Brow" — Cuts there fill 20% faster in all future fights. Persistent but slow — not punishing early on.
Style Variants: Once the base 3 styles are solid, unlock hybrid cards (Counter-Pressure, Out-Feinter) that mix one unique card from two styles.
5. COMBINING VERSIONS — Best of Each
Table
Source	One thing to keep	Why
One-Card Version	The strong, readable ring screen + clear card art. Keep the visual language — big cards, visible positions, bold numbers.	Testers loved how it looked — the main fight already uses this; never lose that clarity.
FightCamp	Rivals system: beat someone twice and they become a Rival — they unlock 1 unique "revenge card" only against you. Makes rematches personal.	Rankings are dry; rivals create stories players care about. Simple to add later.
Breachway	Body zones as damage persistence, not deck building. When hit in the same spot twice in a fight, that body part takes +1 damage from then on.	Adds natural damage focus — wear an opponent down rather than just trade blows. Fits boxing perfectly.
Kickboxing (later)	One extra range: Kick Range (between Long & Mid) — only kicks reach it; only checks stop it. New Feint → Kick counter loop.	Proves the system extends naturally — don't build it now, design with the extra slot reserved.
6. RISKS — Three Ways This Fails & Prevention
Table
Risk	What Goes Wrong	Prevention
"It's too simple — Steam players bounce off in 30 mins"	No depth beyond the first few wins; nothing to master.	Lock the 5th opponent behind a "master your style" challenge — beat them without using any Defend cards. Teach players there is skill beyond just picking Attack every time.
"Too opaque — people quit before they get it"	Even with fixes, players don't get why they lost.	Every exchange shows the rule that decided it — keep that. Add a 30-second "What Just Happened?" recap after each round — one sentence per key moment. No tutorial walls — learn as you go.
"Scope creep — we never finish the main fight"	We keep adding systems before the core is fun and balanced.	Rule: nothing new enters the fight loop until we hit 8/10 average rating across 10+ testers on just the 3 styles + 5 fixes. Everything else lives in "future design notes" only — not the build.
Verdict End: Build only the main fight + 5 fixes first. Everything else is designed but held back — the scope is set, the foundation is solid, and we ship a tight, fun core that we expand later rather than a bloated game that never feels finished.
✅ Ready — let me know which part you'd like to dive deeper into next!
Would you like me to turn this into a concise one-page design document you can share directly with your dev team? Just say the word.

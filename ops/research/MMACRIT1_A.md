# MMACRIT1 - critic A (Opus 5.5, code-checked): kicks, wrestling, submissions in Puncher's Chance

Read: the map, `fight4m_rules.mjs` and `fight4m_bots.mjs` whole, result page sections 1-5. Check ok=75 bad=0. Seed 41 matches the result page exactly. Seed 42 swings: wrestler 66, kicker 35, boxer v kicker 73. Runs are in `E:/FightCamp/wt_tmp/MMACRIT1/`; my habits are in `ops/research/mmacrit1/A_break.mjs`.

## 1. Balance risk: 4 / 10
**The line that breaks it:** the bot, except that every standing answer is "Shoot under it". Against everyone (120 bouts) it wins 33%. **Against the boxer (80 bouts): wrestler 80%, submission man 72.5%**; the bot gets 47-63 and 37-43 in those pairs. No punch of the boxer's reaches Long, so he must lead from Close or Mid, and nothing lets the leader sprawl the shot. The bot finds the shot 4-5% of the time; a player finds it in his second bout.

**Habit 2, the grinder** (on top only Ground Punch, underneath only Get Up; 120 bouts): 42.5%, about the bot's level. The boxer gets 47 with it and the wrestler 50, so on top the choice hardly matters. Only the submission man loses with it (27).

## 2. Scores
| part | DEPTH | PLAY |
|---|---|---|
| kicks + legs | 6 | 6 |
| clinch | 5 | 5 |
| ground + submissions | 5 | 5 |
| whole | 6 | 5 |
| speed (a beat) | 6 | - |
| first five minutes | 4 | - |
None reaches the owner's 8.

## 3. Map v code
1. Defend against a Squeeze: the code uses 30, not the map's 40.
2. Caught-kick PUSH does nothing.
3. Hurt legs slow only the answering steps, not the leader's own.
4. Stand-up after quiet exchanges: the map says 3 in one place and 2 in another; the code uses 3, and a landed Ground Punch resets the count.
5. The stuffed-shot "free knee" costs 2 stamina.
6. A jammed kick does 0 damage, not 1.
7. After Tie Up the tier keeps the lead.
8. Not in the map: a Takedown gets +10 into hurt legs; Step back from Mid beats a low kick.
9. The low-kick 69 / 87 numbers leave out speed.
10. Refusing a pulled guard rolls twice.
11. The sim's "top stood" stat is never written (always 0).

## 4. Dead and weak parts
- **Catch is dead by the numbers.** Against a body kick, Block low stops 85-91%. Catch stops 34-54% and dumps 17-38%. Shoot under takes him down 65-85%. The map's fix (Catch the low kick too) is still below Shoot. Simpler: cut Catch.
- **Check:** 50-55% for non-kickers. Step in works 61-67%, jams the kick and takes the lead. A costlier check changes nothing. Simpler: Block low covers the legs too.
- **Pull Guard, 0.1-0.2%:** it hands over the lead and the top; then the top man stands up at 95%.
- **The bottom man** gets up himself 0.02 a bout; the referee does it 0.54. Punch from Below is 70% filler.
- **The hold:** Escape is 5-14% (-9 a lock); the holder has one card. A dice race, not a read.
- **The clinch:** knees and hooks are 90% of its leads; nobody fights for position.
- **14 standing answers**, two of them dead: too many for the first five minutes.

## 5. To reach 10 / 10 (most important first)
1. **The leader can guard against the shot.** "Hips back" goes beside his Guard: 1 stamina, shown to the answering man. Shoot under it gets -25, and a stuffed shot opens the sprawler's window. Fixes the solved line and the dead window.
2. **Shoot under only a committed shot:** a kick, a heavy punch, or anything at Close. Under a jab or cross at Mid, -20.
3. **Cut Catch; merge Check into Block low.** 14 answers down to 12, none dead.
4. **Control points by rung:** Guard 0, Side 1, Mount 2, and no quiet count in Mount. Then passing pays.
5. **Frame replaces Punch from Below:** 1 stamina; his next Get Up +20 and the top man's Pass -10. The bottom man plays instead of waiting for the referee.
6. **The hold as a three-way read:**
   - The caught man gets a power answer: Stack or Roll with it (3 stamina, uses wrestling): Squeeze -20, plus a strike.
   - Escape becomes 35 - 5 a lock.
   - The holder gets Hold and Hit (damage, the lock stays).
7. **Underhook in the clinch:** win it and you lead, Trip +15, knees +10. Cut the Body Hook there.
8. **Pull Guard in the clinch only;** the puller leads once, with Sweep or Triangle.
9. **Fix the 11 gaps in section 3.**
10. **Every round:** both bots plus these two habits, by pairing. No habit over 60% in any pairing.

## 6. My 10 / 10
`ops/research/mmacrit1/A_10.png`: the ground, a triangle on lock 2. The strip shows Ground, Guard and who is on top. The lock track pulses at TAP. The stamina race is in the panel. Four answer cards show their chances and what follows a failure. Only the locked limb is lit.

MMACRIT1-A DONE

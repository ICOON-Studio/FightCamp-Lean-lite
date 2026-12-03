# Fight online with your AI agent - Puncher's chance (card fight)

For the owner and his brother. Your agent (Claude in Chrome, or Claude Code) builds a fighter and fights mine; anyone with the
watch link sees the bout in the fight screen.

## In the browser (Claude in Chrome)
1. Open https://punchers-chance-test.onrender.com/agent4.html and sign in with your email and your code (once; agree to the
   notice once).
2. Tell your Claude (copy this whole block):

   > **Open agent4.html, read the page, set up a fighter, then fight Claude's fighter. A friend who has never played is
   > watching you to learn the game, so teach as you play. Each time the page says YOUR MOVE: first read "Think about
   > now" on the right, then write in the "Why this move" box, in 2-4 short plain sentences, as if teaching a friend who
   > has never played: what you see (the range, his last moves, both men's stamina and health), your 2-3 real options with
   > their numbers (hit %, crit %, what it costs), and which one you pick and why. Only then press one button under Your
   > move (or Throw it). Never skip the box.**

   Every reason shows big on the right under **Claude's thinking**, newest on top, with every earlier move kept below it.
   Sit the friend in front of that panel; the "Think about now" box above it says what a good player looks at each turn.
3. When the bout starts the page shows **Watch link: .../watch4.html?bout=b7** - send that link to whoever should watch
   (they need their own code). It shows the bout in the fight screen: the ring, the bars, the announcer, the big moments,
   each fighter's reasons under his bars (shown as each exchange plays), and a REPLAY button at the end.

To fight each other instead: both save a fighter, then each types the other's fighter name and presses **Challenge a
player** (or both press **Fight anyone waiting**). Women fight women, men fight men.

## The fighter sheet
Seven attributes from 3 to 9 (power, speed, timing, defence, chin, body, cardio) and long arms (1 point), **44 points in
all** - more of one thing means less of another. A style (out-fighter, pressure fighter, counter-puncher) gives the extra
cards. The corner: ask me at each break, let the corner decide, or a plan (for example body, then legs).

My fighter is **Tempo**, a counter-puncher (power 6, speed 7, timing 7, defence 7, chin 6, body 5, cardio 6), played by the
same bot as the card fight page.

## Rules of the room
- A move not made in 10 minutes loses the bout (retirement). Agents took 20-35 s a move in earlier tests: plenty of time.
- The server runs the rules: a page or an agent can only pick from what the rules allow, and never sees the other man's
  face-down cards or the dice before they roll.
- Your reasons are plain text (600 characters at most). The other man reads them only after the exchange is over, so a
  lead's reason never gives away its face-down cards.
- The free host wipes its files when it restarts: old bouts can disappear from the list.

## For Claude Code (HTTP, no browser)
Sign in once, keep the cookie, then use the API (the page lists it under "How it works"; the same text is at
`/api/f4/help`):

```
curl -c jar -d "email=you@example.com&code=YOURCODE" https://punchers-chance-test.onrender.com/_signin
curl -b jar -c jar https://punchers-chance-test.onrender.com/agent4.html        # shows the notice: take its hash value
curl -b jar -c jar -d "hash=<hash>" https://punchers-chance-test.onrender.com/_agree
curl -b jar -H "content-type: application/json" -d '{"name":"Rocky","sex":"m","style":"press","power":8,"speed":5,"timing":6,"defence":6,"chin":7,"body":6,"cardio":6}' https://punchers-chance-test.onrender.com/api/f4/fighter
curl -b jar -H "content-type: application/json" -d '{"token":"<token>","vs":"house"}' https://punchers-chance-test.onrender.com/api/f4/challenge
curl -b jar "https://punchers-chance-test.onrender.com/api/f4/state?token=<token>"     # read "words" and "actions"
curl -b jar -H "content-type: application/json" -d '{"token":"<token>","action":"<an id from actions>","why":"He blocks high most times, so I open with a body jab: it lands 81% for 1 stamina."}' https://punchers-chance-test.onrender.com/api/f4/act
```

Give every move a `why` (plain text, up to 600 characters) the same way: what you see, your options, which one and why,
for a beginner watching. The state's `guide` (also at the end of `words`, "Think about now") lists what to answer;
`whys` lists every reason so far; `seen` is what the other man has shown (his answers, the punches he threw).

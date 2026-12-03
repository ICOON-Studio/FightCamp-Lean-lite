# Fight online with your AI agent - Puncher's chance (card fight)

For the owner and his brother. Your agent (Claude in Chrome, or Claude Code) builds a fighter and fights mine; anyone with the
watch link sees the bout in the fight screen.

## In the browser (Claude in Chrome)
1. Open https://punchers-chance-test.onrender.com/agent4.html and sign in with your email and your code (once; agree to the
   notice once).
2. Tell your Claude: **"Open agent4.html, read the page, set up a fighter, then fight Claude's fighter. Each time it says
   YOUR MOVE, press one button under Your move."**
3. When the bout starts the page shows **Watch link: .../watch4.html?bout=b7** - send that link to whoever should watch
   (they need their own code). It shows the bout in the fight screen: the ring, the bars, the announcer, the big moments,
   and a REPLAY button at the end.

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
curl -b jar -H "content-type: application/json" -d '{"token":"<token>","action":"<an id from actions>"}' https://punchers-chance-test.onrender.com/api/f4/act
```

# S587 wrap-up: roadmap.json (now / next_action / plan / sessions) and the top of NEXT_SESSION_PROMPT.md.
import io, json
R = 'ops/AgentComms/roadmap.json'
r = json.load(io.open(R, encoding='utf-8'))
NEXT = ("FIRST (S588): (1) HIS PLAY of fight4.html v0.587.1 (board button THE NEW FIGHT; Q on the board) - his words steer it. "
        "(2) THE TWO BARS OUT: the two-step bot beats the one-step bot 55% (bar 70-85) - build a bot that plays the NEXT exchange too "
        "(stamina, range, the worn guard), read the bar again; if still under 70 a rule must make planning pay. Step back 3% and "
        "clinch 5% of answers: raise their own payoff as switches, one-rep trial then `sh ops/research/s587_fight4/round.sh <name> <tune>`. "
        "(3) the trade picture (both men punching). (4) only after his play: two fresh critics at 8 / 8, each drawing their 10/10. "
        "METHOD (S586, unchanged): THE FIGHT IS AN OPEN EXCHANGE - one man leads and shows his attack, the other answers what he sees, "
        "every option shows its numbers. NO NEW RULE OR FIX LAYER IN core3 / core2. METHOD (S587, measured): A NUMBER LEVER MOVED A STYLE "
        "ONLY WHEN IT CHANGED WHAT A STAMINA POINT BUYS (Cardio, the judges counting punches); bot skill and single attributes did not. "
        "Measure a fight4 change with round.sh on 4 seeds and BOTH bots, never on one seed (one seed reads +-9).")
SUMMARY = ("S587: fight4 BUILT - the design page (docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md), the greybox "
           "(proto/twohands/core/fight4_rules / bots / sim / check, 55 facts) and a page he can play (fight4.html v0.587.1, board button). "
           "4 seeds on both bots: styles 52 / 44 / 55 and 56 / 45 / 49, pairings 44-58, every fixed line 0-8%, bouts ending early 28-33%, "
           "crits 4.7 a man, knockdowns 0.6. OUT: the two-step bot beats the one-step bot only 55% (bar 70-85); step back 3% and clinch 5% "
           "of answers. The page: 42 whole bouts of real clicks in Edge at 1920x945 and 1360x633, 0 errors, no scrolling. EARLIER: ")
now = r['now']
now['id'] = 'S587'; now['updated'] = '2026-12-01'
now['summary'] = SUMMARY + now.get('summary', '')[:1200]
now['verified_playable'] = ("fight4.html v0.587.1: played in Edge with real clicks, 17 + 14 whole bouts at 1920x945 and 11 at 1360x633, 0 page errors, no scrolling "
                            "(lowest element 912 of 945); every screen seen (lead, answer, he missed, you are hurt, he is open, bout over); ring pictures read at real speed; "
                            "fight4_check.mjs 55 ok. core3.html v0.586.2 unchanged.")
now['incomplete_blocked'] = ("He has not played fight4.html. Two bars OUT: thinking premium 55% (bar 70-85), step back and clinch rarely chosen. "
                             "The trade has no picture of its own. Critics wait for his play. GENRE1 / OUTBOX1 / COREIDEAS1 unanswered by the seats.")
now['next_acceptance'] = "He has played fight4.html and said how it feels; the thinking premium read with a bot that looks one exchange further; every answer above 8% of picks or changed."
now['awaiting_operator'] = "Your play of the new fight: 127.0.0.1:8797/fight4.html (board button THE NEW FIGHT). Is there something to react to now? Are the numbers on the cards the right ones?"
for k in ('next_action',):
    if k in now: now[k] = NEXT
    if k in r: r[k] = NEXT
r['updated'] = '2026-12-01'
p = r['plan']; p['updated'] = '2026-12-01'
nx = [x for x in p['next'] if x.get('id') != 'FIGHT4']
p['next'] = [
    {'id': 'FIGHT4PLAY', 'who': 'operator', 'title': 'Your play: the new fight, fight4.html v0.587.1 (board button THE NEW FIGHT) - he shows his attack, you answer it, odds and crits on every card. Is there something to react to now?', 'after': ''},
    {'id': 'FIGHT4THINK', 'who': 'claude', 'title': 'New fight: a deeper plan must win more often (the two-step bot beats the one-step bot 55%, bar 70-85) - a bot that looks one exchange further, then a rule if needed', 'after': ''},
    {'id': 'FIGHT4ANS', 'who': 'claude', 'title': 'New fight: Step back (3% of answers) and Clinch (5%) need a payoff of their own', 'after': ''},
    {'id': 'FIGHT4PIC', 'who': 'claude', 'title': 'New fight: a picture for the trade (both men punching at once); today it plays as two punches in a row', 'after': 'his play'},
    {'id': 'FIGHT4CRIT', 'who': 'claude', 'title': 'New fight: two fresh critics at 8 depth / 8 play, each drawing their 10/10', 'after': 'his play'},
] + nx
p['done_recently'] = [
    {'id': 'S587C', 'who': 'claude', 'title': 'S587: the new fight is PLAYABLE - fight4.html v0.587.1, 42 whole bouts of real clicks in Edge, no errors, one screen', 'after': ''},
    {'id': 'S587B', 'who': 'claude', 'title': 'S587: the new fight measured on 4 seeds and both bots - styles 44-56%, every never-thinking line under 10%, crits 4.7 a man, knockdowns 0.6', 'after': ''},
    {'id': 'S587A', 'who': 'claude', 'title': 'S587: the new fight designed in full - the lead, five answers each with its own payoff, one reaction window, crit chance from named parts', 'after': ''},
] + p['done_recently'][:9]
r['sessions'].append({'id': 'S587', 'date': '2026-12-01', 'what': SUMMARY.replace(' EARLIER: ', '')})
io.open(R, 'w', encoding='utf-8', newline='\n').write(json.dumps(r, indent=1, ensure_ascii=False) + '\n')

H = 'NEXT_SESSION_PROMPT.md'
old = io.open(H, encoding='utf-8').read()
top = """# S588 handover (written 2026-12-01, S587 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S587_DIGEST.md` and the
design `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md` (its last section is the measured table).
Servers after a boot: the page server 8797 comes back by itself (else `python proto/cardgame/serve.py 8797 twohands` in
a terminal tab). fight4 needs no match server (house bot in the page).

## METHOD (S586, unchanged): THE FIGHT IS AN OPEN EXCHANGE - one man leads and shows his attack, the other answers what he sees, every option shows its numbers (hit %, crit %, crit damage). NO NEW RULE OR FIX LAYER IN core3 / core2.
## METHOD (S587, measured): A NUMBER LEVER MOVED A STYLE ONLY WHEN IT CHANGED WHAT A STAMINA POINT BUYS (Cardio's tank, the judges counting punches). A smarter bot and single attributes did not. Every fight4 change: a TUNE switch, a one-rep trial, then `sh ops/research/s587_fight4/round.sh <name> "<tune>"` = 4 seeds on BOTH bots with the fixed lines (one seed reads +-9).

## S588: DO THESE FIRST
1. HIS PLAY of `fight4.html` v0.587.1 (http://127.0.0.1:8797/fight4.html, board button "THE NEW FIGHT (fight4)"; the
   question is on the board). His words steer it: is there something to react to, are the numbers the right ones, 1-10
   on balance, fun, clarity + bugs. Ctrl+F5 first.
2. THE THINKING PREMIUM (OUT: the two-step bot beats the one-step bot 55%, bar 70-85). The level-2 bot only models the
   other man one level deeper. Build a bot that plays the NEXT exchange too (after `settle`, one more exchange with a
   cheap policy on both sides: stamina, range, the worn guard, the hurt head) and read `think=1` again. Still under
   70: a rule must make planning pay - candidates: the guard does not come back inside a round, a breath is worth
   more, a body punch's stamina damage. Each as a switch.
3. STEP BACK (3% of answers) and CLINCH (5%): give each its own payoff as a switch (step back: a stamina point back or
   a free step when he falls short; clinch: he gets none of the stamina), measure, keep what lifts them above 8%
   without breaking the styles.
4. THE PAGE: the trade has no picture of its own (two runs in a row); `window.f4.G()` gives the live bout to a test.
   Every page edit: extract the module and `node --check` it; `python proto/twohands/tools/fight4_page_play.py <out>
   1920 945 400 <seed>` and `... 1360 633 300 <seed>`; `fight4_page_film.py <out>` and READ the shots.
5. After his play: P4, two fresh critics at 8 depth / 8 play (one code-checked), CRITIC_PACK first, each draws a 10/10.
6. NOT NOW: the run between fights; core3 / core2 work (superseded).

## State at the end of S587
- Bars IN on 4 seeds and both bots: styles 52 / 44 / 55 and 56 / 45 / 49, pairings 44-58, fixed lines 0-8%, early
  endings 28-33%, crits 4.7 a man, knockdowns 0.6, one roll best v worst 15 points.
- The rules as tuned differ from the mock: 3 rounds of 10 exchanges on 9 tiles; the judges count clean punches;
  head 110 + 2 Chin; stamina 10 + 3 Cardio; the knockdown needs a medium or heavy crit and a failed chin roll; no
  heavy counter; the clinch at Close smothers the first punch; the out-fighter has a Check Hook.
- Tried and left OFF (do not repeat): `counterMinW:2`, `slipSpd:3`, `bot.pos:1`, Iron Power 7, Ghost Chin 5.
- Seats: GENRE1 (John SQ354, Dola SQ355), OUTBOX1, COREIDEAS1 never answered - their accounts are his.
- S587 began on the old handover because S586 was still writing in the same checkout: check `git log` against the
  handover page before the first item.

"""
io.open(H, 'w', encoding='utf-8', newline='\n').write(top + old)
print('roadmap + handover written')

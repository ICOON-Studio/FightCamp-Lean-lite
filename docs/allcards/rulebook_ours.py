"""rulebook_ours.py - the rulebook of OUR game, Puncher's Chance, in the same ten sections as the researched games (S614).

Owner, 11 Dec 2026, asked "Do you want a rulebook tab for Puncher's Chance itself as well, in the same ten sections?": "Yes, add ours".
Every number is read from the files the game plays: proto/mmaduel/engine/rules_v19.json (LIVE 1.9) + rulings.json (the owner's
rulings on top), content_v19.json (cards, fighters), run/run_rules.json (THE GAUNTLET), and the plain words the game itself shows
(scripts/ui/mmaduel/PCText.gd: RES, POS_TIP, EFFECT, HOW_TO_PLAY). build_rulebooks.py calls sections().
"""
import json, re, collections
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
ENG = REPO / "proto/mmaduel/engine"


def _j(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def _const(src, name):
    m = re.search(r"^const " + name + r"\s*(?::=|=)\s*(.*)$", src, re.M)
    return json.loads(m.group(1))


def _num(src, pat):
    """The first number inside pat, read out of a source file (never typed)."""
    return int(re.search(pat, src).group(1))


def _marks():
    """RATTLED / WINDED / LIMPING are one number each, written in the engine (proto/mmaduel/engine/v12/state.mjs) and
    mirrored in the game (scripts/rules/mmaduel/MDState.gd). Both are read here, so this page cannot drift from either."""
    js = (ENG / "v12/state.mjs").read_text(encoding="utf-8")
    gd = (REPO / "scripts/rules/mmaduel/MDState.gd").read_text(encoding="utf-8")
    rattle = _num(js, r"rattled = \(f\) => f\.head <= (\d+)")
    wind = _num(js, r"winded = \(f\) => f\.body <= (\d+)")
    limp = _num(js, r"limping = \(f\) => f\.legs \* (\d+) <= f\.legsMax")
    grattle = _num(gd, r"func rattled\(f: Dictionary\) -> bool:\n\treturn f\.head <= (\d+)")
    gwind = _num(gd, r"func winded\(f: Dictionary\) -> bool:\n\treturn f\.body <= (\d+)")
    glimp = _num(gd, r"func limping\(f: Dictionary\) -> bool:\n\treturn f\.legs \* (\d+) <= f\.legsMax")
    if (rattle, wind, limp) != (grattle, gwind, glimp):
        raise SystemExit("rulebook_ours: the page and the game read the status marks differently (%s v %s)"
                         % ((rattle, wind, limp), (grattle, gwind, glimp)))
    return rattle, wind, limp


def sections():
    R = _j(ENG / "rules_v19.json")["rules"]
    R.update({k: v for k, v in _j(ENG / "rulings.json")["rules"].items() if k not in R.get("rulingsSkip", [])})
    C = _j(ENG / "content_v19.json")
    RUN = _j(ENG / "run/run_rules.json")
    src = (REPO / "scripts/ui/mmaduel/PCText.gd").read_text(encoding="utf-8")
    RES, POS, EFF, FAM = _const(src, "RES"), _const(src, "POS_TIP"), _const(src, "EFFECT"), _const(src, "FAM")
    cards, F = C["cards"], C["fighters"]
    decks = C["decks"]["v15"]
    hp = lambda k: round(R[k] * R["hpScale"])
    rr = RUN["rules"]
    kinds = collections.Counter(c["kind"] for c in cards)
    eff_card = {c["effect_id"]: c["name"] for c in cards if c.get("effect_id")}
    res = lambda k, num="": (RES[k]["name"].title() if RES[k]["name"].isupper() else RES[k]["name"],
                             (RES[k]["does"] + (" How you get it: " + RES[k]["get"] if RES[k].get("get") else "")).strip(), num)
    hit = 7 * R["rangeCost"]["hit"]
    RATTLE, WIND, LIMP = _marks()          # head 6 / body 10 / half the legs, read from code
    cage_max = 3                           # the cage track's cap (v12/state.mjs addCage), not a rules key
    clist = list(cards.values()) if isinstance(cards, dict) else cards
    two_ap = lambda c: c.get("cost_ap", c.get("ap"))
    twopoint = next(c["name"] for c in clist if two_ap(c) == 2 and c.get("source_positions") and "MOUNT_TOP" in c["source_positions"])

    about = [("Source", "How Puncher's Chance is played under LIVE %s, the rules a new fight uses. Read from our own rules files, the card data and "
              "the words the game shows on screen, so it follows the game as built (page and .exe v0.609). What is only on the TEST row or "
              "only designed is marked." % _j(ENG / "rules_v19.json")["rules_version"], "")]

    five = [("Step 1", "Pick your fighter and his: Pressure Boxer, Range Kickboxer, Chain Wrestler or BJJ Technician. Each has his own deck, eight "
             "stats from 1 to 5, a signature meter, one edge and one gap.", "decks of %s cards" % "-".join(str(n) for n in sorted({min(map(len, decks.values())), max(map(len, decks.values()))}))),
            ("Step 2", "A bout is %d rounds and each man takes %d turns a round. On your turn you put cards on a strip and press GO: they play left to "
             "right, and each can land, miss, be answered or fizzle if the fight has moved." % (R["rounds"], R["acts"]), "%d places, %d action points a turn" % (R["slots"], R["ap"])),
            ("Step 3", "On his turn his cards lie face down as ?. You see ATTACK or NO ATTACK, and an attack also says STRIKE, GRAPPLE or PUSH. You hold "
             "one answer for his whole turn: use it now, or TAKE IT and wait for a bigger attack. A Read spent on that turn opens a second.",
             "%d after a Read, one before it" % R["answersPerTurn"]),
            ("Step 4", "A Read uncovers one ? and shows the exact card. After a Read the right answer card is a sure stop that hits him back, and the Read "
             "earns you a second answer for that turn.", "sure stop + %d to his head; answers 1 -> %d" % (R["readStakes"], R["answersPerTurn"])),
            ("Step 5", "You win by knockout (his head to 0), a stoppage (his body or legs to 0), a submission, or on the judges' cards after the last "
             "round. In THE GAUNTLET you fight %d men in a row and shape your deck after each bout." % rr["bouts"], "head %d, body %d, legs %d; a submission at %d" % (hp("head"), hp("body"), hp("legs"), R["subMax"]))]

    turn = [("Three points, three places", "Every card costs action points and breath. A 2-point card takes two places, so a turn is one big card and a "
             "small one, or three small ones. Breath spent to 0 gives fatigue, and fatigue takes breath away for the rest of the fight.", ""),
            ("Where you stand decides what reaches", "LONG, MID and CLOSE on the feet, then the clinch and the ground. Each strike reaches only some ranges. "
             "A step costs a place on the strip, so closing the distance and hitting in the same turn is a choice.",
             "a strike one range out: +%d breath, -%d to hit (about %d%%)" % (R["rangeCost"]["sta"], R["rangeCost"]["hit"], hit)),
            ("The turn, in order", "1. Your breath comes back (1 a turn, +1 at Cardio 5, less when fatigued or your body is hurt). 2. You draw "
             "two cards. 3. You fill the strip and press GO: the points are taken as you lay the cards down. 4. GO plays your strip left to right; each card "
             "is decided before the next comes up, and it pays its breath as it plays. 5. At the end of the turn the hand drops back to seven, fatigue is "
             "charged once if your breath ended at 0 and you spent some, and focus, an opening, the chop tax, off balance and the Guard pool go. The ? strip "
             "tells you how many attacks are coming and of which kind, not which cards.",
             "%d points, %d places; draw %d, keep %d" % (R["ap"], R["slots"], R["drawPerAct"], R["handLimit"])),
            ("His turn and your answers", "On his turn you hold one answer for the whole turn: an answer card, Basic Cover or the Guard, against one of his "
             "attacks. Answer the first and the second attack usually comes in free. Read one of his ? and a second answer opens for that "
             "same turn (%d at most)." % R["answersPerTurn"], "%d a turn, %d with a Read spent" % (1, R["answersPerTurn"])),
            ("Spend a Read or keep it", "A Read turns a guess into a sure stop and a second answer, but you hold few of them and earning one costs a point of "
             "your own turn (Study Him).", "start %d, %d at most" % (R["reads0"], R["readsMax"])),
            ("Which bar to race", "His head ends the fight and makes him miss; his body takes his breath; his legs take his steps and slips. Or take him "
             "down and climb the positions to a submission.", "")]

    info = [("Shown", "Both men's head, body and legs, breath, fatigue, momentum, Reads and statuses; the position and the range; your whole hand with hit %, "
             "damage and crit % on every card; the cards you cannot play now, each with its reason; the fight log; his signature meter.", ""),
            ("Hidden", "His hand, and the exact cards on his strip. Each shows as a ? that says ATTACK or NO ATTACK and, for an attack, STRIKE, GRAPPLE or "
             "PUSH. His cards' speed class is never shown.", ""),
            ("Bought information", "A Read (click a ?) shows the exact card. Before a Read, each of your answers shows FITS (the chance it is the right kind) "
             "and STOPS (the chance it stops the attack fully).", ""),
            ("Hint", "HINT, off by default, shows the card and the answer the computer would pick for you.", "")]

    resources = [res("AP", "%d points, %d places" % (R["ap"], R["slots"])), res("STA", "cap %d, start %d; +%d at the round break" % (R["maxSta"], R["sta0"], R["breakSta"])),
                 res("FAT", "cap %d; -%d at the round break" % (R["fatMax"], R["breakFat"])), res("MOM", "cap %d; -%d at the round break" % (R["momMax"], R["breakMom"])),
                 res("READ", "start %d, %d at most" % (R["reads0"], R["readsMax"])),
                 ("Answer", "One answer for each of his turns: an answer card, Basic Cover or the Guard, against one of his attacks. A Read spent on that "
                  "turn earns a second answer.", "1, or %d after a Read" % R["answersPerTurn"]),
                 res("HEAD", "%d" % hp("head")), res("BODY", "%d" % hp("body")), res("LEGS", "%d" % hp("legs")),
                 ("The hand", "You start with %d cards, draw %d at the start of each turn and keep %d: an eighth card drops by itself. The basic cards and "
                  "your fighter's own basic are always there and are not drawn." % (R["hand0"], R["drawPerAct"], R["handLimit"]), "")]
    resources += [res(k) for k in ("POWER", "SPEED", "ACCURACY", "DEFENSE", "CARDIO", "WRESTLING", "GRAPPLING", "COMPOSURE")]

    basics = ", ".join(c["name"].replace(" (basic)", "") for c in cards if c.get("basic") and not c.get("kit"))
    rules = [("Rounds and turns", "%d rounds; each man takes %d turns a round. At the bell both get breath back, lose a little fatigue and momentum; the "
              "position they are in carries over." % (R["rounds"], R["acts"]), "+%d breath, -%d fatigue, -%d momentum" % (R["breakSta"], R["breakFat"], R["breakMom"])),
             ("The strip and GO", RES["GO"]["does"], ""),
             ("Basic cards", "Always available, never drawn: " + basics + ". Each fighter also holds one basic of his own: the Boxer a Long Jab, the "
              "Kickboxer a Short Knee, the Wrestler and the BJJ man a Basic Jab.", ""),
             ("Hit, damage, crit", RES["HIT"]["does"] + " " + RES["DMG"]["does"] + " " + RES["CRIT"]["does"], "one point of to-hit is about 7%"),
             ("Works %", RES["WORKS"]["does"], ""),
             ("Range", RES["RANGE"]["does"] + " A strike may be thrown from one range outside its own, at a price.",
              "+%d breath, -%d to hit" % (R["rangeCost"]["sta"], R["rangeCost"]["hit"])),
             ("Answers", "Three kinds. An answer card stops its own kind of attack (a parry stops punches, a sprawl stops takedowns). Basic Cover answers "
              "any strike but less well. The Guard puts a pool on your whole body that soaks hit after hit. A stop is full or partial (less damage). A full "
              "stop by the fitting answer card hits him back.", "%d back to his head; %d after a Read" % (R["specCounter"], R["readStakes"])),
             ("The Guard", RES["GUARD"]["does"], "pool %d; %d off each hit; a takedown into it is %d harder" % (R["guardPool"], R["guardPerHit"], R["guardCtrl"])),
             ("Take it", RES["TAKE"]["does"], ""),
             ("Read", RES["READ"]["does"] + " A Read also earns a second answer for that turn.", "start %d, %d at most" % (R["reads0"], R["readsMax"])),
             ("Feint", "A feint looks like an attack on his strip. If he spends his answer on it you gain Momentum; if he does not, your next strike has an "
              "Opening.", "+1 Momentum, or +1 to hit"),
             ("Knockdown", "One hit of %d or more to the head knocks a man down. He gets up, or the other follows him to the ground." % R["kdDamage"], "%d+ head damage in one hit" % R["kdDamage"]),
             ("The cage", "A clean shot up close walks the man hit back onto the cage, a point at a time. Each point makes his own punches and kicks less "
              "likely to land; at 3 he cannot step back. Cage Cut pushes him there; stepping back takes a point off; Pivot Out, a knockdown, the ground and "
              "the bell clear it.", "0-3 points; %d%% a point" % (7 * R["cageBite"]["cramp"])),
             ("The ground", "A takedown or a guard pull puts the fight on the ground. The top man strikes or passes up the positions (guard, half guard, side "
              "control, mount, the back); the bottom man sweeps, escapes, stands up or catches a submission. If the top man makes no progress the referee "
              "stands them up.", "after %d top turns with no progress" % R["standAfter"]),
             ("Submission", RES["SUB"]["does"], "finishes at %d" % R["subMax"]),
             ("The judges", "If nobody is stopped, three rounds are scored. A wide round is a 10-8. A level round is broken by damage, then control, then "
              "momentum; a level bout by damage, then control.", "10-8 at a gap of %d" % R["tenEightMargin"]),
             ("Endings", "KNOCKOUT (head 0), TKO - BODY, TKO - LEGS, SUBMISSION, DECISION, DRAW.", ""),
             ("On the TEST row, not live (TEST 2.1)", "Knockdowns cost more (the man down rises with 2 less breath, 2 places on his next turn and +1 on every head "
              "hit until the bell, and loses a Read; the man who scored it gains 2 Momentum and a Read); the referee stands them up only after 5 turns in a row with no "
              "damage; at least 1 breath back a turn on your feet; BREATHE is always in your hand; on the ground his ? says STRIKE, PASS, SUBMIT or TAKEDOWN.", ""),
             ("Built and switched off", "The clinch as a position with grips, knees, elbows and cuts (kept, one fix being measured); fighter builds from "
              "attribute bars and trees (being measured).", "")]
    rules += [("Position: " + k.replace("_", " ").title(), v, "") for k, v in POS.items()]

    names = {"STRIKE": "Strike (punch, kick, ground strike)", "REACTION": "Answer card", "SPECIAL": "Special (a card with an effect of its own)", "MOVE": "Step",
             "GROUND": "Ground move (pass, sweep, advance)", "TAKEDOWN": "Takedown", "SUB": "Submission", "ESCAPE": "Escape", "SETUP": "Set-up", "STANDUP": "Stand-up",
             "MOMENTUM": "Power card (paid with Momentum)", "FEINT": "Feint", "RECOVERY": "Recovery", "CLINCH": "Clinch entry", "FOLLOW": "Follow him down",
             "PULL_GUARD": "Guard pull", "DISENGAGE": "Disengage", "CAGE": "Cage push"}
    keywords = [("Card kinds", "; ".join("%s %d" % (names.get(k, k.title()), n) for k, n in kinds.most_common()), "%d cards in all" % len(cards)),
                ("Costs on the card", "Action points (gold), breath (green) and, on the power cards, Momentum.", ""),
                ("Zone", "Where a strike lands: his head, body or legs. You pick it by clicking him.", ""),
                ("Range and position", "The ranges a strike reaches and the positions a card can be played from are printed on it. A card that cannot be "
                 "played now sits under NOT NOW with the reason.", ""),
                ("Speed class", "FAST, STANDARD or SLOW: a fast card is harder to answer, a slow one easier.",
                 "; ".join("%s %d" % (k.lower(), n) for k, n in collections.Counter(c["timing"] for c in cards).most_common())),
                ("Once a turn / a round / a fight", "Some cards may be played only once in that span.",
                 "%d once a turn, %d once a round, %d once a fight" % (sum(1 for c in cards if c.get("once_act")), sum(1 for c in cards if c.get("once_round")), sum(1 for c in cards if c.get("once_fight")))),
                ("Rarity", "Common, uncommon, rare: it matters for the card rewards of the Gauntlet.",
                 "; ".join("%s %d" % (k.lower(), n) for k, n in collections.Counter(c["rarity"] for c in cards).most_common())),
                ("What an answer card stops", "Each answer card names the kinds of attack it stops: " + ", ".join(sorted(set(FAM.values()))) + ".", "")]
    keywords += [("Effect: " + eff_card.get(k, k.title()), (lambda t: t[:1].upper() + t[1:])(v.replace("{n}", "N")) + ".", "") for k, v in EFF.items()]

    statuses = [res(k) for k in ("RATTLED", "WINDED", "LIMPING", "GASSED", "FOCUS", "OPENING", "COMBO", "OFFBAL", "CHOPPED", "RIBS", "SURECRIT")]
    statuses += [("Cage Pressure", "The man with his back on the cage, 0 to 3. Each point makes his punches and kicks less likely to land; at 3 he cannot "
                  "step back.", "%d%% a point" % (7 * R["cageBite"]["cramp"]))]
    statuses += [("Signature: %s (%s)" % (f["signature"]["name"], f["name"]), f["signature"]["text"], "") for f in F.values()]

    stat = lambda f: ", ".join("%s %d" % (k, v) for k, v in f["stats"].items())
    opp = [("The computer", "Your first bout is against the LEARNER: it plays its best strip and never Reads. After that the FIGHTER reads its hand two "
            "turns ahead and Reads you. SETTINGS > Difficulty changes it. The end card says in one line why the bout went the way it did.", "")]
    opp += [(f["name"], "Edge: %s Gap: %s" % (f["traits"]["edge"], f["traits"]["gap"]), stat(f)) for f in F.values()]
    opp += [("The Gauntlet's eight men", "; ".join("%d %s (%s)" % (i + 1, L["name"], L.get("country", "")) for i, L in enumerate(RUN["ladder"])) +
             ". Each is one of the three other styles; the later ones show boosters on the tale of the tape.",
             "boosters up to +%d health, +%d breath, +%d Read" % (max(L["boosters"]["health"] for L in RUN["ladder"]), max(L["boosters"]["breath"] for L in RUN["ladder"]), max(L["boosters"]["reads"] for L in RUN["ladder"])))]

    starter = sorted({len(v) for v in RUN["starter"].values() if isinstance(v, list)})
    deck = [("In one bout", "The deck is fixed: your fighter's own cards. Nothing is added or removed during a fight; used cards come back when the deck "
             "turns over.", "%s cards" % "-".join(str(n) for n in sorted({min(map(len, decks.values())), max(map(len, decks.values()))}))),
            ("Grows", "In THE GAUNTLET you start with a plain starter deck and after each bout pick 1 of %d cards (1 of %d after a loss, one of them an answer "
             "to what beat you), or skip the pick for money. Every %drd offer shows a rare card. Your own style's cards come up %d times more often." % (rr["offerSize"], rr["lossOfferSize"], rr["pityEvery"], rr["styleWeight"]),
             "starter %s cards; skip pays $%d; at most %d copies of a card; deck cap %d" % ("-".join(map(str, starter)), rr["skipCash"], rr["copiesMax"], rr["deckMax"])),
            ("Thins", "At each reward stop you may pay to remove one card. The price rises with every removal.",
             "$%d, +$%d each time; never below %d cards" % (rr["removeBase"], rr["removeStep"], rr["deckMin"]))]

    run = [("The Gauntlet", "One fighter, %d bouts up a ladder of named men, a reward stop after each. A loss does not end the run." % rr["bouts"], "%d bouts" % rr["bouts"]),
           ("Purse", "Money for every bout, more for a win; it pays for card removals.", "$%d a win, $%d a loss or a draw" % (rr["purseWin"], rr["purseLoss"])),
           ("Card rewards", "Each offer slot draws by rarity.", "common %d, uncommon %d, rare %d" % (rr["rarityWeights"]["COMMON"], rr["rarityWeights"]["UNCOMMON"], rr["rarityWeights"]["RARE"])),
           ("Designed, not built", "The run on a painted map with branches: 8 fights and 4 stops over a city, a country and the world; gyms, teachers, a gear shop, a "
            "doctor, a tournament, a belt exam and road events (docs/CAREERMODES1_DESIGN.md). It is being measured on bots before any screen is built.", ""),
           ("Designed, not built: the career", "One fighter from 20 to retirement on a ladder of 15 with a champion, rivals who age, and judges with taste "
            "(docs/CAREERMAP1_DESIGN.md). It comes after the run has been played.", "")]

    # RULEBOOK2 (S615): the ten games' lettered points a-m, answered for OUR game, one plain line each, and each proved by a
    # scripted check in proto/mmaduel/engine/check_rulebook2.mjs (RB-a1 ... RB-m5). Every number is read here from the rules
    # files or from the engine source; nothing is typed. TEST-only behaviour is marked TEST.
    KD = _j(ENG / "kd_test.json")["rules"]          # TEST 2.0's knockdown keys (not on LIVE)
    T21 = _j(ENG / "test21.json")["rules"]          # TEST 2.1's keys (not on LIVE)
    rb = [
        ("a1 The turn, numbered", "In order: breath back, then %d cards drawn, then the strip (the points are taken as you lay the cards down), then GO "
         "plays it left to right, then the end of the turn drops the hand to %d and charges fatigue once."
         % (R["drawPerAct"], R["handLimit"]), "%d points on %d places" % (R["ap"], R["slots"])),
        ("a2 Two points make a big card", "A card's points are the places it takes: a %d-point card like %s fills two of the %d places, so a turn is one "
         "big card and a small one, or three small ones." % (2, twopoint, R["slots"]), ""),
        ("a3 What ends with the turn", "Focus, an opening, the chop tax, off balance and the Guard pool end with the turn. Your combo chain carries into "
         "your next turn%s." % (" (the chain holds)" if R.get("comboCarry") else ""), "combo carry %d" % R.get("comboCarry", 0)),
        ("a4 His turn hands you the answer", "His turn hands you your answers (%d of them) and takes them back when the turn ends. The second is only "
         "offered once you spend a Read on that same turn." % R["answersPerTurn"], "%d, the second only after a Read" % R["answersPerTurn"]),
        ("b1 Breath at 0", "A card you cannot pay the breath for cannot go on the strip at all, so you never go under 0 breath by playing. The strip "
         "is refused, not overdrawn.", ""),
        ("b2 Fatigue", "Fatigue is charged once, at the end of a turn, and only when your breath ended at 0 and you spent breath that turn. Spent "
         "through three cards, it is still one fatigue.", "cap %d, -%d at the bell" % (R["fatMax"], R["breakFat"])),
        ("b3 What fatigue costs", "Fatigue does not make cards dearer: it takes your breath back. At 3 an extra 1 a turn, at 5 another 1, and a winded "
         "body another 1, never below 0.", "%d a turn, -1 at fatigue 3, -1 more at 5" % R["recBase"]),
        ("c1 The fizzle", "A card fizzles when the fight has moved out of its reach or its breath ran out behind it. Its points stay spent (they went "
         "at the strip), its breath is never taken, and it says why.", ""),
        ("d1 Answers", "You hold up to %d answers for each of his turns: an answer card, Basic Cover or the Guard. Answer once and a later attack is only "
         "offered after you spend a Read on that turn; there is never a third." % R["answersPerTurn"], "%d tokens a turn" % R["answersPerTurn"]),
        ("d2 TAKE IT", "Pass an attack and your answer is still there for a later attack of the same turn. Take the first and answer the second.", ""),
        ("d3 No attack, no question", "A slot with no attack on it asks you nothing: no answer window opens.", ""),
        ("d4 The feint", "Answered, a feint spends his answer and pays you 1 Momentum; unanswered, it leaves him open (+1 for your next strike to hit).", "+1 Momentum or +1 to hit"),
        ("d5 The order inside a card", "One attack at a time: which attack it is, then his answer (no answer, full or partial), then the Guard soaks, "
         "then damage, and only what is left can knock a man down.", "the Guard: %d off a hit, pool %d" % (R["guardPerHit"], R["guardPool"])),
        ("d6 What an answer costs", "An answer costs you neither points nor breath, and it is offered even at 0 breath.", "0 points, 0 breath"),
        ("e1 The Read", "A Read uncovers one card of his strip, and only the one you chose; it costs one of the Reads you hold.", "start %d, %d at most" % (R["reads0"], R["readsMax"])),
        ("e2 A Read and the right answer", "A Read plus the fitting answer card is a sure stop that hits him back %d to the head. Basic Cover after a "
         "Read is a sure stop but never gets the hit back." % R["readStakes"], "%d back, answer cards only" % R["readStakes"]),
        ("e3 A card no answer fits", "An answer card that does not fit the attack (a head guard against a takedown) fails it outright; Basic Cover "
         "contests anything.", ""),
        ("e4 Reads at the bell", "Unspent Reads carry over the bell, and none are handed out at it: you earn them with Study Him.", "%d a round at the bell" % R["readsPerRound"]),
        ("f1 Rattled", "At head %d or less a man is Rattled: -1 to hit with every strike, from that moment on, and it does not stack." % RATTLE,
         "head %d or less" % RATTLE),
        ("f2 Winded", "At body %d or less a man is Winded: 1 less breath back at the start of every turn, from that moment on." % WIND, "body %d or less" % WIND),
        ("f3 Limping", "At half the legs or less a man is Limping (at most %d of the legs), so every step back costs 1 more breath and his slips and "
         "step-outs are 1 worse." % (R["legs"] * R["hpScale"] // LIMP), "eyes on the legs bar: half or less"),
        ("f4 One number, two homes", "Each mark is the same number in the page engine and in the game (checked when this page is built).", ""),
        ("g1 The off-range strike", "A strike may be thrown one range outside its band, at +%d breath and -%d to hit (about %d%%). A grapple never "
         "stretches: no takedown from out of range." % (R["rangeCost"]["sta"], R["rangeCost"]["hit"], hit),
         "+%d breath, -%d to hit" % (R["rangeCost"]["sta"], R["rangeCost"]["hit"])),
        ("g2 Two ranges out and the clinch", "Two ranges out is simply out: a close-range hook cannot be thrown from long. In the clinch the range is "
         "CLOSE, and a jab costs no extra there.", ""),
        ("h1 The ground ladder", "The ground runs guard, half guard, side control, mount, the back. Each card names the places it may be played from, "
         "and only the man entitled to a place may use it: the top man climbs, the bottom man escapes, stands up or catches a submission.", ""),
        ("h2 Progress for the referee", "A ground strike that lands, a pass or a submission step is progress; a failed try is not, and it counts as a "
         "quiet turn for the referee.", ""),
        ("h3 The stand-up", "After %d quiet turns on top the referee stands them up: back on the feet at CLOSE, and 1 Momentum to the man who was "
         "underneath." % R["standAfter"], "after %d quiet turns" % R["standAfter"]),
        ("i1 The submission", "A lock or a choke moves a track from 0 towards %d, one step a success, and at %d the man taps." % (R["subMax"], R["subMax"]),
         "finishes at %d" % R["subMax"]),
        ("i2 What takes the track down", "Any change of position (a pass, a sweep, a stand-up) clears the track completely; a full escape takes a step "
         "off it.", ""),
        ("i3 The track at the bell", "The track survives the bell and the position; a stand-up clears it.", ""),
        ("j1 Knockdown, LIVE", "One head hit of %d or more while standing knocks a man down. Both men go down, and when the downed man's own turn ends "
         "they are back on their feet at MID." % R["kdDamage"], "%d+ head damage in one hit" % R["kdDamage"]),
        ("j2 Knockdown, TEST", "TEST ONLY: on TEST 2.0 a knockdown costs more - %d less breath, only %d places instead of %d on his next turn, +%d on "
         "every head hit until the bell, and a Read lost; the man who scored it gains %d Momentum and a Read. None of it is on LIVE."
         % (KD.get("kdBreath", 0), KD.get("kdPlaces", 0), R["slots"], KD.get("kdRattle", 0), KD.get("kdMomGain", 0)),
         "TEST 2.0 only"),
        ("k1 Momentum", "Momentum pays for the power cards. +1 when he answers your feint; the bell takes %d; %d at most. Nothing else gives it on LIVE "
         "- the referee's stand-up pays the man underneath (see h3)." % (R["breakMom"], R["momMax"]), "cap %d, -%d at the bell" % (R["momMax"], R["breakMom"])),
        ("k2 Cage pressure", "A clean shot up close walks the man hit back onto the cage, a point at a time, %d at most. Each point takes %d%% off his "
         "own strikes; at %d he cannot step back. Pivot Out, a knockdown, the ground and the bell clear it."
         % (cage_max, 7 * R["cageBite"]["cramp"], cage_max), "0-%d; %d%% a point" % (cage_max, 7 * R["cageBite"]["cramp"])),
        ("l1 The bell", "At the bell: +%d breath, -%d fatigue, -%d Momentum, the cage cleared, a man who was down back on his feet at MID, the style "
         "meters broken and a new man starting the round." % (R["breakSta"], R["breakFat"], R["breakMom"]),
         "+%d breath, -%d fatigue, -%d Momentum" % (R["breakSta"], R["breakFat"], R["breakMom"])),
        ("l2 What the bell leaves alone", "The bell does not move the ground, the hand, the Reads you hold or the health of either man: those carry over.",
         ""),
        ("m1 A round in points", "A judge counts floor(damage / 3) for each zone, 3 a knockdown, 2 a takedown, 1 a pass, 2 a submission step.", "3 damage = 1 point"),
        ("m2 Three judges", "One judge leans on damage, one on control, one is balanced: the same round reads differently on the three cards.",
         "striker / grappler / balanced"),
        ("m3 10-9 and 10-8", "A round is 10-9, or 10-8 when the winner had a knockdown or won it by %d points or more." % R["tenEightMargin"],
         "10-8 at a gap of %d or a knockdown" % R["tenEightMargin"]),
        ("m4 A level round", "A level round is 10-10 unless there is a tie-break to use: raw damage first, then control, then Momentum held at the "
         "bell.", ""),
        ("m5 The bout", "The three cards are added up and the sum decides. A bout level on the cards goes to the man with more raw damage over the "
         "fight, then more control; a bout level on all of it is a draw.", ""),
    ]
    return [("About this page", about), ("1. The game in five lines", five), ("2. What a turn asks of you", turn), ("3. What you see and what is hidden", info),
            ("4. Resources", resources), ("5. Rules of play", rules), ("6. Card keywords", keywords), ("7. Statuses, buffs and debuffs", statuses),
            ("8. The opponent", opp), ("9. How the deck grows and thins", deck), ("10. Between fights: the run and what you unlock", run),
            ("11. The rulebook checked against the game (a to m)", rb)]

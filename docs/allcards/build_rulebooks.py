"""build_rulebooks.py - a RULEBOOK tab for each researched game, for the ALL_CARDS Google Sheet (S614).

Owner, 11 Dec 2026: "can you add a rulebook for each game we researched on the google sheet".
Built only from our own research notes (docs/deckref/<game>/REPORT.md, mechanics.csv, progression.csv, enemies.csv - DECKREF1 /
ALLCARDS1: read from the installed files, every effect in our own words, nothing played). No text of theirs is copied here.
    python docs/allcards/build_rulebooks.py      -> docs/allcards/RULEBOOKS.xlsx (one tab a game) + docs/allcards/rulebooks/<game>.md
OUR game's rulebook (the first tab) comes from rulebook_ours.py: the live rules files and the words the game shows.
"""
import csv, re, collections
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill
import sys
sys.path.insert(0, str(Path(__file__).resolve().parent))
import rulebook_ours

ROOT = Path(__file__).resolve().parents[1] / "deckref"
OUT = Path(__file__).resolve().parent
GAMES = [("sts2", "Slay the Spire 2"), ("breachway", "Breachway"), ("mmc", "Mixed Martial Cards"), ("kungfucard", "Kungfu Card"),
         ("mmaarena", "MMA Arena"), ("lonestar", "Lonestar")]
PROG_CAP = 8   # rows shown per progression layer; the rest is counted


def clean(s):
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    s = s.replace("`", "")
    return re.sub(r"\s+", " ", s).strip()


def sections(md):
    out, name, buf = {}, None, []
    for line in md.splitlines():
        if line.startswith("## "):
            if name: out[name] = buf
            name, buf = line[3:].strip(), []
        elif name is not None:
            buf.append(line)
    if name: out[name] = buf
    return out


def pick(secs, *words):
    for k, v in secs.items():
        if all(w in k.lower() for w in words):
            return v
    return []


def numbered(lines):
    rows, cur = [], None
    for l in lines:
        m = re.match(r"^(\d+)\.\s+(.*)", l)
        if m:
            cur = [m.group(1), m.group(2)]; rows.append(cur)
        elif cur and l.strip() and not l.startswith(("|", "#")):
            cur[1] += " " + l.strip()
    return [("Step " + n, clean(t), "") for n, t in rows]


def bullets(lines):
    rows, cur = [], None
    for l in lines:
        if l.startswith("- "):
            cur = [l[2:]]; rows.append(cur)
        elif cur and l.strip() and not l.startswith(("|", "#")):
            cur[0] += " " + l.strip()
    out = []
    for (t,) in rows:
        m = re.match(r"^\*\*(.+?)\*\*\s*(.*)", t, re.S)
        out.append((clean(m.group(1)).rstrip(".:"), clean(m.group(2)), "") if m else ("", clean(t), ""))
    return out


def labelled(lines, default):
    text = clean(" ".join(l.strip() for l in lines if l.strip() and not l.startswith(("|", "#"))))
    parts = re.split(r"(?<=[.!?])\s+", text)
    rows = []
    for p in parts:
        m = re.match(r"^([A-Z][A-Za-z ]{2,26}):\s+(.*)", p) or re.match(r"^(Grows|Thins|Upgrades)\b[ :]*(.*)", p)
        if m and len(m.group(1).split()) <= 3:
            rows.append([m.group(1), (m.group(2)[:1].upper() + m.group(2)[1:]) if m.group(2) else ""])
        elif rows:
            rows[-1][1] += " " + p
        else:
            rows.append([default, p])
    return [(a, b.strip(), "") for a, b in rows if b.strip()]


def table(g, name):
    p = ROOT / g / (name + ".csv")
    return list(csv.DictReader(open(p, encoding="utf-8-sig"))) if p.exists() else []


def mech(rows, *kinds):
    return [(r["name"], clean(r["what_it_does"]), clean(r.get("numbers", ""))) for r in rows
            if any(r["kind"].lower().startswith(k) for k in kinds)]


def opponents(g):
    rows = table(g, "enemies")
    if not rows: return []
    out = []
    tcol = next((c for c in ("room_type", "type", "kind") if c in rows[0]), None)
    if tcol:
        cnt = collections.Counter(r[tcol] or "-" for r in rows)
        out.append(("Who you fight", "%d opponents in the files: %s." % (len(rows), ", ".join("%s %d" % (k, v) for k, v in cnt.most_common(8))), ""))
    for col, label in (("how_it_telegraphs", "How they show what is coming"), ("telegraph", "How they show what is coming"),
                       ("intent", "How they show what is coming"), ("pattern", "How their moves repeat"), ("ai", "How they pick")):
        if col in rows[0]:
            cnt = collections.Counter(clean(r[col]) for r in rows if clean(r[col]))
            for k, v in cnt.most_common(4):
                out.append((label, k[:420], "%d of %d opponents" % (v, len(rows))))
    return out


def progression(g):
    """One row a rule: entries of a layer that say the same thing (a reward per fight, a count per pool) fold into one row."""
    rows = table(g, "progression")
    by = collections.OrderedDict()
    for r in rows: by.setdefault(r["layer"], collections.OrderedDict()).setdefault(clean(r["what"]), []).append(r)
    out = []
    for layer, groups in by.items():
        if len(groups) > PROG_CAP:   # a content list (pilots, relics, events ...), not a rule: say how many and name a few
            names = [clean(rs[0]["item"]) for rs in groups.values()]
            names = [n for n in names if n.isascii()][:4]
            out.append(("%s (%d entries)" % (layer, sum(len(rs) for rs in groups.values())),
                        "A list of %d, for example: %s. The full list is in our research notes." % (len(groups), "; ".join(names)), ""))
            continue
        for what, rs in groups.items():
            if len(rs) == 1:
                out.append((layer + ": " + clean(rs[0]["item"]), what, clean(rs[0].get("numbers", ""))))
            else:
                head = clean(rs[0]["item"]).split(":")[0].strip()
                nums = [clean(r.get("numbers", "")) for r in rs if clean(r.get("numbers", ""))]
                eg = ("from " + nums[0] + " to " + nums[-1]) if len(nums) > 1 and nums[0] != nums[-1] else (nums[0] if nums else "")
                out.append(("%s: %s (%d entries)" % (layer, head, len(rs)), what, eg[:300]))
    return out


def rulebook(g, title):
    md = (ROOT / g / "REPORT.md").read_text(encoding="utf-8")
    secs, m = sections(md), table(g, "mechanics")
    intro = clean(" ".join(md.split("## ")[0].splitlines()[1:]))
    book = [("About this page", [("Source", "How " + title + " is played, written in our own words from our research notes (the game's installed files were read; "
                                  "names and numbers are facts). " + intro, "")]),
            ("1. The game in five lines", numbered(pick(secs, "core loop"))),
            ("2. What a turn asks of you", bullets(pick(secs, "turn a decision"))),
            ("3. What you see and what is hidden", labelled(pick(secs, "hid") or pick(secs, "information"), "In short")),
            ("4. Resources", mech(m, "resource")),
            ("5. Rules of play", mech(m, "rule", "card type", "state")),
            ("6. Card keywords", mech(m, "keyword", "token", "orb")),
            ("7. Statuses, buffs and debuffs", mech(m, "status", "buff", "debuff")),
            ("8. The opponent", mech(m, "enemy intent") + opponents(g)),
            ("9. How the deck grows and thins", labelled(pick(secs, "deck grows"), "In short")),
            ("10. Between fights: the run and what you unlock", progression(g))]
    return [(s, rows) for s, rows in book if rows]


def main():
    wb = Workbook(); wb.remove(wb.active)
    (OUT / "rulebooks").mkdir(exist_ok=True)
    head_fill, sec_fill = PatternFill("solid", fgColor="1F2937"), PatternFill("solid", fgColor="E8DDBD")
    for g, title in [("ours", "Puncher's Chance")] + GAMES:
        book = rulebook_ours.sections() if g == "ours" else rulebook(g, title)
        ws = wb.create_sheet(title + " rules")
        ws.append(["Section", "Rule", "How it works", "Numbers"])
        for c in ws[1]:
            c.font = Font(bold=True, color="FFFFFF"); c.fill = head_fill
        md = ["# %s - rulebook (%s)\n" % (title, "from our own rules files and the words the game shows" if g == "ours" else "our own words, from our research notes")]
        n = 0
        for s, rows in book:
            ws.append([s]); r = ws.max_row
            for c in ws[r]: c.font = Font(bold=True, size=12)
            for col in "ABCD": ws[col + str(r)].fill = sec_fill
            md.append("\n## %s\n" % s)
            for a, b, num in rows:
                ws.append(["", a, b, num]); n += 1
                ws.cell(ws.max_row, 2).font = Font(bold=True)
                md.append("- **%s** %s%s" % (a, b, (" (" + num + ")") if num else ""))
        for col, w in (("A", 34), ("B", 34), ("C", 110), ("D", 52)):
            ws.column_dimensions[col].width = w
        for row in ws.iter_rows(min_row=2):
            for c in row: c.alignment = Alignment(wrap_text=True, vertical="top")
        ws.freeze_panes = "C2"
        (OUT / "rulebooks" / (g + ".md")).write_text("\n".join(md) + "\n", encoding="utf-8", newline="\n")
        print("%-20s %3d rules in %2d sections" % (title, n, len(book)))
    wb.save(OUT / "RULEBOOKS.xlsx")
    print("wrote", OUT / "RULEBOOKS.xlsx")


if __name__ == "__main__":
    main()

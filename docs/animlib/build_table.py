"""ANIMLIB1: build the owner's sortable piece table from docs/animlib/pieces.csv.

Run from the repo root:  python docs/animlib/build_table.py
Writes docs/animlib/ANIMLIB1_table.html (one self-contained page, no network, opened with the file tool).
pieces.csv is written by hand + docs/animlib/count_usage.mjs (the uses_200 / rank / priority columns).
"""
import csv
import html
import json
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
SHOW = [("rank", "#"), ("id", "piece"), ("kind", "kind"), ("pos", "position"), ("what", "what it shows"),
        ("status", "we have"), ("have", "on disk"), ("source", "source (cheapest honest first)"),
        ("credits", "Cartwheel credits"), ("days", "work days"), ("ufc6", "reaches UFC 6?"),
        ("uses_200", "calls in 200 bouts"), ("priority", "batch"), ("merge", "merged because")]


def main():
    rows = list(csv.DictReader((HERE / "pieces.csv").open(encoding="utf-8")))
    st = Counter(r["status"] for r in rows)
    first = [r for r in rows if r["priority"].startswith("B1")]
    fst = Counter(r["status"] for r in first)
    days = sum(float(r["days"]) for r in rows)
    cr = sum(int(r["credits"]) for r in rows)
    head = "".join(f'<th data-k="{k}">{html.escape(t)}</th>' for k, t in SHOW)
    body = []
    for r in rows:
        cells = []
        for k, _ in SHOW:
            v = r[k]
            cls = f' class="s-{v}"' if k == "status" else ""
            cells.append(f"<td{cls}>{html.escape(v)}</td>")
        body.append(f'<tr data-status="{r["status"]}" data-kind="{r["kind"]}">' + "".join(cells) + "</tr>")
    kinds = sorted({r["kind"] for r in rows})
    page = TEMPLATE.format(
        n=len(rows), owned=st["OWNED"], partial=st["PARTIAL"], missing=st["MISSING"],
        f_owned=fst["OWNED"], f_partial=fst["PARTIAL"], f_missing=fst["MISSING"],
        days=f"{days:g}", cr=cr, head=head, body="\n".join(body),
        kinds="".join(f'<option value="{k}">{k}</option>' for k in kinds),
        numeric=json.dumps(["rank", "credits", "days", "uses_200"]))
    out = HERE / "ANIMLIB1_table.html"
    out.write_text(page, encoding="utf-8")
    print(f"wrote {out} ({len(rows)} pieces)")


TEMPLATE = """<!doctype html><html><head><meta charset="utf-8"><title>ANIMLIB1 - the fight's animation pieces</title>
<style>
body{{margin:0;font:13px/1.35 Segoe UI,Arial,sans-serif;background:#16181c;color:#e6e6e6}}
header{{padding:14px 18px;background:#1f2228;border-bottom:1px solid #333}}
h1{{margin:0 0 6px;font-size:18px}} .sum span{{margin-right:18px}}
.s-OWNED{{color:#5fd068;font-weight:600}} .s-PARTIAL{{color:#e8c547;font-weight:600}} .s-MISSING{{color:#ef6a5a;font-weight:600}}
.bar{{padding:8px 18px;display:flex;gap:12px;align-items:center;background:#1b1d22}}
table{{border-collapse:collapse;width:100%}} th,td{{padding:5px 7px;border-bottom:1px solid #2a2d33;vertical-align:top;text-align:left}}
th{{position:sticky;top:0;background:#262a31;cursor:pointer;white-space:nowrap}} th:hover{{background:#2f343c}}
tr:hover td{{background:#20242a}} td:nth-child(5),td:nth-child(7),td:nth-child(8),td:nth-child(14){{max-width:300px}}
select,input{{background:#262a31;color:#e6e6e6;border:1px solid #3a3f47;padding:3px 6px}}
</style></head><body>
<header><h1>The fight's animation pieces (ANIMLIB1, S607)</h1>
<div class="sum"><span><b>{n}</b> pieces</span><span class="s-OWNED">{owned} owned</span><span class="s-PARTIAL">{partial} partial</span>
<span class="s-MISSING">{missing} missing</span><span>first 30: {f_owned} owned / {f_partial} partial / {f_missing} missing</span>
<span>all: {days} work days, {cr} Cartwheel credits</span></div>
<div>Owned = a file on disk AND a film of it he approved, still in force. Calls = how often 200 bouts of the live rules ask for it
(rules v15, the four fighters, LOOKAHEAD v LOOKAHEAD). Click a column to sort. Study: docs/ANIMLIB1_STUDY.md.</div></header>
<div class="bar">we have <select id="fs"><option value="">all</option><option>OWNED</option><option>PARTIAL</option><option>MISSING</option></select>
kind <select id="fk"><option value="">all</option>{kinds}</select> find <input id="fq" placeholder="jab, guard, sprawl..."></div>
<table id="t"><thead><tr>{head}</tr></thead><tbody>
{body}
</tbody></table>
<script>
const NUM = {numeric};
const t = document.getElementById('t'), tb = t.tBodies[0];
let dir = 1, last = null;
t.tHead.addEventListener('click', e => {{
  const th = e.target.closest('th'); if (!th) return;
  const i = [...th.parentNode.children].indexOf(th), k = th.dataset.k;
  dir = last === i ? -dir : 1; last = i;
  const rows = [...tb.rows];
  rows.sort((a, b) => {{
    const x = a.cells[i].textContent, y = b.cells[i].textContent;
    return (NUM.includes(k) ? (parseFloat(x) || 0) - (parseFloat(y) || 0) : x.localeCompare(y)) * dir;
  }});
  rows.forEach(r => tb.appendChild(r));
}});
function filt() {{
  const s = fs.value, k = fk.value, q = fq.value.toLowerCase();
  for (const r of tb.rows) r.style.display = (!s || r.dataset.status === s) && (!k || r.dataset.kind === k) && (!q || r.textContent.toLowerCase().includes(q)) ? '' : 'none';
}}
fs.onchange = fk.onchange = filt; fq.oninput = filt;
</script></body></html>
"""

if __name__ == "__main__":
    main()

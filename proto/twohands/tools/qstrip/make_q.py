"""QSTRIP1 (S603, owner: "i want to play the ?-?-? version"): build proto/twohands/fight4_q.html, a TEST COPY of fight4.html where
his turn shows as the "?" strip (core/fight4_readstrip.mjs, the owner's idea: 1st ?-?-?-?, 2nd the kinds, 3rd everything).
The rules are untouched: only what YOU see of his turn changes. Re-run after fight4.html changes:
    python proto/twohands/tools/qstrip/make_q.py
"""
from pathlib import Path

TW = Path(__file__).resolve().parents[2]
src = (TW / "fight4.html").read_text(encoding="utf-8")


def sub(old, new, count=1):
    global src
    assert src.count(old) == count, (old[:80], src.count(old))
    src = src.replace(old, new)


sub("<title>Puncher's Chance - the open exchange</title>", "<title>Puncher's Chance - the ? strip (test)</title>")
sub("import { booth } from './narrate4.js';", "import { booth } from './narrate4.js'; import { newBook, observe, reveal } from './core/fight4_readstrip.mjs';")
sub(": CARDS[cur.combo[0]], n = cur.combo.length", ": qsFirst(cur), n = cur.combo.length")
sub("function comingRow(title, small) {", "function comingRow0(title, small) {")
sub("// ---- your answer to what he shows ----", r'''// ---- QSTRIP1 (S603): the "?" strip - his turn shown only as far as you have seen him do it (core/fight4_readstrip.mjs) ----
const QS = { on: Q.get('qs') !== '0', key: ['exact', 'opener', 'habit'].includes(Q.get('key')) ? Q.get('key') : 'exact', book: newBook(), last: null, pend: null, lv: [], seen: 0 };
const QS_ID = { jab: 'jab', stiff: 'jab', bjab: 'body_jab', cross: 'cross', bcross: 'body_cross', hook: 'left_hook', check: 'left_hook', rhook: 'right_hook', bhook: 'body_hook', over: 'overhand', upper: 'uppercut' };
const qsRange = () => ['close', 'close', 'mid', 'long', 'long'][Math.max(0, Math.min(4, dist(G)))];
/* his turn in order: the steps before each punch, the punch, the guard at the end - at most 4 (the strip's size) */
function qsSeq(cur) { const out = []; cur.combo.forEach((id, i) => { for (const x of (cur.mv && cur.mv[i]) || []) out.push({ s: x === 'in' ? 'step_in' : 'step_back', mv: x, g: i }); out.push({ s: QS_ID[id] || 'cross', id, i }); });
  for (const x of (cur.mv && cur.mv[cur.combo.length]) || []) out.push({ s: x === 'in' ? 'step_in' : 'step_back', mv: x, g: cur.combo.length }); if (cur.guard) out.push({ s: 'guard_high', guard: 1 }); return out.slice(0, 4); }
function qsLevels(cur) { if (QS.last !== cur) { QS.last = cur; if (QS.pend) { observe(QS.book, QS.pend.seq, QS.pend.range); QS.seen++; } const seq = qsSeq(cur), range = qsRange(); QS.pend = { seq: [0, 1, 2, 3].map((j) => (seq[j] ? seq[j].s : null)), range };
    QS.items = seq; QS.lv = reveal(QS.book, QS.pend.seq, range, { key: QS.key }); } return QS.lv; }
/* the first punch as the answer cards may use it: its name only once its slot is named, its zone once its lane shows */
function qsFirst(cur) { const c = CARDS[cur.combo[0]]; if (!QS.on || cur.k !== HE) return c; const lv = qsLevels(cur), j = QS.items.findIndex((x) => x.i === 0), L = j >= 0 ? lv[j].level : 3;
  QS.masked = L < 3; return L >= 3 ? c : { ...c, n: L >= 2 ? `${c.zone} punch` : 'first punch', zone: L >= 2 ? c.zone : '?', line: '?' }; }
const QS_KIND = { attack: 'ATTACK', move: 'STEP', guard: 'GUARD' };
function qsRender(title, small) { const cur = G.cur, lv = qsLevels(cur), it = QS.items;
  const cell = (x, j) => { const s = lv[j], done = x.i != null ? x.i < cur.i : x.g != null ? x.g < (cur.mvDone || 0) : false, L = done ? 3 : s.level;
    if (L >= 3) return x.mv ? slot({ tip: 'Seen: his step.', art: x.mv, name: MV_N[x.mv], sub: done ? '<em>done</em>' : 'his feet', col: 'grn' }) : x.guard ? slot({ tip: 'Seen: his guard stays up.', art: 'guard', name: 'Guard up', sub: 'seen', col: 'grn' }) : slot({ tip: `Named: you have seen him throw this here before.`, art: x.id, n: j + 1, name: CARDS[x.id].n, sub: done ? '<em>thrown</em>' : 'named', col: 'red' });
    if (L === 2) return slot({ tip: 'You know what kind and where - not which card.', art: '', n: j + 1, name: x.mv ? (x.mv === 'in' ? 'STEP IN' : 'STEP BACK') : x.guard ? 'GUARD' : `${(CARDS[x.id].zone || '').toUpperCase()} PUNCH`, sub: 'kind + line', col: x.mv ? 'grn' : 'gold' });
    if (L === 1) return slot({ tip: 'You know only what kind of thing comes here.', art: '', n: j + 1, name: QS_KIND[s.kind] || 'SOMETHING', sub: 'kind only', col: 'gold' });
    return '<div class="pc back" data-tip="Not read yet: you have not seen him do this. Watch his turns and it opens."><div class="art fd"><b>?</b></div><h3>?</h3><div class="why">not read yet</div></div>'; };
  const named = lv.filter((s, j) => it[j] && s.level >= 3).length;
  $('coming').innerHTML = `<div class="ttl" style="color:var(--red)">${title}<small>? STRIP - ${named} of ${it.length} read (${QS.key}; his turns seen ${QS.seen})</small></div><div class="slots">${it.map(cell).join('')}</div>`;
  if (QS.masked) { const h = $('habits'); if (h) h.innerHTML = h.innerHTML.replace(/After his [^<]*? he threw:/, 'After his first card he threw:'); } }
function comingRow(title, small) { comingRow0(title, small); if (QS.on && G.cur && G.cur.k === HE) qsRender(title, small); }
/* the answer cards' words never name a hidden first punch (S591's gold half and tips read it) */
new MutationObserver(() => { if (!QS.on || !QS.masked || !G || !G.cur || G.cur.k !== HE) return; document.querySelectorAll('#cards [data-tip]').forEach((b) => { const t = b.getAttribute('data-tip') || ''; if (/^His /.test(t)) b.setAttribute('data-tip', 'You cannot see his first punch yet: a guess. ' + t.replace(/^His [^:]*:/, '').trim()); }); document.querySelectorAll('#cards .b.on').forEach((b) => b.classList.remove('on')); }).observe(document.body, { childList: true, subtree: true });
// ---- your answer to what he shows ----''')
sub("</script></body></html>", "</script><div style=\"position:fixed;left:8px;top:6px;z-index:9999;font:12px system-ui;color:#ffd34d;background:#000a;padding:3px 8px;border-radius:4px\">? STRIP TEST (S603) - key: <a style=\"color:#9cf\" href=\"?key=exact\">exact</a> | <a style=\"color:#9cf\" href=\"?key=opener\">opener</a> | <a style=\"color:#9cf\" href=\"?key=habit\">habit</a> | <a style=\"color:#9cf\" href=\"fight4.html\">today's fight</a></div></body></html>")
sub("<!doctype html><html><head>", "<!doctype html><html><head><!-- QSTRIP1 (S603) TEST COPY of fight4.html, made by tools/qstrip/make_q.py - never edit by hand, never the live game. -->")
(TW / "fight4_q.html").write_text(src, encoding="utf-8")
print("QSTRIP made fight4_q.html")

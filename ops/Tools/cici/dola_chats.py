# dola_chats.py - AUDIT Dola's chats (S589, owner: "check all responses for missing threads fromdola,grokbots,arena").
# The seat queue reads ONE chat per task; a task can end up in two chats with the same title (COREIDEAS1 did: the
# answer the owner was reading was never saved). This lists every chat in her sidebar with its link, or saves the
# whole text of the chats whose list numbers are given, and ends back on the chat that was open.
#   python ops/Tools/cici/dola_chats.py <out_dir> list
#   python ops/Tools/cici/dola_chats.py <out_dir> 8          (ONE chat a run: several in one run pile up in the page
#                                                             and each file then holds the earlier chats too)
# Needs her app up with its debug port (cici.py status). Beside it: `node ops/Tools/grokbot_direct.mjs scan [days]`
# (every Grok bot thread: last activity, who spoke last) and the Arena check in ops/research/SEAT_AUDIT_S589.md.
import sys, time, argparse, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cici
out_dir = sys.argv[1]; what = sys.argv[2]
LIST = """(() => { const seen = new Set(), out = [];
  for (const e of document.querySelectorAll('[class*="conversation-item"]')) { const link = e.matches('a[href]') ? e : (e.closest('a[href]') || e.querySelector('a[href]')); if (!link) continue;
    const h = link.getAttribute('href'); if (seen.has(h)) continue; seen.add(h); out.push([h, (link.innerText || e.innerText || '').trim().split(String.fromCharCode(10))[0]]); }
  return JSON.stringify(out); })()"""
s = cici.Session(); home = s.js("location.href"); chats = json.loads(s.js(LIST)); s.close(); print('home', home)
if what == 'list':
    for i, (h, t) in enumerate(chats): print(i, h, '|', t)
    sys.exit(0)
for i in [int(x) for x in what.split(',')]:
    h, t = chats[i]
    s = cici.Session(); ok = s.js("""(() => { const l = [...document.querySelectorAll('a[href]')].find((a) => a.getAttribute('href') === %s); if (!l) return 0; l.click(); return 1; })()""" % cici._jstr(h)); time.sleep(3); url = s.js("location.href"); s.close()
    print(i, repr(t), 'clicked' if ok else 'NOT FOUND', url)
    if ok: cici.cmd_read(argparse.Namespace(out=f'{out_dir}/dola_{i}.txt', visible_only=False))
s = cici.Session(); s.js("location.href = %s" % cici._jstr(home)); time.sleep(2); print('back on', s.js("location.href")); s.close()

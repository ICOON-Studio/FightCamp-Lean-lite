# PLAYTEST1 driver: one headed Chrome window, controlled through a command folder.
# Usage: python play.py [--headless] [--dir <ctl dir>]
# Write ctl/cmd_<n>.json {"op": ..., ...}; the driver answers ctl/res_<n>.json.
# ops: goto{url} banner{text} click{sel|text} eval{js} text{} shot{path} wait{ms} quit{}
import json, os, sys, time, traceback
from playwright.sync_api import sync_playwright

HEADLESS = "--headless" in sys.argv
CTL = sys.argv[sys.argv.index("--dir") + 1] if "--dir" in sys.argv else os.path.join(os.path.dirname(os.path.abspath(__file__)), "ctl")
os.makedirs(CTL, exist_ok=True)

BANNER_JS = """(t) => {
  let b = document.getElementById('__pt_banner');
  if (!b) { b = document.createElement('div'); b.id = '__pt_banner';
    b.style.cssText = 'position:fixed;top:8px;right:8px;max-width:380px;z-index:2147483647;background:rgba(10,20,40,.82);color:#ffe9a8;font:15px/1.35 Segoe UI,Arial,sans-serif;padding:10px 12px;border:2px solid #f0b030;border-radius:8px;pointer-events:none;box-shadow:0 2px 10px rgba(0,0,0,.5)';
    document.body.appendChild(b); }
  b.textContent = 'PLAYTESTER: ' + t; }"""

def main():
    with sync_playwright() as p:
        try:
            br = p.chromium.launch(channel="chrome", headless=HEADLESS, slow_mo=400, args=["--window-size=1620,980"])
        except Exception:
            traceback.print_exc(); print("LAUNCH FAILED", flush=True); return 2
        page = br.new_page(viewport={"width": 1600, "height": 900})
        print("READY", flush=True)
        n = 1
        while True:
            f = os.path.join(CTL, f"cmd_{n}.json")
            if not os.path.exists(f):
                time.sleep(0.15); continue
            time.sleep(0.05)
            try:
                c = json.load(open(f, encoding="utf-8"))
            except Exception:
                time.sleep(0.2); continue
            res = {"ok": True}
            try:
                op = c["op"]
                if op == "goto": page.goto(c["url"], wait_until="load"); page.wait_for_timeout(800)
                elif op == "banner": page.evaluate(BANNER_JS, c["text"])
                elif op == "click":
                    loc = page.locator(c["sel"]) if "sel" in c else page.get_by_text(c["text"], exact=c.get("exact", False))
                    loc.nth(c.get("nth", 0)).click(timeout=c.get("timeout", 8000))
                elif op == "eval": res["value"] = page.evaluate(c["js"])
                elif op == "text": res["value"] = page.inner_text("body")
                elif op == "shot": page.screenshot(path=c["path"]); res["path"] = c["path"]
                elif op == "wait": page.wait_for_timeout(c["ms"])
                elif op == "quit": json.dump(res, open(os.path.join(CTL, f"res_{n}.json"), "w")); br.close(); return 0
            except Exception as e:
                res = {"ok": False, "error": str(e)[:1500]}
            json.dump(res, open(os.path.join(CTL, f"res_{n}.json"), "w", encoding="utf-8"), ensure_ascii=False)
            n += 1

if __name__ == "__main__":
    sys.exit(main())

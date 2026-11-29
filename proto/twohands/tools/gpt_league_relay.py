"""gpt_league_relay.py - S581: ChatGPT plays the grid league (owner: "chatgpt has unlimited text chats so you can use it on
the league too"; "use chatgpt on the league too"). ChatGPT has no shell and its page may not call a local server, so this
relay drives chatgpt.com in its OWN Chrome window + profile (never the owner's browser) and the league server at 8798:
each turn the bout text goes into the chat, the reply's last line "PLAN: ..." goes back as the move.

    python proto/twohands/tools/gpt_league_relay.py login             # opens the window: the owner signs in to ChatGPT once
    python proto/twohands/tools/gpt_league_relay.py play [--bouts 3] [--vs house:fair] [--name chatgpt]
Log + report: ops/research/agent_league/s581_grid_league/ (chatgpt_relay.log, CHATGPT_REPORT.md). Watch: 8797/watch.html.
"""
from __future__ import annotations
import argparse, json, re, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PROFILE = Path("E:/FightCamp/tmp/gpt_profile2")
CHROME = r"C:\Users\user\AppData\Local\Google\Chrome\Application\chrome.exe"
PORT = 9333   # S581: a NORMAL Chrome (Google refuses sign-in in a Playwright-launched window); the relay attaches over CDP
OUT = ROOT / "ops/research/agent_league/s581_grid_league"
API = "http://127.0.0.1:8798"
BOX = "#prompt-textarea, div.ProseMirror[contenteditable=true]"
STOP = '[data-testid="stop-button"], button[aria-label*="Stop"]'
ASK = ("\n\n---\nYou are this boxer. Think briefly (at most 4 short lines: what he is likely to do, what you do), then end "
       "with ONE last line, exactly: PLAN: <your whole turn, actions separated by ;>  e.g. PLAN: step 3 4; jab; cross; end")

def log(msg: str) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    line = time.strftime("%H:%M:%S ") + msg
    print(line, flush=True)
    with open(OUT / "chatgpt_relay.log", "a", encoding="utf-8") as f:
        f.write(line + "\n")

def api(path: str, body: dict | None = None, q: dict | None = None) -> dict:
    url = API + path + ("?" + "&".join(f"{k}={urllib.request.quote(str(v))}" for k, v in q.items()) if q else "")
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, headers={"content-type": "application/json"}, method="POST" if data else "GET")
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

class Chat:
    def __init__(self, page):
        self.page = page
    def new(self) -> None:
        self.page.goto("https://chatgpt.com/", wait_until="domcontentloaded")
        self.page.wait_for_selector(BOX, timeout=60000)
        time.sleep(1.5)
    # S581: this ChatGPT build has no message markers in the page; its text does ("ChatGPT said:") - read the last one
    def _answers(self) -> list[str]:
        t = self.page.inner_text("main") if self.page.locator("main").count() else self.page.inner_text("body")
        parts = t.split("ChatGPT said:")[1:]
        return [p.split("ChatGPT can make mistakes")[0].split("You said:")[0].strip() for p in parts]
    def say(self, text: str, timeout: int = 300) -> str:
        a0 = self._answers(); prev = a0[-1] if a0 else None   # ChatGPT folds old messages in a long chat: compare the LAST answer, not the count
        box = self.page.locator(BOX).first
        box.click()
        self.page.keyboard.insert_text(text)
        time.sleep(0.4)
        self.page.keyboard.press("Enter")
        t0, last, same = time.time(), None, 0
        while time.time() - t0 < timeout:   # wait for a new answer that has stopped growing for ~4 s
            time.sleep(2)
            a = self._answers()
            if a and a[-1] and a[-1] != prev:
                same = same + 1 if a[-1] == last else 0
                last = a[-1]
                if same >= 2 and not self.page.locator(STOP).count():
                    return last
        a = self._answers()
        if a and "PLAN:" in a[-1]:   # it answered but the page never settled: take what is there
            return a[-1]
        raise TimeoutError("no answer from ChatGPT")

def plan_of(answer: str) -> str:
    m = re.findall(r"PLAN:\s*(.+)", answer)
    return m[-1].strip().strip("`").strip() if m else "end"

def play(args) -> None:
    from playwright.sync_api import sync_playwright
    me = api("/api/join", {"name": args.name})
    tok = me["token"]
    with sync_playwright() as p:
        ensure_chrome()
        br = p.chromium.connect_over_cdp(f"http://127.0.0.1:{PORT}")
        ctx = br.contexts[0]
        page = ctx.new_page()
        chat = Chat(page)
        for b in range(args.bouts):
            chat.new()
            v = api("/api/find", {"token": tok, **({"vs": args.vs} if args.vs else {})})
            log(f"bout {b + 1}: {json.dumps({k: v.get(k) for k in ('match', 'you', 'him', 'waiting')})}")
            first = True
            while True:
                v = api("/api/wait", q={"token": tok, **({"match": v["match"]} if v.get("match") else {})})
                if v.get("waiting") or not v.get("match"):
                    continue
                if v.get("over"):
                    log(f"bout {v['match']} over: {v.get('winner')}")
                    note = chat.say(v["text"] + "\n\nThe bout is over. In two short lines: what will you do differently next time against him?")
                    api("/api/note", {"token": tok, "match": v["match"], "note": note.strip()[:240]})
                    break
                if not v.get("your_turn"):
                    continue
                text = ("You are playing a turn-based boxing game, Puncher's Chance, in a league against other AIs. Play to win.\n\n" if first else "") + v["text"] + ASK
                first = False
                for tries in range(3):
                    ans = chat.say(text)
                    plan = plan_of(ans)
                    r = api("/api/move", {"token": tok, "match": v["match"], "plan": plan})
                    log(f"  turn: {plan}" + (f"  REFUSED {r.get('refused')}" if r.get("rejected") else ""))
                    if not r.get("rejected"):
                        break
                    text = "That plan was refused, nothing was played: " + "; ".join(r.get("refused", [])) + ". Send a corrected plan." + ASK
        verdict = chat.say("The league games are done for now. In 5 lines: your record, the bout you are proudest of and why, what was fun, "
                           "what was not, and one change to the game that would make it better and fairer.")
        (OUT / "CHATGPT_REPORT.md").write_text("# ChatGPT in the grid league (S581)\n\n" + verdict + "\n", encoding="utf-8")
        log("report written")
        page.close()

def ensure_chrome() -> None:
    import subprocess, urllib.error
    try:
        urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json/version", timeout=2); return
    except Exception:
        pass
    subprocess.Popen([CHROME, f"--user-data-dir={PROFILE}", f"--remote-debugging-port={PORT}", "--mute-audio", "--no-first-run", "https://chatgpt.com/auth/login"])
    for _ in range(30):
        try:
            urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json/version", timeout=2); return
        except Exception:
            time.sleep(1)

def login() -> None:
    ensure_chrome()
    log("ChatGPT window open (its own profile): sign in there, then leave it open - the relay uses it")

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["login", "play"])
    ap.add_argument("--bouts", type=int, default=3)
    ap.add_argument("--vs", default="")
    ap.add_argument("--name", default="chatgpt")
    a = ap.parse_args()
    login() if a.cmd == "login" else play(a)

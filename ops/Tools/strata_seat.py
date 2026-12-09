"""strata_seat.py - ONE answer from the LOCAL Strata model on this PC's GPU (S610).

Owner S610: "https://github.com/Niko1221/Strata can you install this", then "how can we use strata ?". Strata 0.2.29
(%LOCALAPPDATA%\\Programs\\Strata\\strata-desktop.exe; model Inkling-2-Mini GSQ-RCO IQ3_S in E:\\Strata\\models) serves an
OpenAI-compatible API at http://127.0.0.1:47831/v1 (its Settings port) while the desktop app has the model loaded. Free, no quota, nothing leaves
the PC - but a small model: content tables (names, bios, commentary lines, card text), first drafts and summaries, a
low-weight extra opinion. Never a gate, never a critic score on its own, never a picture judge.
It shares the RX 6800 XT with Godot: do not run it beside a windowed render (VRAM + heat); the watchdog still gates.

    python ops/Tools/strata_seat.py <prompt.txt | -> [--system <file>] [--max-tokens 800] [--temperature 0.7] [--json]
    python ops/Tools/strata_seat.py --health
Prints the answer; stderr: STRATA_SEAT <seconds>s model <id> prompt <n> gen <n>. Exit 4 = Strata not running / no model.
"""
import argparse
import os
import json
import pathlib
import sys
import time
import urllib.request

BASE = os.environ.get("STRATA_URL", "http://127.0.0.1:47831")   # the desktop app's port (Settings: "Using port 47831"); the Terminal route uses 8080


def get(path: str, timeout: float = 10):
    with urllib.request.urlopen(BASE + path, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def model_id() -> str:
    data = get("/v1/models").get("data") or []
    if not data:
        raise RuntimeError("no model loaded (open Strata and load one)")
    return data[0]["id"]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("prompt", nargs="?", default="")
    ap.add_argument("--system", default="")
    ap.add_argument("--max-tokens", type=int, default=800)
    ap.add_argument("--temperature", type=float, default=0.7)
    ap.add_argument("--json", action="store_true", help="ask for a JSON object (response_format json_object)")
    ap.add_argument("--health", action="store_true")
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        if a.health:
            print("STRATA ok model %s" % model_id())
            return 0
        text = sys.stdin.read() if a.prompt in ("", "-") else pathlib.Path(a.prompt).read_text(encoding="utf-8")
        system = pathlib.Path(a.system).read_text(encoding="utf-8") if a.system else \
            "You help make Puncher's Chance, a one-on-one MMA card-battler. Answer exactly in the form the message asks for."
        body = {"model": model_id(), "stream": False, "max_tokens": a.max_tokens, "temperature": a.temperature,
                "messages": [{"role": "system", "content": system}, {"role": "user", "content": text}]}
        if a.json:
            body["response_format"] = {"type": "json_object"}
        t = time.time()
        req = urllib.request.Request(BASE + "/v1/chat/completions", data=json.dumps(body).encode("utf-8"),
                                     headers={"content-type": "application/json"})
        with urllib.request.urlopen(req, timeout=600) as r:
            d = json.loads(r.read().decode("utf-8"))
    except Exception as e:  # Strata closed, model not loaded, timeout
        sys.stderr.write("STRATA_SEAT error %s\n" % e)
        return 4
    msg = (d.get("choices") or [{}])[0].get("message") or {}
    print((msg.get("content") or "").strip())
    u = d.get("usage") or {}
    sys.stderr.write("STRATA_SEAT %.1fs model %s prompt %s gen %s\n" % (time.time() - t, body["model"],
                     u.get("prompt_tokens", "?"), u.get("completion_tokens", "?")))
    return 0


if __name__ == "__main__":
    sys.exit(main())

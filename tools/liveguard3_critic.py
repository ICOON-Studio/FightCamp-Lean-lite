"""liveguard3_critic.py - LIVEGUARD3 (S602): a BLIND critic on the local model (Ollama, gemma4:12b, on this PC: nothing leaves
it). It sees only sheets labelled A / B (stick figures from liveguard3_sheet.py / frames from our own films), never which is
ours, and answers the brief. Each call is a fresh chat (a fresh critic); --seed makes two critics two independent draws.

    python tools/liveguard3_critic.py <brief.txt> <out.md> <seed> <sheet_A.jpg> <sheet_B.jpg> [...]
"""
import base64
import io
import json
import sys
import urllib.request

from PIL import Image


def img64(p, h=1400):
    im = Image.open(p).convert("RGB")
    if im.size[1] > h:
        im = im.resize((int(im.size[0] * h / im.size[1]), h))
    b = io.BytesIO(); im.save(b, "JPEG", quality=85)
    return base64.b64encode(b.getvalue()).decode()


def main():
    brief, out, seed, sheets = open(sys.argv[1], encoding="utf-8").read(), sys.argv[2], int(sys.argv[3]), sys.argv[4:]
    labels = "ABCD"[: len(sheets)]
    text = brief + "\n\nThe pictures are given in order: " + ", ".join("picture %d = %s" % (i + 1, l) for i, l in enumerate(labels)) + "."
    req = {"model": "gemma4:12b", "stream": False, "think": False,
           "options": {"num_ctx": 8192, "seed": seed, "temperature": 0.7},
           "messages": [{"role": "user", "content": text, "images": [img64(p) for p in sheets]}]}
    r = urllib.request.urlopen(urllib.request.Request("http://127.0.0.1:11434/api/chat", json.dumps(req).encode(),
                                                      {"Content-Type": "application/json"}), timeout=900)
    ans = json.loads(r.read())["message"]["content"]
    open(out, "w", encoding="utf-8").write("# blind critic (gemma4:12b, seed %d)\n\nSheets: %s\n\n%s\n" % (seed, ", ".join(labels), ans))
    print("LG3_CRITIC", out, len(ans), "chars")


if __name__ == "__main__":
    main()

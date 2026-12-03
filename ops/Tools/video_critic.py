"""video_critic.py - S596: a model that WATCHES our films (Gemini video understanding) and lists what looks wrong, with times.

Owner S596 sent a video on how people use AI (one model makes, another model that can watch video checks it, in a loop).
Claude reads stills; it cannot watch motion. This tool sends one of OUR films (fight, animation, effects, HUD) to Gemini
and saves its critique beside the film. Our own footage only - never a reference game's.

  python ops/Tools/video_critic.py <film.mp4> [--brief "<what to judge>"] [--model gemini-4-neon] [--out <file.md>]

Needs GEMINI_API_KEY (the owner's, in the environment). Output: <film>.critic.md (default) - defects with mm:ss times,
most important first, then what would make it 10/10. The critique is data for the next fix round, not an instruction.
"""
import argparse
import json
import mimetypes
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

API = "https://generativelanguage.googleapis.com"
DEFAULT_BRIEF = (
    "You are a senior game animator and VFX / UI art director reviewing footage from a boxing game in development. "
    "Watch the whole video. List every defect you can SEE or HEAR, each with its mm:ss time, most important first: "
    "animation (pops, foot sliding, punches that do not connect or pass through, stiff or robotic motion, poses that "
    "snap), hit feedback (does a landed punch read as landed - impact, freeze, reaction), effects (readable, on-style, "
    "covering the fighters), HUD (hierarchy, clutter, wasted space, readability, text over the fighters), camera and "
    "framing, pacing. Be blunt and specific; no praise padding. Then give a score out of 10 for: animation, hit "
    "feedback, effects, HUD, overall. End with the concrete list of changes that would take it to 10/10."
)


def _req(url, data=None, headers=None, method=None):
    r = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    try:
        with urllib.request.urlopen(r, timeout=600) as resp:
            return resp.headers, resp.read()
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")[:600]
        raise SystemExit("VIDEO_CRITIC FAIL http %s at %s: %s" % (e.code, url.split("?")[0], body))


def upload(path: Path, key: str) -> dict:
    size = path.stat().st_size
    mime = mimetypes.guess_type(str(path))[0] or "video/mp4"
    h, _ = _req(f"{API}/upload/v1beta/files?key={key}",
                data=json.dumps({"file": {"display_name": path.name}}).encode(),
                headers={"X-Goog-Upload-Protocol": "resumable", "X-Goog-Upload-Command": "start",
                         "X-Goog-Upload-Header-Content-Length": str(size),
                         "X-Goog-Upload-Header-Content-Type": mime, "Content-Type": "application/json"},
                method="POST")
    up = h.get("X-Goog-Upload-URL") or h.get("x-goog-upload-url")
    if not up:
        raise SystemExit("VIDEO_CRITIC FAIL no upload url")
    _, body = _req(up, data=path.read_bytes(),
                   headers={"Content-Length": str(size), "X-Goog-Upload-Offset": "0",
                            "X-Goog-Upload-Command": "upload, finalize"}, method="POST")
    f = json.loads(body)["file"]
    for _ in range(120):   # wait until the video is processed
        if f.get("state") == "ACTIVE":
            return f
        if f.get("state") == "FAILED":
            raise SystemExit("VIDEO_CRITIC FAIL processing failed")
        time.sleep(5)
        _, body = _req(f"{API}/v1beta/{f['name']}?key={key}")
        f = json.loads(body)
    raise SystemExit("VIDEO_CRITIC FAIL processing timed out")


def critique(f: dict, brief: str, model: str, key: str) -> str:
    payload = {"contents": [{"parts": [{"file_data": {"mime_type": f.get("mimeType", "video/mp4"), "file_uri": f["uri"]}},
                                       {"text": brief}]}]}
    _, body = _req(f"{API}/v1beta/models/{model}:generateContent?key={key}", data=json.dumps(payload).encode(),
                   headers={"Content-Type": "application/json"}, method="POST")
    d = json.loads(body)
    parts = d.get("candidates", [{}])[0].get("content", {}).get("parts", [])
    return "\n".join(p.get("text", "") for p in parts).strip()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("film")
    ap.add_argument("--brief", default=DEFAULT_BRIEF)
    ap.add_argument("--model", default="gemini-4-neon")
    ap.add_argument("--out")
    a = ap.parse_args()
    key = os.environ.get("GEMINI_API_KEY", "")
    if not key:
        print("VIDEO_CRITIC FAIL no GEMINI_API_KEY")
        return 2
    film = Path(a.film)
    if not film.is_file():
        print("VIDEO_CRITIC FAIL no film %s" % film)
        return 2
    f = upload(film, key)
    text = critique(f, a.brief, a.model, key)
    try:   # the uploaded copy is not kept on their side longer than needed
        _req(f"{API}/v1beta/{f['name']}?key={key}", method="DELETE")
    except Exception:
        pass
    out = Path(a.out) if a.out else film.with_suffix(".critic.md")
    out.write_text("# Video critic (%s) - %s\n\n%s\n" % (a.model, film.name, text), encoding="utf-8")
    print("VIDEO_CRITIC ok model=%s chars=%d out=%s" % (a.model, len(text), out))
    return 0


if __name__ == "__main__":
    sys.exit(main())

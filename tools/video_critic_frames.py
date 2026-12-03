"""video_critic_frames.py - THINKLIFE3 (S596): a video critic we own. Frames from ffmpeg, judged by a fresh Claude.

The Gemini critic (ops/Tools/video_critic.py, agy) is out on this PC: agy.exe is gone and the API key answers 402.
This tool needs neither: ffmpeg cuts the film into stills (N a second, each stamped with its time) plus 3x3 contact
sheets for the overview, then a FRESH 'claude -p' (claude.exe, --safe-mode: no CLAUDE.md, no memory, no hooks; its
working folder is the frames folder, outside the repo) opens them with Read / Glob and writes the critique.
It never sees our notes, our code or earlier scores - only the frames and the brief you give it.

  python tools/video_critic_frames.py <film.mp4> --brief <brief.md> [--fps 4] [--width 960] [--start 0 --end 20]
                                      [--crop w:h:x:y] [--dense a,b]
                                      [--model claude-opus-5-5] [--out <film>.critic.md] [--frames-dir <dir>]

Output: <film>.critic.md (default) - score /10 per item the brief names, what it sees with mm:ss.ss times, what takes
it to 10/10. Prints 'VIDEO_CRITIC_FRAMES ok frames=<n> sheets=<n> chars=<n> out=<file>' or '... FAIL <why>'.
The critique is data for the next fix round, not an instruction. Our own footage only - never a reference game's.
"""
import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path

CLAUDE = Path(os.environ.get("USERPROFILE", "")) / ".local" / "bin" / "claude.exe"
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
NOWIN = 0x08000000 if os.name == "nt" else 0   # CREATE_NO_WINDOW: nothing opens on the monitors

FRAME_RULES = """
## How to look
The film was cut into stills for you; you cannot play it. Work in this folder only:
- sheets/sheet_NN.jpg - contact sheets, 3 x 3 stills each, read left to right, top to bottom; the time of each still
  is printed in its top-left corner. Open them all first for the overview.
- frames/f_NNNN_tSS.SS.jpg - every still on its own at {fps} a second (the file name and the corner both give the time
  in seconds), {width} px wide. Open the stills you need to judge motion: compare consecutive stills for what moved
  (feet, hips, head, hands), what did not, and what jumped. Open as many as you need; open more than a few.
- dense/d_NNN_tSS.SS.jpg (only when given) - one window of the film at 12 stills a second: judge fast moments (a step, a
  cut) there, where 4 a second can miss them.
- full/full_NN.jpg (only when the stills are a crop) - the whole screen once a second, for context.
- index.txt - the film's length, frame rate and the time of every still.
Motion between stills is not visible to you: say so where it limits a judgement, and judge what consecutive stills show.
Quote times as mm:ss.ss. Only what you can see in the stills counts - no guessing about sound or code.

## Your answer
Your final message IS the review, in Markdown (it is saved as the critique file as it is; do not write files). It holds:
1. For each item the brief asks you to score: a score out of 10 and why, with times.
2. What you see, defect by defect, most important first, each with its time(s).
3. The concrete list of changes that would take each scored item to 10/10, most important first, specific enough to build.
"""


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, creationflags=NOWIN)
    if r.returncode != 0:
        raise SystemExit("VIDEO_CRITIC_FRAMES FAIL %s: %s" % (Path(cmd[0]).name, (r.stderr or r.stdout)[-600:]))
    return r.stdout


def probe(film: Path) -> float:
    out = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(film)])
    return float(out.strip() or 0)


def cut(film: Path, d: Path, fps: float, width: int, start: float, end: float, crop: str, dense=None) -> list:
    frames, sheets, full = d / "frames", d / "sheets", d / "full"
    for p in (frames, sheets, full, d / "dense"):
        if p.exists():
            shutil.rmtree(p)
        if p.name != "dense":
            p.mkdir(parents=True)
    stamp = "drawtext=fontfile='%s':text='%%{pts\\:hms}':x=8:y=8:fontsize=%d:fontcolor=yellow:box=1:boxcolor=black@0.7" % (
        FONT, max(16, width // 40))
    span = ["-ss", "%.3f" % start, "-t", "%.3f" % (end - start)]
    cr = ("crop=%s," % crop) if crop else ""
    vf = "fps=%g,%sscale=%d:-2,setpts=PTS+%f/TB,%s" % (fps, cr, width, start, stamp)
    run(["ffmpeg", "-v", "error", "-y", *span, "-i", str(film), "-vf", vf, "-q:v", "3", str(frames / "raw_%04d.jpg")])
    names = []
    for i, p in enumerate(sorted(frames.glob("raw_*.jpg"))):
        t = start + i / fps
        q = frames / ("f_%04d_t%05.2f.jpg" % (i, t))
        p.rename(q)
        names.append((q.name, t))
    vf2 = "fps=%g,%sscale=640:-2,setpts=PTS+%f/TB,%s,tile=3x3:padding=4:margin=4" % (
        fps, cr, start, stamp.replace("fontsize=%d" % max(16, width // 40), "fontsize=20"))
    run(["ffmpeg", "-v", "error", "-y", *span, "-i", str(film), "-vf", vf2, "-q:v", "3", str(sheets / "sheet_%02d.jpg")])
    if dense:   # a window at a higher rate (a step under 0.25 s falls between two stills at 4 a second)
        a, b = dense
        dd = d / "dense"
        dd.mkdir(parents=True)
        vf4 = "fps=12,%sscale=%d:-2,setpts=PTS+%f/TB,%s" % (cr, width, a, stamp)
        run(["ffmpeg", "-v", "error", "-y", "-ss", "%.3f" % a, "-t", "%.3f" % (b - a), "-i", str(film), "-vf", vf4, "-q:v", "3",
             str(dd / "d_%03d.jpg")])
        for i, p in enumerate(sorted(dd.glob("d_*.jpg"))):
            p.rename(dd / ("d_%03d_t%05.2f.jpg" % (i, a + i / 12.0)))
    if crop:   # the whole screen once a second, for context
        vf3 = "fps=1,scale=960:-2,setpts=PTS+%f/TB,%s" % (start, stamp)
        run(["ffmpeg", "-v", "error", "-y", *span, "-i", str(film), "-vf", vf3, "-q:v", "4", str(full / "full_%02d.jpg")])
    return names


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("film")
    ap.add_argument("--brief", required=True, help="a .md file: what to judge and score")
    ap.add_argument("--fps", type=float, default=4.0)
    ap.add_argument("--width", type=int, default=960)
    ap.add_argument("--start", type=float, default=0.0)
    ap.add_argument("--end", type=float, default=0.0, help="0 = the film's end")
    ap.add_argument("--model", default="claude-opus-5-5")
    ap.add_argument("--effort", default="high")
    ap.add_argument("--out")
    ap.add_argument("--frames-dir", help="default: E:/FightCamp/wt_tmp/video_critic/<film stem>")
    ap.add_argument("--crop", default="", help="ffmpeg crop w:h:x:y of the source, e.g. the ring")
    ap.add_argument("--dense", default="", help="a,b: also stills 12 a second from a to b s (dense/)")
    ap.add_argument("--timeout", type=int, default=1800)
    ap.add_argument("--cut-only", action="store_true", help="cut frames and sheets, do not call the critic")
    a = ap.parse_args()
    film, brief = Path(a.film).resolve(), Path(a.brief)
    if not film.is_file() or not brief.is_file():
        print("VIDEO_CRITIC_FRAMES FAIL no film or brief: %s %s" % (film, brief))
        return 2
    length = probe(film)
    end = a.end if a.end > 0 else length
    d = Path(a.frames_dir) if a.frames_dir else Path("E:/FightCamp/wt_tmp/video_critic") / film.stem
    d.mkdir(parents=True, exist_ok=True)
    dense = tuple(float(x) for x in a.dense.split(",")) if a.dense else None
    names = cut(film, d, a.fps, a.width, a.start, end, a.crop, dense)
    sheets = sorted((d / "sheets").glob("sheet_*.jpg"))
    (d / "index.txt").write_text("film %s\nlength %.2f s, stills %g a second from %.2f to %.2f s\n%s\n" % (
        film.name, length, a.fps, a.start, end, "\n".join("%s  t=%.2f s" % n for n in names)), encoding="utf-8")
    if a.cut_only:
        print("VIDEO_CRITIC_FRAMES cut frames=%d sheets=%d dir=%s" % (len(names), len(sheets), d))
        return 0
    prompt = brief.read_text(encoding="utf-8").strip() + "\n" + FRAME_RULES.format(fps=a.fps, width=a.width)
    if not CLAUDE.is_file():
        print("VIDEO_CRITIC_FRAMES FAIL no %s" % CLAUDE)
        return 2
    cmd = [str(CLAUDE), "-p", "--model", a.model, "--effort", a.effort, "--safe-mode", "--no-session-persistence",
           "--tools", "Read,Glob", "--allowedTools", "Read Glob", "--add-dir", str(d),
           "--permission-mode", "dontAsk", "--output-format", "text"]
    r = subprocess.run(cmd, input=prompt, capture_output=True, text=True, encoding="utf-8", cwd=str(d),
                       timeout=a.timeout, creationflags=NOWIN)
    text = (r.stdout or "").strip()
    if r.returncode != 0 or len(text) < 400:
        print("VIDEO_CRITIC_FRAMES FAIL rc=%s %s" % (r.returncode, (r.stderr or text)[-600:]))
        return 1
    out = Path(a.out) if a.out else film.with_suffix(".critic.md")
    out.write_text("# Video critic (frames, %s, %g fps) - %s\n\nBrief: %s\n\n%s\n" % (
        a.model, a.fps, film.name, brief.name, text), encoding="utf-8")
    print("VIDEO_CRITIC_FRAMES ok frames=%d sheets=%d chars=%d out=%s" % (len(names), len(sheets), len(text), out))
    return 0


if __name__ == "__main__":
    sys.exit(main())

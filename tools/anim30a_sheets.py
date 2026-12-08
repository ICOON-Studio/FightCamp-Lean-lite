"""ANIM30A (S608): contact strips, sheets and mp4s from tools/anim30a_film.gd's frames.
    python tools/anim30a_sheets.py strips <films_dir> <out_dir> [n=8]     one strip per film (n frames, labelled)
    python tools/anim30a_sheets.py sheets <films_dir> <docs_dir> <json>   sheet_side.jpg + sheet_game.jpg (json: [[piece, film, frame], ...])
    python tools/anim30a_sheets.py mp4 <films_dir> <out_dir> <name,...>   30 fps H.264 films
"""
import json
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


def _font(size):
    for f in ("C:/Windows/Fonts/arialbd.ttf", "C:/Windows/Fonts/arial.ttf"):
        if Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def _label(im, text, size=22):
    d = ImageDraw.Draw(im)
    f = _font(size)
    w = d.textlength(text, font=f)
    d.rectangle([0, 0, w + 12, size + 10], fill=(0, 0, 0))
    d.text((6, 4), text, fill=(255, 255, 255), font=f)
    return im


def strips(films, out, n=8):
    out.mkdir(parents=True, exist_ok=True)
    for d in sorted(p for p in films.iterdir() if p.is_dir()):
        frames = sorted(d.glob("f*.jpg"))
        if not frames:
            continue
        pick = [frames[round(i * (len(frames) - 1) / (n - 1))] for i in range(n)]
        cols = 4
        rows = (n + cols - 1) // cols
        tw, th = 480, 270
        sheet = Image.new("RGB", (tw * cols, th * rows), (20, 20, 20))
        for i, p in enumerate(pick):
            im = Image.open(p).resize((tw, th))
            _label(im, f"{d.name} {int(p.stem[1:]) / 30:.2f}s", 18)
            sheet.paste(im, ((i % cols) * tw, (i // cols) * th))
        sheet.save(out / f"{d.name}.jpg", quality=85)
        print("STRIP", d.name, len(frames))


def sheets(films, docs, spec):
    rows = json.loads(Path(spec).read_text())
    docs.mkdir(parents=True, exist_ok=True)
    tw, th = 480, 270
    cols = 4
    for kind in ("side", "game"):
        n = len(rows)
        sheet = Image.new("RGB", (tw * cols, th * ((n + cols - 1) // cols)), (20, 20, 20))
        for i, (piece, film, frame) in enumerate(rows):
            p = films / film / f"f{int(frame):05d}.jpg" if kind == "side" else films / f"{film}_game.jpg"
            im = Image.open(p).resize((tw, th))
            _label(im, f"{i + 1}. {piece}", 20)
            sheet.paste(im, ((i % cols) * tw, (i // cols) * th))
        sheet.save(docs / f"sheet_{kind}.jpg", quality=82)
        print("SHEET", kind, n)


def mp4(films, out, names):
    out.mkdir(parents=True, exist_ok=True)
    for name in names:
        dst = out / f"{name}.mp4"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", str(films / name / "f%05d.jpg"),
                        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "28", "-preset", "slow", str(dst)], check=True)
        print("MP4", dst, dst.stat().st_size)


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "strips":
        strips(Path(sys.argv[2]), Path(sys.argv[3]), int(sys.argv[4]) if len(sys.argv) > 4 else 8)
    elif cmd == "sheets":
        sheets(Path(sys.argv[2]), Path(sys.argv[3]), sys.argv[4])
    elif cmd == "mp4":
        mp4(Path(sys.argv[2]), Path(sys.argv[3]), sys.argv[4].split(","))

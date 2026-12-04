"""strike_lines.py - DECKS5 (S597): the ONE strike-line language of the deck pictures (critic DECKS4C: "three short hard white lines
with a black outline, at the contact height, on the far side of the body"). No rays all round, no burst, no glow.

    python tools/strike_lines.py <in> <out> --mark X,Y,DEG[,LEN] [--mark ...] [--off 10] [--gap 0.42] [--fan 14] [--w 0]

X,Y  the contact point (pixels, or 0..1 parts of the picture); DEG the strike's direction of travel (0 = right, 90 = down):
the three lines start OFF px past the contact along it (the far side of the hit body) and run LEN px on (default: 5% of the
picture's short side). The middle line is the longest; the outer two fan out by FAN degrees and sit GAP*LEN to the sides.
W = line width (default from LEN). Drawn 4x super-sampled: a black outline, then hard white.
"""
from __future__ import annotations

import argparse
import math

import numpy as np
from PIL import Image, ImageDraw


def _tapered(d: ImageDraw.ImageDraw, p0, p1, w0: float, w1: float, fill) -> None:
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    L = math.hypot(dx, dy) or 1.0
    nx, ny = -dy / L, dx / L
    pts = [(p0[0] + nx * w0, p0[1] + ny * w0), (p1[0] + nx * w1, p1[1] + ny * w1),
           (p1[0] - nx * w1, p1[1] - ny * w1), (p0[0] - nx * w0, p0[1] - ny * w0)]
    d.polygon(pts, fill=fill)
    d.ellipse((p1[0] - w1, p1[1] - w1, p1[0] + w1, p1[1] + w1), fill=fill)
    d.ellipse((p0[0] - w0, p0[1] - w0, p0[0] + w0, p0[1] + w0), fill=fill)


def draw(im: Image.Image, marks: list, off: float = 10.0, gap: float = 0.42, fan: float = 14.0, width: float = 0.0) -> Image.Image:
    S = 4
    W, H = im.size
    base = im.convert("RGBA")
    layer = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    short = min(W, H)
    for m in marks:
        x, y, deg = m[0], m[1], m[2]
        ln = m[3] if len(m) > 3 else short * 0.05
        if 0 <= x <= 1 and 0 <= y <= 1:
            x, y = x * W, y * H
        a = math.radians(deg)
        ux, uy = math.cos(a), math.sin(a)
        nx, ny = -uy, ux
        w = width or max(1.6, ln * 0.085)
        segs = []
        for k, t in enumerate((-1, 0, 1)):
            aa = a + math.radians(fan) * t
            L = ln * (1.0 if t == 0 else 0.72)
            o = off + (0 if t == 0 else ln * 0.12)
            bx, by = x + ux * o + nx * t * gap * ln, y + uy * o + ny * t * gap * ln
            segs.append(((bx * S, by * S), ((bx + math.cos(aa) * L) * S, (by + math.sin(aa) * L) * S)))
        for p0, p1 in segs:   # the black outline under all three, then the white
            _tapered(d, p0, p1, (w * 1.0 + 1.6) * S, (w * 0.45 + 1.4) * S, (8, 8, 10, 255))
        for p0, p1 in segs:
            _tapered(d, p0, p1, w * S, w * 0.4 * S, (250, 250, 247, 255))
    layer = layer.resize((W, H), Image.LANCZOS)
    return Image.alpha_composite(base, layer).convert("RGB")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("out")
    ap.add_argument("--mark", action="append", required=True, help="X,Y,DEG[,LEN]")
    ap.add_argument("--off", type=float, default=10.0)
    ap.add_argument("--gap", type=float, default=0.42)
    ap.add_argument("--fan", type=float, default=14.0)
    ap.add_argument("--w", type=float, default=0.0)
    a = ap.parse_args()
    marks = [[float(v) for v in s.split(",")] for s in a.mark]
    out = draw(Image.open(a.src), marks, a.off, a.gap, a.fan, a.w)
    if a.out.lower().endswith(".webp"):
        out.save(a.out, quality=90)
    else:
        out.save(a.out)
    print("STRIKE_LINES", a.out, len(marks))


if __name__ == "__main__":
    main()

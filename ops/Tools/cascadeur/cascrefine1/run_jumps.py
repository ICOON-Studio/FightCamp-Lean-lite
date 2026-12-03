"""CASCREFINE1: the biggest jump between two consecutive pictures INSIDE a run, per man, on the one-man layers the screen
draws (the same silhouette distance as tools/exchflow_trace.py: robust Hausdorff, px of the 1920x1080 screen, men 700 px).
  python ops/Tools/cascadeur/cascrefine1/run_jumps.py <layers_dir> <run> [<run> ...]   (a run may end with * = prefix)
Prints RUNJUMP <run> <man> max=<px> at=<i>-><i+1> steps=<px,...> and RUNJUMPS max=<px>."""
import sys, re
from pathlib import Path
import numpy as np
from PIL import Image
sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools"))
from exchflow_trace import jump, SC, MEN  # noqa: E402


def sil(p):
    im = Image.open(p).convert("RGBA")
    w = im.width * MEN / im.height
    im = im.resize((max(1, int(w * SC)), int(MEN * SC)), Image.NEAREST)
    a = np.asarray(im)[..., 3] > 128
    c = np.zeros((a.shape[0], int(1200 * SC)), bool)   # a fixed canvas: each layer is drawn at the same spot
    c[:, :a.shape[1]] = a[:, :c.shape[1]]
    return c


def frames(d, run, man):
    fs = []
    for p in Path(d).glob("%s_%s_*.webp" % (run, man)):
        m = re.fullmatch(re.escape(run) + "_" + man + r"_(\d+)", p.stem)
        if m:
            fs.append((int(m.group(1)), p))
    return [p for _, p in sorted(fs)]


def main(d, runs):
    allruns = set()
    for p in Path(d).glob("*_*_0.webp"):
        m = re.fullmatch(r"(.+)_(red|blue)_0", p.stem)
        if m:
            allruns.add(m.group(1))
    todo = []
    for r in runs:
        todo += sorted(x for x in allruns if x.startswith(r[:-1])) if r.endswith("*") else [r]
    worst = 0.0
    for r in todo:
        for man in ("red", "blue"):
            fs = frames(d, r, man)
            if len(fs) < 2:
                continue
            S = [sil(p) for p in fs]
            J = [jump(S[i], S[i + 1]) for i in range(len(S) - 1)]
            k = int(np.argmax(J))
            worst = max(worst, J[k])
            print("RUNJUMP %s %s max=%.0f at=%d->%d steps=%s" % (r, man, J[k], k, k + 1, ",".join("%.0f" % j for j in J)))
    print("RUNJUMPS runs=%d max=%.0f" % (len(todo), worst))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:])

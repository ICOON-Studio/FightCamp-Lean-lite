"""layerdata_io.py - NIGHTRED598 (S600): Fight4LayerData.gd (933 lines) and Fight4LayerDataW.gd (540) broke the 500-line
rule (tests/file_limits_test.gd), so each table is now TWO files: <name>.gd keeps DIR and RUNS and re-exports POS and FRONT
from <name>Pos.gd, which holds them (the game reads LD.POS / LD.FRONT as before). The tools that patch the tables as text
read and write the pair as ONE text through read() / write() - the same text the single file held - so their regexes over
RUNS, POS and FRONT work unchanged. read(p) of an unsplit file is the file itself; write() always writes the pair.
"""
from pathlib import Path

POS_AT = "const POS := {"


def pos_path(p) -> Path:
    p = Path(p)
    return p.with_name(p.stem + "Pos.gd")


def _reexport(p) -> str:
    r = "res://scripts/ui/fight4/" + pos_path(p).name
    return 'const _POS_FILE := preload("%s")   # POS and FRONT live there (tools/layerdata_io.py)\nconst POS: Dictionary = _POS_FILE.POS\nconst FRONT: Dictionary = _POS_FILE.FRONT\n' % r


def _head(p) -> str:
    return ("extends RefCounted\n## POS and FRONT of %s, split off for the 500-line rule (NIGHTRED598; tools/layerdata_io.py reads and\n"
            "## writes the pair as one text). GENERATED - do not edit by hand.\n\n" % Path(p).name)


def read(p) -> str:
    p = Path(p)
    main = p.read_text(encoding="utf-8")
    q = pos_path(p)
    if not q.exists():
        return main
    rx, hd = _reexport(p), _head(p)
    side = q.read_text(encoding="utf-8")
    if not main.endswith(rx) or not side.startswith(hd):
        raise SystemExit("layerdata_io: %s / %s are not the split pair this tool writes" % (p.name, q.name))
    return main[: -len(rx)] + side[len(hd):]


def write(p, text: str, newline: str = "\n") -> None:
    p = Path(p)
    i = text.find("\n" + POS_AT)
    if i < 0:
        raise SystemExit("layerdata_io: no POS table in the text for %s" % p.name)
    i += 1
    p.write_text(text[:i] + _reexport(p), encoding="utf-8", newline=newline)
    pos_path(p).write_text(_head(p) + text[i:], encoding="utf-8", newline=newline)

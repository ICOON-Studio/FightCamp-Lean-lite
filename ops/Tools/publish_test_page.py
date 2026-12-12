"""publish_test_page.py - put the approved Puncher's Chance test page on the online test site (S607).

Owner S607: "i want everything approved automaticaly available to the online test". Claude runs this after every merge or commit of
page work it has checked (the wrap-up and every collect of a page worker), so the online copy always carries what is approved on
main - nothing a worker has not had checked, because it copies from main's committed files only (git show), never the working tree.

    python ops/Tools/publish_test_page.py            # copy, verify, commit, push (= a Render deploy), update the board
    python ops/Tools/publish_test_page.py --dry-run  # say what would change, change nothing

What goes up: proto/mmaduel/web + proto/mmaduel/engine + proto/mmaduel/fight2 (S618, the new fight) (pages, modules, styles, rules data, pictures, fonts, sounds; not the check_*
tools, .py, .sh), into <site>/mmaduel/ (mirrored: a file removed on main is removed there), plus the shared art the page loads
from the site root, listed in proto/mmaduel/web/online_assets.json ({"shared": ["img/layers", "snd", ...]}, paths under
proto/twohands; copied, never deleted). The site checkout: E:/FightCamp/tmp/pct_s607 (the private test repo
ICOON-Studio/punchers-chance-test, pushed to main; the gate asks every visitor for a personal code before any file).
"""
import json
import posixpath
import re
import subprocess
import sys
from pathlib import Path

LEAN = Path(__file__).resolve().parents[2]
SITE = Path("E:/FightCamp/tmp/pct_s607")
EXT = {".html", ".mjs", ".js", ".css", ".json", ".webp", ".png", ".ttf", ".txt", ".ogg"}
PUBLIC = LEAN / "ops" / "AgentComms" / "public_site.json"


def git(*a, cwd=LEAN, check=True, raw=False):
    r = subprocess.run(["git", *a], cwd=cwd, capture_output=True, check=False)
    if check and r.returncode:
        raise SystemExit(f"git {' '.join(a)} failed: {r.stderr.decode('utf8', 'replace').strip()}")
    return r.stdout if raw else r.stdout.decode("utf8", "replace")


def committed(paths: list[str]) -> dict[str, bytes]:
    """main's committed bytes of many files in one git call (S617: one `git show` a file took over 10 minutes for 10,000 pictures)."""
    r = subprocess.run(["git", "cat-file", "--batch"], cwd=LEAN, input="".join(f"HEAD:{p}\n" for p in paths).encode("utf8"), capture_output=True, check=True).stdout
    out, at = {}, 0
    for p in paths:
        end = r.index(b"\n", at)
        head = r[at:end].split()
        if head[-1] == b"missing":
            raise SystemExit(f"{p} is not on main")
        size = int(head[-1])
        out[p] = r[end + 1:end + 1 + size]
        at = end + size + 2
    return out


def wanted(path: str) -> bool:
    name = path.rsplit("/", 1)[-1]
    return Path(path).suffix.lower() in EXT and not name.startswith("check_") and not name.endswith("_mask.png")   # masks: never loaded by the page (MMAART1)


def main() -> None:
    dry = "--dry-run" in sys.argv
    files = [p for p in git("ls-files", "proto/mmaduel/web", "proto/mmaduel/engine", "proto/mmaduel/fight2").splitlines() if wanted(p)]
    out: dict[str, bytes] = {}
    for p, b in committed(files).items():   # main's committed bytes, never the working tree
        out[p[len("proto/"):]] = b
    cfg = LEAN / "proto" / "mmaduel" / "web" / "online_assets.json"
    shared = json.loads(git("show", "HEAD:proto/mmaduel/web/online_assets.json")).get("shared", []) if cfg.exists() and "online_assets.json" in git("ls-files", "proto/mmaduel/web/online_assets.json") else []
    for s in shared:
        for p, b in committed([p for p in git("ls-files", f"proto/twohands/{s}").splitlines() if wanted(p)]).items():
            out[p[len("proto/twohands/"):]] = b
    # verify: every relative module import and every fetched data file of the page is in the copy
    missing = []
    for k, b in out.items():
        if k.startswith(("mmaduel/web/", "mmaduel/fight2/")) and k.endswith(".mjs"):
            for ref in re.findall(r"from '(\.{1,2}/[^']+\.mjs)'", b.decode("utf8", "replace")):
                tgt = posixpath.normpath(posixpath.join(posixpath.dirname(k), ref))
                if tgt not in out:
                    missing.append(f"{k} imports {ref}")
    for need in ["mmaduel/web/mmaduel.html", "mmaduel/engine/rulings.json", "mmaduel/engine/rules_v14.json", "mmaduel/engine/rules_v15.json", "mmaduel/fight2/web/index.html", "mmaduel/fight2/engine/fight.mjs"]:
        if need not in out:
            missing.append(f"{need} not on main")
    if missing:
        raise SystemExit("NOT PUBLISHED - the copy would be broken:\n  " + "\n  ".join(missing))
    ver = (re.search(r"\['(0\.[0-9.]+)'", out.get("mmaduel/web/version.mjs", b"").decode("utf8")) or [None, "?"])[1]
    # the site checkout: on the test repo's main, then mirror mmaduel/ and add the shared files
    git("fetch", "-q", "origin", cwd=SITE)
    if not dry:
        git("checkout", "-q", "s607-mmaduel", cwd=SITE)
        git("merge", "-q", "--ff-only", "origin/main", cwd=SITE)
    changed, removed = [], []
    for k, b in out.items():
        f = SITE / k
        if not f.exists() or f.read_bytes() != b:
            changed.append(k)
            if not dry:
                f.parent.mkdir(parents=True, exist_ok=True)
                f.write_bytes(b)
    for f in (SITE / "mmaduel").rglob("*"):
        rel = f.relative_to(SITE).as_posix()
        if f.is_file() and rel not in out:
            removed.append(rel)
            if not dry:
                f.unlink()
    print(f"PUBLISH v{ver}: {len(out)} files, {len(changed)} new or changed, {len(removed)} removed" + (" (dry run)" if dry else ""))
    for k in (changed + removed)[:25]:
        print("  ", k)
    if dry or not (changed or removed):
        if not (changed or removed):
            print("NOTHING TO PUBLISH: the online copy already matches main")
        return
    paths = sorted({k.split("/")[0] for k in changed + removed})
    git("add", "-A", "--", *paths, cwd=SITE)   # inside the site checkout only: the build copy's own folders
    head = git("log", "-1", "--format=%an%n%ae", "origin/main", cwd=SITE).splitlines()
    git("-c", f"user.name={head[0]}", "-c", f"user.email={head[1]}", "commit", "-q", "-m", f"Puncher's Chance test page v{ver} (published from FightCamp-Lean main {git('rev-parse', '--short', 'HEAD').strip()})", cwd=SITE)
    git("push", "-q", "origin", "HEAD:main", cwd=SITE)
    import time
    PUBLIC.write_text(json.dumps({"url": "https://punchers-chance-test.onrender.com/mmaduel/web/mmaduel.html", "version": ver,
                                  "built": time.strftime("%a %d %b %H:%M"), "note": "published by ops/Tools/publish_test_page.py from main"}, indent=1) + "\n", encoding="utf-8")
    print(f"PUBLISHED v{ver} -> the test repo's main (Render deploys it in about a minute); board updated: {PUBLIC.name}")


if __name__ == "__main__":
    main()

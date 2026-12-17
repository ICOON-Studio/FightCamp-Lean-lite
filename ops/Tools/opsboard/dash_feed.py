"""The board's front page data (S628, owner: "make it like professional dashboard with live updates who is working on
what and what is next"). Everything comes from GitHub, repo ICOON-Studio/PunchersChance, read with the `gh` the board
already uses:
  - docs/status.json on main: who works on what, what is next, what waits on the owner, what just finished. Every
    session that starts or finishes work updates it (rule in PunchersChance CLAUDE.md).
  - the latest commits on main, the open branches and the pull requests: what actually moved, read live.
  - VERSION on main, and the .exe on this PC (E:/PunchersChance/Builds) for its build time.
Cached 60 s; the five reads run side by side. A branch's compare is read again only when its head moves (S-board 17 Dec:
87 branches compared every 30 s spent ~10,000 calls an hour and hit GitHub's 5,000 an hour limit). When GitHub refuses,
the last good read is served and the error shown. `rate` is GitHub's own count (rate_limit costs no call).
"""
from __future__ import annotations

import json
import os
import re
import subprocess
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any

REPO = "ICOON-Studio/PunchersChance"
TTL_S = 60.0
_CMP_CACHE: dict[str, tuple[str, dict[str, Any]]] = {}  # branch -> (head sha, compare row)
_NO_WINDOW = getattr(subprocess, "CREATE_NO_WINDOW", 0)
_CACHE: dict[str, Any] = {"t": 0.0, "data": None}
_LOCK = threading.Lock()


def _gh(path: str, raw: bool = False) -> Any:
    args = ["gh", "api", path]
    if raw:
        args[2:2] = ["-H", "Accept: application/vnd.github.raw"]
    try:
        out = subprocess.run(args, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=20,
                             creationflags=_NO_WINDOW)
    except Exception as exc:  # gh missing, timeout
        return {"_error": str(exc)}
    if out.returncode != 0:
        return {"_error": (out.stderr or out.stdout).strip()[:200]}
    if raw:
        return out.stdout
    try:
        return json.loads(out.stdout)
    except ValueError:
        return {"_error": "not json"}


def _game_root(board_root: Path) -> Path | None:
    cands = [os.environ.get("PUNCHERS_ROOT", "")]
    cands += [str(p / "PunchersChance") for p in board_root.parents]
    for c in cands:
        if c and (Path(c) / "project.godot").is_file():
            return Path(c)
    return None


def _exe(board_root: Path) -> dict[str, Any]:
    root = _game_root(board_root)
    exe = root / "Builds" / "PunchersChance.exe" if root else None
    if not exe or not exe.is_file():
        return {"found": False}
    pck = exe.with_suffix(".pck")
    t = max(exe.stat().st_mtime, pck.stat().st_mtime if pck.is_file() else 0)
    ver = ""
    vt = exe.parent / "VERSION.txt"   # tools/export.sh writes it; the .exe's own number, ahead of main's VERSION when unpushed
    if vt.is_file():
        m = re.search(r"([0-9]+\.[0-9]+\.[0-9]+)", vt.read_text(encoding="utf-8", errors="replace"))
        ver = m.group(1) if m else ""
    return {"found": True, "built": time.strftime("%Y-%m-%dT%H:%M:%S", time.localtime(t)), "path": str(exe), "version": ver}


def _first_line(msg: str) -> str:
    return (msg or "").split("\n", 1)[0].strip()


def _build(board_root: Path) -> dict[str, Any]:
    with ThreadPoolExecutor(max_workers=5) as pool:
        f_commits = pool.submit(_gh, f"repos/{REPO}/commits?sha=main&per_page=30")
        f_branches = pool.submit(_gh, f"repos/{REPO}/branches?per_page=100")
        f_pulls = pool.submit(_gh, f"repos/{REPO}/pulls?state=all&per_page=30")
        f_status = pool.submit(_gh, f"repos/{REPO}/contents/docs/status.json?ref=main", True)
        f_version = pool.submit(_gh, f"repos/{REPO}/contents/VERSION?ref=main", True)
        commits, branches, pulls = f_commits.result(), f_branches.result(), f_pulls.result()
        status_raw, version = f_status.result(), f_version.result()

    errors = [x["_error"] for x in (commits, branches, pulls) if isinstance(x, dict) and "_error" in x]
    status: dict[str, Any] = {}
    if isinstance(status_raw, str):
        try:
            status = json.loads(status_raw)
        except ValueError:
            errors.append("docs/status.json is not valid JSON")
    pr_rows = []
    pr_by_num: dict[int, dict[str, Any]] = {}
    for p in pulls if isinstance(pulls, list) else []:
        row = {"number": p.get("number"), "title": p.get("title", ""), "branch": (p.get("head") or {}).get("ref", ""),
               "state": "merged" if p.get("merged_at") else p.get("state", ""), "url": p.get("html_url", ""),
               "when": p.get("merged_at") or p.get("closed_at") or p.get("updated_at") or p.get("created_at")}
        pr_rows.append(row)
        pr_by_num[int(row["number"] or 0)] = row

    changes = []
    for c in commits if isinstance(commits, list) else []:
        msg = _first_line((c.get("commit") or {}).get("message", ""))
        if msg.startswith("Merge remote-tracking branch") or msg.startswith("Merge branch"):
            continue
        kind = "change"
        m = re.match(r"Merge pull request #(\d+)", msg)
        if m:
            pr = pr_by_num.get(int(m.group(1)))
            msg = pr["title"] if pr else msg
            kind = "merged"
        who = ((c.get("commit") or {}).get("author") or {}).get("name", "")
        changes.append({"what": msg, "when": ((c.get("commit") or {}).get("committer") or {}).get("date", ""),
                        "who": who, "kind": kind, "sha": (c.get("sha") or "")[:7]})

    branch_rows = []
    heads = {b.get("name", ""): ((b.get("commit") or {}).get("sha") or "") for b in branches if isinstance(b, dict)} \
        if isinstance(branches, list) else {}
    others = [n for n in heads if n and n != "main"]
    if others:
        jq = '{ahead: .ahead_by, date: (.commits[-1].commit.committer.date // ""), msg: ((.commits[-1].commit.message // "") | split("\\n")[0])}'
        def cmp(name: str) -> dict[str, Any]:
            open_pr = next((p for p in pr_rows if p["branch"] == name and p["state"] == "open"), None)
            hit = _CMP_CACHE.get(name)
            if hit and hit[0] == heads.get(name):
                return dict(hit[1], pr=open_pr)
            try:
                out = subprocess.run(["gh", "api", f"repos/{REPO}/compare/main...{name}", "--jq", jq], capture_output=True,
                                     text=True, encoding="utf-8", errors="replace", timeout=20, creationflags=_NO_WINDOW)
                d = json.loads(out.stdout) if out.returncode == 0 else {}
            except Exception:
                d = {}
            row = {"name": name, "ahead": d.get("ahead", 0), "last_push": d.get("date", ""), "last_msg": d.get("msg", ""),
                   "pr": open_pr}
            if d and heads.get(name):
                _CMP_CACHE[name] = (heads[name], row)
            return row
        with ThreadPoolExecutor(max_workers=6) as pool:
            branch_rows = list(pool.map(cmp, others))

    return {"ok": not errors, "errors": errors, "read_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "repo": REPO,
            "version": version.strip() if isinstance(version, str) else "", "exe": _exe(board_root),
            "status": status, "changes": changes[:20], "branches": branch_rows,
            "pulls": [p for p in pr_rows if p["state"] == "open"]}


def feed(board_root: Path) -> dict[str, Any]:
    with _LOCK:
        if _CACHE["data"] is not None and time.time() - _CACHE["t"] < TTL_S:
            return _CACHE["data"]
        data = _build(board_root)
        rate = _gh("rate_limit")
        core = (rate.get("resources") or {}).get("core") if isinstance(rate, dict) else None
        old = _CACHE["data"]
        if data["errors"] and old is not None and not old["errors"]:
            # GitHub refused (e.g. rate limit): keep the last good board, say how old it is and why.
            data = dict(old, errors=data["errors"], stale_since=old["read_at"])
        data["rate"] = {"limit": core["limit"], "remaining": core["remaining"], "used": core["used"],
                        "reset": core["reset"]} if core else None
        _CACHE.update(t=time.time(), data=data)
        return data


if __name__ == "__main__":
    print(json.dumps(feed(Path(__file__).resolve().parents[2]), indent=2)[:4000])

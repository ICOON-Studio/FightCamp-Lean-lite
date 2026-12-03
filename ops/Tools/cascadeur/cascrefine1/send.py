"""CASCREFINE1: send a Python file (or -c code) to the live Cascadeur script server and print its output.
csend.py prints only 'messages', but the 2026.2 server returns the printed text under 'output' - this prints both.
  python ops/Tools/cascadeur/cascrefine1/send.py <file.py> [VAR=value ...]   (each VAR=value becomes a global line)
  python ops/Tools/cascadeur/cascrefine1/send.py -c "<code>"
"""
import json, os, sys, urllib.request

URL = "http://127.0.0.1:8765/run"


def run(code, timeout=1800):
    req = urllib.request.Request(URL, data=json.dumps({"code": code}).encode("utf-8"),
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8"))


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__); return 2
    if a[0] == "-c":
        code, rest, wd = a[1], a[2:], os.getcwd()
    else:
        code, rest, wd = open(a[0], encoding="utf-8").read(), a[1:], os.path.dirname(os.path.abspath(a[0]))
    pre = "WORKDIR = r'''%s'''\n" % wd
    for kv in rest:
        k, v = kv.split("=", 1)
        pre += "%s = %r\n" % (k, v)
    out = run(pre + code)
    if out.get("output"):
        print(out["output"], end="")
    for m in out.get("messages", []):
        print("[%s] %s" % (m.get("level"), m.get("text")))
    if not out.get("ok"):
        print("!! SCRIPT FAILED"); print(str(out.get("error", ""))[:4000]); return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())

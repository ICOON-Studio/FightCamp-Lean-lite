# NARRATE7: serve the worktree's proto/twohands, falling back to a second folder for files it lacks or holds only as LFS pointers
# (the worktree is made with GIT_LFS_SKIP_SMUDGE=1: no pictures or voices).  python serve2.py <port> <first_dir> <fallback_dir>
import sys, os, http.server, functools
PORT, A, B = int(sys.argv[1]), sys.argv[2], sys.argv[3]
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = http.server.SimpleHTTPRequestHandler.translate_path(self, path); rel = os.path.relpath(p, A)
        if os.path.isfile(p):
            with open(p, 'rb') as f: head = f.read(40)
            if not head.startswith(b'version https://git-lfs'): return p
        q = os.path.join(B, rel); return q if os.path.exists(q) else p
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(H, directory=A)).serve_forever()

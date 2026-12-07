"""The card game page's local server (S549). Plain `python -m http.server` sends no cache header, so the browser kept
an old floor.mjs beside a new moves.mjs after an edit and the page stayed on LOADING. This one tells the browser never
to keep a file: a reload always plays the files on disk.  python proto/cardgame/serve.py [port]"""
import http.server
import json
import os
import sys


class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass

    def translate_path(self, path):   # S574: /octagon/... is proto/octagon (the card game's engine) from any root
        if path.startswith('/octagon/'):
            return os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'octagon', path[len('/octagon/'):].split('?')[0].split('#')[0])
        if path.startswith('/mmaduel/'):   # S606 MMAWEB1: /mmaduel/web/mmaduel.html is proto/mmaduel (the page + its engine)
            return os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mmaduel', path[len('/mmaduel/'):].split('?')[0].split('#')[0])
        if path.startswith('/deckref/'):   # S606 DECKREF1: /deckref/DECKREF1_breakdown.html is docs/deckref (the games breakdown)
            return os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'docs', 'deckref', path[len('/deckref/'):].split('?')[0].split('#')[0])
        return super().translate_path(path)

    def do_POST(self):   # S607 HUD editor: the page saves its HUD layout to proto/mmaduel/web/hud_layout.json (the Godot screen reads it)
        if self.path.split('?')[0] != '/mmaduel/hud_layout':
            self.send_error(404)
            return
        n = int(self.headers.get('Content-Length') or 0)
        if n <= 0 or n > 65536:
            self.send_error(413)
            return
        try:
            data = json.loads(self.rfile.read(n).decode('utf8'))
            if not isinstance(data, dict) or not isinstance(data.get('pieces'), dict):
                raise ValueError('no pieces')
        except Exception:
            self.send_error(400)
            return
        out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mmaduel', 'web', 'hud_layout.json')
        with open(out, 'w', encoding='utf8', newline='\n') as f:
            json.dump(data, f, indent=1)
            f.write('\n')
        self.send_response(204)
        self.end_headers()


if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    os.chdir(os.path.join(here, '..', sys.argv[2]) if len(sys.argv) > 2 else here)   # [port] [sibling folder, e.g. boxcards]
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8799
    # S597 (HUDC1): the look-C page asks for many pictures at once; the default listen queue (5) refused some -> missing art.
    class Server(http.server.ThreadingHTTPServer):
        request_queue_size = 128
    Server(("127.0.0.1", port), NoCache).serve_forever()

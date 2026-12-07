"""MMAWEB1: serve the repo root with no cache, so /proto/mmaduel/web/mmaduel.html can load the engine beside it.
python proto/mmaduel/web/serve.py [port=8796]  ->  http://127.0.0.1:8796/proto/mmaduel/web/mmaduel.html
(The page server on 8797 serves it as /mmaduel/web/mmaduel.html once proto/cardgame/serve.py maps /mmaduel/.)"""
import http.server
import os
import sys


class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass


NoCache.extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".mjs": "text/javascript", ".js": "text/javascript", ".webp": "image/webp"}

if __name__ == "__main__":
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8796

    class Server(http.server.ThreadingHTTPServer):
        request_queue_size = 128
    Server(("127.0.0.1", port), NoCache).serve_forever()

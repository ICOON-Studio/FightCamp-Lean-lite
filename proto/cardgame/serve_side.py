"""A second page server for checking page changes made in ANOTHER checkout (S621: two AI players were playing the page from
the main checkout, so fixes were made in a sparse worktree that holds proto/mmaduel only). The art comes from this
checkout's proto/twohands, /mmaduel/... from the folder given.
  python proto/cardgame/serve_side.py <port> <path to the other checkout's proto/mmaduel>"""
import http.server
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SIDE = os.path.abspath(sys.argv[2])


class Side(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass

    def translate_path(self, path):
        if path.startswith('/mmaduel/'):
            return os.path.join(SIDE, path[len('/mmaduel/'):].split('?')[0].split('#')[0])
        return super().translate_path(path)


if __name__ == "__main__":
    os.chdir(os.path.join(HERE, '..', 'twohands'))

    class Server(http.server.ThreadingHTTPServer):
        request_queue_size = 128
    Server(("127.0.0.1", int(sys.argv[1])), Side).serve_forever()

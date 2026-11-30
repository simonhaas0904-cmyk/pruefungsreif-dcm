"""Lokaler Entwicklungsserver (npm run dev).

Wie `python3 -m http.server`, aber:
- verbietet dem Browser das Zwischenspeichern (Cache-Control: no-store),
- hängt beim Ausliefern von index.html an jede Stil- und Skriptdatei `?v=<Änderungszeit>` an.
  Safari hält Dateien, die es früher ohne Cache-Anweisung bekommen hat, sonst noch lange im Cache
  und zeigt eine Mischung aus alten und neuen Stilen (so geschehen bei 1.8.0: Menü kaputt).
Aufruf: python3 scripts/dev-server.py [port]   (Standard: 8080)
"""
import http.server
import os
import re
import sys
from urllib.parse import urlsplit


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Expires", "0")
        super().end_headers()

    def do_GET(self):
        path = urlsplit(self.path).path
        if path in ("/", "/index.html"):
            return self.send_index()
        return super().do_GET()

    def send_index(self):
        with open("index.html", encoding="utf-8") as f:
            html = f.read()

        def bust(m):
            attr, src = m.group(1), m.group(2)
            try:
                v = int(os.path.getmtime(src))
            except OSError:
                return m.group(0)
            return f'{attr}="{src}?v={v}"'

        html = re.sub(r'(href|src)="(src/[^"?]+\.(?:css|js))"', bust, html)
        body = html.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    http.server.test(HandlerClass=NoCacheHandler, port=port, bind="")

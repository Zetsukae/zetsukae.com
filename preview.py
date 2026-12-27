"""Shows the site at http://localhost:4321 with the same addresses as online:
/hourgate is hourgate.html, as on GitHub Pages. Run: python preview.py"""
import http.server
import os

ROOT = os.path.dirname(os.path.abspath(__file__))


class Site(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def translate_path(self, path):
        found = super().translate_path(path)
        return found + '.html' if not os.path.exists(found) and os.path.isfile(found + '.html') else found

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        with open(os.path.join(ROOT, '404.html'), 'rb') as page:
            body = page.read()
        self.send_response(404)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)


if __name__ == '__main__':
    print('http://localhost:4321')
    http.server.ThreadingHTTPServer(('127.0.0.1', 4321), Site).serve_forever()

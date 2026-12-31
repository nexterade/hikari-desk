"""The mini browser: /api/web and /api/webget, against a local stand-in for a web site."""
import http.server
import json
import os
import sys
import threading
import unittest

APP = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
sys.path.insert(0, APP)
import webget  # noqa: E402

PAGE = b'<html><head><title>T</title></head><body><p>hello</p></body></html>'
BLOB = bytes(range(256)) * 2000


class Site(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def do_GET(self):
        kind, data, extra = 'text/html; charset=utf-8', PAGE, {}
        if self.path == '/a.zip':
            kind, data = 'application/zip', BLOB
        elif self.path == '/dl':
            kind, data, extra = 'application/octet-stream', b'x', {'Content-Disposition': 'attachment; filename="../../evil.sh"'}
        elif self.path == '/x.py':
            kind, data = 'text/plain', b'print(1)\n'
        elif self.path == '/to-file':
            self.send_response(302)
            self.send_header('Location', 'file:///etc/passwd')
            self.send_header('Content-Length', '0')
            return self.end_headers()
        self.send_response(200)
        self.send_header('Content-Type', kind)
        self.send_header('Content-Length', str(len(data)))
        for k, v in extra.items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(data)


class WebTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.site = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Site)
        threading.Thread(target=cls.site.serve_forever, daemon=True).start()
        cls.url = 'http://127.0.0.1:%d' % cls.site.server_address[1]

    @classmethod
    def tearDownClass(cls):
        cls.site.shutdown()

    def setUp(self):
        import tempfile
        self.tmp = tempfile.TemporaryDirectory()
        self.folder = os.path.join(self.tmp.name, 'HikariDownloads')
        webget.ALLOW_LOCAL = True

    def tearDown(self):
        webget.ALLOW_LOCAL = False
        self.tmp.cleanup()

    def test_probe(self):
        page = webget.probe(self.url + '/')
        self.assertEqual((page['kind'], page['text']), ('page', PAGE.decode()))
        src = webget.probe(self.url + '/x.py')
        self.assertEqual((src['kind'], src['name'], src['text']), ('text', 'x.py', 'print(1)\n'))
        z = webget.probe(self.url + '/a.zip')
        self.assertEqual((z['kind'], z['size'], 'text' in z), ('file', len(BLOB), False))

    def test_download_never_replaces_or_leaves_the_folder(self):
        seen = []
        a, size = webget.download(self.url + '/a.zip', self.folder, lambda got, total: seen.append(got))
        b, _ = webget.download(self.url + '/a.zip', self.folder, lambda *x: None)
        self.assertEqual((os.path.basename(a), os.path.basename(b), size), ('a.zip', 'a (2).zip', len(BLOB)))
        with open(a, 'rb') as f:
            self.assertEqual(f.read(), BLOB)
        evil, _ = webget.download(self.url + '/dl', self.folder, lambda *x: None)
        self.assertEqual(os.path.dirname(evil), self.folder)
        self.assertFalse([n for n in os.listdir(self.folder) if n.endswith('.part')])

    def test_refused_addresses(self):
        with self.assertRaises(webget.WebError):
            webget.probe(self.url + '/to-file')
        webget.ALLOW_LOCAL = False
        for url in (self.url + '/', 'http://localhost/', 'http://[::1]/', 'http://169.254.169.254/',
                    'http://0.0.0.0/', 'file:///etc/passwd', 'ftp://example.com/a', 'javascript:1'):
            with self.assertRaises(webget.WebError, msg=url):
                webget.probe(url)


if __name__ == '__main__':
    unittest.main()

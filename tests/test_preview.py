"""The /p/ web preview."""
import http.client, http.server, json, os, shutil, sys, tempfile, threading, unittest, zipfile

APP = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
sys.path.insert(0, APP)
import serve  # noqa: E402


class Quiet(serve.Handler):
    def log_message(self, *args):
        pass


class PreviewTest(unittest.TestCase):
    def setUp(self):
        self.dir = os.path.realpath(tempfile.mkdtemp())
        for name, text in {'site/pages/a.html': '<head></head><p>disk</p>', 'site/css/s.css': 'p{}',
                           'site/pages/b.php': '<h1>x</h1><?php echo $secret; ?><p>y</p>',
                           'site/.env': 'KEY=1', 'private.txt': 'no'}.items():
            path = os.path.join(self.dir, name)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, 'w') as f:
                f.write(text)
        self.old = serve.ROOT, serve.TOKEN
        serve.ROOT, serve.TOKEN = self.dir, 'secret'
        self.srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()

    def tearDown(self):
        self.srv.shutdown()
        self.srv.server_close()
        serve.ROOT, serve.TOKEN = self.old
        shutil.rmtree(self.dir)

    def req(self, method, path, body=None, headers=None):
        c = http.client.HTTPConnection('127.0.0.1', self.srv.server_address[1], timeout=10)
        c.request(method, path, body=body, headers=headers or {})
        r = c.getresponse()
        data = r.read()
        c.close()
        return r.status, r, data

    def make(self, page, body=None):
        status, _, data = self.req('POST', '/api/preview?p=' + page, body,
                                   {'X-HV': '1', 'Cookie': 'hv=secret'})
        self.assertEqual(status, 200)
        return json.loads(data)['url']

    def test_needs_the_app(self):
        self.assertEqual(self.req('POST', '/api/preview?p=site/pages/a.html', None, {'X-HV': '1'})[0], 403)
        self.assertEqual(self.req('GET', '/p/nokey/pages/a.html')[0], 404)

    def test_page_and_neighbours_without_cookie(self):
        url = self.make('site/pages/a.html', b'<head></head><p>unsaved</p>')
        status, r, data = self.req('GET', url)
        self.assertEqual(status, 200)
        self.assertIn(b'unsaved', data)
        self.assertIn(b'hvcon', data)
        self.assertIn('sandbox', r.getheader('Content-Security-Policy'))
        base = url[:url.index('/pages/')]
        self.assertEqual(self.req('GET', base + '/css/s.css')[2], b'p{}')
        for bad in ('/.env', '/../private.txt', '/%2e%2e/private.txt', '/css/%2e%2e/%2e%2e/private.txt'):
            self.assertEqual(self.req('GET', base + bad)[0], 404, bad)

    def test_php_is_left_out_not_run(self):
        data = self.req('GET', self.make('site/pages/b.php'))[2]
        self.assertIn(b'<h1>x</h1>', data)
        self.assertNotIn(b'secret', data.split(b'</script>')[-1])

    def test_zip_is_read_without_unpacking(self):
        with zipfile.ZipFile(os.path.join(self.dir, 'w.zip'), 'w') as z:
            z.writestr('app/src/index.html', '<div></div>')
            z.writestr('app/dist/index.html', '<head></head><p>built</p>')
            z.writestr('app/dist/a.css', 'p{}')
            z.writestr('app/README.md', '# hi')
        info = json.loads(self.req('POST', '/api/preview?p=w.zip', None,
                                   {'X-HV': '1', 'Cookie': 'hv=secret'})[2])
        self.assertEqual((info['index'], info['readme'], info['comic']),
                         ('app/dist/index.html', 'app/README.md', False))
        self.assertIn(b'built', self.req('GET', info['base'] + 'app/dist/index.html')[2])
        self.assertIn(b'built', self.req('GET', info['base'] + 'app/dist/')[2])
        self.assertEqual(self.req('GET', info['base'] + 'app/dist/a.css')[2], b'p{}')
        for bad in ('../private.txt', 'app/none', '%2e%2e/private.txt', '/etc/passwd'):
            self.assertEqual(self.req('GET', info['base'] + bad)[0], 404, bad)
        self.assertEqual(sorted(os.listdir(self.dir)), ['private.txt', 'site', 'w.zip'])

    def test_broken_zip(self):
        with open(os.path.join(self.dir, 'bad.zip'), 'w') as f:
            f.write('not a zip')
        data = self.req('POST', '/api/preview?p=bad.zip', None, {'X-HV': '1', 'Cookie': 'hv=secret'})[2]
        self.assertIn('error', json.loads(data))


if __name__ == '__main__':
    unittest.main()

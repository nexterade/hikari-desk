"""Root access tests with a stand-in `su` (Linux only: it needs GNU stat)."""
import json, os, shutil, stat, sys, tempfile, threading, unittest, urllib.parse
import http.client, http.server

APP = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
sys.path.insert(0, APP)
import rootfs, serve  # noqa: E402


class Quiet(serve.Handler):
    def log_message(self, *args):
        pass


@unittest.skipUnless(sys.platform.startswith('linux'), 'needs GNU tools')
class RootTest(unittest.TestCase):
    def setUp(self):
        self.dir = os.path.realpath(tempfile.mkdtemp())
        self.su = os.path.join(self.dir, 'su')
        with open(self.su, 'w') as f:
            f.write('#!/bin/sh\n[ "$2" = "id -u" ] && { echo 0; exit 0; }\nexec sh -c "$2"\n')
        os.chmod(self.su, 0o755)
        self.files = os.path.join(self.dir, "it's here")
        os.makedirs(os.path.join(self.files, 'sub'))
        self.cfg = os.path.join(self.files, 'config $(x).yaml')
        self.put(self.cfg, b'a: 1\n')
        os.chmod(self.cfg, 0o640)
        self.old = serve.TOKEN, serve.READONLY, rootfs.SU_CANDIDATES
        serve.TOKEN, serve.READONLY, rootfs.SU_CANDIDATES = 'secret', False, [self.su]
        self.srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()

    def tearDown(self):
        self.srv.shutdown()
        self.srv.server_close()
        serve.TOKEN, serve.READONLY, rootfs.SU_CANDIDATES = self.old
        shutil.rmtree(self.dir)

    def put(self, path, data):
        with open(path, 'wb') as f:
            f.write(data)

    def get(self, path):
        with open(path, 'rb') as f:
            return f.read()

    def req(self, method, path, body=None, headers=None, cookie=True):
        h = {'X-HV': '1'}
        if cookie:
            h['Cookie'] = 'hv=secret'
        h.update(headers or {})
        c = http.client.HTTPConnection('127.0.0.1', self.srv.server_address[1], timeout=10)
        c.request(method, path, body=body, headers=h)
        r = c.getresponse()
        data = r.read()
        c.close()
        return r.status, r, data

    def url(self, path):
        return '/r' + urllib.parse.quote(path)

    def save(self, path, data, **kw):
        return self.req('POST', '/api/rootsave?p=' + urllib.parse.quote(path, safe=''), data, **kw)

    def api(self, **body):
        status, _, data = self.req('POST', '/api/root', json.dumps(body))
        return status, json.loads(data)

    def test_status_list_and_read(self):
        self.assertEqual(self.api(op='status'), (200, {'granted': True}))
        status, j = self.api(op='ls', p=self.files)
        self.assertEqual(status, 200)
        self.assertEqual([(x['n'], x['d']) for x in j['items']], [('sub', True), ('config $(x).yaml', False)])
        status, r, data = self.req('GET', self.url(self.cfg))
        self.assertEqual((status, data), (200, b'a: 1\n'))
        self.assertEqual(r.getheader('Cross-Origin-Resource-Policy'), 'same-origin')
        self.assertEqual(self.req('HEAD', self.url(self.cfg))[1].getheader('Content-Length'), '5')

    def test_save_keeps_mode_inode_and_previous_version(self):
        before = os.stat(self.cfg)
        self.assertEqual(self.save(self.cfg, b'a: 2\n')[0], 200)
        after = os.stat(self.cfg)
        self.assertEqual(self.get(self.cfg), b'a: 2\n')
        self.assertEqual(self.get(self.cfg + '.hv.bak'), b'a: 1\n')
        self.assertEqual((after.st_ino, stat.S_IMODE(after.st_mode)), (before.st_ino, 0o640))
        self.assertEqual(self.save(self.cfg, b'a: 2\n')[0], 200)          # nothing changed
        self.assertEqual(self.get(self.cfg + '.hv.bak'), b'a: 1\n')
        self.assertEqual([n for n in os.listdir(self.files) if n.endswith('.hvtmp')], [])

    def test_only_existing_regular_files(self):
        self.assertNotEqual(self.save(os.path.join(self.files, 'new.txt'), b'x')[0], 200)
        self.assertEqual(self.save(self.files, b'x')[0], 400)
        self.assertEqual(self.save('relative', b'x')[0], 400)
        self.assertFalse(os.path.exists(os.path.join(self.files, 'new.txt')))

    def test_who_is_refused(self):
        u = self.url(self.cfg)
        self.assertEqual(self.req('GET', u, cookie=False)[0], 403)
        self.assertEqual(self.req('GET', u, headers={'Sec-Fetch-Site': 'cross-site'})[0], 403)
        self.assertEqual(self.save(self.cfg, b'x', cookie=False)[0], 403)
        self.assertEqual(self.save(self.cfg, b'x', headers={'X-HV': ''})[0], 403)
        self.assertEqual(self.save(self.cfg, b'x', headers={'Sec-Fetch-Site': 'cross-site'})[0], 403)
        serve.TOKEN = None                          # the Termux server never offers root
        self.assertEqual(self.req('GET', u)[0], 404)
        self.assertEqual(self.save(self.cfg, b'x')[0], 404)
        self.assertEqual(self.get(self.cfg), b'a: 1\n')


if __name__ == '__main__':
    unittest.main()

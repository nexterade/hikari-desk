"""Root access for the Android app: list, read and edit files through `su`.

Only serve.py calls this, and only when the server has a token (the app). Files are
never deleted, renamed or created here: an existing file can be read or rewritten.
"""
import posixpath, secrets, shlex, subprocess

SU_CANDIDATES = ['su', '/system/bin/su', '/system/xbin/su', '/data/adb/ksu/bin/su', '/sbin/su']
MAX_FILE = 32 * 1024 * 1024
MAX_ITEMS = 3000


class RootError(Exception):
    def __init__(self, message, status=500):
        super().__init__(message)
        self.status = status


def run(script, data=None, timeout=25):
    """Run a shell script as root. Returns the finished process."""
    feed = {'stdin': subprocess.DEVNULL} if data is None else {'input': data}
    for su in SU_CANDIDATES:
        try:
            return subprocess.run([su, '-c', script], capture_output=True, timeout=timeout, **feed)
        except (FileNotFoundError, PermissionError):
            continue
        except subprocess.TimeoutExpired:
            raise RootError('The root command took too long', 504)
    raise RootError('No su command on this device', 403)


def granted():
    try:
        r = run('id -u', timeout=15)
    except RootError:
        return False
    return r.returncode == 0 and r.stdout.strip() == b'0'


def clean(path):
    """An absolute, normalised path, or an error."""
    if not isinstance(path, str) or not path.startswith('/') or '\0' in path:
        raise RootError('Bad path', 400)
    return posixpath.normpath('/' + path.lstrip('/'))


def failure(r, fallback):
    if not granted():
        return RootError('Root was not granted', 403)
    text = r.stderr.decode('utf-8', 'replace').strip().split('\n')[-1]
    return RootError(text.rsplit(': ', 1)[-1] or fallback)


def ls(path):
    path = clean(path)
    # -L follows links, so a link to a folder opens like a folder; broken links are left out
    r = run('cd -- %s || exit 3; find . -mindepth 1 -maxdepth 1 -exec stat -L -c "%%F|%%s|%%Y|%%n" {} + ; exit 0'
            % shlex.quote(path))
    if r.returncode != 0:
        raise failure(r, 'Cannot open that folder')
    items = []
    for line in r.stdout.decode('utf-8', 'replace').split('\n'):
        part = line.split('|', 3)
        if len(part) != 4 or not part[3].startswith('./'):
            continue
        kind, size, when, name = part
        folder = kind == 'directory'
        items.append({'n': name[2:], 'p': posixpath.join(path, name[2:]), 'd': folder,
                      's': 0 if folder or not size.isdigit() else int(size),
                      'm': int(when) if when.isdigit() else 0})
    items.sort(key=lambda x: (not x['d'], x['n'].lower()))
    return {'path': path, 'items': items[:MAX_ITEMS], 'truncated': len(items) > MAX_ITEMS}


def stat(path):
    """(path, size) of a regular file. Devices and pipes are refused: reading them can hang."""
    path = clean(path)
    r = run('stat -L -c "%%F|%%s" -- %s' % shlex.quote(path))
    if r.returncode != 0:
        raise failure(r, 'Not found')
    kind, _, size = r.stdout.decode('utf-8', 'replace').strip().rpartition('|')
    if not kind.startswith('regular'):
        raise RootError('Not a regular file', 400)
    return path, int(size)


def read(path):
    path, size = stat(path)
    if size > MAX_FILE:
        raise RootError('File too large', 413)
    # head stops at the limit: files under /proc report a size of 0 but do have content
    r = run('head -c %d -- %s' % (MAX_FILE + 1, shlex.quote(path)), timeout=60)
    if r.returncode != 0:
        raise failure(r, 'Cannot read that file')
    if len(r.stdout) > MAX_FILE:
        raise RootError('File too large', 413)
    return r.stdout


def write(path, data):
    """Rewrite an existing file in place, so owner, mode and SELinux label stay.

    The version before this save is kept next to it as <name>.hv.bak."""
    path, _ = stat(path)
    q, tmp = shlex.quote(path), shlex.quote('%s.%s.hvtmp' % (path, secrets.token_hex(4)))
    bak = shlex.quote(path + '.hv.bak')
    script = (
        'cat > %(t)s && [ "$(stat -c %%s -- %(t)s)" = %(n)d ] || { rm -f -- %(t)s; exit 4; }\n'
        'if cmp -s -- %(t)s %(f)s; then rm -f -- %(t)s; exit 0; fi\n'      # unchanged: keep the old backup
        'cp -p -- %(f)s %(b)s || { rm -f -- %(t)s; exit 5; }\n'
        'cat %(t)s > %(f)s || { cat %(b)s > %(f)s; rm -f -- %(t)s; exit 6; }\n'
        'rm -f -- %(t)s'
    ) % {'t': tmp, 'f': q, 'b': bak, 'n': len(data)}
    r = run(script, data=data, timeout=60)
    if r.returncode != 0:
        raise failure(r, 'Could not write the file')
    return {'ok': True, 'size': len(data), 'backup': path + '.hv.bak'}

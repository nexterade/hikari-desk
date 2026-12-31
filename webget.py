"""Mini browser: fetch a web page or download a file for the app (no CORS limits).

Only the app's own page may call this. Addresses on this device (loopback, link local)
are refused, also after a redirect, so a web page cannot be used to reach the app itself."""
import ipaddress
import json
import os
import re
import shutil
import socket
import urllib.error
import urllib.parse
import urllib.request

MAX_PAGE = 3 * 1024 * 1024        # a page shown in the reader
MAX_TEXT = 1024 * 1024            # a source file opened without saving it
MAX_FILE = 2 * 1024 ** 3          # a download
ALLOW_LOCAL = bool(os.environ.get('HV_WEB_ALLOW_LOCAL'))     # tests only
AGENT = 'Mozilla/5.0 (Linux; Android) hikari-desk'
TEXT_TYPES = ('application/json', 'application/javascript', 'application/xml', 'application/x-sh',
              'application/x-yaml', 'application/toml')
BY_TYPE = {'text/html': '.html', 'application/zip': '.zip', 'application/pdf': '.pdf', 'image/png': '.png',
           'image/jpeg': '.jpg', 'image/gif': '.gif', 'image/webp': '.webp', 'text/plain': '.txt',
           'application/json': '.json', 'application/gzip': '.gz', 'application/x-gzip': '.gz'}


class WebError(Exception):
    pass


def check(url):
    u = urllib.parse.urlsplit(url)
    if u.scheme not in ('http', 'https') or not u.hostname:
        raise WebError('Only http and https addresses can be opened')
    if ALLOW_LOCAL:
        return
    try:
        found = socket.getaddrinfo(u.hostname, u.port or 80, type=socket.SOCK_STREAM)
    except (OSError, ValueError):
        raise WebError('Cannot find the server ' + u.hostname)
    for item in found:
        ip = ipaddress.ip_address(item[4][0].split('%')[0])
        ip = getattr(ip, 'ipv4_mapped', None) or ip
        if ip.is_loopback or ip.is_link_local or ip.is_unspecified or ip.is_multicast:
            raise WebError('Addresses on this device cannot be opened here')


class Redirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        check(newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(url, timeout=30):
    """An open response for url. Non-ASCII characters are escaped first."""
    url = urllib.parse.quote(url.strip(), safe=":/?#[]@!$&'()*+,;=%~-._")
    check(url)
    opener = urllib.request.build_opener(Redirect)
    try:
        return opener.open(urllib.request.Request(url, headers={'User-Agent': AGENT}), timeout=timeout)
    except urllib.error.HTTPError as e:
        raise WebError('The server answered %d %s' % (e.code, e.reason))
    except (urllib.error.URLError, OSError, ValueError) as e:
        raise WebError('Could not connect: %s' % getattr(e, 'reason', e))


def safe_name(name):
    name = re.sub(r'[\x00-\x1f<>:"/\\|?*]+', '_', name).strip(' .')
    if len(name.encode()) > 180:
        stem, ext = os.path.splitext(name)
        name = stem.encode()[:150].decode(errors='ignore') + ext[:20]
    return name or 'download'


def file_name(r):
    """From the Content-Disposition header, else from the address."""
    name = r.headers.get_filename() or ''
    if not name:
        path = urllib.parse.unquote(urllib.parse.urlsplit(r.geturl()).path)
        name = path.rstrip('/').rsplit('/', 1)[-1]
    name = safe_name(name)
    if not os.path.splitext(name)[1]:
        name += BY_TYPE.get(r.headers.get_content_type(), '')
    return name


def length(r):
    try:
        return max(0, int(r.headers.get('Content-Length') or 0))
    except ValueError:
        return 0


def repo_size(url):
    """GitHub source archives send no size; the repository size is a fair hint."""
    m = re.match(r'https://(?:github\.com|codeload\.github\.com)/([\w.-]+)/([\w.-]+)/(?:archive|zip|tar\.gz)', url)
    if not m:
        return 0
    try:
        with fetch('https://api.github.com/repos/%s/%s' % m.groups(), 8) as r:
            return int(json.loads(r.read(1 << 20)).get('size', 0)) * 1024
    except (WebError, OSError, ValueError, AttributeError):
        return 0


def probe(url):
    """What is behind an address. Pages and small text files come with their text."""
    with fetch(url) as r:
        kind, size = r.headers.get_content_type(), length(r)
        name, final = file_name(r), r.geturl()
        out = {'url': final, 'type': kind, 'size': size, 'name': name, 'kind': 'file'}
        attached = 'attachment' in (r.headers.get('Content-Disposition') or '').lower()
        page = kind in ('text/html', 'application/xhtml+xml') and not attached
        text = (kind.startswith('text/') or kind in TEXT_TYPES) and not attached
        limit = MAX_PAGE if page else MAX_TEXT
        if (page or text) and size <= limit:
            try:
                data = r.read(limit + 1)
            except OSError as e:
                raise WebError('The download was interrupted: %s' % e)
            if len(data) <= limit:
                charset = r.headers.get_content_charset()
                if not charset and page:
                    m = re.search(rb'<meta[^>]+charset=["\']?([\w-]+)', data[:4096], re.I)
                    charset = m and m.group(1).decode()
                try:
                    out['text'] = data.decode(charset or 'utf-8', 'replace')
                except LookupError:
                    out['text'] = data.decode('utf-8', 'replace')
                out['kind'], out['size'] = 'page' if page else 'text', len(data)
    if out['kind'] == 'file' and not out['size']:
        out['about'] = repo_size(url) or repo_size(out['url'])
    return out


def free_name(folder, name):
    stem, ext = os.path.splitext(name)
    for n in range(1, 1000):
        path = os.path.join(folder, name if n == 1 else '%s (%d)%s' % (stem, n, ext))
        if not os.path.lexists(path):
            return path
    raise WebError('Too many files with this name')


def download(url, folder, progress):
    """Save url into folder without replacing anything; progress(got, size) is called on the way."""
    with fetch(url) as r:
        size = length(r)
        if size > MAX_FILE:
            raise WebError('The file is larger than 2 GB')
        try:
            os.makedirs(folder, exist_ok=True)
            if size and size > shutil.disk_usage(folder).free:
                raise WebError('Not enough free space')
            part = free_name(folder, file_name(r) + '.part')
            out = open(part, 'xb')
        except OSError as e:
            raise WebError(e.strerror or str(e))
        got, told = 0, -1
        try:
            with out:
                while True:
                    chunk = r.read(65536)
                    if not chunk:
                        break
                    got += len(chunk)
                    if got > MAX_FILE:
                        raise WebError('The file is larger than 2 GB')
                    out.write(chunk)
                    if got >> 18 != told:
                        told = got >> 18
                        progress(got, size)
            if size and got < size:
                raise WebError('The download was interrupted')
            target = free_name(folder, file_name(r))
            os.replace(part, target)
            return target, got
        except OSError as e:
            raise WebError(e.strerror or str(e))
        finally:
            if os.path.exists(part):
                os.remove(part)

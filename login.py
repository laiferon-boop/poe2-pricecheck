"""Вход на pathofexile.com: игрок сам входит в отдельном окне Edge, программа забирает только cookie сессии (POESESSID).

С сессией трейд считает лимиты по аккаунту, а не только по IP — запросов можно делать больше.
Окно запускается с отдельным профилем и портом отладки только на время входа, потом закрывается.
"""
import base64, json, os, socket, struct, subprocess, time, urllib.request, urllib.error

import paths
ROOT = paths.APP
PROFILE = os.path.join(paths.CACHE, 'login-profile')
PORT = 9339


class WS:
    """Минимальный клиент WebSocket (текстовые кадры) — для протокола отладки Edge."""

    def __init__(self, url):
        host, rest = url[len('ws://'):].split('/', 1)
        h, p = host.split(':')
        self.s = socket.create_connection((h, int(p)), timeout=10)
        key = base64.b64encode(os.urandom(16)).decode()
        self.s.sendall(('GET /%s HTTP/1.1\r\nHost: %s\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n'
                        'Sec-WebSocket-Key: %s\r\nSec-WebSocket-Version: 13\r\n\r\n' % (rest, host, key)).encode())
        buf = b''
        while b'\r\n\r\n' not in buf:
            buf += self.s.recv(4096)
        if b' 101 ' not in buf.split(b'\r\n')[0]:
            raise RuntimeError('websocket: ' + buf[:80].decode('latin1'))
        self.rest = buf.split(b'\r\n\r\n', 1)[1]
        self.n = 0

    def _recv(self, n):
        while len(self.rest) < n:
            chunk = self.s.recv(65536)
            if not chunk:
                raise ConnectionError('websocket closed')
            self.rest += chunk
        out, self.rest = self.rest[:n], self.rest[n:]
        return out

    def send(self, obj):
        data = json.dumps(obj).encode()
        mask = os.urandom(4)
        n = len(data)
        head = bytes([0x81]) + (bytes([0x80 | n]) if n < 126 else bytes([0x80 | 126]) + struct.pack('>H', n) if n < 65536 else bytes([0x80 | 127]) + struct.pack('>Q', n))
        self.s.sendall(head + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))

    def recv(self):
        msg = b''
        while True:
            b1, b2 = self._recv(2)
            n = b2 & 0x7F
            if n == 126:
                n = struct.unpack('>H', self._recv(2))[0]
            elif n == 127:
                n = struct.unpack('>Q', self._recv(8))[0]
            payload = self._recv(n)
            op = b1 & 0x0F
            if op == 8:
                raise ConnectionError('websocket closed')
            if op in (1, 0):
                msg += payload
                if b1 & 0x80:
                    return json.loads(msg.decode('utf8'))

    def call(self, method, params=None):
        self.n += 1
        self.send({'id': self.n, 'method': method, 'params': params or {}})
        while True:
            m = self.recv()
            if m.get('id') == self.n:
                return m.get('result', {})

    def close(self):
        try:
            self.s.close()
        except OSError:
            pass


def session_valid(sess, ua):
    """Проверка, что сессия принадлежит вошедшему игроку: страница аккаунта открывается без перехода на вход."""
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k):
            return None
    op = urllib.request.build_opener(NoRedirect)
    req = urllib.request.Request('https://www.pathofexile.com/my-account', headers={'User-Agent': ua, 'Cookie': 'POESESSID=' + sess})
    try:
        with op.open(req, timeout=15) as r:
            return r.status == 200
    except urllib.error.HTTPError:
        return False
    except OSError:
        return False


def run(exe, ua, on_done, timeout=600):
    """Открыть окно входа и ждать, пока игрок войдёт. on_done(sess или None, текст)."""
    proc = subprocess.Popen([exe, '--user-data-dir=' + PROFILE, '--remote-debugging-port=%d' % PORT,
                             '--remote-allow-origins=http://127.0.0.1:%d' % PORT, '--no-first-run',
                             '--no-default-browser-check', '--window-size=520,760',
                             '--app=https://www.pathofexile.com/login'])   # окно сайта без вкладок и адресной строки
    ws = None
    try:
        end = time.time() + 20
        while time.time() < end and ws is None:
            try:
                with urllib.request.urlopen('http://127.0.0.1:%d/json/version' % PORT, timeout=2) as r:
                    ws = WS(json.loads(r.read())['webSocketDebuggerUrl'])
            except OSError:
                time.sleep(0.5)
        if ws is None:
            return on_done(None, 'не удалось открыть окно входа')
        end = time.time() + timeout
        checked = {}
        while time.time() < end:
            if proc.poll() is not None:
                return on_done(None, 'окно входа закрыто')
            try:
                cookies = ws.call('Storage.getCookies').get('cookies', [])
            except (OSError, ConnectionError, ValueError):
                return on_done(None, 'окно входа закрыто')
            for c in cookies:
                if c.get('name') != 'POESESSID' or 'pathofexile.com' not in c.get('domain', ''):
                    continue
                # сессия есть и до входа; проверяем её не чаще раза в 5 с, пока сайт не признает игрока вошедшим
                if time.time() - checked.get(c['value'], 0) < 5:
                    continue
                checked[c['value']] = time.time()
                if session_valid(c['value'], ua):
                    try:
                        ws.call('Browser.close')
                    except Exception:
                        pass
                    return on_done(c['value'], 'вход выполнен')
            time.sleep(1.5)
        return on_done(None, 'время ожидания входа вышло')
    finally:
        if ws:
            ws.close()
        if proc.poll() is None:
            proc.terminate()

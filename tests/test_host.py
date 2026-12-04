"""Проверки главного процесса: разбор клавиш, сервер, прокси (без обращения к GGG).

    python -I -m unittest tests/test_host.py   (из папки poe2-pricecheck)
"""
import json, os, sys, threading, time, unittest, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import app, winapi  # noqa: E402


class HotkeyTests(unittest.TestCase):
    def test_parse(self):
        self.assertEqual(winapi.parse_hotkey('Ctrl + D'), (winapi.MOD_CONTROL, ord('D')))
        self.assertEqual(winapi.parse_hotkey('Ctrl + Alt + D'), (winapi.MOD_CONTROL | winapi.MOD_ALT, ord('D')))
        self.assertEqual(winapi.parse_hotkey('F5'), (0, 0x74))
        self.assertEqual(winapi.parse_hotkey('Shift+Space'), (winapi.MOD_SHIFT, 0x20))
        self.assertIsNone(winapi.parse_hotkey(''))
        with self.assertRaises(ValueError):
            winapi.parse_hotkey('Ctrl + Щ')
        with self.assertRaises(ValueError):
            winapi.parse_hotkey('Ctrl + Alt')

    def test_default_hotkeys_valid(self):
        for k, v in app.DEFAULT_CONFIG['hotkeys'].items():
            self.assertIsNotNone(winapi.parse_hotkey(v), k)
        for c in app.DEFAULT_CONFIG['commands']:
            winapi.parse_hotkey(c['hotkey'])

    def test_clipboard_roundtrip(self):
        old = winapi.clipboard_get()
        try:
            self.assertTrue(winapi.clipboard_set('Класс предмета: Кольца\nтест'))
            self.assertEqual(winapi.clipboard_get(), 'Класс предмета: Кольца\nтест')
        finally:
            if old is not None:
                winapi.clipboard_set(old)


class ServerTests(unittest.TestCase):
    port = 18768

    @classmethod
    def setUpClass(cls):
        app.PORT = cls.port
        app.CONFIG = os.path.join(ROOT, 'cache', 'test_config.json')
        app.STATE['cfg'] = app.load_config()
        cls.srv = app.serve()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()
        if os.path.exists(app.CONFIG):
            os.remove(app.CONFIG)

    def get(self, path, data=None):
        req = urllib.request.Request('http://127.0.0.1:%d%s' % (self.port, path), data=data, method='POST' if data is not None else 'GET')
        try:
            with urllib.request.urlopen(req, timeout=10) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            return e.code, e.read()

    def test_static(self):
        st, body = self.get('/')
        self.assertEqual(st, 200)
        self.assertIn('PoE2 Прайсчекер'.encode(), body)
        st, body = self.get('/js/core.js')
        self.assertEqual(st, 200)
        st, _ = self.get('/data/ru/stats.ndjson')
        self.assertEqual(st, 200)
        st, _ = self.get('/../app.py')
        self.assertEqual(st, 404)

    def test_config_roundtrip(self):
        st, body = self.get('/config')
        cfg = json.loads(body)
        self.assertEqual(cfg['hotkeys']['price'], 'Alt + D')
        cfg['league'] = 'Тестовая'
        st, _ = self.get('/config', json.dumps(cfg, ensure_ascii=False).encode('utf8'))
        self.assertEqual(st, 200)
        self.assertEqual(json.loads(self.get('/config')[1])['league'], 'Тестовая')

    def test_proxy_blocks_foreign_hosts(self):
        st, _ = self.get('/proxy/example.com/x')
        self.assertEqual(st, 403)
        st, _ = self.get('/proxy/evil-pathofexile.com/x')
        self.assertEqual(st, 403)

    def test_proxy_waits_after_429(self):
        app._rl['until'] = time.time() + 30
        try:
            st, body = self.get('/proxy/www.pathofexile.com/api/trade2/search/poe2/Standard', b'{}')
            self.assertEqual(st, 429)
            self.assertIn('подождать', json.loads(body)['error']['message'])
        finally:
            app._rl['until'] = 0

    def test_rate_state_parsing(self):
        app._rl['until'] = 0
        app._note_rate_state({'X-Rate-Limit-Ip': '5:10:60,15:60:300', 'X-Rate-Limit-Ip-State': '5:10:0,3:60:0'})
        self.assertGreater(app._rl['until'], time.time() + 3)
        app._rl['until'] = 0

    def test_session_from_chrome(self):
        import login
        orig = login.session_valid
        try:
            login.session_valid = lambda sess, ua: sess == 'good-session'
            st, body = self.get('/session', json.dumps({'poesessid': 'anon-session'}).encode())
            self.assertIn('не выполнен вход', json.loads(body)['status'])
            self.assertNotEqual(app.STATE['cfg'].get('poesessid'), 'anon-session')
            st, body = self.get('/session', json.dumps({'poesessid': 'good-session', 'source': 'chrome'}).encode())
            self.assertIn('передан', json.loads(body)['status'])
            self.assertEqual(app.STATE['cfg']['poesessid'], 'good-session')
            st, body = self.get('/session', json.dumps({'poesessid': 'good-session'}).encode())
            self.assertIn('уже передан', json.loads(body)['status'])
        finally:
            login.session_valid = orig
            app.STATE['cfg']['poesessid'] = ''

    def test_scout_prices(self):
        orig = app.proxy_request
        sample = [{'Text': 'Goldrim Felt Cap', 'Name': 'Goldrim', 'CategoryApiId': 'armour', 'CurrentPrice': 28, 'ApiId': None, 'IconUrl': 'x'},
                  {'Text': 'Divine Orb', 'CategoryApiId': 'currency', 'CurrentPrice': 415.7, 'ApiId': 'divine'},
                  {'Text': 'Broken', 'CategoryApiId': 'currency', 'CurrentPrice': None, 'ApiId': 'b'}]
        try:
            app.proxy_request = lambda target, *a, **k: (200, {}, json.dumps(sample).encode()) if 'poe2scout' in target else orig(target, *a, **k)
            st, body = self.get('/api/scout?league=Forbidden%20Rites')
            d = json.loads(body)
            self.assertTrue(d['ok'])
            self.assertEqual(d['items']['Goldrim Felt Cap']['ex'], 28)
            self.assertAlmostEqual(d['divine'], 415.7)
            self.assertNotIn('Broken', d['items'])
            self.assertIn('forbiddenrites', d['url'])
        finally:
            app.proxy_request = orig

    def test_events_stream(self):
        got = []

        def reader():
            with urllib.request.urlopen('http://127.0.0.1:%d/events' % self.port, timeout=10) as r:
                for raw in r:
                    line = raw.decode('utf8').strip()
                    if line.startswith('data: '):
                        ev = json.loads(line[6:])
                        if ev['name'] == 'hello':   # первым приходит версия интерфейса
                            self.assertIn('ver', ev['payload'])
                            continue
                        got.append(ev)
                        return
        th = threading.Thread(target=reader, daemon=True)
        th.start()
        time.sleep(0.5)
        app.broadcast('item', {'text': 'Редкость: Редкий', 'mode': 'price'})
        th.join(5)
        self.assertEqual(got and got[0]['name'], 'item')
        self.assertEqual(got[0]['payload']['mode'], 'price')


if __name__ == '__main__':
    unittest.main()

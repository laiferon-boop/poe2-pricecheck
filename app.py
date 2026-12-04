"""Прайсчекер PoE 2 — главный процесс.

    pythonw app.py          обычный запуск (окно поверх игры + горячие клавиши)
    python app.py --server  только сервер интерфейса: http://127.0.0.1:8768/ (для проверки в браузере)

Устройство как у Exiled Exchange 2: главный процесс ловит клавиши в игре, копирует предмет (Ctrl+Alt+C),
передаёт текст окну; окно разбирает предмет и ходит в трейд через наш прокси (/proxy/...).
"""
import gzip, io, json, os, queue, subprocess, sys, threading, time, urllib.error, urllib.parse, urllib.request, webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))   # запуск с -I не видит соседние модули
import paths
ROOT = paths.APP            # файлы программы (ui, tools, chrome-extension)
UI = os.path.join(ROOT, 'ui')
CACHE = paths.CACHE         # кеш, журнал, профиль окна — у exe в %LOCALAPPDATA%
CONFIG = paths.CONFIG
PORT = 8768
TITLE = 'PoE2 Прайсчекер'
GUIDE_TITLE = 'PoE2 Гайд по актам'
RUNE_TITLE = 'PoE2 Цены рун'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) poe2-pricecheck/0.1'
ALLOWED_HOSTS = ('pathofexile.com', 'poe.ninja', 'poecdn.com', 'poe2scout.com')
NINJA_TYPES = ['Currency', 'Fragments', 'Runes', 'Essences', 'SoulCores', 'Idols', 'Ritual', 'Abyss', 'Breach',
               'Delirium', 'Expedition', 'UncutGems', 'LineageSupportGems', 'Verisium']

DEFAULT_CONFIG = {
    'lang': 'ru',                 # язык клиента игры: ru / en
    'tradeSite': 'ru',            # ru.pathofexile.com или www (английские названия на сайте)
    'league': '',
    'windowTitle': 'Path of Exile 2',
    'hotkeys': {
        'price': 'Alt + D',           # быстрая цена: окно под курсором, исчезает, когда мышь уходит с него
        'priceFull': 'Alt + S',       # полная оценка: фильтры, советы; окно до кнопки «закрыть»
        'itemInfo': 'Alt + Q',        # свойства: ярусы, диапазоны, ссылки
        'settings': 'Alt + 1',        # просто открыть окно (настройки, история)
        'guide': 'Alt + G',           # гайд по актам: показать / спрятать
    },
    'commands': [
        {'text': '/hideout', 'hotkey': 'F5', 'send': True},
        {'text': '/exit', 'hotkey': '', 'send': True},
        {'text': '@last спасибо', 'hotkey': '', 'send': True},
        {'text': '/invite @last', 'hotkey': '', 'send': True},
        {'text': '/tradewith @last', 'hotkey': '', 'send': True},
        {'text': '/hideout @last', 'hotkey': '', 'send': True},
    ],
    'stashSearches': [],
    'restoreClipboard': True,
    'poesessid': '',
    'width': 720,
    'quickWidth': 380,
    'opacity': 0.9,               # непрозрачность окна поверх игры (0.4–1)
    'theme': 'smoke',             # оформление: smoke — дымчатое стекло, stone — светлая плита
    'height': 780,
    'searchStatRange': 10,
    'smartInitialSearch': True,
    'autoSearchWhenFree': True,   # искать сразу и редкие, если лимит трейда позволяет
    'guide': True,                # гайд по актам: окно в углу, в зонах кампании (зона — из журнала игры)
    'guideWidth': 300,
    'guideTop': 260,              # отступ сверху от края экрана игры, px (окно перетаскивается — запоминается)
    'guideRight': 12,             # отступ от правого края экрана игры, px
    'guideOpacity': 0.85,
    'clientLog': '',              # путь к Client.txt; пусто — найти самому
    'groundPrice': True,          # Alt над предметом (на земле или в сумке) — плашка с ценой poe.ninja/poe2scout
    'groundWidth': 240,
    'runePrices': True,           # цены наград камня рун рядом с панелью «Рунотворческие комбинации»
    'runeWidth': 200,
    'runeOpacity': 1,
    'saveItems': True,            # сохранять тексты проверенных предметов в cache/items (для тестов)
}


# ---------------- настройки ----------------
_cfg_lock = threading.Lock()


def load_config():
    cfg = json.loads(json.dumps(DEFAULT_CONFIG))
    if os.path.exists(CONFIG):
        try:
            user = json.load(open(CONFIG, encoding='utf8'))
            for k, v in user.items():
                if isinstance(v, dict) and isinstance(cfg.get(k), dict):
                    cfg[k].update(v)
                else:
                    cfg[k] = v
        except Exception as e:
            print('config.json повреждён, беру настройки по умолчанию:', e)
    if os.path.exists(CONFIG) and 'theme' not in json.load(open(CONFIG, encoding='utf8')):
        cfg['opacity'] = 0.9   # дымчатое стекло: при 90% текст читается на любом фоне, игра видна
    hk = cfg['hotkeys']
    if 'priceLocked' in hk:   # до 0.3: Ctrl+Alt+D «с фокусом» заменён полной оценкой Alt+S
        hk.pop('priceLocked')
    if hk.get('settings') == 'Shift + Space':
        hk['settings'] = DEFAULT_CONFIG['hotkeys']['settings']
    for k in list(hk):
        if k not in DEFAULT_CONFIG['hotkeys']:
            hk.pop(k)
    for k, v in DEFAULT_CONFIG['hotkeys'].items():
        hk.setdefault(k, v)
    return cfg


def save_config(cfg):
    with _cfg_lock:
        tmp = CONFIG + '.tmp'
        json.dump(cfg, open(tmp, 'w', encoding='utf8'), ensure_ascii=False, indent=2)
        os.replace(tmp, CONFIG)


STATE = {'cfg': load_config()}


# ---------------- события для окна (Server-Sent Events) ----------------
_clients = []
_clients_lock = threading.Lock()


def broadcast(name, payload=None):
    msg = json.dumps({'name': name, 'payload': payload}, ensure_ascii=False)
    with _clients_lock:
        for q in list(_clients):
            q.put(msg)


# ---------------- прокси к трейду и poe.ninja ----------------
_disk_ttl = {'/api/trade2/data/': 6 * 3600}
_mem = {}
_mem_lock = threading.Lock()
_rl = {'until': 0.0}
_rl_lock = threading.Lock()


def _cache_ttl(host, path):
    if 'poe.ninja' in host or 'poe2scout.com' in host:
        return 15 * 60
    if '/api/trade2/data/' in path:
        return 6 * 3600
    return 0


def proxy_request(target, method='GET', body=None, headers=None):
    """target = 'host/path?query'. Возвращает (status, headers(dict), bytes)."""
    host = target.split('/', 1)[0].lower()
    if not any(host == h or host.endswith('.' + h) for h in ALLOWED_HOSTS):
        return 403, {}, b'{"error":{"message":"host not allowed"}}'
    url = 'https://' + target
    ttl = _cache_ttl(host, target) if method == 'GET' else 0
    key = (method, url)
    if ttl:
        with _mem_lock:
            hit = _mem.get(key)
        if hit and time.time() - hit[0] < ttl:
            return 200, hit[1], hit[2]
        disk = os.path.join(CACHE, 'http', urllib.parse.quote(target, safe='')[:180])
        if os.path.exists(disk) and time.time() - os.path.getmtime(disk) < ttl:
            data = open(disk, 'rb').read()
            return 200, {'Content-Type': 'application/json'}, data
    h = {'User-Agent': UA, 'Accept': 'application/json', 'Accept-Encoding': 'gzip'}
    if headers and headers.get('Content-Type'):
        h['Content-Type'] = headers['Content-Type']
    sess = STATE['cfg'].get('poesessid')
    if sess and 'pathofexile.com' in host:
        h['Cookie'] = 'POESESSID=' + sess
    is_trade = '/api/trade2/search' in target or '/api/trade2/fetch' in target or '/api/trade2/exchange' in target
    if is_trade:
        with _rl_lock:
            wait = _rl['until'] - time.time()
        if 0 < wait <= 8:
            time.sleep(wait + 0.2)   # короткое окно лимита (3 поиска за 5 с) — просто подождать, а не отказывать
            wait = 0
        if wait > 0:
            return 429, {'Retry-After': str(int(wait) + 1)}, json.dumps(
                {'error': {'code': 3, 'message': 'Трейд просит подождать %d с (лимит запросов)' % (int(wait) + 1)}}, ensure_ascii=False).encode()
    req = urllib.request.Request(url, data=body, method=method, headers=h)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            data = r.read()
            if r.headers.get('Content-Encoding') == 'gzip':
                data = gzip.decompress(data)
            out_h = {k: v for k, v in r.headers.items() if k.lower().startswith('x-rate-limit') or k.lower() in ('content-type', 'retry-after')}
            status = r.status
    except urllib.error.HTTPError as e:
        data = e.read()
        if e.headers.get('Content-Encoding') == 'gzip':
            try:
                data = gzip.decompress(data)
            except OSError:
                pass
        out_h = {k: v for k, v in e.headers.items() if k.lower().startswith('x-rate-limit') or k.lower() in ('content-type', 'retry-after')}
        status = e.code
        if e.code == 429:
            ra = int(e.headers.get('Retry-After') or 10)
            with _rl_lock:
                _rl['until'] = max(_rl['until'], time.time() + ra)
            _save_rl()
    except Exception as e:
        return 502, {}, json.dumps({'error': {'message': 'нет связи: %s' % e}}, ensure_ascii=False).encode()
    if is_trade:
        _note_rate_state(out_h)
        pol = next((v for k, v in out_h.items() if k.lower() == 'x-rate-limit-policy'), None)
        if pol:
            low = {k.lower(): v for k, v in out_h.items()}
            with _rl_lock:
                _rl.setdefault('pol', {})[pol] = {'at': time.time(), 'logged': bool(sess),
                    'rules': {kind: low.get('x-rate-limit-' + kind) for kind in ('ip', 'account') if low.get('x-rate-limit-' + kind)},
                    'state': {kind: low.get('x-rate-limit-' + kind + '-state') for kind in ('ip', 'account') if low.get('x-rate-limit-' + kind + '-state')}}
    if ttl and status == 200:
        with _mem_lock:
            _mem[key] = (time.time(), out_h, data)
        os.makedirs(os.path.join(CACHE, 'http'), exist_ok=True)
        open(os.path.join(CACHE, 'http', urllib.parse.quote(target, safe='')[:180]), 'wb').write(data)
    return status, out_h, data


RL_FILE = os.path.join(CACHE, 'ratelimit.json')


def _save_rl():
    try:
        json.dump({'until': _rl['until']}, open(RL_FILE, 'w'))
    except OSError:
        pass


def _load_rl():
    try:
        _rl['until'] = float(json.load(open(RL_FILE)).get('until', 0))
    except (OSError, ValueError):
        pass


def _note_rate_state(h):
    """Если окно лимита заполнено до предела — сами не шлём, пока оно не освободится (иначе бан на минуты)."""
    low = {k.lower(): v for k, v in h.items()}
    for kind in ('ip', 'account'):
        rules, state = low.get('x-rate-limit-' + kind), low.get('x-rate-limit-' + kind + '-state')
        if not rules or not state:
            continue
        try:
            for r, s in zip(rules.split(','), state.split(',')):
                hits, per, _ = map(int, r.split(':'))
                cur, _, banned = map(int, s.split(':'))
                if banned:
                    with _rl_lock:
                        _rl['until'] = max(_rl['until'], time.time() + banned)
                elif cur >= hits:
                    with _rl_lock:
                        _rl['until'] = max(_rl['until'], time.time() + per / 2)
        except ValueError:
            pass
    _save_rl()


def ninja_prices(league):
    """Цены poe.ninja по всем категориям обмена: {refName: {v (в божественных), vol, img, cat, id}}, rates."""
    out, rates = {}, {}
    for t in NINJA_TYPES:
        q = urllib.parse.urlencode({'league': league, 'type': t})
        st, _, data = proxy_request('poe.ninja/poe2/api/economy/exchange/current/overview?' + q)
        if st != 200:
            continue
        try:
            d = json.loads(data.decode('utf8'))
        except ValueError:
            continue
        core = d.get('core') or {}
        if core.get('rates'):
            rates = core['rates']
        info = {i['id']: i for i in d.get('items', [])}
        for ln in d.get('lines', []):
            it = info.get(ln['id'])
            if not it:
                continue
            out[it['name']] = {'v': ln.get('primaryValue') or 0, 'vol': ln.get('volumePrimaryValue') or 0,
                               'img': it.get('image') or '', 'cat': t, 'id': it['id'],
                               'url': 'https://poe.ninja/poe2/economy/%s/%s/%s' % (
                                   league.lower().replace(' ', '-'), t.lower(), it.get('detailsId') or it['id'])}
    return {'league': league, 'time': time.time(), 'rates': rates, 'items': out}


_pairs_cache = {}


def ninja_pairs(league, typ, iid):
    """Пары обмена одного предмета у poe.ninja: за div, за chaos, за ex — у каждой своя цена и свой оборот.
    [{cur, rate (валюты за 1 шт.), vol (оборот в div)}]; кеш на 10 минут."""
    key = (league, typ, iid)
    hit = _pairs_cache.get(key)
    if hit and time.time() - hit[0] < 600:
        return hit[1]
    q = urllib.parse.urlencode({'league': league, 'type': typ, 'id': iid})
    st, _, data = proxy_request('poe.ninja/poe2/api/economy/exchange/current/details?' + q)
    out = []
    if st == 200:
        try:
            for p in json.loads(data.decode('utf8')).get('pairs', []):
                if p.get('rate'):
                    out.append({'cur': p['id'], 'rate': p['rate'], 'vol': p.get('volumePrimaryValue') or 0})
        except (ValueError, TypeError, KeyError):
            out = []
    res = {'pairs': out}
    if out:
        _pairs_cache[key] = (time.time(), res)
    return res


def scout_prices(league):
    """Цены poe2scout.com: уники и вся валюта одним запросом, цена в возвышениях.
    {items: {«Имя База» или «Имя»: {ex, cat, img, id}}, divine: курс div→ex}. У poe.ninja в PoE 2 нет уников — это их источник."""
    q = urllib.parse.quote(league)
    st, _, data = proxy_request('api.poe2scout.com/poe2/Leagues/%s/Items' % q)
    out, divine = {}, None
    if st == 200:
        try:
            for x in json.loads(data.decode('utf8')):
                price = x.get('CurrentPrice')
                if price is None:
                    continue
                rec = {'ex': price, 'cat': x.get('CategoryApiId'), 'img': x.get('IconUrl') or '', 'id': x.get('ApiId')}
                out[x.get('Text') or x.get('Name')] = rec
                if x.get('ApiId') == 'divine':
                    divine = price
        except (ValueError, TypeError):
            pass
    url_league = league.lower().replace(' ', '')
    return {'league': league, 'time': time.time(), 'divine': divine, 'items': out, 'ok': bool(out),
            'url': 'https://poe2scout.com/%s' % url_league}


# ---------------- HTTP ----------------
MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
        '.json': 'application/json', '.ndjson': 'application/x-ndjson; charset=utf-8', '.bin': 'application/octet-stream',
        '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
        '.webp': 'image/webp'}


class Handler(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *a):
        pass

    def _send(self, status, body, ctype='application/json; charset=utf-8', headers=None):
        if isinstance(body, (dict, list)):
            body = json.dumps(body, ensure_ascii=False).encode('utf8')
        elif isinstance(body, str):
            body = body.encode('utf8')
        self.send_response(status)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        for k, v in (headers or {}).items():
            if k.lower() not in ('content-type', 'content-length'):
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def _body(self):
        n = int(self.headers.get('Content-Length') or 0)
        return self.rfile.read(n) if n else b''

    def do_GET(self):
        path = urllib.parse.urlsplit(self.path)
        p = urllib.parse.unquote(path.path)
        if p.startswith('/proxy/'):
            target = self.path[len('/proxy/'):]
            st, h, data = proxy_request(target)
            return self._send(st, data, h.get('Content-Type', 'application/json'), h)
        if p == '/config':
            return self._send(200, dict(STATE['cfg'], ver=ui_version()))
        if p == '/api/ratelimit':
            with _rl_lock:
                return self._send(200, {'until': _rl['until'], 'now': time.time(), 'pol': _rl.get('pol', {}),
                                        'logged': bool(STATE['cfg'].get('poesessid'))})
        if p == '/api/area':
            return self._send(200, dict(STATE.get('area') or {}, char=STATE.get('char')))
        if p == '/api/scout':
            league = urllib.parse.parse_qs(path.query).get('league', ['Standard'])[0]
            return self._send(200, scout_prices(league))
        if p == '/api/ninja-pairs':
            qs = urllib.parse.parse_qs(path.query)
            g = lambda k: qs.get(k, [''])[0]
            return self._send(200, ninja_pairs(g('league') or 'Standard', g('type'), g('id')))
        if p == '/api/ninja':
            league = urllib.parse.parse_qs(path.query).get('league', ['Standard'])[0]
            return self._send(200, ninja_prices(league))
        if p == '/events':
            return self._events()
        if p == '/' or p == '':
            p = '/index.html'
        f = os.path.normpath(os.path.join(UI, p.lstrip('/')))
        if not f.startswith(UI) or not os.path.isfile(f):
            return self._send(404, {'error': 'not found'})
        return self._send(200, open(f, 'rb').read(), MIME.get(os.path.splitext(f)[1], 'application/octet-stream'))

    def do_POST(self):
        p = urllib.parse.unquote(urllib.parse.urlsplit(self.path).path)
        body = self._body()
        # команды принимаем только от своих окон (и расширения входа); чужой сайт в браузере сюда не достучится
        origin = self.headers.get('Origin')
        if origin and origin not in ('http://127.0.0.1:%d' % PORT, 'http://localhost:%d' % PORT) and not (
                p == '/session' and origin.startswith('chrome-extension://')):
            return self._send(403, {'error': 'чужой источник'})
        if p.startswith('/proxy/'):
            st, h, data = proxy_request(self.path[len('/proxy/'):], 'POST', body, {'Content-Type': self.headers.get('Content-Type')})
            return self._send(st, data, h.get('Content-Type', 'application/json'), h)
        if p == '/config':
            cfg = json.loads(body.decode('utf8'))
            STATE['cfg'] = cfg
            save_config(cfg)
            if HOST.get('keys'):
                HOST['keys'].reload()
            return self._send(200, {'ok': True})
        if p == '/session':
            # расширение «PoE2 Прайсчекер — вход» в Chrome игрока присылает cookie входа pathofexile.com
            a = json.loads(body.decode('utf8') or '{}')
            return self._send(200, accept_session(a.get('poesessid', ''), a.get('source', 'chrome')))
        if p == '/action':
            a = json.loads(body.decode('utf8') or '{}')
            return self._send(200, handle_action(a))
        if p == '/save-item':
            # тексты предметов копятся для регрессионных тестов разбора
            a = json.loads(body.decode('utf8'))
            d = os.path.join(CACHE, 'items')
            os.makedirs(d, exist_ok=True)
            name = time.strftime('%Y%m%d-%H%M%S') + '.txt'
            # как есть, без перевода строк Windows: иначе \r\n из буфера превращается в \r\r\n
            open(os.path.join(d, name), 'w', encoding='utf8', newline='').write(a.get('text', '').replace('\r\n', '\n'))
            return self._send(200, {'ok': True, 'file': name})
        return self._send(404, {'error': 'not found'})

    def _events(self):
        q = queue.Queue()
        with _clients_lock:
            _clients.append(q)
        try:
            self.send_response(200)
            self.send_header('Content-Type', 'text/event-stream; charset=utf-8')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Connection', 'keep-alive')
            self.end_headers()
            self.wfile.write(('data: ' + json.dumps({'name': 'hello', 'payload': {'ver': ui_version()}}) + '\n\n').encode())
            self.wfile.flush()
            while True:
                try:
                    msg = q.get(timeout=15)
                    self.wfile.write(('data: ' + msg + '\n\n').encode('utf8'))
                except queue.Empty:
                    self.wfile.write(b': ping\n\n')
                self.wfile.flush()
        except (ConnectionError, OSError):
            pass
        finally:
            with _clients_lock:
                if q in _clients:
                    _clients.remove(q)


def ui_version():
    """Версия интерфейса — время последнего изменения его файлов: окно со старым кодом перезагрузится само."""
    t = 0
    for d, _, fs in os.walk(UI):
        if os.sep + 'data' in d:
            continue
        for f in fs:
            if f.endswith(('.js', '.css', '.html')):
                t = max(t, os.path.getmtime(os.path.join(d, f)))
    return int(t)


HOST = {}
READY = threading.Event()


def wa_alt_down():
    import winapi
    return winapi.is_down(winapi.VK['ALT'])


def handle_action(a):
    t = a.get('type')
    ov = HOST.get('overlay')
    if t == 'hide':
        if ov:
            ov.hide(refocus=a.get('refocus', True))
    elif t == 'ready':         # окно отрисовало предмет — можно показывать без мигания старым
        READY.set()
    elif t == 'pin':           # игрок начал работать с окном — не прятать при уходе мыши
        if ov:
            ov.pinned = True
    elif t == 'frame':         # окно сообщает, сколько пикселей сверху занимает заголовок Edge
        if ov:
            ov.set_frame(int(a.get('top') or 0), int(a.get('side') or 0))
    elif t == 'opacity':       # ползунок в настройках — сразу видно, как будет поверх игры
        STATE['cfg']['opacity'] = max(0.4, min(1.0, float(a.get('value') or 0.9)))
        if ov and ov.visible():
            import winapi
            winapi.set_alpha(ov.hwnd, 255 * STATE['cfg']['opacity'])
    elif t == 'quit':           # выход (то же, что «Выход» в трее): для обновления и проверки
        quit_app()
    elif t == 'runes-html':     # главное окно посчитало цены строк — передаём окну цен
        ro = HOST.get('runes')
        if ro and ro.box and a.get('seq') == STATE.get('rune_seq'):
            broadcast('rune-render', {'seq': a['seq'], 'rows': a.get('rows') or [], 'ys': STATE.get('rune_ys') or [], 'w': ro.win and ro.win[2], 'h': ro.win and ro.win[3]})
    elif t == 'runes-pills':    # окно цен отрисовалось — показать только таблетки
        ro = HOST.get('runes')
        if ro and a.get('seq') == STATE.get('rune_seq'):
            ro.set_pills(a.get('pills'))
    elif t == 'runes-frame':
        ro = HOST.get('runes')
        if ro:
            ro.set_frame(int(a.get('top') or 0), int(a.get('side') or 0))
    elif t == 'guide-frame':
        g = HOST.get('guide')
        if g:
            g.set_frame(int(a.get('top') or 0), int(a.get('side') or 0))
    elif t == 'guide-resize':
        g = HOST.get('guide')
        if g:
            g.resize(int(a.get('height') or 0))
    elif t == 'guide-drag':
        g = HOST.get('guide')
        if g and g.drag(a.get('phase'), a.get('dx') or 0, a.get('dy') or 0):
            save_config(STATE['cfg'])
    elif t == 'guide-hide':
        g = HOST.get('guide')
        if g:
            g.off = True
            g.hide(refocus=True)
    elif t == 'ground':         # плашка цены предмета с земли готова — показать над курсором
        if ov and HOST.get('keys') and wa_alt_down():
            ov.ground_h = max(30, min(int(a.get('height') or 64), 200))
            ov.show('ground', ov.ground_pos, activate=False)
    elif t == 'resize':
        if ov:
            ov.resize(int(a.get('height') or 0))
    elif t == 'open':          # открыть окно без предмета (настройки, история)
        broadcast('open', {'view': a.get('view', 'settings')})
        if ov:
            ov.show('settings', activate=True)
    elif t == 'open-url':
        url = a.get('url', '')
        if url.startswith('https://'):
            webbrowser.open(url)
    elif t == 'chat':
        if HOST.get('keys'):
            HOST['keys'].run_later(lambda: HOST['keys'].chat(a.get('text', ''), a.get('send', True)))
    elif t == 'test-item':     # для проверок без игры: как будто нажали клавишу над предметом
        READY.clear()
        broadcast('item', {'text': a.get('text', ''), 'mode': a.get('mode', 'quick'), 'pos': None, 'time': time.time()})
        READY.wait(0.25)
        if ov:
            ov.show(a.get('mode', 'quick'), tuple(a['pos']) if a.get('pos') else None, activate=False)
    elif t == 'login':
        threading.Thread(target=start_login, daemon=True).start()
    elif t == 'chrome-ext':      # поставить расширение входа в Chrome игрока автоматически (tools/chrome-extension-install.ps1)
        if ov:
            ov.hide(refocus=False)
        threading.Thread(target=install_chrome_ext, daemon=True).start()
    elif t == 'logout':
        STATE['cfg']['poesessid'] = ''
        save_config(STATE['cfg'])
        broadcast('config', STATE['cfg'])
    elif t == 'quit':
        threading.Thread(target=shutdown, daemon=True).start()
    return {'ok': True}


_sess_checked = {}   # значение -> (время проверки, вошёл ли)


def accept_session(sess, source):
    """Проверить сессию (вошёл ли игрок) и сохранить. Анонимную сессию проверяем не чаще раза в 10 минут."""
    sess = (sess or '').strip()
    print(time.strftime('%H:%M:%S'), 'вход из', source, '— сессия', 'есть' if sess else 'пустая')
    if not sess or len(sess) > 200:
        return {'status': 'пустая сессия'}
    cfg = STATE['cfg']
    if sess == cfg.get('poesessid'):
        return {'status': 'вход уже передан ✓'}
    t, ok = _sess_checked.get(sess, (0, False))
    if time.time() - t > 600:
        import login
        ok = login.session_valid(sess, UA)
        _sess_checked[sess] = (time.time(), ok)
    if not ok:
        return {'status': 'в Chrome не выполнен вход на pathofexile.com'}
    cfg['poesessid'] = sess
    cfg['sessionSource'] = source
    save_config(cfg)
    broadcast('config', cfg)
    broadcast('notice', {'text': 'Вход из Chrome получен: лимиты трейда теперь по аккаунту'})
    return {'status': 'вход передан прайсчекеру ✓'}


def chrome_ext_installed():
    """Расширение входа уже стоит в каком-нибудь профиле Chrome?"""
    base = os.path.expandvars(r'%LOCALAPPDATA%\Google\Chrome\User Data')
    ext = os.path.join(ROOT, 'chrome-extension').lower()
    try:
        for prof in os.listdir(base):
            f = os.path.join(base, prof, 'Secure Preferences')
            if os.path.exists(f):
                st = json.load(open(f, encoding='utf8')).get('extensions', {}).get('settings', {})
                if any((v.get('path') or '').lower() == ext for v in st.values()):
                    return True
    except (OSError, ValueError):
        pass
    return False


def install_chrome_ext():
    if chrome_ext_installed():
        return broadcast('notice', {'text': 'Расширение уже стоит в Chrome — вход передаётся сам. Если входа нет, войдите на pathofexile.com в Chrome.'})
    broadcast('notice', {'text': 'Ставлю расширение входа в Chrome (откроется страница расширений на пару секунд)…'})
    ps = os.path.join(ROOT, 'tools', 'chrome-extension-install.ps1')
    try:
        out = subprocess.run(['powershell', '-NoProfile', '-STA', '-ExecutionPolicy', 'Bypass', '-File', ps],
                             capture_output=True, timeout=90, creationflags=0x08000000).stdout
        last = (out.decode('cp866', 'replace').strip().splitlines() or [''])[-1]
    except Exception as e:
        last = 'ОШИБКА: %s' % e
    time.sleep(2)
    if chrome_ext_installed():
        broadcast('notice', {'text': 'Расширение установлено — вход из Chrome будет передан через несколько секунд.'})
    else:
        broadcast('notice', {'text': 'Не получилось поставить автоматически (%s). Вручную: chrome://extensions → «Режим разработчика» → «Загрузить распакованное» → папка chrome-extension.' % last})


_login_lock = threading.Lock()


def start_login():
    if not _login_lock.acquire(blocking=False):
        return broadcast('notice', {'text': 'Окно входа уже открыто'})
    try:
        import login, overlay
        exe = next((b for b in overlay.BROWSERS if os.path.exists(b)), None)
        broadcast('notice', {'text': 'Откроется окно pathofexile.com — войдите (паролем или через Steam). Пароль программа не видит, окно закроется само.'})
        ov = HOST.get('overlay')
        if ov:
            ov.hide(refocus=False)

        def done(sess, text):
            if sess:
                STATE['cfg']['sessionSource'] = 'site'
                STATE['cfg']['poesessid'] = sess
                save_config(STATE['cfg'])
                broadcast('config', STATE['cfg'])
                broadcast('notice', {'text': 'Вход выполнен: лимиты трейда теперь по аккаунту'})
            else:
                broadcast('notice', {'text': 'Вход не выполнен: ' + text})
        login.run(exe, UA, done)
    except Exception as e:
        broadcast('notice', {'text': 'Ошибка входа: %s' % e})
    finally:
        _login_lock.release()


def shutdown():
    time.sleep(0.2)
    ov = HOST.get('overlay')
    if ov:
        ov.close()
    os._exit(0)


class Server(ThreadingHTTPServer):
    daemon_threads = True

    def handle_error(self, request, client_address):
        if not isinstance(sys.exc_info()[1], (ConnectionError, TimeoutError)):   # окно закрыло соединение — не ошибка
            super().handle_error(request, client_address)


def serve():
    srv = Server(('127.0.0.1', PORT), Handler)
    srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


GUIDE_ZONES = set()


def guide_zones():
    try:
        g = json.load(open(os.path.join(UI, 'data', 'guide.json'), encoding='utf8'))
        return set(g['zones']) | set(g.get('alias', {}))
    except (OSError, ValueError, KeyError):
        return set()


def on_area(a):
    """Игрок вошёл в зону (строка журнала): окну гайда — какую зону показать, хосту — нужно ли окно."""
    a = dict(a, t=time.time())
    STATE['area'] = a
    broadcast('area', dict(a, char=STATE.get('char')))
    g = HOST.get('guide')
    if g:
        g.set_area(a['id'] in GUIDE_ZONES)


def on_level(c):
    """Персонаж получил уровень — гайд пересчитает, есть ли штраф опыта в этой зоне."""
    STATE['char'] = c
    if STATE.get('area'):
        broadcast('area', dict(STATE['area'], char=c))


def start_runes(overlay, keys):
    """Цены наград камня рун: наблюдатель за панелью + своё окно с ценами."""
    import runes
    try:
        ro = overlay.RuneOverlay(STATE, PORT, RUNE_TITLE, 'runes.html?overlay=1')
        ro.start()
    except Exception as e:
        print('руны: окно не открылось', e)
        return
    HOST['runes'] = ro
    keys.runes = ro

    def ocr_get():
        import ocr
        if not keys.ocr:
            keys.ocr = ocr.Ocr('ru' if STATE['cfg'].get('lang', 'ru') == 'ru' else 'en-US')
        return keys.ocr

    def on_rows(rows, box):
        # номер раскладки: пока главное окно считает цены, панель могла перечитаться — старые ответы отбрасываем
        STATE['rune_seq'] = STATE.get('rune_seq', 0) + 1
        STATE['rune_ys'] = ro.layout(box, rows) or []
        if not rows:
            ro.set_pills([])
        print(time.strftime('%H:%M:%S'), 'руны:', [(r['name'], r['qty']) for r in rows])
        broadcast('runes', {'seq': STATE['rune_seq'], 'rows': [{'name': r['name'], 'qty': r['qty']} for r in rows]})

    runes.RuneWatch(STATE, ocr_get, on_rows).start()


def start_guide(overlay, keys, ov):
    import logwatch
    GUIDE_ZONES.update(guide_zones())
    path = logwatch.find_log(STATE['cfg'].get('clientLog', ''))
    if not path:
        print('гайд: журнал игры Client.txt не найден — укажите clientLog в config.json')
        return
    last = logwatch.last_area(path)
    lv = logwatch.last_level(path)
    if lv and time.time() - lv['t'] < 6 * 3600:    # старое повышение — скорее другой персонаж, не показываем
        STATE['char'] = lv
    if last:
        STATE['area'] = dict(last, t=time.time())
    try:
        g = overlay.GuideOverlay(STATE, PORT, GUIDE_TITLE, 'guide.html?overlay=1')
        g.main = ov.hwnd
        g.start()
    except Exception as e:
        print('гайд: окно не открылось', e)
        return
    HOST['guide'] = g
    keys.guide = g
    if last:
        g.set_area(last['id'] in GUIDE_ZONES)
    logwatch.LogWatch(path, on_area, on_level).start()
    print('гайд: журнал', path, 'зона', last and last['id'])


def quit_app():
    """Выход из трея: закрыть окна (Edge) и процесс распознавания, затем завершиться."""
    import winapi as wa
    for name in ('overlay', 'guide', 'runes'):
        w = HOST.get(name)
        if not w:
            continue
        try:
            if w.hwnd:
                wa.user32.PostMessageW(w.hwnd, 0x0010, 0, 0)     # WM_CLOSE
            w.close()
        except Exception:
            pass
    k = HOST.get('keys')
    if k and getattr(k, 'ocr', None):
        k.ocr.close()
    print('---', time.strftime('%Y-%m-%d %H:%M:%S'), 'выход из трея')
    threading.Timer(0.8, lambda: os._exit(0)).start()


def main():
    os.makedirs(CACHE, exist_ok=True)
    _load_rl()
    if sys.stdout is None or 'pythonw' in sys.executable.lower():
        # без консоли (pythonw) пишем всё в журнал, иначе ошибки не увидеть
        log = open(os.path.join(CACHE, 'app.log'), 'a', encoding='utf8', buffering=1)
        sys.stdout = sys.stderr = log
        print('---', time.strftime('%Y-%m-%d %H:%M:%S'), 'запуск')
    try:
        serve()
    except OSError:
        print('Порт %d занят — прайсчекер уже запущен?' % PORT)
        if '--quiet' not in sys.argv:
            import ctypes
            ctypes.windll.user32.MessageBoxW(None, 'Прайсчекер уже запущен — его значок в трее, справа внизу у часов.\n'
                                             'Если значка нет, программа занята другим процессом на порту %d.' % PORT,
                                             'PoE2 Прайсчекер', 0x40)
        sys.exit(1)
    if '--server' in sys.argv:
        print('Интерфейс: http://127.0.0.1:%d/' % PORT)
        while True:
            time.sleep(3600)
    import overlay
    ov = overlay.Overlay(STATE, PORT, TITLE)
    HOST['overlay'] = ov
    keys = overlay.Keys(STATE, ov, broadcast, READY)
    HOST['keys'] = keys
    ov.start()
    start_guide(overlay, keys, ov)
    start_runes(overlay, keys)

    def greet():
        # показать, что программа запустилась (как уведомление EE2), окно закрывается Esc или ✕
        end = time.time() + 20
        while time.time() < end and not _clients:   # ждём, пока окно подключится к событиям
            time.sleep(0.2)
        time.sleep(0.8)
        broadcast('open', {'view': 'welcome'})
        ov.show('welcome', activate=False)   # фокус у игры не отнимаем
        time.sleep(8)
        if ov.mode == 'welcome' and not ov.was_active:
            ov.hide(refocus=False)
    if '--quiet' not in sys.argv:
        threading.Thread(target=greet, daemon=True).start()
    try:
        import tray
        HOST['tray'] = tray.start(STATE, keys, ov, HOST, save_config, broadcast, quit_app)
        threading.Thread(target=tray.ensure_start_menu, daemon=True).start()
    except Exception as e:
        print('трей: не запустился', e)
    keys.loop()   # главный цикл: горячие клавиши и слежение за окнами


if __name__ == '__main__':
    main()

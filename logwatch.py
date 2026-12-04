"""Слежение за журналом игры Client.txt: в какую зону вошёл игрок.

Игра при каждом входе в зону пишет строку
    2026/12/04 16:18:09 3157234 2caa22f9 [DEBUG Client 3752] Generating level 65 area "HideoutCanal" with seed 1
Идентификатор зоны (G1_1, P2_Town…) не зависит от языка клиента. Память и трафик игры не трогаем — только этот файл,
как PoE Overlay II и Exiled Exchange 2.
"""
import os, re, threading, time

RE_GEN = re.compile(r'Generating level (\d+) area "([^"]+)" with seed (\d+)')
# «: Tutusik (Инферналист) достигает 95 уровня» / «: Tutusik (Infernalist) is now level 95»
RE_LVL = re.compile(r'\] : (.+?) \(([^)]+)\) (?:достигает (\d+) уровня|is now level (\d+))')
RE_TIME = re.compile(r'^(\d{4})/(\d\d)/(\d\d) (\d\d):(\d\d):(\d\d)')


def parse_level(line):
    m = RE_LVL.search(line)
    if not m:
        return None
    t = RE_TIME.match(line)
    ts = time.mktime(tuple(int(x) for x in t.groups()) + (0, 0, -1)) if t else time.time()
    return {'name': m.group(1), 'cls': m.group(2), 'level': int(m.group(3) or m.group(4)), 't': ts}


CANDIDATES = [
    r'C:\Program Files (x86)\Steam\steamapps\common\Path of Exile 2\logs\Client.txt',
    r'C:\Program Files (x86)\Grinding Gear Games\Path of Exile 2\logs\Client.txt',
    r'C:\Program Files\Grinding Gear Games\Path of Exile 2\logs\Client.txt',
    r'D:\SteamLibrary\steamapps\common\Path of Exile 2\logs\Client.txt',
    r'E:\SteamLibrary\steamapps\common\Path of Exile 2\logs\Client.txt',
    r'D:\Games\Path of Exile 2\logs\Client.txt',
]


def find_log(configured=''):
    if configured and os.path.isfile(configured):
        return configured
    for p in CANDIDATES:
        if os.path.isfile(p):
            return p
    # библиотеки Steam на других дисках
    vdf = r'C:\Program Files (x86)\Steam\steamapps\libraryfolders.vdf'
    try:
        for m in re.finditer(r'"path"\s+"([^"]+)"', open(vdf, encoding='utf8', errors='replace').read()):
            p = os.path.join(m.group(1).replace('\\\\', '\\'), 'steamapps', 'common', 'Path of Exile 2', 'logs', 'Client.txt')
            if os.path.isfile(p):
                return p
    except OSError:
        pass
    return None


def parse(line):
    m = RE_GEN.search(line)
    if not m:
        return None
    return {'id': m.group(2), 'level': int(m.group(1)), 'seed': int(m.group(3))}


def last_area(path, tail=2_000_000):
    """Последняя зона из хвоста журнала — чтобы гайд знал, где игрок, сразу после запуска программы."""
    try:
        with open(path, 'rb') as f:
            f.seek(0, 2)
            size = f.tell()
            f.seek(max(0, size - tail))
            data = f.read().decode('utf8', errors='replace')
    except OSError:
        return None
    found = None
    for line in data.splitlines():
        a = parse(line)
        if a:
            found = a
    return found


def last_level(path, tail=8_000_000):
    """Последнее повышение уровня персонажа из хвоста журнала."""
    try:
        with open(path, 'rb') as f:
            f.seek(0, 2)
            f.seek(max(0, f.tell() - tail))
            data = f.read().decode('utf8', errors='replace')
    except OSError:
        return None
    found = None
    for line in data.splitlines():
        if 'уровня' in line or 'is now level' in line:
            c = parse_level(line)
            if c:
                found = c
    return found


class LogWatch:
    """Читает новые строки журнала раз в 0,3 с и зовёт on_area(area) при входе в зону."""

    def __init__(self, path, on_area, on_level=None):
        self.path, self.on_area, self.on_level = path, on_area, on_level
        self.stop = False

    def start(self):
        threading.Thread(target=self.run, daemon=True).start()

    def run(self):
        pos = None
        buf = b''
        while not self.stop:
            try:
                size = os.path.getsize(self.path)
                if pos is None or size < pos:     # первый запуск — с конца; журнал обрезали — сначала
                    pos = size if pos is None else 0
                if size > pos:
                    with open(self.path, 'rb') as f:
                        f.seek(pos)
                        chunk = f.read(size - pos)
                    pos = size
                    buf += chunk
                    *lines, buf = buf.split(b'\n')
                    for raw in lines:
                        line = raw.decode('utf8', errors='replace')
                        c = self.on_level and parse_level(line)
                        if c:
                            try:
                                self.on_level(c)
                            except Exception as e:
                                print('гайд: ошибка', e)
                        a = parse(line)
                        if a:
                            try:
                                self.on_area(a)
                            except Exception as e:
                                print('гайд: ошибка', e)
            except OSError:
                pass
            time.sleep(0.3)

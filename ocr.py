"""Чтение предмета на земле с экрана: игра не копирует предметы с пола (Ctrl+C работает только в сумке и тайнике),
поэтому при зажатом Alt снимаем экран и распознаём встроенным OCR Windows подпись под курсором и «Размер стопки» в подсказке."""
import os, re, subprocess, threading, time

import paths
ROOT = paths.APP
TMP = os.path.join(paths.CACHE, 'ocr')


class Ocr:
    def __init__(self, lang='ru'):
        self.lang = lang
        self.proc = None
        self.lock = threading.Lock()
        self.n = 0

    def _start(self):
        os.makedirs(TMP, exist_ok=True)
        self.proc = subprocess.Popen(
            ['powershell', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', os.path.join(ROOT, 'tools', 'ocr_server.ps1'), self.lang],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, creationflags=0x08000000)
        first = self.proc.stdout.readline().decode('utf8', errors='replace').strip()
        if first != '<<READY>>':
            raise RuntimeError('OCR не запустился: ' + first)

    def lines(self, image, scale=1):
        """[(текст, (x, y, w, h))] для картинки PIL."""
        with self.lock:
            if not self.proc or self.proc.poll() is not None:
                self._start()
            self.n = (self.n + 1) % 8     # Windows держит файл открытым ещё миг — пишем по кругу в разные
            path = os.path.join(TMP, 'shot%d.png' % self.n)
            image.save(path)
            self.proc.stdin.write(('%s\t%d\n' % (path, scale)).encode('utf8'))
            self.proc.stdin.flush()
            out = []
            while True:
                raw = self.proc.stdout.readline()
                if not raw:
                    self.proc = None
                    break
                s = raw.decode('utf8', errors='replace').rstrip('\r\n')
                if s == '<<END>>':
                    break
                if s.startswith('<<ERR>>') or '\t' not in s:
                    continue
                text, box = s.rsplit('\t', 1)
                out.append((text, tuple(int(v) for v in box.split(','))))
            return out

    def close(self):
        if self.proc and self.proc.poll() is None:
            self.proc.kill()


def read_ground(ocr, cx, cy, on_name=None):
    """Подпись предмета под курсором и размер стопки из подсказки. -> {'name', 'stack', 'max'} или None.
    on_name(name) зовётся сразу после подписи — плашку можно показать, не дожидаясь стопки."""
    from PIL import ImageGrab
    shot = ImageGrab.grab()
    W, H = shot.size
    # подпись: полоса вокруг курсора; крупный текст на цветной плашке — увеличиваем вдвое для точности
    band = shot.crop((max(0, cx - 420), max(0, cy - 24), min(W, cx + 420), min(H, cy + 24)))
    name, best = None, 1e9
    for text, (x, y, w, h) in ocr.lines(band, 2):
        x += max(0, cx - 420)
        d = 0 if x <= cx <= x + w else min(abs(cx - x), abs(cx - x - w))
        if d < best and len(text) >= 3:
            name, best = text, d
    if not name or best > 60:
        return None
    if on_name:
        on_name(name.strip())
    # подсказка с «Размер стопки» — где угодно на экране (игра ставит её у края), уменьшенный снимок читается быстро
    stack = mx = None
    time.sleep(0.12)                 # подсказка игры появляется с задержкой — снимаем заново
    L = ocr.lines(ImageGrab.grab(), 1)
    for text, (x, y, w, h) in L:
        if not re.search(r'Размер\s*стопки|Stack\s*Size', text, re.I):
            continue
        # «1/10» игра рисует другим цветом — это отдельная строка правее на той же высоте
        cand = [text] + [t for t, (x2, y2, w2, h2) in sorted(L, key=lambda r: r[1][0])
                         if x2 >= x + w - 5 and abs((y2 + h2 / 2) - (y + h / 2)) < max(h, 10)]
        m = re.search(r'(\d[\d\s,]*)\s*/\s*(\d+)', ' '.join(cand))
        if m:
            stack, mx = int(re.sub(r'\D', '', m.group(1))), int(m.group(2))
        break
    return {'name': name.strip(), 'stack': stack, 'max': mx}

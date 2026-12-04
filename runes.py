"""Панель «Рунотворческие комбинации» (Runeshape Combinations, механика Рун Альдура): награды за камень рун.
Игра не отдаёт их текстом — снимаем левую часть экрана, распознаём строки «Название (кол-во)» и
сообщаем окну, где какая строка, чтобы рядом нарисовать цены. Идея — RuneshapePriceChecker (Barragek0).

Расклад панели при высоте экрана 1080 (интерфейс игры масштабируется по высоте и прижат к левому краю):
заголовок ~y 125, строки по 47 px с y 152, текст строки прижат вправо к x ~540."""
import re, threading, time
import winapi as wa

BASE_H = 1080
REGION = (40, 100, 549, 740)          # куда смотрим, в координатах экрана 1920×1080 относительно игры
ROW1 = (200, 152, 520, 166)           # верх первой строки-пергамента — светлый
TITLE = (200, 118, 520, 146)          # полоса заголовка — темнее строк
RE_TITLE = re.compile(r'ческ|комби|комб|combin|runeshape', re.I)
RE_ROW_RU = re.compile(r'^(.*?\S)\s*[\(\[{]\s*([\dОоOlI|]{1,3})\s*[\)\]}]?\s*\)?$')
RE_ROW_EN = re.compile(r'^([\dОоOlI|]{1,3})\s*[xх×]\s*(.+)$', re.I)


def _num(s):
    return int(s.translate(str.maketrans('ОоOlI|', '000111')) or 1)


def parse_row(text):
    """«Сфера царей (3)» / «2x Artificer's Orb» -> (название, количество) или None."""
    t = text.strip().strip('.,;:')
    m = RE_ROW_EN.match(t)
    if m:
        return m.group(2).strip(), _num(m.group(1))
    m = RE_ROW_RU.match(t)
    if m:
        return m.group(1).strip(' -'), _num(m.group(2))
    return None


def _mean(img, box):
    from PIL import ImageStat
    return ImageStat.Stat(img.crop(box).convert('L')).mean[0]


class RuneWatch:
    """Раз в ~0,35 с, пока игра спереди: открыта ли панель (дёшево, по яркости); если открыта и картинка
    изменилась — распознаём строки и зовём on_rows(rows, box). Закрылась — on_rows([], None)."""

    def __init__(self, state, ocr_get, on_rows):
        self.state, self.ocr_get, self.on_rows = state, ocr_get, on_rows
        self.open = False
        self.streak = 0
        self.sig = None
        self.rows = []
        self.ok_title = False

    def start(self):
        threading.Thread(target=self.run, daemon=True).start()

    def run(self):
        while True:
            try:
                self.step()
            except Exception as e:
                print('руны: ошибка', e)
                time.sleep(1)
            time.sleep(0.35 if self.open else 0.5)

    @staticmethod
    def _same(a, b):
        """Те же строки? Распознавание иногда путает букву («гуна» вместо «Руна») — это не новая панель,
        иначе каждая такая ошибка заново запускает уточнение цен по трейду."""
        import difflib
        if len(a) != len(b):
            return False
        return all(x['qty'] == y['qty'] and abs(x['y'] - y['y']) < 8 and
                   difflib.SequenceMatcher(None, x['name'].lower(), y['name'].lower()).ratio() > 0.8 for x, y in zip(a, b))

    def _close(self):
        if self.open:
            self.open, self.sig, self.rows, self.ok_title = False, None, [], False
            self.on_rows([], None)
        self.streak = 0

    def step(self):
        cfg = self.state['cfg']
        fg = wa.foreground()
        if not cfg.get('runePrices', True) or wa.window_title(fg) != cfg['windowTitle']:
            if self.open and wa.window_title(fg) != cfg['windowTitle']:
                return          # игра в фоне — оставляем как есть (окно цен само спрячется)
            return self._close()
        l, t, r, b = wa.rect(fg)
        k = (b - t) / BASE_H
        box = (int(l + REGION[0] * k), int(t + REGION[1] * k), int(l + REGION[2] * k), int(t + REGION[3] * k))
        from PIL import ImageGrab
        img = ImageGrab.grab(box, all_screens=True)
        rel = lambda bx: tuple(int((v - o) * k) for v, o in zip(bx, (REGION[0], REGION[1], REGION[0], REGION[1])))
        bright = _mean(img, rel(ROW1)) > 130 and 55 < _mean(img, rel(TITLE)) < 130
        if not bright:
            self.streak = 0
            return self._close()
        self.streak += 1
        if not self.open and self.streak < 2:
            return
        # подпись картинки: мелкая серая копия — распознаём заново, только если что-то поменялось
        sig = list(img.convert('L').resize((40, 48)).getdata())
        if self.open and self.sig and sum(abs(a - b2) for a, b2 in zip(sig, self.sig)) / len(sig) < 3:
            return
        self.sig = sig
        lines = self.ocr_get().lines(img, 2)
        if not self.ok_title:
            if not any(RE_TITLE.search(tx) for tx, (x, y, w, h) in lines if y < 60 * k):
                self.sig = None
                return          # светлое, но не та панель
            self.ok_title = True
        rows = []
        for tx, (x, y, w, h) in lines:
            if y < 45 * k:
                continue        # заголовок
            p = parse_row(tx)
            if not p or len(p[0]) < 3:
                continue
            rows.append({'name': p[0], 'qty': p[1], 'y': box[1] + y + h // 2, 'h': int(40 * k), 'right': box[0] + x + w})
        rows.sort(key=lambda r: r['y'])
        self.open = True
        if not self._same(rows, self.rows):
            self.rows = rows
            # правый край строк панели — от него ставим цены; верх и масштаб — для раскладки окна
            self.on_rows(rows, {'x': int(l + 548 * k), 'top': box[1], 'k': k, 'game': fg})

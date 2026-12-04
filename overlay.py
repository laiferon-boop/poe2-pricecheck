"""Окно поверх игры (Edge в режиме приложения, без рамки) и цикл горячих клавиш."""
import ctypes, math, os, queue, shutil, subprocess, threading, time
from ctypes import wintypes as W
import winapi as wa

import paths
ROOT = paths.APP
BROWSERS = [
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    os.path.expandvars(r'%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe'),
]
AWAY_PX = 140   # насколько увести мышь от предмета, чтобы окно оценки закрылось само


class Overlay:
    def __init__(self, state, port, title):
        self.state, self.port, self.title = state, port, title
        self.hwnd = None
        self.proc = None
        self.mode = None          # price / locked / info / settings
        self.check_pos = None     # где стояла мышь при нажатии
        self.pinned = False       # игрок работает с окном — не прятать при уходе мыши
        self.was_active = False
        self.game = None
        self.frame_top = 30       # высота заголовка Edge в пикселях (страница сообщает точное значение)
        self.frame_side = 0
        self.quick_h = 220
        self.ground_h = 64
        self.ground_pos = None
        self.geom = [0, 0, 0, 0]
        self.shown_at = 0
        self.entered = False
        self.last_inside = 0
        self.lock = threading.RLock()

    # --- запуск окна ---
    def start(self):
        exe = next((b for b in BROWSERS if os.path.exists(b)), None)
        if not exe:
            raise RuntimeError('Не найден Edge или Chrome — окно показать нечем')
        cfg = self.state['cfg']
        prof = os.path.join(paths.CACHE, 'browser')
        if self._find():
            # окно осталось от прошлого запуска (программу закрыли аварийно) — берём его, оно само переподключится
            wa.make_overlay(self.hwnd)
            wa.user32.ShowWindow(self.hwnd, 4)
            wa.hide(self.hwnd)
            return
        self.proc = subprocess.Popen([
            exe, '--app=http://127.0.0.1:%d/?overlay=1' % self.port, '--user-data-dir=' + prof,
            '--no-first-run', '--no-default-browser-check', '--disable-features=Translate,msEdgeSidebarV2,msHubApps,CalculateNativeWinOcclusion',
            '--disable-backgrounding-occluded-windows',
            '--window-size=%d,%d' % (cfg['width'], cfg['height']), '--window-position=-20000,-20000',
            '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
            '--disable-gpu-compositing', '--disable-direct-composition',   # иначе полупрозрачное окно остаётся пустым
        ])
        end = time.time() + 20
        while time.time() < end and not self.hwnd:
            time.sleep(0.2)
            self._find()
        if not self.hwnd:
            raise RuntimeError('Окно прайсчекера не появилось')
        wa.make_overlay(self.hwnd)
        wa.user32.ShowWindow(self.hwnd, 4)   # показано всегда, но за экраном
        wa.hide(self.hwnd)

    def _find(self):
        hs = wa.find_windows(lambda h: wa.window_title(h) == self.title)
        self.hwnd = hs[0] if hs else None
        return self.hwnd

    def alive(self):
        return bool(self.hwnd) and bool(wa.user32.IsWindow(self.hwnd))

    def ensure(self):
        if not self.alive():
            self.hwnd = None
            if self.proc and self.proc.poll() is None:
                self._find()
            if not self.hwnd:
                self.start()

    # --- показ ---
    def show(self, mode, pos=None, activate=False):
        """quick — маленькое окно под курсором, живёт, пока над ним мышь; остальные — до кнопки «закрыть»."""
        with self.lock:
            self.ensure()
            cfg = self.state['cfg']
            cx, cy = pos or wa.cursor()
            l, t, r, b = wa.work_area(cx, cy)
            if mode == 'ground':
                w, h = int(cfg.get('groundWidth', 240)), int(self.ground_h or 64)
                # над подписью предмета: курсор стоит на подписи, плашка — чуть выше, по центру
                x, y = cx - w // 2, cy - h - 26
            elif mode == 'quick':
                w, h = int(cfg.get('quickWidth', 380)), int(self.quick_h or 220)
                # курсор оказывается внутри окна у левого верхнего угла — окно «под рукой»
                x, y = cx - 28, cy - 28
            else:
                w, h = cfg['width'], min(cfg['height'], b - t)
                if mode in ('settings', 'welcome'):
                    x, y = l + (r - l - w) // 2, t + (b - t - h) // 2
                else:
                    # предмет справа (инвентарь) — окно слева от него, и наоборот; как в EE2
                    x = cx - w - 40 if cx > (l + r) // 2 else cx + 40
                    y = t + (b - t - h) // 2
            x = max(l, min(x, r - w))
            y = max(t, min(y, b - h))
            if mode == 'ground' and self.mode == 'ground' and self.geom == [x, y, w, h] and self.visible():
                return      # плашка уже стоит здесь — не трогаем окно
            fg = wa.foreground()
            if fg != self.hwnd and wa.window_title(fg) == cfg['windowTitle']:
                self.game = fg
            self.mode = mode
            self.geom = [x, y, w, h]
            self.shown_at = time.time()
            self.entered = False
            self.last_inside = 0
            wa.show_at(self.hwnd, x, y, w, h, activate, top=self.frame_top, side=self.frame_side,
                       alpha=255 * float(cfg.get('opacity', 0.9)))

    def resize(self, height):
        """Быстрое окно подгоняется по высоте содержимого (страница сообщает её после отрисовки)."""
        with self.lock:
            if not height:
                return
            self.quick_h = max(80, min(int(height), 700))
            if self.mode != 'quick' or not self.visible():
                return
            x, y, w, _ = self.geom
            l, t, r, b = wa.work_area(x + 10, y + 10)
            h = min(self.quick_h, b - t)
            y = max(t, min(y, b - h))
            self.geom = [x, y, w, h]
            wa.show_at(self.hwnd, x, y, w, h, False, top=self.frame_top, side=self.frame_side,
                       alpha=255 * float(self.state['cfg'].get('opacity', 0.9)))

    def set_frame(self, top, side=0):
        if 8 <= top <= 120 and 0 <= side <= 30:
            self.frame_top, self.frame_side = int(top), int(side)

    def hide(self, refocus=True):
        with self.lock:
            if self.hwnd and wa.visible(self.hwnd):
                wa.hide(self.hwnd)
                if refocus and self.game and wa.user32.IsWindow(self.game):
                    wa.force_foreground(self.game)
            self.mode = None

    def visible(self):
        return self.alive() and wa.visible(self.hwnd)

    def close(self):
        if self.proc and self.proc.poll() is None:
            self.proc.terminate()

    # --- вызывается из цикла клавиш (~40 раз в секунду, пока активна игра) ---
    def tick(self, fg, game_active):
        """Само закрывается только быстрое окно: когда мышь ушла с него. Остальные — только кнопкой/Esc."""
        if self.mode == 'ground' and self.visible():
            x, y = wa.cursor()
            gx, gy = self.ground_pos or (x, y)
            if not wa.is_down(wa.VK['ALT']) or abs(x - gx) > 90 or abs(y - gy) > 50:
                self.hide(refocus=False)
            return
        if self.mode != 'quick' or not self.visible():
            return
        x, y = wa.cursor()
        l, t, r, b = wa.rect(self.hwnd)
        t += self.frame_top   # верх окна — срезанный заголовок Edge, его не считаем
        inside = l - 2 <= x <= r + 2 and t - 2 <= y <= b + 2
        now = time.time()
        if inside:
            self.entered, self.last_inside = True, now
        elif self.entered and now - self.last_inside > 0.12:
            self.hide(refocus=False)
        elif not self.entered and now - self.shown_at > 1.5:
            self.hide(refocus=False)


class Keys:
    """Горячие клавиши (RegisterHotKey) — включены только пока активно окно игры, как в EE2."""

    def __init__(self, state, overlay, broadcast, ready=None):
        self.state, self.ov, self.broadcast = state, overlay, broadcast
        self.ready = ready or threading.Event()
        self.registered = False
        self.actions = {}
        self.tasks = queue.Queue()
        self.dirty = True
        self.errors = []
        self.guide = None         # окно гайда по кампании (GuideOverlay), если включено
        self.runes = None         # цены наград камня рун (RuneOverlay)
        self.g_rest = None        # Alt над предметом на земле: где остановилась мышь
        self.g_done = None
        self.g_last = 0
        self.g_text = None
        self.g_busy = False
        self.ocr = None           # распознавание экрана (предметы на земле)
        if state['cfg'].get('groundPrice', True):
            threading.Thread(target=self._warm_ocr, daemon=True).start()

    def _warm_ocr(self):
        """Запустить распознавание заранее: первый запуск PowerShell — больше секунды."""
        try:
            import ocr
            o = ocr.Ocr('ru' if self.state['cfg'].get('lang', 'ru') == 'ru' else 'en-US')
            o._start()
            self.ocr = o
        except Exception as e:
            print('земля: распознавание не запустилось', e)

    def reload(self):
        self.dirty = True

    def run_later(self, fn):
        self.tasks.put(fn)

    def _build(self):
        cfg = self.state['cfg']
        acts, errs = [], []
        for name, hk in cfg.get('hotkeys', {}).items():
            acts.append((hk, ('hotkey', name)))
        for c in cfg.get('commands', []):
            if c.get('hotkey'):
                acts.append((c['hotkey'], ('chat', c)))
        for s in cfg.get('stashSearches', []):
            if s.get('hotkey'):
                acts.append((s['hotkey'], ('stash', s)))
        out = {}
        for i, (hk, act) in enumerate(acts):
            try:
                p = wa.parse_hotkey(hk)
            except ValueError as e:
                errs.append(str(e))
                continue
            if p:
                out[i + 1] = (p, act, hk)
        self.actions, self.errors = out, errs

    def _register(self):
        bad = []
        for hid, ((mods, vk), _, hk) in self.actions.items():
            if not wa.user32.RegisterHotKey(None, hid, mods | wa.MOD_NOREPEAT, vk):
                bad.append(hk)
        self.registered = True
        print(time.strftime('%H:%M:%S'), 'клавиши включены (игра активна)', 'занято: ' + ', '.join(bad) if bad else '')
        if bad:
            self.broadcast('notice', {'text': 'Клавиши заняты другой программой: ' + ', '.join(bad)})

    def _unregister(self):
        for hid in self.actions:
            wa.user32.UnregisterHotKey(None, hid)
        self.registered = False

    def loop(self):
        msg = W.MSG()
        while True:
            if self.dirty:
                if self.registered:
                    self._unregister()
                self._build()
                self.dirty = False
            fg = wa.foreground()
            game_active = wa.window_title(fg) == self.state['cfg']['windowTitle']
            if game_active and not self.registered:
                self._register()
            elif not game_active and self.registered:
                self._unregister()
            while wa.user32.PeekMessageW(ctypes.byref(msg), None, 0, 0, 1):
                if msg.message == wa.WM_HOTKEY:
                    print(time.strftime('%H:%M:%S'), 'нажата клавиша', msg.wParam, msg.wParam in self.actions)
                if msg.message == wa.WM_HOTKEY and msg.wParam in self.actions:
                    try:
                        self._fire(self.actions[msg.wParam][1])
                    except Exception as e:
                        self.broadcast('notice', {'text': 'Ошибка: %s' % e})
            while not self.tasks.empty():
                try:
                    self.tasks.get_nowait()()
                except Exception as e:
                    self.broadcast('notice', {'text': 'Ошибка: %s' % e})
            if game_active:
                try:
                    self.ground_tick()
                except Exception as e:
                    print('земля: ошибка', e)
            try:
                self.ov.tick(fg, game_active)
            except Exception:
                pass
            if self.guide:
                try:
                    self.guide.tick(fg, game_active)
                except Exception:
                    pass
            if self.runes:
                try:
                    self.runes.tick(fg, game_active)
                except Exception:
                    pass
            # ждём сообщение (горячую клавишу) или 25/100 мс — клавиша обрабатывается сразу, без задержки цикла
            wa.user32.MsgWaitForMultipleObjects(0, None, False, 25 if game_active else 100, 0x04FF)

    def ground_tick(self):
        """Alt зажат, мышь остановилась на новом месте — копируем предмет под курсором (Ctrl при зажатом Alt =
        Ctrl+Alt+C, как в EE2). Окно разбирает текст и само просит показать плашку, если у предмета есть цена."""
        cfg = self.state['cfg']
        if not cfg.get('groundPrice', True):
            return
        alt = wa.is_down(wa.VK['ALT']) and not wa.is_down(wa.VK['CTRL']) and not wa.is_down(wa.VK['SHIFT'])
        now = time.time()
        if not alt:
            self.g_rest = None
            self.g_done = None
            return
        if self.ov.visible() and self.ov.mode not in ('ground', 'quick'):
            return      # открыта полная оценка — не мешаем
        pos = wa.cursor()
        if not self.g_rest or abs(pos[0] - self.g_rest[0]) > 3 or abs(pos[1] - self.g_rest[1]) > 3:
            self.g_rest = (pos[0], pos[1], now)      # мышь движется — ждём остановки
            return
        if now - self.g_rest[2] < 0.15 or now - self.g_last < 0.3:
            return
        if self.g_done and abs(pos[0] - self.g_done[0]) < 14 and abs(pos[1] - self.g_done[1]) < 10:
            return      # здесь уже проверяли
        if self.g_busy:
            return
        self.g_done = pos
        self.g_last = now
        self.g_busy = True
        threading.Thread(target=self._ground_read, args=(pos,), daemon=True).start()

    def _ground_read(self, pos):
        """В сумке игра копирует предмет (Ctrl при зажатом Alt); с земли — нет, тогда читаем подпись с экрана."""
        try:
            cfg = self.state['cfg']
            text = wa.copy_item(advanced=False, timeout=0.15, restore=cfg.get('restoreClipboard', True), keep_alt=True)
            if text:
                if text == self.g_text and self.ov.visible() and self.ov.mode == 'ground':
                    return
                self.g_text = text
                self.ov.ground_pos = pos
                self.broadcast('item', {'text': text, 'mode': 'ground', 'pos': pos, 'time': time.time()})
                return
            import ocr
            if not self.ocr:
                self.ocr = ocr.Ocr('ru' if cfg.get('lang', 'ru') == 'ru' else 'en-US')
            t0 = time.time()
            first = lambda name: self.broadcast('ground', {'name': name, 'stack': None, 'pos': pos})
            self.ov.ground_pos = pos
            g = ocr.read_ground(self.ocr, pos[0], pos[1], on_name=first)
            print(time.strftime('%H:%M:%S'), 'земля: экран', g, '%.2f с' % (time.time() - t0))
            if not g or not wa.is_down(wa.VK['ALT']):
                return
            cur = wa.cursor()
            if abs(cur[0] - pos[0]) > 60 or abs(cur[1] - pos[1]) > 30:
                return      # мышь уже ушла к другому предмету
            self.g_text = None
            self.ov.ground_pos = pos
            self.broadcast('ground', dict(g, pos=pos))
        except Exception as e:
            print('земля: ошибка', e)
        finally:
            self.g_busy = False

    def _fire(self, act):
        kind, data = act
        cfg = self.state['cfg']
        if kind == 'chat':
            self.chat(data.get('text', ''), data.get('send', True))
            return
        if kind == 'stash':
            wa.stash_search(data.get('text', ''))
            return
        if data == 'guide':
            if self.guide:
                self.guide.toggle()
                self.broadcast('notice', {'text': 'Гайд по актам: ' + ('спрятан' if self.guide.off else 'показан')})
            return
        if data == 'settings':
            if self.ov.visible() and self.ov.mode == 'settings':
                self.ov.hide()
            else:
                self.broadcast('open', {'view': 'settings'})
                self.ov.show('settings', activate=True)
            return
        mode = {'price': 'quick', 'priceFull': 'full', 'itemInfo': 'info'}.get(data)
        if not mode:
            return
        pos = wa.cursor()
        text = wa.copy_item(advanced=True, restore=cfg.get('restoreClipboard', True))
        if not text:
            self.broadcast('notice', {'text': 'Предмет не скопировался: наведите мышь на предмет и повторите'})
            return
        self.ready.clear()
        self.broadcast('item', {'text': text, 'mode': mode, 'pos': pos, 'time': time.time()})
        self.ready.wait(0.25)   # окно разбирает предмет за миллисекунды; показываем уже готовым
        self.ov.show(mode, pos, activate=(mode != 'quick'))

    def chat(self, text, send=True):
        if not text:
            return
        game = self.ov.game
        if self.ov.visible():
            self.ov.hide(refocus=True)
            time.sleep(0.08)
        elif game and wa.foreground() != game:
            wa.force_foreground(game)
            time.sleep(0.08)
        wa.paste_in_chat(text, send, restore=self.state['cfg'].get('restoreClipboard', True))


class GuideOverlay(Overlay):
    """Гайд по кампании: узкое окно в правом верхнем углу экрана игры. Фокус у игры не отнимает,
    видно только в зонах кампании и пока игра (или само окно) на переднем плане. Клавиша — показать/спрятать."""

    def __init__(self, state, port, title, url):
        super().__init__(state, port, title)
        self.url = url
        self.want = False          # зона из гайда — окно должно быть видно
        self.off = False           # игрок спрятал клавишей
        self.h = 260
        self.main = None           # окно прайсчекера — когда оно спереди, гайд не прячем

    def start(self):
        exe = next((b for b in BROWSERS if os.path.exists(b)), None)
        if not exe:
            raise RuntimeError('Не найден Edge или Chrome')
        if self._find():
            wa.make_overlay(self.hwnd)
            wa.user32.ShowWindow(self.hwnd, 4)
            wa.hide(self.hwnd)
            return
        prof = os.path.join(paths.CACHE, 'browser')
        w = int(self.state['cfg'].get('guideWidth', 330))
        self.proc = subprocess.Popen([
            exe, '--app=http://127.0.0.1:%d/%s' % (self.port, self.url), '--user-data-dir=' + prof,
            '--no-first-run', '--no-default-browser-check', '--disable-features=Translate,msEdgeSidebarV2,msHubApps,CalculateNativeWinOcclusion',
            '--disable-backgrounding-occluded-windows', '--window-size=%d,%d' % (w, 400), '--window-position=-20000,-20000',
            '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
            '--disable-gpu-compositing', '--disable-direct-composition',
        ])
        end = time.time() + 20
        while time.time() < end and not self.hwnd:
            time.sleep(0.2)
            self._find()
        if not self.hwnd:
            raise RuntimeError('Окно гайда не появилось')
        wa.make_overlay(self.hwnd)
        wa.user32.ShowWindow(self.hwnd, 4)
        wa.hide(self.hwnd)

    def place(self):
        with self.lock:
            self.ensure()
            cfg = self.state['cfg']
            g = self.game if self.game and wa.user32.IsWindow(self.game) else None
            if g:
                l, t, r, b = wa.rect(g)
            else:
                cx, cy = wa.cursor()
                l, t, r, b = wa.work_area(cx, cy)
            w = int(cfg.get('guideWidth', 330))
            h = max(60, min(int(self.h), b - t - 120))
            # место — отступы от правого верхнего угла игры (игрок перетаскивает окно за заголовок)
            x = r - w - int(cfg.get('guideRight', 12))
            y = t + int(cfg.get('guideTop', 260))
            x, y = max(l, min(x, r - w)), max(t, min(y, b - h))
            self.geom = [x, y, w, h]
            wa.show_at(self.hwnd, x, y, w, h, False, top=self.frame_top, side=self.frame_side,
                       alpha=255 * float(cfg.get('guideOpacity', 0.85)))
            self.mode = 'guide'

    def drag(self, phase, dx=0, dy=0):
        """Перетаскивание за заголовок: страница шлёт сдвиг мыши от начала, окно едет следом."""
        with self.lock:
            if phase == 'start':
                self.drag0 = list(self.geom)
                return
            if not getattr(self, 'drag0', None):
                return
            x0, y0, w, h = self.drag0
            x, y = x0 + int(dx), y0 + int(dy)
            self.geom = [x, y, w, h]
            wa.user32.SetWindowPos(self.hwnd, wa.HWND_TOPMOST, x - self.frame_side, y - self.frame_top, 0, 0, 0x0001 | 0x0010)
            if phase == 'end':
                self.drag0 = None
                cfg = self.state['cfg']
                g = self.game if self.game and wa.user32.IsWindow(self.game) else None
                l, t, r, b = wa.rect(g) if g else wa.work_area(x, y)
                cfg['guideRight'] = max(0, r - x - w)
                cfg['guideTop'] = max(0, y - t)
                if g:
                    wa.force_foreground(g)    # фокус — обратно игре
                return True

    def set_area(self, show):
        self.want = bool(show)

    def toggle(self):
        self.off = not self.off
        if self.off:
            self.hide(refocus=False)
        elif self.want:
            self.place()

    def resize(self, height):
        with self.lock:
            if not height:
                return
            self.h = max(60, min(int(height), 900))
            if self.visible():
                self.place()

    def tick(self, fg, game_active):
        if game_active:
            self.game = fg
        should = self.want and not self.off and self.state['cfg'].get('guide', True) and (
            game_active or (fg and fg in (self.hwnd, self.main)))
        vis = self.visible()
        if should and not vis:
            self.place()
        elif not should and vis:
            self.hide(refocus=False)


class RuneOverlay(GuideOverlay):
    """Цены наград камня рун: столбик «таблеток» справа от панели «Рунотворческие комбинации», каждая — на высоте
    своей строки. Окно прозрачно везде, кроме таблеток; фокус у игры не отнимает."""

    def __init__(self, state, port, title, url):
        super().__init__(state, port, title, url)
        self.box = None            # {'x', 'top', 'k', 'game'} — где панель
        self.pills = []
        self.win = None            # (x, y, w, h) окна

    def layout(self, box, rows):
        """Где будет окно и в каком месте окна каждая строка (y — центр строки в пикселях окна)."""
        self.box = box
        if not box or not rows:
            self.win, self.pills = None, []
            return None
        k = box['k']
        w = int(self.state['cfg'].get('runeWidth', 170) * k)
        y0 = rows[0]['y'] - int(30 * k)
        y1 = rows[-1]['y'] + int(30 * k)
        self.win = (int(box['x'] + 4 * k), y0, w, y1 - y0)     # вплотную к строкам, поверх края книги
        return [r['y'] - y0 for r in rows]

    def set_pills(self, pills):
        self.pills = [tuple(int(v) for v in p) for p in pills or []]
        self.want = bool(self.pills and self.win)
        if self.want:
            self.place()
        else:
            self.hide(refocus=False)

    def place(self):
        with self.lock:
            if not self.win or not self.pills:
                return
            self.ensure()
            x, y, w, h = self.win
            self.geom = [x, y, w, h]
            # у этого окна Windows оставляет невидимую рамку слева (~7 px), а страница её не видит — меряем сами
            l, t, _, _ = wa.rect(self.hwnd)
            p = W.POINT(0, 0)
            wa.user32.ClientToScreen(self.hwnd, ctypes.byref(p))
            side = self.frame_side + (p.x - l)     # рамка окна + отступ страницы внутри него
            top = self.frame_top + max(0, p.y - t)
            wa.show_pills(self.hwnd, x, y, w, h, self.pills, top=top, side=side,
                          alpha=255 * float(self.state['cfg'].get('runeOpacity', 1)), radius=3)
            self.mode = 'runes'

    def tick(self, fg, game_active):
        if game_active:
            self.game = fg
        should = self.want and self.state['cfg'].get('runePrices', True) and (game_active or fg == self.hwnd)
        vis = self.visible()
        if should and not vis:
            self.place()
        elif not should and vis:
            self.hide(refocus=False)

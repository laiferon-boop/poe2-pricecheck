"""Всё, что касается Windows: горячие клавиши, нажатия, буфер обмена, окна (ctypes, без сторонних пакетов)."""
import ctypes, time
from ctypes import wintypes as W

user32 = ctypes.WinDLL('user32', use_last_error=True)
kernel32 = ctypes.WinDLL('kernel32', use_last_error=True)
# координаты мыши и окон — в настоящих пикселях при любом масштабе экрана (иначе при 125%/150% всё «съезжает»)
try:
    user32.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4))
except (AttributeError, OSError):
    pass

# --- сигнатуры (на 64-битном Python дескрипторы обязаны быть указателями) ---
user32.GetForegroundWindow.restype = W.HWND
user32.GetWindowTextLengthW.argtypes = [W.HWND]
user32.GetWindowTextW.argtypes = [W.HWND, W.LPWSTR, ctypes.c_int]
user32.GetWindowRect.argtypes = [W.HWND, ctypes.POINTER(W.RECT)]
user32.GetCursorPos.argtypes = [ctypes.POINTER(W.POINT)]
user32.RegisterHotKey.argtypes = [W.HWND, ctypes.c_int, W.UINT, W.UINT]
user32.UnregisterHotKey.argtypes = [W.HWND, ctypes.c_int]
user32.PeekMessageW.argtypes = [ctypes.POINTER(W.MSG), W.HWND, W.UINT, W.UINT, W.UINT]
user32.OpenClipboard.argtypes = [W.HWND]
user32.GetClipboardData.argtypes = [W.UINT]
user32.GetClipboardData.restype = W.HANDLE
user32.SetClipboardData.argtypes = [W.UINT, W.HANDLE]
user32.SetClipboardData.restype = W.HANDLE
user32.GetClipboardSequenceNumber.restype = W.DWORD
kernel32.GlobalLock.argtypes = [W.HGLOBAL]
kernel32.GlobalLock.restype = W.LPVOID
kernel32.GlobalUnlock.argtypes = [W.HGLOBAL]
kernel32.GlobalAlloc.argtypes = [W.UINT, ctypes.c_size_t]
kernel32.GlobalAlloc.restype = W.HGLOBAL
user32.SetWindowPos.argtypes = [W.HWND, W.HWND, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int, W.UINT]
user32.ShowWindow.argtypes = [W.HWND, ctypes.c_int]
user32.IsWindowVisible.argtypes = [W.HWND]
user32.IsWindow.argtypes = [W.HWND]
user32.SetForegroundWindow.argtypes = [W.HWND]
user32.GetWindowLongPtrW.argtypes = [W.HWND, ctypes.c_int]
user32.GetWindowLongPtrW.restype = ctypes.c_ssize_t
user32.SetWindowLongPtrW.argtypes = [W.HWND, ctypes.c_int, ctypes.c_ssize_t]
user32.SetWindowLongPtrW.restype = ctypes.c_ssize_t
user32.GetWindowThreadProcessId.argtypes = [W.HWND, ctypes.POINTER(W.DWORD)]
user32.MonitorFromPoint.argtypes = [W.POINT, W.DWORD]
user32.MonitorFromPoint.restype = W.HANDLE
user32.keybd_event.argtypes = [W.BYTE, W.BYTE, W.DWORD, ctypes.c_size_t]
user32.MapVirtualKeyW.argtypes = [W.UINT, W.UINT]
user32.GetAsyncKeyState.argtypes = [ctypes.c_int]
user32.GetAsyncKeyState.restype = ctypes.c_short
user32.MsgWaitForMultipleObjects.argtypes = [W.DWORD, ctypes.c_void_p, W.BOOL, W.DWORD, W.DWORD]
EnumWindowsProc = ctypes.WINFUNCTYPE(W.BOOL, W.HWND, W.LPARAM)
user32.EnumWindows.argtypes = [EnumWindowsProc, W.LPARAM]


class MONITORINFO(ctypes.Structure):
    _fields_ = [('cbSize', W.DWORD), ('rcMonitor', W.RECT), ('rcWork', W.RECT), ('dwFlags', W.DWORD)]


user32.GetMonitorInfoW.argtypes = [W.HANDLE, ctypes.POINTER(MONITORINFO)]

MOD_ALT, MOD_CONTROL, MOD_SHIFT, MOD_NOREPEAT = 0x1, 0x2, 0x4, 0x4000
WM_HOTKEY = 0x0312
VK = {'CTRL': 0x11, 'CONTROL': 0x11, 'ALT': 0x12, 'SHIFT': 0x10, 'SPACE': 0x20, 'ENTER': 0x0D, 'ESC': 0x1B,
      'TAB': 0x09, 'HOME': 0x24, 'END': 0x23, 'DELETE': 0x2E, 'BACKSPACE': 0x08, 'INSERT': 0x2D,
      'PAGEUP': 0x21, 'PAGEDOWN': 0x22, 'UP': 0x26, 'DOWN': 0x28, 'LEFT': 0x25, 'RIGHT': 0x27,
      '`': 0xC0, '-': 0xBD, '=': 0xBB, '[': 0xDB, ']': 0xDD, ';': 0xBA, "'": 0xDE, ',': 0xBC, '.': 0xBE, '/': 0xBF, '\\': 0xDC}
for i in range(1, 25):
    VK['F%d' % i] = 0x6F + i
for i in range(10):
    VK['NUM%d' % i] = 0x60 + i
    VK[str(i)] = 0x30 + i
for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
    VK[c] = ord(c)


def parse_hotkey(s):
    """'Ctrl + Alt + D' -> (mods, vk). None — клавиша не назначена."""
    if not s:
        return None
    mods, vk = 0, None
    for part in [p.strip().upper() for p in s.replace('+', ' + ').split('+')]:
        if not part:
            continue
        if part in ('CTRL', 'CONTROL'):
            mods |= MOD_CONTROL
        elif part == 'ALT':
            mods |= MOD_ALT
        elif part == 'SHIFT':
            mods |= MOD_SHIFT
        elif part in VK:
            vk = VK[part]
        else:
            raise ValueError('неизвестная клавиша: ' + part)
    if vk is None:
        raise ValueError('нет основной клавиши в «%s»' % s)
    return mods, vk


# --- окна ---
def window_title(hwnd):
    n = user32.GetWindowTextLengthW(hwnd)
    buf = ctypes.create_unicode_buffer(n + 1)
    user32.GetWindowTextW(hwnd, buf, n + 1)
    return buf.value


def foreground():
    return user32.GetForegroundWindow()


def find_windows(pred):
    out = []

    def cb(hwnd, _):
        try:
            if pred(hwnd):
                out.append(hwnd)
        except Exception:
            pass
        return True

    user32.EnumWindows(EnumWindowsProc(cb), 0)
    return out


def rect(hwnd):
    r = W.RECT()
    user32.GetWindowRect(hwnd, ctypes.byref(r))
    return r.left, r.top, r.right, r.bottom


def cursor():
    p = W.POINT()
    user32.GetCursorPos(ctypes.byref(p))
    return p.x, p.y


def work_area(x, y):
    """Рабочая область монитора, на котором точка (без панели задач)."""
    mon = user32.MonitorFromPoint(W.POINT(x, y), 2)
    mi = MONITORINFO()
    mi.cbSize = ctypes.sizeof(MONITORINFO)
    user32.GetMonitorInfoW(mon, ctypes.byref(mi))
    r = mi.rcWork
    return r.left, r.top, r.right, r.bottom


GWL_STYLE, GWL_EXSTYLE = -16, -20
WS_CAPTION, WS_SYSMENU = 0x00C00000, 0x00080000
WS_EX_TOOLWINDOW, WS_EX_APPWINDOW = 0x80, 0x40000
HWND_TOPMOST = W.HWND(-1)
SWP_NOSIZE, SWP_NOMOVE, SWP_NOACTIVATE, SWP_SHOWWINDOW, SWP_FRAMECHANGED = 0x1, 0x2, 0x10, 0x40, 0x20


dwmapi = ctypes.WinDLL('dwmapi')


def make_overlay(hwnd):
    """Окно без рамки, поверх всех, без кнопки на панели задач."""
    # рамку и заголовок Edge рисует DWM поверх области окна — отключаем, иначе обрезка регионом не работает
    off = ctypes.c_int(1)
    dwmapi.DwmSetWindowAttribute(W.HWND(hwnd), 2, ctypes.byref(off), 4)
    st = user32.GetWindowLongPtrW(hwnd, GWL_STYLE)
    user32.SetWindowLongPtrW(hwnd, GWL_STYLE, st & ~(WS_CAPTION | 0x40000))   # без заголовка и рамки изменения размера
    ex = user32.GetWindowLongPtrW(hwnd, GWL_EXSTYLE)
    user32.SetWindowLongPtrW(hwnd, GWL_EXSTYLE, (ex | WS_EX_TOOLWINDOW) & ~WS_EX_APPWINDOW)
    user32.SetWindowPos(hwnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOSIZE | SWP_NOMOVE | SWP_NOACTIVATE | SWP_FRAMECHANGED)


gdi32 = ctypes.WinDLL('gdi32')
gdi32.CreateRoundRectRgn.restype = W.HANDLE
user32.SetWindowRgn.argtypes = [W.HWND, W.HANDLE, W.BOOL]
user32.SetLayeredWindowAttributes.argtypes = [W.HWND, W.DWORD, W.BYTE, W.DWORD]
WS_EX_LAYERED, LWA_ALPHA = 0x80000, 0x2


def set_alpha(hwnd, alpha):
    """Полупрозрачность всего окна (0..255)."""
    ex = user32.GetWindowLongPtrW(hwnd, GWL_EXSTYLE)
    if not ex & WS_EX_LAYERED:
        user32.SetWindowLongPtrW(hwnd, GWL_EXSTYLE, ex | WS_EX_LAYERED)
    user32.SetLayeredWindowAttributes(hwnd, 0, max(60, min(255, int(alpha))), LWA_ALPHA)


def show_at(hwnd, x, y, w, h, activate=False, top=0, side=0, alpha=255, radius=12):
    """Показать страницу размером w×h в точке (x, y). top/side — заголовок и боковые рамки, которые рисует Edge:
    окно ставим с запасом и обрезаем регионом, так что видна только страница (со скруглёнными углами)."""
    if user32.GetWindowLongPtrW(hwnd, GWL_STYLE) & WS_CAPTION:
        make_overlay(hwnd)
    flags = SWP_SHOWWINDOW | (0 if activate else SWP_NOACTIVATE)
    # регион — до перемещения: иначе на миг видна старая картинка в новом размере (окно «двоится»)
    rgn = gdi32.CreateRoundRectRgn(int(side), int(top), int(side + w + 1), int(top + h + 1), radius, radius)
    user32.SetWindowRgn(hwnd, rgn, False)
    user32.SetWindowPos(hwnd, HWND_TOPMOST, int(x - side), int(y - top), int(w + 2 * side), int(h + top + side), flags)
    set_alpha(hwnd, alpha)
    if activate:
        force_foreground(hwnd)


OFF = -20000


def hide(hwnd):
    # SW_HIDE не годится: Edge/Chrome сами возвращают окну прежнее состояние. Уводим окно за экран.
    user32.SetWindowPos(hwnd, None, OFF, OFF, 0, 0, SWP_NOSIZE | SWP_NOACTIVATE | 0x4)


def visible(hwnd):
    return bool(hwnd) and bool(user32.IsWindowVisible(hwnd)) and rect(hwnd)[0] > OFF + 1000


def force_foreground(hwnd):
    # Windows не даёт фоновому процессу перехватить фокус; короткое нажатие Alt снимает запрет
    if foreground() != hwnd:
        user32.keybd_event(VK['ALT'], 0, 0, 0)
        user32.keybd_event(VK['ALT'], 0, 2, 0)
    user32.SetForegroundWindow(hwnd)


# --- клавиатура ---
KEYUP, EXTENDED = 0x2, 0x1
_EXT = {0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x2D, 0x2E}


def key(vk, up=False):
    scan = user32.MapVirtualKeyW(vk, 0)
    user32.keybd_event(vk, scan, (KEYUP if up else 0) | (EXTENDED if vk in _EXT else 0), 0)


def is_down(vk):
    return bool(user32.GetAsyncKeyState(vk) & 0x8000)


def tap(vk, mods=()):
    """Нажать vk с модификаторами; модификаторы, которые игрок уже держит, не трогаем."""
    pressed = [m for m in mods if not is_down(m)]
    for m in pressed:
        key(m)
    key(vk)
    key(vk, True)
    for m in reversed(pressed):
        key(m, True)


def release_unwanted(keep=()):
    """Отпустить модификаторы, которые помешают (например, Alt при вставке в чат)."""
    for m in (VK['CTRL'], VK['ALT'], VK['SHIFT']):
        if m not in keep and is_down(m):
            key(m, True)


# --- буфер обмена ---
CF_UNICODETEXT = 13


def _open_clipboard():
    for _ in range(20):
        if user32.OpenClipboard(None):
            return True
        time.sleep(0.01)
    return False


def clipboard_get():
    if not _open_clipboard():
        return None
    try:
        h = user32.GetClipboardData(CF_UNICODETEXT)
        if not h:
            return None
        p = kernel32.GlobalLock(h)
        try:
            return ctypes.wstring_at(p)
        finally:
            kernel32.GlobalUnlock(h)
    finally:
        user32.CloseClipboard()


def clipboard_set(text):
    if not _open_clipboard():
        return False
    try:
        user32.EmptyClipboard()
        if text is None:
            return True
        data = ctypes.create_unicode_buffer(text)
        size = ctypes.sizeof(data)
        h = kernel32.GlobalAlloc(0x0042, size)
        p = kernel32.GlobalLock(h)
        ctypes.memmove(p, data, size)
        kernel32.GlobalUnlock(h)
        user32.SetClipboardData(CF_UNICODETEXT, h)
        return True
    finally:
        user32.CloseClipboard()


def clipboard_seq():
    return user32.GetClipboardSequenceNumber()


def copy_item(advanced=True, timeout=0.3, restore=True, keep_alt=False):
    """Ctrl+Alt+C над предметом в игре -> текст предмета (как EE2). При неудаче — повтор обычным Ctrl+C."""
    old = clipboard_get()
    for adv in ((True, False) if advanced else (False,)):
        seq = clipboard_seq()
        mods = (VK['CTRL'], VK['ALT']) if adv else (VK['CTRL'],)
        if not adv and is_down(VK['ALT']) and not keep_alt:
            key(VK['ALT'], True)
        tap(VK['C'], mods)
        end = time.time() + timeout
        while time.time() < end:
            time.sleep(0.015)
            if clipboard_seq() != seq:
                time.sleep(0.01)
                text = clipboard_get()
                if text:
                    if restore and old is not None:
                        clipboard_set(old)
                    return text
    return None


def paste_in_chat(text, send=True, restore=True):
    """Как в EE2: Enter, вставка, Enter. Если команда оканчивается на «@last» — пусто, игра сама подставит."""
    old = clipboard_get()
    release_unwanted()
    clipboard_set(text)
    tap(VK['ENTER'])
    time.sleep(0.03)
    tap(VK['A'], (VK['CTRL'],))
    tap(VK['V'], (VK['CTRL'],))
    if send:
        tap(VK['ENTER'])
    if restore and old is not None:
        time.sleep(0.15)
        clipboard_set(old)


def stash_search(text):
    """Ctrl+F в тайнике и ввод строки поиска."""
    old = clipboard_get()
    release_unwanted()
    tap(VK['F'], (VK['CTRL'],))
    time.sleep(0.05)
    clipboard_set(text)
    tap(VK['A'], (VK['CTRL'],))
    tap(VK['V'], (VK['CTRL'],))
    tap(VK['ENTER'])
    if old is not None:
        time.sleep(0.15)
        clipboard_set(old)


gdi32.CreateRectRgn.restype = W.HANDLE
gdi32.CombineRgn.argtypes = [W.HANDLE, W.HANDLE, W.HANDLE, ctypes.c_int]
gdi32.DeleteObject.argtypes = [W.HANDLE]


def show_pills(hwnd, x, y, w, h, pills, top=0, side=0, alpha=255, radius=10):
    """Окно w×h в (x, y), но видны только «таблетки» pills [(x, y, w, h)] внутри него — остальное прозрачно для глаз и мыши."""
    if user32.GetWindowLongPtrW(hwnd, GWL_STYLE) & WS_CAPTION:
        make_overlay(hwnd)
    rgn = gdi32.CreateRectRgn(0, 0, 0, 0)
    for px, py, pw, ph in pills:
        r = gdi32.CreateRoundRectRgn(int(side + px), int(top + py), int(side + px + pw), int(top + py + ph), radius, radius)
        gdi32.CombineRgn(rgn, rgn, r, 2)      # RGN_OR
        gdi32.DeleteObject(r)
    user32.SetWindowRgn(hwnd, rgn, False)
    user32.SetWindowPos(hwnd, HWND_TOPMOST, int(x - side), int(y - top), int(w + 2 * side), int(h + top + side), SWP_SHOWWINDOW | SWP_NOACTIVATE)
    set_alpha(hwnd, alpha)

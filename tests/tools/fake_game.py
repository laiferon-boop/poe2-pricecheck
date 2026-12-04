"""Заглушка игры для проверки горячих клавиш без PoE 2: окно «Path of Exile 2», которое на Ctrl+Alt+C / Ctrl+C
кладёт в буфер текст предмета — как настоящая игра. Сама нажимает клавиши и проверяет поведение окон:

  Alt+D — быстрое окно под мышью: держится, пока мышь над ним, исчезает, когда мышь уходит;
  Alt+S — полное окно: не закрывается, даже если увести мышь и вернуться в игру;
  Alt+1 — окно настроек.

    python -I tests/tools/fake_game.py
"""
import os, sys, time, threading, tkinter as tk
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import winapi as wa  # noqa: E402

ITEM = open(sys.argv[1], encoding='utf8').read() if len(sys.argv) > 1 else """Класс предмета: Сапоги
Редкость: Волшебный
Сыромятные сапоги скорости
--------
Уклонение: 30
--------
Уровень предмета: 82
--------
{ Суффикс "скорости" (Уровень: 1) }
35(30-35)% повышение скорости передвижения
"""

root = tk.Tk()
root.title('Path of Exile 2')
root.geometry('1000x700+60+60')
tk.Label(root, text='Заглушка игры: проверка горячих клавиш прайсчекера', font=('Segoe UI', 14)).pack(pady=40)
copies = []


def on_copy(_e=None):
    wa.clipboard_set(ITEM)
    copies.append(time.time())
    return 'break'


def on_key(e):
    # Ctrl+Alt+C Tk на Windows видит как AltGr-символ — ловим по коду клавиши
    if e.keycode == 67 and e.state & 0x4:
        return on_copy()


root.bind_all('<Key>', on_key, add='+')
OUT = []


def log(*a):
    OUT.append(' '.join(str(x) for x in a))


def ov():
    hs = wa.find_windows(lambda h: wa.window_title(h) == 'PoE2 Прайсчекер')
    return hs[0] if hs else None


def focus_me():
    me = wa.find_windows(lambda h: wa.window_title(h) == 'Path of Exile 2' and h == root_hwnd[0])
    if me:
        wa.force_foreground(me[0])
    time.sleep(0.3)


root_hwnd = [None]


def press(mod, key):
    wa.key(wa.VK[mod]); wa.key(wa.VK[key]); wa.key(wa.VK[key], True); wa.key(wa.VK[mod], True)


def wait_visible(h, t0, want=True, limit=3):
    while time.time() - t0 < limit:
        if wa.visible(h) == want:
            return time.time()
        time.sleep(0.005)
    return None


def scenario():
    time.sleep(1.2)
    root_hwnd[0] = wa.user32.GetParent(root.winfo_id()) or root.winfo_id()
    h = ov()
    focus_me()
    ok = True
    # --- Alt+D: быстрое окно ---
    for n in range(2):
        wa.hide(h); time.sleep(0.5); focus_me()
        wa.user32.SetCursorPos(500, 400)
        t0 = time.time(); press('ALT', 'D')
        shown = wait_visible(h, t0)
        time.sleep(0.4)
        l, t, r, b = wa.rect(h)
        log('Alt+D: окно через %s мс, размер окна %dx%d' % (round((shown - t0) * 1000) if shown else None, r - l, b - t))
        time.sleep(1.0)
        still = wa.visible(h)
        log('  мышь на окне 1,4 с — окно на месте:', still)
        ok &= bool(shown and still)
        wa.user32.SetCursorPos(950, 650)    # мышь ушла
        gone = wait_visible(h, time.time(), want=False, limit=1)
        log('  мышь ушла — окно исчезло:', bool(gone))
        ok &= bool(gone)
    # --- Alt+S: полное окно ---
    focus_me()
    wa.user32.SetCursorPos(500, 400)
    t0 = time.time(); press('ALT', 'S')
    shown = wait_visible(h, t0)
    l, t, r, b = wa.rect(h)
    log('Alt+S: окно через %s мс, размер %dx%d' % (round((shown - t0) * 1000) if shown else None, r - l, b - t))
    wa.user32.SetCursorPos(30, 30); time.sleep(0.8)
    focus_me(); time.sleep(0.6)
    stays = wa.visible(h)
    log('  мышь ушла и вернулись в игру — окно на месте:', stays)
    ok &= bool(shown and stays)
    wa.hide(h); time.sleep(0.4)
    # --- Alt+1: настройки ---
    focus_me()
    t0 = time.time(); press('ALT', '1')
    shown = wait_visible(h, t0)
    log('Alt+1: окно открылось:', bool(shown))
    ok &= bool(shown)
    time.sleep(0.5)
    wa.hide(h)
    log('ИТОГ:', 'всё работает' if ok else 'ЕСТЬ ОШИБКИ')
    root.after(0, root.destroy)


threading.Thread(target=scenario, daemon=True).start()
root.mainloop()
print('\n'.join(OUT))

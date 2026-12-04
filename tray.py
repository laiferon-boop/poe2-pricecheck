"""Значок в трее Windows: открыть настройки, включить/выключить части программы, автозапуск, выход."""
import os, subprocess, sys, threading, time
import paths

RUN_KEY = r'Software\Microsoft\Windows\CurrentVersion\Run'
RUN_NAME = 'PoE2 Pricecheck'


def autostart_cmd():
    if paths.FROZEN:
        return '"%s" --quiet' % paths.EXE
    pyw = os.path.join(os.path.dirname(sys.executable), 'pythonw.exe')
    return '"%s" -I "%s" --quiet' % (pyw, os.path.join(paths.APP, 'app.py'))


def autostart_get():
    import winreg
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, RUN_KEY) as k:
            winreg.QueryValueEx(k, RUN_NAME)
            return True
    except OSError:
        return False


def autostart_set(on):
    import winreg
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, RUN_KEY, 0, winreg.KEY_SET_VALUE) as k:
        if on:
            winreg.SetValueEx(k, RUN_NAME, 0, winreg.REG_SZ, autostart_cmd())
        else:
            try:
                winreg.DeleteValue(k, RUN_NAME)
            except OSError:
                pass


def start(state, keys, ov, host, save_config, broadcast, quit_app):
    import pystray
    from PIL import Image

    cfg = lambda: state['cfg']

    def toggle(key, label, default=True):
        def act(icon, item):
            cfg()[key] = not cfg().get(key, default)
            save_config(cfg())
            broadcast('notice', {'text': '%s: %s' % (label, 'включено' if cfg()[key] else 'выключено')})
            if key == 'guide' and host.get('guide') and not cfg()[key]:
                host['guide'].hide(refocus=False)
        return pystray.MenuItem(label, act, checked=lambda item: bool(cfg().get(key, default)))

    def open_view(view):
        def act(icon=None, item=None):
            def go():
                broadcast('open', {'view': view})
                ov.show(view, activate=True)
            keys.tasks.put(go)
        return act

    def autostart(icon, item):
        try:
            autostart_set(not autostart_get())
        except OSError as e:
            broadcast('notice', {'text': 'Автозапуск не изменить: %s' % e})

    hk = cfg().get('hotkeys', {})
    menu = pystray.Menu(
        pystray.MenuItem('Настройки', open_view('settings'), default=True),
        pystray.MenuItem('Как пользоваться', open_view('welcome')),
        pystray.Menu.SEPARATOR,
        toggle('guide', 'Гайд по актам'),
        toggle('runePrices', 'Цены наград камня рун'),
        toggle('groundPrice', 'Цена с земли по Alt'),
        pystray.Menu.SEPARATOR,
        pystray.MenuItem('Запускать вместе с Windows', autostart, checked=lambda item: autostart_get()),
        pystray.MenuItem('Открыть папку с настройками и журналом', lambda icon, item: os.startfile(paths.DATA)),
        pystray.Menu.SEPARATOR,
        pystray.MenuItem('Выход', lambda icon, item: (icon.stop(), quit_app())),
    )
    img = Image.open(os.path.join(paths.APP, 'assets', 'icon.png'))
    tip = 'PoE2 Прайсчекер — %s цена, %s полная оценка' % (hk.get('price', 'Alt + D'), hk.get('priceFull', 'Alt + S'))
    icon = pystray.Icon('poe2-pricecheck', img, tip[:120], menu)
    threading.Thread(target=icon.run, daemon=True).start()
    return icon


def ensure_start_menu():
    """Ярлык в меню «Пуск» (один раз, только у собранной программы) — чтобы её можно было найти поиском Windows."""
    if not paths.FROZEN:
        return
    lnk = os.path.join(os.environ.get('APPDATA', ''), r'Microsoft\Windows\Start Menu\Programs', 'PoE2 Прайсчекер.lnk')
    if os.path.exists(lnk):
        return
    ps = ("$s=(New-Object -ComObject WScript.Shell).CreateShortcut('%s');$s.TargetPath='%s';$s.WorkingDirectory='%s';"
          "$s.IconLocation='%s,0';$s.Description='Прайсчекер и оверлей для Path of Exile 2';$s.Save()"
          % (lnk.replace("'", "''"), paths.EXE.replace("'", "''"), os.path.dirname(paths.EXE).replace("'", "''"), paths.EXE.replace("'", "''")))
    try:
        subprocess.run(['powershell', '-NoProfile', '-Command', ps], timeout=20, creationflags=0x08000000)
    except Exception as e:
        print('ярлык: не создан', e)

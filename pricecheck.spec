# Сборка: python -m PyInstaller pricecheck.spec --noconfirm  ->  dist\PoE2 Pricecheck\PoE2 Pricecheck.exe
import os
datas = [
    ('ui', 'ui'),
    ('chrome-extension', 'chrome-extension'),
    ('assets', 'assets'),
    ('tools/ocr_server.ps1', 'tools'),
    ('tools/chrome-extension-install.ps1', 'tools'),
]
a = Analysis(['app.py'], pathex=['.'], datas=datas,
             hiddenimports=['pystray._win32', 'overlay', 'ocr', 'runes', 'logwatch', 'login', 'tray', 'winapi', 'paths', 'PIL.ImageGrab'],
             excludes=['tkinter', 'unittest', 'pydoc', 'numpy', 'matplotlib'])
pyz = PYZ(a.pure)
exe = EXE(pyz, a.scripts, [], exclude_binaries=True, name='PoE2 Pricecheck', icon='assets/icon.ico',
          console=False, version=None, upx=False)
coll = COLLECT(exe, a.binaries, a.datas, name='PoE2 Pricecheck', upx=False)

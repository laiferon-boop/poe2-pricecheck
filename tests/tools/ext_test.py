"""Проверка расширения входа без Chrome игрока: временный профиль Edge с расширением, тестовая cookie POESESSID
ставится через протокол отладки — расширение должно отправить её прайсчекеру (POST /session, видно в cache/app.log).

    python -I tests/tools/ext_test.py
"""
import json, os, shutil, subprocess, sys, time, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, ROOT)
from login import WS  # noqa: E402

EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
PROF = os.path.join(ROOT, 'cache', 'ext-test-profile')
EXT = os.path.join(ROOT, 'chrome-extension')
PORT = 9341

shutil.rmtree(PROF, ignore_errors=True)
p = subprocess.Popen([EDGE, '--user-data-dir=' + PROF, '--remote-debugging-port=%d' % PORT, '--remote-allow-origins=*',
                      '--load-extension=' + EXT, '--disable-extensions-except=' + EXT, '--no-first-run',
                      '--window-position=-20000,-20000', 'about:blank'])
try:
    ws = None
    for _ in range(40):
        try:
            with urllib.request.urlopen('http://127.0.0.1:%d/json/version' % PORT, timeout=2) as r:
                ws = WS(json.loads(r.read())['webSocketDebuggerUrl'])
            break
        except OSError:
            time.sleep(0.5)
    time.sleep(3)
    targets = ws.call('Target.getTargets')['targetInfos']
    ext = [t for t in targets if t['type'] == 'service_worker' and t['url'].startswith('chrome-extension://')]
    print('расширение загружено:', bool(ext), ext[0]['url'] if ext else '')
    ws.call('Storage.setCookies', {'cookies': [{'name': 'POESESSID', 'value': 'exttest' + str(int(time.time())), 'domain': '.pathofexile.com',
                                                'path': '/', 'secure': True, 'httpOnly': True}]})
    print('тестовая cookie поставлена — жду, пока расширение передаст её')
    time.sleep(6)
finally:
    p.terminate()
    time.sleep(1)
    shutil.rmtree(PROF, ignore_errors=True)

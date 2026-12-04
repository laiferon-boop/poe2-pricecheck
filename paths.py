r"""Где что лежит. При запуске из исходников — всё в папке проекта, как раньше.
В собранной программе (exe) файлы программы — рядом с exe (только чтение, может стоять в Program Files),
а настройки, кеш, журнал и профиль окна — в %LOCALAPPDATA%\PoE2 Pricecheck."""
import os, sys

FROZEN = getattr(sys, 'frozen', False)
APP = getattr(sys, '_MEIPASS', None) or os.path.dirname(os.path.abspath(__file__))     # ui, tools, chrome-extension
EXE = sys.executable if FROZEN else None
DATA = os.path.join(os.environ.get('LOCALAPPDATA') or os.path.expanduser('~'), 'PoE2 Pricecheck') if FROZEN else APP
CACHE = os.path.join(DATA, 'cache')
CONFIG = os.path.join(DATA, 'config.json')
os.makedirs(CACHE, exist_ok=True)

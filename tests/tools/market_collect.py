"""Сбор рынка для обучения оценщика: свежие лоты (до 3 дней, мгновенный выкуп) по классам вещей и ценовым ступеням.

    python -I tests/tools/market_collect.py [лига]   ->  cache/market/items.jsonl (+ done.json для продолжения)

Идёт через прокси прайсчекера (127.0.0.1:8768), поэтому лимиты трейда учитываются вместе с проверками игрока.
Темп ниже лимитов GGG: поиск — раз в 7 с, получение лотов — раз в 4,5 с (лимит 100 за 5 мин, берём ~66).
"""
import json, os, sys, time, urllib.error, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'cache', 'market')
PROXY = 'http://127.0.0.1:8768/proxy/ru.pathofexile.com/api/trade2'
LEAGUE = sys.argv[1] if len(sys.argv) > 1 else 'Forbidden Rites'
PER_SET = 20          # лотов на ступень
# узкие ступени по логарифмической шкале: трейд отдаёт только первые 100 лотов по цене, поэтому широкие ступени
# давали одни самые дешёвые вещи; так охватываем весь диапазон цен
BUCKETS = [(3, 8), (8, 20), (20, 50), (50, 120), (120, 300), (300, 800), (800, None)]   # цена в возвышениях
# порядок — по важности для игрока: оружие, плитки, путевые камни, уники, затем броня и бижутерия
SETS = [(c, 'rare') for c in (
    'weapon.bow', 'weapon.crossbow', 'weapon.wand', 'weapon.staff', 'weapon.warstaff', 'weapon.sceptre', 'weapon.spear',
    'weapon.onemace', 'weapon.twomace')] + [
    ('map.tablet', 'nonunique'), ('map.waystone', 'nonunique'),
    ('accessory', 'unique'), ('armour', 'unique'), ('weapon', 'unique')] + [(c, 'rare') for c in (
    'accessory.ring', 'accessory.amulet', 'accessory.belt', 'armour.chest', 'armour.helmet', 'armour.gloves', 'armour.boots',
    'armour.shield', 'armour.focus', 'armour.quiver', 'jewel')]


def call(path, body=None):
    for attempt in range(6):
        req = urllib.request.Request(PROXY + path, data=json.dumps(body).encode() if body else None,
                                     method='POST' if body else 'GET', headers={'Content-Type': 'application/json'})
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                return json.loads(r.read().decode('utf8'))
        except urllib.error.HTTPError as e:
            if e.code == 429:
                wait = int(e.headers.get('Retry-After') or 30)
                print('  лимит, жду', wait, 'с', flush=True)
                time.sleep(min(wait, 900) + 2)
                continue
            raise
    raise RuntimeError('трейд не отвечает')


def main():
    os.makedirs(OUT, exist_ok=True)
    done_path = os.path.join(OUT, 'done.json')
    done = set(json.load(open(done_path))) if os.path.exists(done_path) else set()
    out = open(os.path.join(OUT, 'items.jsonl'), 'a', encoding='utf8')
    for cat, rarity in SETS:
        for lo, hi in BUCKETS:
            key = '%s|%s|%s' % (cat, rarity, lo)
            if key in done:
                continue
            price = {'min': lo}
            if hi:
                price['max'] = hi
            q = {'query': {'status': {'option': 'securable'}, 'filters': {
                'type_filters': {'filters': {'category': {'option': cat}, 'rarity': {'option': rarity}}},
                'trade_filters': {'filters': {'indexed': {'option': '3days'}, 'price': price}}}},
                'sort': {'price': 'asc'}}
            try:
                res = call('/search/poe2/%s' % urllib.parse.quote(LEAGUE), q)
            except Exception as e:
                print('ошибка поиска', key, e, flush=True)
                time.sleep(15)
                continue
            ids = res.get('result', [])
            # берём лоты равномерно по всей ступени, а не только самые дешёвые
            step = max(1, len(ids) // PER_SET)
            pick = ids[::step][:PER_SET]
            n = 0
            for i in range(0, len(pick), 10):
                time.sleep(4.5)
                try:
                    got = call('/fetch/%s?query=%s' % (','.join(pick[i:i + 10]), res['id']))
                except Exception as e:
                    print('  ошибка получения', e, flush=True)
                    continue
                for r in got.get('result', []):
                    if not r or not r.get('item') or not r['listing'].get('price'):
                        continue
                    out.write(json.dumps({'cat': cat, 'rarity': rarity, 'bucket': lo, 'id': r['id'],
                                          'price': r['listing']['price'], 'indexed': r['listing'].get('indexed'),
                                          'online': bool(r['listing']['account'].get('online')),
                                          'account': r['listing']['account'].get('name'), 'item': r['item']},
                                         ensure_ascii=False) + '\n')
                    n += 1
                out.flush()
            done.add(key)
            json.dump(sorted(done), open(done_path, 'w'))
            print(time.strftime('%H:%M:%S'), key, 'всего', res.get('total'), 'взято', n, flush=True)
            time.sleep(7)
    print('готово', flush=True)


if __name__ == '__main__':
    main()

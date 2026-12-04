"""Перепроверка собранных лотов: какие исчезли (проданы), какие подешевели, какие висят.

    python -I tests/tools/market_recheck.py   ->  cache/market/outcomes.jsonl  (id, status, new_price, checked_at)

Трейд не показывает сделки, но исчезнувший за несколько часов лот почти всегда продан — по своей цене.
Это и есть правдивая цена рынка: на ней учим модель и проверяем точность прайсчекера.
Повторные проверки дописываются; статус лота — последний известный.
"""
import json, os, time, urllib.error, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
M = os.path.join(HERE, '..', '..', 'cache', 'market')
PROXY = 'http://127.0.0.1:8768/proxy/ru.pathofexile.com/api/trade2/fetch/'


def fetch(ids):
    for attempt in range(6):
        try:
            with urllib.request.urlopen(PROXY + ','.join(ids), timeout=90) as r:
                return json.loads(r.read().decode('utf8')).get('result', [])
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(min(int(e.headers.get('Retry-After') or 30), 900) + 2)
                continue
            raise
    return None


def main():
    items = {}
    for line in open(os.path.join(M, 'items.jsonl'), encoding='utf8'):
        r = json.loads(line)
        items[r['id']] = r
    out = open(os.path.join(M, 'outcomes.jsonl'), 'a', encoding='utf8')
    ids = list(items)
    stats = {'sold': 0, 'repriced': 0, 'listed': 0}
    for i in range(0, len(ids), 10):
        batch = ids[i:i + 10]
        time.sleep(6)   # ~50 запросов за 5 минут из 100: остальное — проверкам игрока
        res = fetch(batch)
        if res is None:
            continue
        got = {x['id']: x for x in res if x}
        now = time.strftime('%Y-%m-%dT%H:%M:%S')
        for lid in batch:
            x = got.get(lid)
            old = items[lid]['price']
            if not x or x.get('gone'):
                st, newp = 'sold', None
            else:
                newp = (x.get('listing') or {}).get('price')
                st = 'listed' if newp == old else 'repriced'
            stats[st] += 1
            out.write(json.dumps({'id': lid, 'status': st, 'new_price': newp, 'checked_at': now}, ensure_ascii=False) + '\n')
        out.flush()
        if i % 200 == 0:
            print(time.strftime('%H:%M:%S'), i, stats, flush=True)
    print('готово', stats, flush=True)


if __name__ == '__main__':
    main()

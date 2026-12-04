"""Собранный рынок -> набор для обучения: текст предмета «как Ctrl+Alt+C», цена, свежесть, курс валют.

    python -I tests/tools/market_dataset.py   ->  cache/market/dataset.jsonl, cache/market/rates.json
"""
import json, os, sys, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from ru_samples import to_text  # noqa: E402

M = os.path.join(HERE, '..', '..', 'cache', 'market')
KLASS = {'accessory.ring': 'Кольца', 'accessory.amulet': 'Амулеты', 'accessory.belt': 'Пояса', 'armour.chest': 'Нательные доспехи',
         'armour.helmet': 'Шлемы', 'armour.gloves': 'Перчатки', 'armour.boots': 'Сапоги', 'armour.shield': 'Щиты', 'armour.focus': 'Фокусы',
         'armour.quiver': 'Колчаны', 'jewel': 'Самоцветы', 'map.tablet': 'Плитки', 'map.waystone': 'Путевые камни'}


def main():
    league = sys.argv[1] if len(sys.argv) > 1 else 'Forbidden Rites'
    ninja = json.load(urllib.request.urlopen('http://127.0.0.1:8768/api/ninja?league=' + urllib.parse.quote(league), timeout=120))
    scout = json.load(urllib.request.urlopen('http://127.0.0.1:8768/api/scout?league=' + urllib.parse.quote(league), timeout=120))
    ex_per_div = ninja['rates'].get('exalted') or scout.get('divine')
    rates = {'exalted': 1.0, 'divine': ex_per_div}
    for name, it in ninja['items'].items():
        if it.get('id') and it.get('v'):
            rates.setdefault(it['id'], it['v'] * ex_per_div)
    for name, it in scout['items'].items():
        if it.get('id') and it.get('ex'):
            rates.setdefault(it['id'], it['ex'])
    json.dump(rates, open(os.path.join(M, 'rates.json'), 'w'))
    seen, n, bad = set(), 0, 0
    with open(os.path.join(M, 'dataset.jsonl'), 'w', encoding='utf8') as out:
        for line in open(os.path.join(M, 'items.jsonl'), encoding='utf8'):
            r = json.loads(line)
            if r['id'] in seen:
                continue
            seen.add(r['id'])
            p = r['price']
            ex = rates.get(p.get('currency'))
            if not ex or not p.get('amount'):
                bad += 1
                continue
            klass = KLASS.get(r['cat']) or ('Оружие' if r['cat'].startswith('weapon') else 'Предмет')
            try:
                text = to_text(r['item'], klass)
            except Exception:
                bad += 1
                continue
            out.write(json.dumps({'id': r['id'], 'cat': r['cat'], 'rarity': r['rarity'], 'bucket': r['bucket'], 'text': text,
                                  'amount': p['amount'], 'currency': p['currency'], 'ex': p['amount'] * ex,
                                  'indexed': r.get('indexed'), 'online': r.get('online'), 'account': r.get('account'),
                                  'corrupted': bool(r['item'].get('corrupted')), 'ilvl': r['item'].get('ilvl')},
                                 ensure_ascii=False) + '\n')
            n += 1
    print('в наборе', n, 'пропущено', bad, '| 1 div =', round(ex_per_div, 1), 'ex')


if __name__ == '__main__':
    main()

"""Набирает реальные предметы с ru.pathofexile.com и превращает их в текст «как Ctrl+Alt+C в игре».

    python -I tests/tools/ru_samples.py [лига]   ->  tests/fixtures/ru_items.json

Запросов немного (по 2 на категорию) и с паузами — лимиты трейда GGG строгие.
"""
import json, os, re, sys, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'fixtures', 'ru_items.json')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) poe2-pricecheck-tests/0.1'
SITE = 'https://ru.pathofexile.com/api/trade2'

CATS = [
    ('accessory.ring', 'rare', 'Кольца'), ('accessory.amulet', 'rare', 'Амулеты'), ('accessory.belt', 'rare', 'Пояса'),
    ('armour.chest', 'rare', 'Нательные доспехи'), ('armour.helmet', 'rare', 'Шлемы'), ('armour.boots', 'rare', 'Сапоги'),
    ('armour.gloves', 'rare', 'Перчатки'), ('weapon.bow', 'rare', 'Луки'), ('weapon.wand', 'rare', 'Жезлы'),
    ('jewel', 'rare', 'Самоцветы'), ('armour.chest', 'unique', 'Нательные доспехи'), ('accessory.ring', 'unique', 'Кольца'),
    ('map.waystone', 'nonunique', 'Путевые камни'),
]
RARITY = {0: 'Обычный', 1: 'Волшебный', 2: 'Редкий', 3: 'Уникальный', 4: 'Камень', 5: 'Валюта'}
LINK = re.compile(r'\[([^|\]]+\|)?([^\]]+)\]')
GENDER = re.compile(r'<if:[A-Z]+>\{([^}]*)\}(?:<elif:[A-Z]+>\{[^}]*\})*')
NUM = re.compile(r'(?<![\d.])[+-]?\d+(?:\.\d+)?')


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                 headers={'User-Agent': UA, 'Content-Type': 'application/json', 'Accept': 'application/json'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode('utf8')), r.headers.get('X-Rate-Limit-Ip-State', '')


def resolve(s):
    """Названия с вариантами по роду: <<set:MS>>…<if:MS>{А}<elif:FS>{Б} -> «А»."""
    s = re.sub(r'<<set:[A-Z]+>>', '', s or '')
    return GENDER.sub(r'\1', s).strip()


def clean(s):
    if isinstance(s, dict):
        s = s.get('description', '')
    return LINK.sub(r'\2', s)


def prop_line(p):
    vals = [v[0] for v in p.get('values', [])]
    name = clean(p['name'])
    if '{0}' in name:
        for i, v in enumerate(vals):
            name = name.replace('{%d}' % i, v)
        return name
    return '%s: %s' % (name, ', '.join(vals))


def with_ranges(line, mags):
    """Вставить диапазоны «5(1-5)» после чисел строки, если их столько же, сколько величин у свойства."""
    nums = list(NUM.finditer(line))
    if not mags or len(nums) != len(mags):
        return line
    out, pos = '', 0
    for m, g in zip(nums, mags):
        lo, hi = str(g.get('min', '')), str(g.get('max', ''))
        out += line[pos:m.end()]
        if lo and hi and lo != hi:
            out += '(%s-%s)' % (lo.lstrip('+-'), hi.lstrip('+-'))
        pos = m.end()
    return out + line[pos:]


def mod_block(md, suffix=''):
    """Свойство трейда -> заголовок «{ Префикс "Имя" (Уровень: 2) }» и строки с диапазонами."""
    out = []
    mods = (md.get('mods') or []) if isinstance(md, dict) else []
    m = mods[0] if mods else None
    if m and not suffix:
        tier = m.get('tier') or ''
        kind = 'Префикс' if tier.startswith('P') else 'Суффикс' if tier.startswith('S') else None
        if kind:
            head = '{ %s' % kind
            if m.get('name'):
                head += ' "%s"' % resolve(m['name'])
            if tier[1:].isdigit():
                head += ' (Уровень: %s)' % tier[1:]
            out.append(head + ' }')
    mags = [g for g in m.get('magnitudes', [])] if len(mods) == 1 else []
    for i, part in enumerate(clean(md).split('\n')):
        out.append(with_ranges(part, mags if i == 0 else []) + suffix)
    return out


def to_text(it, klass):
    rar = RARITY.get(it.get('frameType'), 'Обычный')
    head = ['Класс предмета: ' + klass, 'Редкость: ' + rar]
    if it.get('name'):
        head.append(resolve(it['name']))
    head.append(resolve(it.get('typeLine') or it.get('baseType')))
    secs = [head]
    props = [prop_line(p) for p in it.get('properties', []) if p.get('name') and p.get('values')]
    if props:
        secs.append(props)
    if it.get('ilvl'):
        secs.append(['Уровень предмета: %d' % it['ilvl']])
    if it.get('runeMods'):
        secs.append([l for x in it['runeMods'] for l in mod_block(x, ' (rune)')])
    if it.get('implicitMods'):
        secs.append([l for x in it['implicitMods'] for l in mod_block(x, ' (implicit)')])
    sec = []
    for x in it.get('explicitMods', []):
        sec += mod_block(x)
    for x in it.get('fracturedMods', []):
        sec += mod_block(x, ' (fractured)')
    for x in it.get('desecratedMods', []):
        sec += mod_block(x, ' (desecrated)')
    if sec:
        secs.append(sec)
    if it.get('corrupted'):
        secs.append(['Осквернено'])
    sys.path.insert(0, HERE)
    from merge_hybrid import merge
    return merge('\n--------\n'.join('\n'.join(s) for s in secs)) + '\n'


def lines_of(it, key):
    return sum(len(clean(x).split('\n')) for x in it.get(key, []))


def main():
    league = sys.argv[1] if len(sys.argv) > 1 else 'Standard'
    out = []
    for cat, rarity, klass in CATS:
        q = {'query': {'status': {'option': 'securable'}, 'filters': {'type_filters': {'filters': {
            'category': {'option': cat}, 'rarity': {'option': rarity}}}}}, 'sort': {'price': 'asc'}}
        try:
            res, st = call('%s/search/poe2/%s' % (SITE, urllib.parse.quote(league)), q)
            ids = res.get('result', [])[:10]
            time.sleep(4)
            if not ids:
                continue
            got, st2 = call('%s/fetch/%s?query=%s' % (SITE, ','.join(ids), res['id']))
            for r in got.get('result', []):
                if r and r.get('item'):
                    it = r['item']
                    out.append({'cat': cat, 'rarity': rarity, 'text': to_text(it, klass), 'base': it.get('baseType'),
                                'explicit': lines_of(it, 'explicitMods') + lines_of(it, 'fracturedMods') + lines_of(it, 'desecratedMods'),
                                'implicit': lines_of(it, 'implicitMods'), 'rune': lines_of(it, 'runeMods')})
            print(cat, rarity, len(ids), st, st2)
        except Exception as e:
            print('ошибка', cat, e)
            time.sleep(10)
        time.sleep(6)
    json.dump(out, open(OUT, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print('сохранено', len(out))


if __name__ == '__main__':
    main()

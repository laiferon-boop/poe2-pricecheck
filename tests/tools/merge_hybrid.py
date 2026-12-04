"""Гибридные свойства (одно свойство — две строки) в игре идут под одним заголовком «{ … }».
Трейд отдаёт их отдельными строками; эта функция собирает строки под первым одинаковым заголовком.

    python -I tests/tools/merge_hybrid.py   — поправить уже собранный tests/fixtures/ru_items.json
"""
import json, os


def merge(text):
    secs = text.split('\n--------\n')
    out = []
    for sec in secs:
        lines = sec.split('\n')
        if not any(l.startswith('{ ') for l in lines):
            out.append(sec)
            continue
        blocks, order = {}, []
        cur = None
        head_free = []
        for l in lines:
            if l.startswith('{ '):
                cur = l
                if cur not in blocks:
                    blocks[cur] = []
                    order.append(cur)
            elif cur is None:
                head_free.append(l)
            else:
                blocks[cur].append(l)
        res = head_free[:]
        for h in order:
            res.append(h)
            res += blocks[h]
        out.append('\n'.join(res))
    return '\n--------\n'.join(out)


if __name__ == '__main__':
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'fixtures', 'ru_items.json')
    items = json.load(open(p, encoding='utf8'))
    n = 0
    for it in items:
        t = merge(it['text'])
        n += t != it['text']
        it['text'] = t
    json.dump(items, open(p, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print('исправлено', n, 'из', len(items))

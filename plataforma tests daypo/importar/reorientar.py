"""Reorienta las preguntas «Relaciona» de Daypo para que se vean como pregunta → respuesta.

Uso: python reorientar.py <dir_entrada> <dir_salida>
Lee cada <doc>.json ({items, ...}) y escribe el mismo documento con los items transformados.

Daypo usa «Relaciona» para casi todo, y al importarlo literal la página enseñaba la respuesta
como si fuera la pregunta. Reglas (auditoría del 26-11-2026, test de TAI 0):
- Un solo elemento a la derecha (o) y una correcta  -> opción múltiple normal (t:'t').
- Un solo elemento a la derecha y varias correctas -> enunciado + cada opción Correcta/Incorrecta.
- Cada elemento de la derecha con exactamente una pareja -> se invierte: filas = preguntas (o),
  desplegable = respuestas (d), con las de sobra como distractores.
- Clasificar (varias filas a la misma categoría) -> se deja igual.
Es idempotente: lo ya transformado (t:'t', Correcta/Incorrecta o marcado inv) no se toca.
"""
import json, os, re, sys, collections

GEN = re.compile(r'^\s*(asocia|relaciona|haz (las|la) asociaci[oó]n(es)? correctas?|indica (la|las) (correctas?|asociaciones correctas)|selecciona la correcta)\s*[:.]?\s*$', re.I)
PREF = re.compile(r'^\s*(asocia|relaciona)\s*:\s*', re.I)
CI = ['Correcta', 'Incorrecta']


def contexto(q):
    q = (q or '').strip()
    if GEN.match(q) or re.match(r'^\(?\s*hay \d+ (respuestas )?correctas\s*\)?\s*:?\s*$', q, re.I):
        return ''
    r = PREF.sub('', q)
    return r[:1].upper() + r[1:] if r else ''


def transforma(q, cuenta):
    if q.get('t') != 'r' or q.get('o') == CI or q.get('inv'):
        return q
    o, d, m = q['o'], q['d'], q['m']
    cnt = collections.Counter(x for x in m if x >= 0)
    ctx = contexto(q.get('q'))
    base = {k: v for k, v in q.items() if k not in ('q', 'o', 'd', 'm', 't', 'c')}
    if len(o) == 1:
        if GEN.match(o[0]):
            en = ctx or o[0]
        else:
            en = (ctx + '\n\n' if ctx else '') + o[0]
        buenas = [i for i, x in enumerate(m) if x == 0]
        if len(buenas) == 1:
            cuenta['opcion_unica'] += 1
            return {**base, 't': 't', 'q': en, 'o': d, 'c': buenas[0]}
        if not buenas:
            cuenta['sin_correcta_igual'] += 1
            return q
        cuenta['varias_correctas'] += 1
        return {**base, 't': 'r', 'q': en, 'd': d, 'o': CI, 'm': [0 if x == 0 else 1 for x in m]}
    if all(cnt[j] == 1 for j in range(len(o))):
        cuenta['invertida'] += 1
        return {**base, 't': 'r', 'q': ctx or 'Elige la respuesta de cada uno:', 'd': o, 'o': d,
                'm': [m.index(j) for j in range(len(o))], 'inv': True}
    cuenta['clasificar_igual'] += 1
    return q


def main(src, dst):
    os.makedirs(dst, exist_ok=True)
    cuenta = collections.Counter()
    for fn in sorted(os.listdir(src)):
        if not fn.endswith('.json'):
            continue
        doc = json.load(open(os.path.join(src, fn), encoding='utf8'))
        doc['items'] = [transforma(q, cuenta) for q in doc['items']]
        s = json.dumps(doc, ensure_ascii=False, separators=(',', ':'))
        open(os.path.join(dst, fn), 'w', encoding='utf8').write(s)
        print(fn, len(doc['items']), len(s.encode('utf8')))
    print(dict(cuenta))


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])

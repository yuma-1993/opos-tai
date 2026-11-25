"""Convierte el XML de Daypo «tai 0» al formato del banco de la web (daypo_banco).

Formato del banco:
  t='t': {q, o:[...], c:int, e?, img?}
  t='r': {q, d:[...], o:[...], m:[índice de o o -1 por cada d], e?, img?}
Código Daypo:
  t=0 (una correcta) y t=1 (varias correctas): una cifra por opción, 2 = correcta, 1 = incorrecta.
  t=3 (relacionar): pares (índice de r, índice de d).
Uso: python -I tai0_conv.py <xml> <salida.json> [correcciones.json]
"""
import sys, json, re, hashlib, xml.etree.ElementTree as ET

FUENTE = 'TAI 0'

def limpio(s):
    import unicodedata
    s = unicodedata.normalize("NFC", s or "")
    s = (s or '').replace('\r', '').replace('\xa0', ' ')
    lineas = [re.sub(r'[ \t]+', ' ', l).strip() for l in s.split('\n')]
    s = '\n'.join(lineas)
    s = re.sub(r'\n{3,}', '\n\n', s)
    return s.strip()

def main():
    xml, out = sys.argv[1], sys.argv[2]
    fix = json.load(open(sys.argv[3], encoding='utf-8')) if len(sys.argv) > 3 else []
    cs = ET.parse(xml).getroot().find('c').findall('c')
    items, avisos = [], []
    for n, c in enumerate(cs, 1):
        t = c.findtext('t'); code = c.findtext('c')
        q = limpio(c.findtext('p'))
        r = [limpio(o.text) for o in c.find('r').findall('o')]
        d = [limpio(o.text) for o in c.find('d').findall('o')] if c.find('d') is not None else []
        it = {'n': n}
        if t == '0':
            assert len(code) == len(r) and code.count('2') == 1, n
            it.update(t='t', q=q, o=r, c=code.index('2'))
        elif t == '1':
            # varias correctas: se pasa a «relacionar» con dos opciones, como ya se hizo en el banco
            assert len(code) == len(r), n
            it.update(t='r', q=q, d=r, o=['Correcta', 'Incorrecta'], m=[0 if x == '2' else 1 for x in code])
        elif t == '3':
            pares = [(int(code[k]), int(code[k + 1])) for k in range(0, len(code), 2)]
            assert len(code) % 2 == 0 and all(a < len(r) and b < len(d) for a, b in pares), n
            por_d = {}
            for a, b in pares: por_d.setdefault(b, []).append(a)
            if all(len(v) == 1 for v in por_d.values()):
                it.update(t='r', q=q, d=d, o=r, m=[por_d[j][0] if j in por_d else -1 for j in range(len(d))])
            else:
                # un elemento va con varias opciones: cada combinación se pregunta como Correcta/Incorrecta
                dd, mm = [], []
                for j, x in enumerate(d):
                    for a, y in enumerate(r):
                        dd.append(f'{x} → {y}'); mm.append(0 if a in por_d.get(j, []) else 1)
                it.update(t='r', q=q + '\n(Indica si cada pareja es correcta)', d=dd, o=['Correcta', 'Incorrecta'], m=mm)
                avisos.append(n)
        else:
            raise SystemExit(f'tipo {t} desconocido en {n}')
        h = limpio(c.findtext('h'))
        if h: it['e'] = h
        if c.find('b') is not None: it['img'] = True
        it['f'] = [FUENTE]
        items.append(it)
    # --- arreglos de estructura revisados a mano ---
    del items[228]['e']            # 229: la explicación era la de UTF-8 (pregunta 275), no la de STP/SPB
    del items[260]['e']            # 261: la explicación era la de álgebra relacional (pregunta 221)
    for it in items:
        if not it['q']: it['q'] = 'Asocia:'   # 261 venía sin enunciado
        if it['t'] == 'r':           # 199: «organización microondas» repetida
            vistos, d2, m2 = set(), [], []
            for x, m in zip(it['d'], it['m']):
                if (x, m) in vistos: continue
                vistos.add((x, m)); d2.append(x); m2.append(m)
            it['d'], it['m'] = d2, m2
    # --- erratas: [{"n": nº de pregunta o 0 = todas, "de", "a", "re"?}] en q, o, d y e ---
    W = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9_'
    for f in fix:
        if f.get('re'):
            pat = re.compile(f['de'])
        else:
            p = re.escape(f['de'])
            if re.match(f'[{W}]', f['de'][0]): p = f'(?<![{W}])' + p
            if re.match(f'[{W}]', f['de'][-1]): p = p + f'(?![{W}])'
            pat = re.compile(p)
        objetivo = items if f['n'] == 0 else [items[f['n'] - 1]]
        total = 0
        for it in objetivo:
            for k in ('q', 'o', 'd', 'e'):
                if k not in it: continue
                if isinstance(it[k], list):
                    for i, x in enumerate(it[k]):
                        y, c = pat.subn(lambda _m: f['a'], x); it[k][i] = y; total += c
                else:
                    y, c = pat.subn(lambda _m: f['a'], it[k]); it[k] = y; total += c
        assert total, f'sin coincidencias: {f}'
    for it in items:
        it['id'] = f"tai0-{it['n']:03d}"  # estable aunque se corrijan erratas
    json.dump(items, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(items), 'preguntas;', 'pasadas a pareja correcta/incorrecta:', avisos)

main()

"""Convierte un XML de Daypo al formato del banco de la web (daypo_banco). Generalización de ../tai0/convertir_tai0.py.

Uso: python -I convertir.py <slug> [--volcar]
  Lee xml/<slug>.xml y, si existe, revisado/<slug>_erratas.json; escribe revisado/<slug>.json.
  --volcar: imprime el test en texto compacto para revisarlo (sin escribir nada).

Formato del banco:
  t='t': {q, o:[...], c:int, e?, img?}
  t='r': {q, d:[...], o:[...], m:[índice de o o -1 por cada d], e?, img?}
  t='w': {q, a:[respuestas válidas], e?, img?}   ← respuesta escrita (t=2 en Daypo); la web aún no lo tiene
  f: [título del test en Daypo]  ·  id: <slug>-NNN (estable)
Código Daypo: t=0 una correcta, t=1 varias (2 = correcta), t=3 relacionar (pares índice r, índice d).

Erratas (lista JSON), en q, o, d y e:
  {"n": nº pregunta o 0 = todas, "de": "...", "a": "...", "re"?: true}
Arreglos de estructura:
  {"n": k, "quitar": "e"}            quita la explicación (pegada en la pregunta equivocada)
  {"n": k, "poner": {"q": "..."}}    sustituye un campo entero (q, e, img, c…)
  {"n": k, "quitar_d": "texto"}      quita un elemento repetido/contradictorio de una pregunta de relacionar
  {"n": k, "fuera": true}            descarta la pregunta (se avisa)
  {"titulo": "..."}                  título si el del XML viene mal
  {"n": k, "aviso": "..."}           duda de contenido (no cambia nada; se lista al guardar)
"""
import sys, json, re, os, unicodedata, xml.etree.ElementTree as ET

AQUI = os.path.dirname(os.path.abspath(__file__))
W = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9_'

def limpio(s):
    s = unicodedata.normalize('NFC', s or '').replace('\r', '').replace('\xa0', ' ')
    s = '\n'.join(re.sub(r'[ \t]+', ' ', l).strip() for l in s.split('\n'))
    return re.sub(r'\n{3,}', '\n\n', s).strip()

def convertir(slug):
    root = ET.parse(os.path.join(AQUI, 'xml', slug + '.xml')).getroot()
    titulo = limpio(root.find('p').findtext('t'))
    fp = os.path.join(AQUI, 'revisado', slug + '_erratas.json')
    fix = json.load(open(fp, encoding='utf-8')) if os.path.exists(fp) else []
    for f in fix:
        if 'titulo' in f: titulo = f['titulo']
    items, avisos = [], []
    for n, c in enumerate(root.find('c').findall('c'), 1):
        t = c.findtext('t'); code = (c.findtext('c') or '').strip()
        q = limpio(c.findtext('p')) or 'Asocia:'
        r = [limpio(o.text) for o in c.find('r').findall('o')]
        d = [limpio(o.text) for o in c.find('d').findall('o')] if c.find('d') is not None else []
        it = {'n': n}
        if t == '0':
            assert len(code) == len(r) and code.count('2') == 1, (n, code)
            it.update(t='t', q=q, o=r, c=code.index('2'))
        elif t == '1':
            assert len(code) == len(r), n
            it.update(t='r', q=q, d=r, o=['Correcta', 'Incorrecta'], m=[0 if x == '2' else 1 for x in code])
        elif t == '2':
            # respuesta escrita: la web aún no tiene este tipo (ver PLAN.md, paso 1)
            it.update(t='w', q=q, a=r)
        elif t == '3':
            pares = [(int(code[k]), int(code[k + 1])) for k in range(0, len(code), 2)]
            assert len(code) % 2 == 0 and all(a < len(r) and b < len(d) for a, b in pares), n
            por_d = {}
            for a, b in pares: por_d.setdefault(b, []).append(a)
            if all(len(v) == 1 for v in por_d.values()):
                it.update(t='r', q=q, d=d, o=r, m=[por_d[j][0] if j in por_d else -1 for j in range(len(d))])
            else:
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
        it['f'] = [titulo]
        if it['t'] == 'r':  # elementos repetidos
            vistos, d2, m2 = set(), [], []
            for x, m in zip(it['d'], it['m']):
                if (x, m) in vistos: continue
                vistos.add((x, m)); d2.append(x); m2.append(m)
            it['d'], it['m'] = d2, m2
        items.append(it)
    por_n = {it['n']: it for it in items}
    fuera = set()
    for f in fix:
        if 'titulo' in f or 'aviso' in f: continue
        if 'quitar' in f: del por_n[f['n']][f['quitar']]; continue
        if 'quitar_d' in f:
            it = por_n[f['n']]; i = it['d'].index(f['quitar_d']); del it['d'][i]; del it['m'][i]; continue
        if 'poner' in f: por_n[f['n']].update(f['poner']); continue
        if f.get('fuera'): fuera.add(f['n']); continue
        if f.get('re'): pat = re.compile(f['de'])
        else:
            p = re.escape(f['de'])
            if re.match(f'[{W}]', f['de'][0]): p = f'(?<![{W}])' + p
            if re.match(f'[{W}]', f['de'][-1]): p = p + f'(?![{W}])'
            pat = re.compile(p)
        total = 0
        for it in (items if f['n'] == 0 else [por_n[f['n']]]):
            for k in ('q', 'o', 'd', 'e', 'a'):
                if k not in it: continue
                if isinstance(it[k], list):
                    for i, x in enumerate(it[k]):
                        y, k2 = pat.subn(lambda _m: f['a'], x); it[k][i] = y; total += k2
                else:
                    y, k2 = pat.subn(lambda _m: f['a'], it[k]); it[k] = y; total += k2
        assert total or f.get('si_hay'), f'sin coincidencias: {f}'
    items = [it for it in items if it['n'] not in fuera]
    for it in items: it['id'] = f"{slug}-{it['n']:03d}"
    return titulo, items, avisos, sorted(fuera)

def volcar(titulo, items):
    print('##', titulo)
    for it in items:
        L = [f"[{it['n']}]{' IMG' if it.get('img') else ''} {it['q']}"]
        if it['t'] == 'w':
            L.append('  = ' + ' | '.join(it['a']))
        elif it['t'] == 't':
            L += [f"  {'*' if i == it['c'] else '-'} {x}" for i, x in enumerate(it['o'])]
        else:
            L += [f"  o{i}: {x}" for i, x in enumerate(it['o'])] if it['o'] != ['Correcta', 'Incorrecta'] else []
            L += [f"  {x} => {('C' if m == 0 else 'I') if it['o'] == ['Correcta', 'Incorrecta'] else ('o%d' % m if m >= 0 else '—')}"
                  for x, m in zip(it['d'], it['m'])]
        if 'e' in it: L.append('  E: ' + it['e'])
        print('\n'.join(L))

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    slug = sys.argv[1]
    titulo, items, avisos, fuera = convertir(slug)
    if '--volcar' in sys.argv:
        volcar(titulo, items)
    else:
        os.makedirs(os.path.join(AQUI, 'revisado'), exist_ok=True)
        json.dump(items, open(os.path.join(AQUI, 'revisado', slug + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(slug, '·', titulo, '·', len(items), 'preguntas; parejas C/I:', avisos, '; fuera:', fuera)

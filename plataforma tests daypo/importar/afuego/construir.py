"""banco.txt -> respaldo-plataforma/web/datos/afuego.json. Comprueba que cada cita es literal en su nota."""
import re, json, glob, os, sys, hashlib, collections, unicodedata
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', s.replace('\\|', '|')).replace('*', '').replace('`', '')).strip().lower()
notas = {}
for f in glob.glob('Boveda - Bloque [1234]/Bloque [1234]/B* - T*.md'):
    m = re.match(r'B(\d) - T([\d.]+) ', os.path.basename(f))
    if m: notas[f'B{m[1]}-T{m[2]}'] = norm(open(f, encoding='utf8').read())
# pr = en cuántos exámenes reales aparece la respuesta (para dar antes lo que más sale); las respuestas sin letras bastantes van en medio
EX = [norm(open(f, encoding='utf8', errors='replace').read()) for f in glob.glob('examenes/_banco/texto/*.txt')]
def prio(a, lista):
    v = []
    for x in a:
        for y in (x.split('/') if lista else [x]):
            y = norm(y).strip('@()')
            if len(re.sub(r'[^a-z]', '', y)) >= 3: v.append(sum(bool(re.search(r'(?<![a-z0-9])' + re.escape(y) + r'(?![a-z0-9])', e)) for e in EX))
    return 2 if not v else round(sum(v) / len(v)) if lista else max(v)
out, mal, g, t, vis = [], [], '', '', set()
for n, l in enumerate(open('plataforma tests daypo/importar/afuego/banco.txt', encoding='utf8'), 1):
    l = l.rstrip('\r\n')
    if not l.strip() or l.startswith('//'): continue
    if l.startswith('# ') and '¦' not in l: g, t = l[2:].split(); continue
    p = [x.strip() for x in l.split(' ¦ ')]
    if len(p) != 3: mal.append((n, 'campos', l)); continue
    q, a, c = p
    tot = a.startswith('+') and a[1:2] not in ('', ';')
    orden = a.startswith('»')
    tot = tot or orden
    if norm(c) not in notas[t]: mal.append((n, 'cita', c))
    if q in vis: mal.append((n, 'repetida', q))
    vis.add(q)
    d = {'id': g + '-' + hashlib.sha1((t + q).encode()).hexdigest()[:8], 'g': g, 't': t, 'q': q, 'a': (a[1:] if tot else a).split(';;'), 'c': c.replace('`', '').replace('**', '')}
    if tot: d['l'] = 2 if orden else 1
    d['pr'] = prio(d['a'], tot)
    out.append(d)
print(len(out), dict(collections.Counter(d['g'] for d in out)))
print('pr', sorted(collections.Counter(d['pr'] for d in out).items()))
for m in mal: print(*m)
if mal: sys.exit(1)
json.dump(out, open('respaldo-plataforma/web/datos/afuego.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)

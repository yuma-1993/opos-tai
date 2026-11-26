"""Genera los documentos de daypo_banco para los 48 tests importados (TAI 0 + 47).
Uso: python preparar_subida.py <carpeta_salida>
Las «Relaciona» se reorientan con reorientar.py. Cada pregunta lleva s = título del test en Daypo (subpestaña de la web). Trozos <= 105 KB, orden 100+, ids i00, i01…
"""
import json, os, sys, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from reorientar import transforma
aqui = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[1]; os.makedirs(out, exist_ok=True)
est = json.load(open(os.path.join(aqui, 'estado.json'), encoding='utf8'))
tests = [json.load(open(os.path.join(aqui, '..', 'tai0', 'tai0_banco.json'), encoding='utf8'))]
tests += [json.load(open(os.path.join(aqui, 'revisado', s + '.json'), encoding='utf8')) for s in est if os.path.exists(os.path.join(aqui, 'revisado', s + '.json'))]
items = []
for qs in tests:
    for q in qs:
        x = {k: v for k, v in q.items() if k != 'n'}; x['s'] = q['f'][0]; items.append(transforma(x, collections.Counter()))
sz = lambda l: len(json.dumps({'orden': 0, 'items': l}, ensure_ascii=False).encode())
docs, cur = [], []
for x in items:
    if cur and sz(cur + [x]) > 105000: docs.append(cur); cur = []
    cur.append(x)
docs.append(cur)
for i, c in enumerate(docs):
    json.dump({'orden': 100 + i, 'items': c}, open(os.path.join(out, f'i{i:02d}.json'), 'w', encoding='utf8'), ensure_ascii=False)
print(len(items), 'preguntas en', len(docs), 'documentos')

"""Guarda un test revisado: escribe revisado/<slug>.json (y _erratas.json vacío si no hay) y marca «revisado» en estado.json.
Uso: python -I guardar.py <slug> [<slug>…]"""
import sys, os, json, datetime
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from convertir import convertir

sys.stdout.reconfigure(encoding="utf-8")
ep = os.path.join(AQUI, 'estado.json')
est = json.load(open(ep, encoding='utf-8'))
for slug in sys.argv[1:]:
    fp = os.path.join(AQUI, 'revisado', slug + '_erratas.json')
    os.makedirs(os.path.dirname(fp), exist_ok=True)
    if not os.path.exists(fp): json.dump([], open(fp, 'w', encoding='utf-8'))
    titulo, items, avisos, fuera = convertir(slug)
    json.dump(items, open(os.path.join(AQUI, 'revisado', slug + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    fx = json.load(open(fp, encoding='utf-8'))
    nerr = sum('aviso' not in f for f in fx)
    for f in fx:
        if 'aviso' in f: print(f"  aviso [{f['n']}]: {f['aviso']}")
    est[slug].update(revisado=str(datetime.date.today()), titulo_daypo=titulo, convertidas=len(items), erratas=nerr)
    print(f'{slug} · «{titulo}» · {len(items)} preguntas · {nerr} arreglos · parejas C/I {avisos} · fuera {fuera}')
json.dump(est, open(ep, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

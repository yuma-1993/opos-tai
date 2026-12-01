"""Cambia la suscripción en vivo a las lecturas de Daypo para que escuche varios
documentos (daypo_banco/lecturas, lecturas2, lecturas3) y junte sus lecturas.

Antes (versión 60) solo escuchaba `lecturas` y, al llegar un cambio, sustituía
TODAS las lecturas por las de ese documento: las de otro documento se perdían.

Uso: python parche_lecturas2.py <archivo_en_vivo> <salida>.html
"""
import sys

src, dst = sys.argv[1], sys.argv[2]
# Se lee y se escribe sin tocar los finales de línea (la página los tiene mezclados).
s = open(src, encoding='utf-8', newline='').read()

INI = "    if (!D.subInfo){ D.subInfo = true; try{ S.db.doc('daypo_banco/lecturas').onSnapshot("
i = s.find(INI)
assert i >= 0 and s.count(INI) == 1, 'no casa la suscripción de la versión 60'
j = s.index('\n', i)
if s[j - 1] == chr(13):
    j -= 1

NUEVO = ("    if (!D.subInfo){ D.subInfo = true; D.infoDoc = {}; const base = D.info; "
         "['lecturas','lecturas2','lecturas3'].forEach(id=>{ try{ S.db.doc('daypo_banco/'+id).onSnapshot(x=>{ "
         "D.infoDoc[id] = (x && x.exists && x.data() && x.data().info) || []; "
         "const n = Object.assign({}, base); "
         "Object.keys(D.infoDoc).sort().forEach(k=>D.infoDoc[k].forEach(it=>{ if (it && it.sec && it.md) n[it.sec] = it; })); "
         "D.info = n; if (S.vista==='daypo' && !D.T) render(); }, ()=>{}); }catch(e){} }); }")

s = s[:i] + NUEVO + s[j:]
open(dst, 'w', encoding='utf-8', newline='').write(s)
print('ok')

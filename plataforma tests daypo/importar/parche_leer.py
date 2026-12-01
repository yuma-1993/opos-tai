import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8', newline='').read()
CR = chr(13)+chr(10) in s
if CR: s = s.replace(chr(13)+chr(10), chr(10))
def rep(a, b):
    global s
    assert s.count(a) == 1, ('no casa', a[:80], s.count(a))
    s = s.replace(a, b)
# 1) cargar lecturas (campo info:[{sec,titulo,md}] en documentos de daypo_banco)
rep("    D.bank = trozos.flatMap(t=>t.items||[]);\n",
    "    D.bank = trozos.flatMap(t=>t.items||[]);\n    D.info = {}; trozos.forEach(t=>(t.info||[]).forEach(x=>{ if (x && x.sec && x.md) D.info[x.sec] = x; }));\n"
    # suscripción en vivo a lecturas, lecturas2 y lecturas3 (ver parche_lecturas2.py)
    "    if (!D.subInfo){ D.subInfo = true; D.infoDoc = {}; const base = D.info; "
    "['lecturas','lecturas2','lecturas3'].forEach(id=>{ try{ S.db.doc('daypo_banco/'+id).onSnapshot(x=>{ "
    "D.infoDoc[id] = (x && x.exists && x.data() && x.data().info) || []; "
    "const n = Object.assign({}, base); "
    "Object.keys(D.infoDoc).sort().forEach(k=>D.infoDoc[k].forEach(it=>{ if (it && it.sec && it.md) n[it.sec] = it; })); "
    "D.info = n; if (S.vista==='daypo' && !D.T) render(); }, ()=>{}); }catch(e){} }); }\n")
# 2) vista de lectura y botón
rep("  return tabs + `<section class=\"panel\"><h2>${ban ? 'Test Daypo' : esc(D.sec)}</h2>",
    "  const inf = D.info && D.info[D.sec];\n"
    "  if (D.leer && inf) return tabs + `<section class=\"panel\"><div class=\"nav\" style=\"justify-content:flex-start\"><button class=\"btn sec\" data-dp=\"leer-cerrar\">← Volver al test</button></div>"
    "<h2>📖 ${esc(inf.titulo || D.sec)}</h2>${inf.nota ? `<p class=\"small muted\">${esc(inf.nota)}</p>` : ''}<div class=\"lc-txt\">${window.mdNota ? window.mdNota(inf.md) : md(inf.md)}</div>"
    "<div class=\"nav\"><button class=\"btn sec\" data-dp=\"leer-cerrar\">← Volver al test</button><button class=\"btn\" data-dp=\"leer-empezar\">Hacer el test</button></div></section>`;\n"
    "  return tabs + `<section class=\"panel\"><h2>${ban ? 'Test Daypo' : esc(D.sec)}</h2>"
    "${inf ? `<div class=\"nav\" style=\"justify-content:flex-start\"><button class=\"btn\" data-dp=\"leer\">📖 ${esc(inf.boton || 'Leer la teoría de este test')}</button></div>` : ''}")
# 3) eventos
rep("    case 'sec': D.sec = el.dataset.v; D.T = null; D.tipo = 'todo'; render(); break;\n",
    "    case 'sec': D.sec = el.dataset.v; D.T = null; D.tipo = 'todo'; D.leer = false; render(); break;\n"
    "    case 'leer': D.leer = true; render(); window.scrollTo({top:0}); break;\n"
    "    case 'leer-cerrar': D.leer = false; render(); window.scrollTo({top:0}); break;\n"
    "    case 'leer-empezar': D.leer = false; D.abFuentes = false; dpEmpezar(); break;\n")
open(dst, 'w', encoding='utf-8', newline='').write(s.replace(chr(10), chr(13)+chr(10)) if CR else s)
print('ok', CR)

"""Construye los documentos de lecturas (daypo_banco/lecturas4...) a partir de lecturas/*.md.
Uso: python construir_lecturas.py   (desde la raiz del proyecto)
La primera linea de cada .md es: <!-- titulo | notas --> y, si el nombre del test no vale como
nombre de archivo en Windows, <!-- titulo | notas | nombre exacto del test -->.
Las lecturas que ya estan en daypo_lecturas.json y daypo_lecturas2.json no se tocan."""
import json, glob, os, re
R='respaldo-plataforma/'; L='plataforma tests daypo/importar/lecturas/'
hechas=set()
for f in ('daypo_lecturas.json','daypo_lecturas2.json'):
    hechas|={x['sec'] for x in json.load(open(R+f,encoding='utf8'))['info']}
banco=json.load(open(R+'daypo_banco.json',encoding='utf8')); imp=json.load(open(R+'daypo_importados.json',encoding='utf8'))
tests={x for q in banco for x in q['f']}|{q['s'] for q in imp}
info=[]; vistos=set(hechas)
for p in sorted(glob.glob(L+'*.md'),key=str.lower):
    t=open(p,encoding='utf8').read(); sec=os.path.basename(p)[:-3]
    m=re.match(r'<!--(.*?)-->\s*\n',t)
    if not m:
        assert sec in hechas,('sin cabecera',sec); continue
    c=[x.strip() for x in m.group(1).split('|')]
    if len(c)>2: sec=c[2]
    if sec in hechas: continue
    assert sec in tests,('no existe el test',sec)
    assert sec not in vistos,sec
    vistos.add(sec)
    info.append({'sec':sec,'titulo':c[0],'boton':'Leer la teoría de este test','nota':'Escrito por Claude. Más en tus notas: '+c[1]+'.','md':t[m.end():].strip()+'\n'})
docs=[]; LIM=190_000
for x in info:
    n=len(json.dumps(x,ensure_ascii=False).encode())
    if not docs or docs[-1][0]+n>LIM: docs.append([0,[]])
    docs[-1][0]+=n; docs[-1][1].append(x)
sync=[]
for i,(n,xs) in enumerate(docs):
    d={'orden':1002+i,'items':[],'info':xs}; k=f'lecturas{4+i}'
    json.dump(d,open(f'{R}daypo_{k}.json','w',encoding='utf8'),ensure_ascii=False)
    sync.append({'col':'daypo_banco','id':k,'data':d}); print(k,len(xs),n)
json.dump(sync,open(R+'web/datos/sync.json','w',encoding='utf8'),ensure_ascii=False)
print('tests',len(tests),'con lectura',len(vistos),'faltan',sorted(tests-vistos))

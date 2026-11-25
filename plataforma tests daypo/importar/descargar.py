"""Descarga los tests de Daypo de enlaces.txt (enunciados + respuestas) a xml/<slug>.xml
y apunta título, nº de preguntas y estado en estado.json. Se puede relanzar: salta lo ya bajado.
Uso: python -I descargar.py   (desde esta carpeta o con la ruta completa)
"""
import json, os, re, time, html, urllib.request, urllib.parse

AQUI = os.path.dirname(os.path.abspath(__file__))
UA = {'User-Agent': 'Mozilla/5.0'}

def get(url, data=None):
    req = urllib.request.Request(url, data=data, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

def main():
    os.makedirs(os.path.join(AQUI, 'xml'), exist_ok=True)
    ruta_estado = os.path.join(AQUI, 'estado.json')
    estado = json.load(open(ruta_estado, encoding='utf-8')) if os.path.exists(ruta_estado) else {}
    for url in open(os.path.join(AQUI, 'enlaces.txt'), encoding='utf-8').read().split():
        slug = url.rstrip('/').split('/')[-1].removesuffix('.html')
        e = estado.get(slug, {})
        if e.get('xml'):
            continue
        try:
            pag = get(url).decode('utf-8', 'replace')
            idt = re.search(r"'idt',\s*(\d+)", pag)
            tit = re.search(r'<title>(?:Test\s+)?([^<]*)', pag)
            if not idt:
                raise ValueError('no encuentro el id del test (¿borrado?)')
            xml = get('https://www.daypo.com/asps/load.php', urllib.parse.urlencode({'tes': idt.group(1)}).encode())
            if not xml.startswith(b'<test'):
                raise ValueError('load.php no devolvió un test')
            open(os.path.join(AQUI, 'xml', slug + '.xml'), 'wb').write(xml)
            n = xml.count(b'<c><t>')
            e = {'url': url, 'id': idt.group(1), 'titulo': html.unescape(tit.group(1).strip()) if tit else slug,
                 'preguntas': n, 'xml': f'xml/{slug}.xml', 'estado': 'descargado'}
        except Exception as ex:
            e = {'url': url, 'estado': 'error', 'error': str(ex)}
        estado[slug] = e
        json.dump(estado, open(ruta_estado, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(f"{e['estado']:10} {e.get('preguntas', '-'):>4}  {e.get('titulo', slug)}")
        time.sleep(1.5)  # sin prisas con el servidor de Daypo

main()

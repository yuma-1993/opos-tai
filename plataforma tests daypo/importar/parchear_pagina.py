import sys
src, dst = sys.argv[1], sys.argv[2]
raw = open(src, encoding='utf8', newline='').read(); crlf = chr(13)+chr(10) in raw; s = raw.replace(chr(13)+chr(10), chr(10))
def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:80])
    s = s.replace(a, b)
R("const LET = ['A','B','C','D'];", "const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');")
R("tipo:'todo', imgs:false, T:null, abFuentes:false};",
  "tipo:'todo', imgs:false, T:null, abFuentes:false, sec:'banco'};\n"
  "/* subpestañas: «Banco Daypo» (los 51 tests de siempre) y una por cada test importado aparte (campo s = título en Daypo) */\n"
  "function dpEnSec(q){ return (q.s||'banco') === S.dp.sec; }\n"
  "function dpSecs(){ const v = []; (S.dp.bank||[]).forEach(q=>{ if (q.s && !v.includes(q.s)) v.push(q.s); }); return v; }\n"
  "const dpNorm = x => String(x||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/\\s+/g,' ').trim();")
R(".dp-tag.bad{border-color:var(--bad);color:var(--bad)}'", ".dp-tag.bad{border-color:var(--bad);color:var(--bad)}.dp-tabs{flex-wrap:wrap;margin-bottom:8px}.dp-tabs button{font-size:.8rem}'")
R("""  const D = S.dp; let p = D.bank || [];
  if (ids)""", """  const D = S.dp; let p = (D.bank || []).filter(dpEnSec);
  if (ids)""")
R("  if (D.fuentes.size) p = p.filter(q=>q.f.some(f=>D.fuentes.has(f)));\n  return p;",
  "  if (D.sec === 'banco' && D.fuentes.size) p = p.filter(q=>q.f.some(f=>D.fuentes.has(f)));\n  return p;")
R("  [...S.dpRes].sort((a,b)=>(a.ts||0)-(b.ts||0)).forEach(",
  "  [...S.dpRes].filter(r=>(r.sec||'banco')===S.dp.sec).sort((a,b)=>(a.ts||0)-(b.ts||0)).forEach(")
R("order: shuffle([...Array(q.t==='t' ? q.o.length : q.d.length).keys()])",
  "order: q.t==='w' ? [] : shuffle([...Array(q.t==='t' ? q.o.length : q.d.length).keys()])")
R("  if (q.t === 't') return r === undefined ? 'blank' : (r === q.c ? 'ok' : 'bad');\n",
  "  if (q.t === 't') return r === undefined ? 'blank' : (r === q.c ? 'ok' : 'bad');\n"
  "  if (q.t === 'w') return !dpNorm(r) ? 'blank' : ((q.a||[]).some(x=>dpNorm(x)===dpNorm(r)) ? 'ok' : 'bad');\n")
R("    if (q.t==='t') return {...base, enunciado:q.q, opciones:q.o.slice(), correcta:q.c, resp:r===undefined?null:r, entre:(d.o||[]).map(Number), sol:''};\n",
  "    if (q.t==='t') return {...base, enunciado:q.q, opciones:q.o.slice(), correcta:q.c, resp:r===undefined?null:r, entre:(d.o||[]).map(Number), sol:''};\n"
  "    if (q.t==='w') return {...base, enunciado:q.q+(r?'\\nTu respuesta: '+r:''), opciones:[], correcta:-1, resp:null, entre:[], sol:(q.a||[]).join(' / ')};\n")
R("      fuentes:[...D.fuentes], fallidas:", "      sec:D.sec, fuentes:D.sec==='banco' ? [...D.fuentes] : [D.sec], fallidas:")
R("""  const pool = dpPool(), fb = dpHistFallos().filter(id=>D.bank.some(q=>q.id===id));
  const cuenta = {}; D.bank.forEach(""", """  const secs = dpSecs(); if (D.sec !== 'banco' && !secs.includes(D.sec)) D.sec = 'banco';
  const B = D.bank.filter(dpEnSec), ban = D.sec === 'banco';
  const pool = dpPool(), fb = dpHistFallos().filter(id=>B.some(q=>q.id===id));
  const cuenta = {}; B.forEach(""")
R("""  const nt = D.bank.filter(q=>q.t==='t').length, nr = D.bank.length - nt;
  const hist = [...S.dpRes].sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0, 8);
  return `<section class="panel"><h2>Test Daypo</h2>
    <p class="small muted">Banco de ${D.bank.length} preguntas importadas de tus 51 tests de Daypo (${nt} de opción múltiple, ${nr} de relacionar), sin duplicadas. Se corrige como el examen: aciertos − fallos/3, en blanco no puntúa.</p>""",
"""  const nt = B.filter(q=>q.t==='t').length, nr = B.filter(q=>q.t==='r').length, nw = B.filter(q=>q.t==='w').length, ni = B.filter(q=>q.img).length;
  const hist = [...S.dpRes].filter(r=>(r.sec||'banco')===D.sec).sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0, 8);
  const tabs = secs.length ? `<div class="tabs dp-tabs" role="tablist" aria-label="Tests Daypo">${[['banco','Banco Daypo'], ...secs.map(x=>[x,x])].map(([v,l])=>`<button role="tab" aria-selected="${D.sec===v}" data-dp="sec" data-v="${esc(v)}">${esc(l)}</button>`).join('')}</div>` : '';
  return tabs + `<section class="panel"><h2>${ban ? 'Test Daypo' : esc(D.sec)}</h2>
    ${ban ? `<p class="small muted">Banco de ${B.length} preguntas importadas de tus 51 tests de Daypo (${nt} de opción múltiple, ${nr} de relacionar), sin duplicadas. Se corrige como el examen: aciertos − fallos/3, en blanco no puntúa.</p>`
      : `<p class="small muted">Las ${B.length} preguntas del test «${esc(D.sec)}» de Daypo, con las respuestas del propio test y las erratas corregidas: ${nt} de opción múltiple, ${nr} de relacionar${nw ? `, ${nw} de respuesta escrita (no distingue mayúsculas, tildes ni espacios)` : ''}. Las de «hay varias correctas» se contestan marcando cada opción o pareja como correcta o incorrecta.${ni ? ` ${ni} llevaban una imagen que no viene en el test: solo salen si marcas la casilla.` : ''} Se corrige como el examen: aciertos − fallos/3, en blanco no puntúa.</p>`}""")
R("${[['todo','Todas'],['t','Opción múltiple'],['r','Relacionar']].map(", "${[['todo','Todas'],['t','Opción múltiple'],['r','Relacionar'], ...(nw?[['w','Escrita']]:[])].map(")
R("    <details ${D.abFuentes?'open':''} data-dp-det>", "    ${!ban ? '' : `<details ${D.abFuentes?'open':''} data-dp-det>")
R("<span class=\"muted\">(${c})</span></label>`).join('')}</details>\n    <p><b>",
  "<span class=\"muted\">(${c})</span></label>`).join('')}</details>`}\n    <p><b>")
R("""  const a = r || {};
  const lista = `<ol type="A\"""", """  if (q.t === 'w') {
    const ok = dpEstado(it, r) === 'ok';
    return cab + `<input type="text" class="dp-sel" data-dp-w autocomplete="off" spellcheck="false" placeholder="Escribe la respuesta" aria-label="Tu respuesta" value="${esc(r||'')}" ${corregida?'disabled':''} style="${corregida ? 'border-color:var(--'+(ok?'good':'bad')+')' : ''}">`
      + (corregida ? `<p class="small" style="margin:4px 0 0">Respuesta${(q.a||[]).length>1?'s válidas':' correcta'}: <b>${(q.a||[]).map(esc).join(' · ')}</b></p>` : '');
  }
  const a = r || {};
  const lista = `<ol type="A\"""")
R("${dudUI('dp', i, (T.dud||{})[i], it.q.t==='t' ? it.order.map((oi,k)=>({v:oi, l:LET[k]})) : null, it.q.t==='t' ? T.resp[i] : (Object.keys(T.resp[i]||{}).length ? 1 : null))}",
  "${dudUI('dp', i, (T.dud||{})[i], it.q.t==='t' ? it.order.map((oi,k)=>({v:oi, l:LET[k]})) : null, it.q.t==='t' ? T.resp[i] : it.q.t==='w' ? (dpNorm(T.resp[i]) ? 1 : null) : (Object.keys(T.resp[i]||{}).length ? 1 : null))}")
R("<span class=\"id\">Test Daypo</span><h2>${T.items.length} preguntas</h2>",
  "<span class=\"id\">${S.dp.sec==='banco' ? 'Test Daypo' : 'Test Daypo · '+esc(S.dp.sec)}</span><h2>${T.items.length} preguntas</h2>")
R("    case 'tipo': D.tipo = el.dataset.v; render(); break;",
  "    case 'tipo': D.tipo = el.dataset.v; render(); break;\n    case 'sec': D.sec = el.dataset.v; D.T = null; D.tipo = 'todo'; render(); break;")
R("document.addEventListener('input', e=>{ const el = e.target; if (el && el.dataset && el.dataset.dpN !== undefined) S.dp.n = Math.max(1, parseInt(el.value, 10) || 1); });",
  "document.addEventListener('input', e=>{ const el = e.target; if (el && el.dataset && el.dataset.dpN !== undefined) S.dp.n = Math.max(1, parseInt(el.value, 10) || 1);\n"
  "  if (el && el.dataset && el.dataset.dpW !== undefined) { const T = S.dp.T; if (T && !T.result) { if (el.value.trim()) T.resp[T.pos] = el.value; else delete T.resp[T.pos]; } } });")
R("    if (q.t==='t') return {f:q.q, b:q.o[q.c]+(q.e?'\\n'+q.e:''), deck:'Daypo', etiquetas:['daypo'], origen:{tipo:'daypo', ref:q.id}};\n",
  "    if (q.t==='t') return {f:q.q, b:q.o[q.c]+(q.e?'\\n'+q.e:''), deck:'Daypo', etiquetas:['daypo'], origen:{tipo:'daypo', ref:q.id}};\n"
  "    if (q.t==='w') return {f:q.q, b:(q.a||[]).join(' / ')+(q.e?'\\n'+q.e:''), deck:'Daypo', etiquetas:['daypo','escrita'], origen:{tipo:'daypo', ref:q.id}};\n")
R("a.dataset.dpN!==undefined ||", "a.dataset.dpN!==undefined || a.dataset.dpW!==undefined ||")
R("<option value=\"-1\" ${a[j]===-1?'selected':''}>Ninguna de ellas</option></select>", "${q.m.includes(-1) ? `<option value=\"-1\" ${a[j]===-1?'selected':''}>Ninguna de ellas</option>` : ''}</select>")
R("  const lista = `<ol type=\"A\" class=\"small\"", "  const lista = (q.o.length===2 && q.o[0]==='Correcta') ? '' : `<ol type=\"A\" class=\"small\"")
open(dst, 'w', encoding='utf8', newline='').write(s.replace(chr(10), chr(13)+chr(10)) if crlf else s)
print('ok', len(s))

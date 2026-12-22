/* 🔷 C# y .NET (#cs) · se carga desde index.html con <script src="js/cs.js">.
   Copia local: respaldo-plataforma/web/js/cs.js (publicar con publish_files como js/cs.js).
   Datos: datos/csharp.json, generado por examenes/_banco/csharp/construir.py desde banco.txt (citas comprobadas contra la nota
   B3-T5.3, «¿qué imprime?» ejecutado con dotnet, soluciones de «traduce» comprobadas con sus regex).
   Progreso en plan_dia/cs: e (estado de cada ejercicio), n (ejercicios por ronda), h (rondas), r (preguntas reales), res (ver 2024–2026),
   kat (katas hechas en tu PC). Supuestos generados: plan_dia/csq_… (se contestan con el motor de Exámenes reales, cal 'cs-…'). */
document.head.insertAdjacentHTML('beforeend', `<style>
.cs code{background:var(--accent-soft);padding:1px 5px;border-radius:6px;font-size:.92em;overflow-wrap:anywhere;font-family:var(--mono,ui-monospace,Consolas,monospace)}
.cs-tw{overflow-x:auto}
.cs-tab{width:100%;border-collapse:collapse;font-size:.93rem;margin:4px 0}
.cs-tab th,.cs-tab td{border-bottom:1px solid var(--line);padding:7px 8px;vertical-align:top;text-align:left}
.cs-tab th{font-size:.78rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
.cs-tab td:first-child{width:40%}
.cs-tab .cs-c{font-size:.8rem;color:var(--muted);margin-top:4px}
.cs-lbl{font-size:.78rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin:0 0 4px}
.cs-java{opacity:.92;border-style:dashed}
.cs-g{margin:24px 0 2px;font-size:1.3rem}
.cs-lista{display:flex;flex-direction:column;gap:10px;margin-top:10px}
.cs-f{background:var(--surface);border-radius:18px;box-shadow:inset 0 0 0 1px var(--line);border-left:5px solid var(--k,var(--line))}
.cs-f.cae{--k:var(--accent)}
.cs-h3{margin:0;font-size:inherit;text-transform:none;letter-spacing:0}
.cs-sum{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;background:none;border:0;padding:14px 16px;font:inherit;color:var(--fg);cursor:pointer;border-radius:18px}
.cs-sum:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.cs-tt{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.cs-t{font-weight:800;font-size:1.05rem;line-height:1.3}
.cs-meta{display:flex;flex-wrap:wrap;gap:6px}
.cs-cuerpo{padding:0 16px 16px;display:flex;flex-direction:column;gap:10px}
.cs-acc{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.cs-flash{outline:3px solid var(--accent);outline-offset:4px;border-radius:6px}
.cs-kat{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}
.cs-kat li{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;padding:8px 10px;border-radius:12px;background:var(--bg)}
.cs-kat label{display:flex;gap:8px;align-items:baseline;flex:1;min-width:220px}
.cs-sup{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid var(--line)}
.cs-sup:last-child{border:0}
.cs-cae{width:auto;border-collapse:collapse;font-size:.92rem;margin:6px 0}
.cs-cae td,.cs-cae th{padding:4px 10px;border-bottom:1px solid var(--line);text-align:right}
.cs-cae th:first-child,.cs-cae td:first-child{text-align:left}
</style>`);
(function(){
const SALTO = [1,2,5,10,21,30], META = 4, NOTA = 'B3-T5.3', MOD = {model:'claude-sonnet-5-5', modelTier:'complex'};
const C = S.cs = {D:null, err:'', cargando:false, db:null, listo:false, sucio:false, e:{}, n:12, h:[], r:{}, res:false, kat:{}, q:{},
  pes:'hoy', ab:{}, R:null, T:null, msg:'', akMsg:'', gen:false, foco:''};
const aQ = x => (x.qs||[]).map((q,i)=>({...q, id:`${x.key}#${i}`, ctx:x.enunciado, bl:3, sec:'S1', anio:0, tipo:'', der:true, gen:true, fuente:'nota', cita:'', enNota:true, ref:'Supuesto de C# nuevo'}));
/* las preguntas de los supuestos de C# se suman a las del calendario del supuesto, sin pisarlas */
function extra(){ if (S.exr) S.exr.extra = [...(S.exr.extra||[]).filter(q=>!String(q.id).startsWith('csq_')), ...Object.values(C.q).flatMap(aQ)]; }
window.csExtra = () => Object.values(C.q).flatMap(aQ);
(async function(){ try{ const db = await window.claude.use('db'); if (!db){ C.listo = true; return; } C.db = db;
  db.collection('plan_dia').onSnapshot(s=>{ const x = s.docs.find(q=>q.id==='cs'), d = x ? x.data() : {};
    if (!C.sucio){ C.e = d.e||{}; C.n = d.n||12; C.h = d.h||[]; C.r = d.r||{}; C.res = !!d.res; C.kat = d.kat||{}; }
    s.docs.filter(q=>q.id.startsWith('csq_')).forEach(q=>{ C.q[q.id] = q.data(); }); extra();
    C.listo = true; if (S.vista==='cs' && !C.R && !C.T) softRender(); }, ()=>{ C.listo = true; }); }catch(e){ C.listo = true; } })();
function cargar(){ if (C.D || C.cargando) return; C.cargando = true; C.err = '';
  fetch('datos/csharp.json').then(r=>{ if (!r.ok) throw new Error(r.status); return r.json(); }).then(j=>{
    j.qs = []; j.fichas.forEach(f=>f.qs.forEach((q,i)=>{ q.f = f; q.i = i; j.qs.push(q); })); C.D = j;
  }).catch(()=>{ C.err = 'No se han podido cargar las fichas de C#. Recarga la página.'; }).then(()=>{ C.cargando = false; if (S.vista==='cs') render(); }); }
function guardar(){ C.sucio = true; if (!C.db || !C.listo){ C.sucio = false; return; }
  Promise.resolve(C.db.collection('plan_dia').doc('cs').set({e:C.e, n:C.n, h:C.h.slice(-200), r:C.r, res:C.res, kat:C.kat, ts:Date.now()}))
    .then(()=>{ C.sucio = false; }).catch(()=>{ C.sucio = false; C.msg = 'No se ha podido guardar tu progreso.'; render(); }); }

const est = id => C.e[id] || null, grab = id => { const x = est(id); return !!x && x.n>=META; };
const nqs = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9.]+/g,' ').trim();
const ficha = id => C.D && C.D.fichas.find(f=>f.id===id);
const visibles = f => f.reales.filter(x=>x.ok!=null && !x.anu && (C.res || !x.res));
const ocultas = f => f.reales.filter(x=>x.ok!=null && !x.anu && x.res && !C.res).length;
const pct = (a,b) => b ? Math.round(100*a/b) : 0;
const L = 'ABCD';
const hechaHoy = d => C.h.some(x=>x.d===d && !x.f);
const finde = d => { const w = new Date(d+'T12:00:00').getDay(); return w===0 || w===6; };
window.csHoy = () => C.listo && !hechaHoy(hoy()) && !finde(hoy()) ? 1 : 0;
window.csHecho = d => hechaHoy(d);
window.csDia = d => !C.D || C.D.qs.some(q=>!grab(q.id));

/* `código`, **negrita** y ___ (el hueco) */
function mi(s){
  return String(s||'').split('`').map((x,i)=>{ const h = esc(x).replace(/___/g,'<span class="ci-h" aria-label="hueco">?</span>'); return i%2 ? `<code>${h}</code>` : h.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g,'<i>$1</i>'); }).join('');
}
/* hueco: en C# las mayúsculas cuentan (Length ≠ length); se avisa y se puede dar por buena a mano */
const nh = s => String(s||'').trim().replace(/^`+|`+$/g,'').replace(/[“”«»]/g,'"').replace(/\s+/g,' ').replace(/;+$/,'').replace(/\(\s*\)$/,'').trim();
function corrigeHueco(q, r){ const x = nh(r); if (!x) return {ok:false};
  if (q.a.some(v=>nh(v)===x || nh(v).replace(/ /g,'')===x.replace(/ /g,''))) return {ok:true};
  const m = q.a.find(v=>nh(v).toLowerCase().replace(/ /g,'')===x.toLowerCase().replace(/ /g,'')); return {ok:false, mayus:m||''}; }
/* traduce: cada comprobación es una regex; las que empiezan por «!» no pueden aparecer. Los comentarios // no cuentan */
function corrigeCod(q, txt){ const t = String(txt||'').replace(/(^|[^:"])\/\/[^\n]*/g,'$1');
  const r = q.chk.map(([lab, rx])=>{ const neg = lab[0]==='!'; let m = false; try{ m = new RegExp(rx).test(t); }catch(e){} return {lab:neg ? lab.slice(1) : lab, ok:neg ? !m : m, neg}; });
  return {ok:r.every(x=>x.ok), chk:r}; }
const dotnetTxt = s => { const [k, ...r] = String(s||'').split(': '), v = r.join(': ');
  return k==='salida' ? `imprime <code>${esc(v)}</code>` : k==='nocompila' ? `no compila (${esc(v)})` : k==='excepcion' ? `lanza <code>${esc(v)}</code>` : ''; };

/* ----- la ronda: primero lo que toca hoy; luego lo nuevo, una ficha cada vez, empezando por lo que ha caído; sin dos seguidas de la misma ficha ----- */
function montar(sola){
  const h = hoy(), out = [];
  if (sola){ const f = ficha(sola); return f ? f.qs.map(q=>({q, ops:(q.k==='elige'||q.k==='predice') ? shuffle([q.ok, ...q.dis]) : null})) : []; }
  const N = C.n, all = C.D.qs, maxT = Math.max(1, Math.round(N/5));
  all.filter(q=>{ const x = est(q.id); return x && x.p<=h && x.d!==h; }).sort((a,b)=>(est(b.id).f||0)-(est(a.id).f||0) || (est(a.id).p<est(b.id).p?-1:1)).forEach(q=>{ if (out.length<N) out.push(q); });
  const PESO = {elige:.35, predice:.2, hueco:.25, traduce:.2}, cuenta = {elige:0, predice:0, hueco:0, traduce:0}; out.forEach(q=>cuenta[q.k]++);
  const orden = C.D.fichas.map(f=>({f, w:(f.reales.length ? 2 : 0) + (f.tipo==='lenguaje' ? 1 : 0) + Math.random()*2.5})).sort((a,b)=>b.w-a.w).map(x=>x.f);
  for (let vuelta = 0; vuelta<4 && out.length<N; vuelta++){ let puso = false;
    for (const f of orden){ if (out.length>=N) break; if (vuelta===0 && out.some(q=>q.f===f)) continue;
      const cand = f.qs.filter(q=>!est(q.id) && !out.includes(q) && (q.k!=='traduce' || cuenta.traduce<maxT)); if (!cand.length) continue;
      const q = cand.sort((a,b)=>cuenta[a.k]/PESO[a.k]-cuenta[b.k]/PESO[b.k] || a.i-b.i)[0]; cuenta[q.k]++; out.push(q); puso = true; }
    if (!puso) break; }
  if (out.length<N) all.filter(q=>est(q.id) && est(q.id).d!==h && !out.includes(q)).sort((a,b)=>est(a.id).n-est(b.id).n || (est(a.id).p<est(b.id).p?-1:1)).slice(0,N-out.length).forEach(q=>out.push(q));
  const r = [], b = shuffle(out); while (b.length){ const i = Math.max(0, b.findIndex(q=>!r.length || q.f!==r[r.length-1].f)); r.push(b.splice(i,1)[0]); }
  return r.map(q=>({q, ops:(q.k==='elige'||q.k==='predice') ? shuffle([q.ok, ...q.dis]) : null}));
}
function anotar(q, ok){
  const h = hoy(), x = est(q.id) || {n:0, f:0};
  if (ok){ const n = x.d===h ? x.n : est(q.id) ? x.n+1 : 2; C.e = {...C.e, [q.id]:{n, f:x.f||0, d:h, p:addDias(h, SALTO[Math.min(n, SALTO.length-1)])}}; }
  else C.e = {...C.e, [q.id]:{n:Math.max(0, x.n-1), f:(x.f||0)+1, d:h, p:addDias(h,1)}};
}
/* fija el resultado sobre el estado anterior a la pregunta, para poder rectificar («Mi respuesta valía») */
function fija(ok){
  const R = C.R, it = R.l[R.i], q = it.q, rep = R.i>=R.n0;
  if (!rep){ if (R.pi!==R.i){ R.prev = C.e[q.id]; R.pi = R.i; } const e = {...C.e}; if (R.prev) e[q.id] = R.prev; else delete e[q.id]; C.e = e; anotar(q, ok); R.r[q.id] = ok; guardar();
    const k = R.l.findIndex((x,i)=>i>=R.n0 && x.q===q); if (!ok && k<0) R.l.push({q, ops:it.ops ? shuffle(it.ops.slice()) : null}); if (ok && k>=0) R.l.splice(k,1); }
  R.resp.ok = ok;
}
function cerrar(){ const R = C.R, v = Object.values(R.r); R.fin = true; C.h = [...C.h, {d:hoy(), n:v.length, ok:v.filter(Boolean).length, ...(R.sola ? {f:R.sola} : {})}]; guardar(); }
function sig(){ const R = C.R; R.i++; R.resp = null; R.txt = ''; if (R.i>=R.l.length && !R.fin) cerrar(); render(); window.scrollTo({top:0}); const x = document.querySelector('[data-csi]'); if (x) x.focus(); }
function responder(txt, blanco){
  const R = C.R, q = R.l[R.i].q;
  if (q.k==='hueco'){ const c = blanco ? {ok:false} : corrigeHueco(q, txt); R.resp = {ok:c.ok, txt:blanco?'':txt, mayus:c.mayus||'', blanco}; }
  else { const c = blanco ? {ok:false, chk:q.chk.map(([lab])=>({lab:lab.replace(/^!/,''), ok:false}))} : corrigeCod(q, txt); R.resp = {ok:c.ok, chk:c.chk, txt:blanco?'':txt, blanco}; }
  fija(R.resp.ok); render(); const b = document.querySelector('[data-cs="sig"]'); if (b) b.focus();
}

/* ----- pintar ----- */
function tabla(f){
  return `<div class="cs-tw"><table class="cs-tab"><thead><tr><th>${f.tipo==='lenguaje' ? 'En Java' : 'En Java (o lo que se parece)'}</th><th>En C# y .NET</th></tr></thead><tbody>${f.rows.map(r=>`<tr><td>${mi(r.j)}</td><td>${mi(r.c)}<div class="cs-c">${r.cita
    ? `En tu nota${r.ct ? ' ('+esc(r.ct)+')' : ''}: «${esc(r.cita)}» <span class="chip good">✓ literal</span>` : '<span class="chip warn">conocimiento general · no está en tu nota</span>'}</div></td></tr>`).join('')}</tbody></table></div>`;
}
function enAnki(f){ try{ const ks = new Set(S.akC.map(c=>c.clave)); return f.cz.filter(z=>ks.has(akNorm(z))).length; }catch(e){ return 0; } }
const textoDif = f => [f.tit, ...f.rows.map(r=>r.j+' → '+r.c)].join('\n').replace(/[`*]/g,'');
function botones(q){
  const f = q.f, n = enAnki(f);
  return `<button class="btn" data-cs="sig">Siguiente</button>
    ${q.code || q.k==='traduce' ? `<button class="btn sec" data-cs="copia">📋 Copiar el código para tu IDE</button>` : ''}
    <button class="btn sec" data-cs="anki" data-f="${esc(f.id)}" ${n===f.cz.length?'disabled':''}>${n===f.cz.length ? '✓ Ya está en Anki' : '＋ Anki (cloze)'}</button>
    <button class="btn sec" data-cs="nota" data-f="${esc(f.id)}" data-k="0">📄 Ver en la nota</button>
    ${btnDif({id:'cs__'+f.id, tema:NOTA, leccion:'', tipo:'seccion', titulo:('C# y .NET · '+f.tit).slice(0,150), texto:textoDif(f)})}`;
}
function vRonda(){
  const R = C.R, it = R.l[R.i], q = it.q, f = q.f, r = R.resp, rep = R.i>=R.n0;
  const TIT = {elige:'Elige la buena', predice:'¿Qué pasa?', hueco:'Completa', traduce:'Pásalo a C#'};
  const cab = `<div class="cx-h" style="margin:0"><div><span class="cx-e">🔷 ${TIT[q.k]} · ${esc(f.tit)}</span></div><button class="btn sec" data-cs="salir">Dejarlo aquí</button></div>
    <div><div class="tprog" role="progressbar" aria-valuemin="1" aria-valuemax="${R.l.length}" aria-valuenow="${R.i+1}"><i style="width:${100*(R.i+1)/R.l.length}%"></i></div><p class="small muted" style="margin:4px 0 0">${R.i+1} de ${R.l.length}${rep ? ' · otra vez lo que has fallado' : ''}</p></div>`;
  let c = `<p class="ci-q">${mi(q.en)}</p>`;
  if (q.k==='traduce') c += `<div><p class="cs-lbl">Java</p><pre class="ci-pre cs-java">${esc(q.java)}</pre></div>`;
  else if (q.code) c += `<div><p class="cs-lbl">C#</p><pre class="ci-pre">${esc(q.code)}</pre></div>`;
  if (q.k==='elige' || q.k==='predice'){
    c += `<div class="ci-ops" role="group" aria-label="Opciones">${it.ops.map((o,k)=>`<button class="ci-op ${r ? (o===q.ok ? 'ok' : r.sel===o ? 'ko' : '') : ''}" ${r?'disabled':''} data-cs="op" data-k="${k}"><span class="l">${L[k]}</span><span>${mi(o)}</span></button>`).join('')}</div>`;
    if (!r) c += `<div class="nav" style="justify-content:flex-start"><button class="btn sec" data-cs="nose">No lo sé</button></div>`;
  } else if (q.k==='hueco'){
    if (!r) c += `<form data-csf="1" style="display:flex;flex-direction:column;gap:12px"><input class="ci-in" data-csi="1" aria-label="Lo que va en el hueco" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(R.txt||'')}" placeholder="Escribe la pieza exacta (las mayúsculas cuentan)">
      <div class="nav" style="justify-content:flex-start"><button class="btn" type="submit">Comprobar</button><button class="btn sec" type="button" data-cs="nose">No lo sé</button></div></form>`;
  } else {
    c += r ? `<div><p class="cs-lbl">Lo tuyo</p><pre class="ci-pre">${esc(r.txt || '(en blanco)')}</pre></div>` : `<form data-csf="1" style="display:flex;flex-direction:column;gap:12px"><textarea class="ci-ta" data-csi="1" aria-label="Tu código en C#" spellcheck="false" autocapitalize="off" placeholder="Escríbelo en C#, de memoria. Ctrl+Enter para comprobar.">${esc(R.txt||'')}</textarea>
      <div class="nav" style="justify-content:flex-start"><button class="btn" type="submit">Comprobar</button><button class="btn sec" type="button" data-cs="nose">No lo sé</button></div></form>`;
  }
  if (r){
    const tit = r.ok ? 'Bien' : r.blanco ? 'Apréndela ahora' : r.mayus ? 'Casi: ojo con las mayúsculas' : 'No';
    c += `<div class="ci-r ${r.ok?'':'ko'}" role="status"><b>${tit}</b>
      ${q.k==='hueco' ? `<p>Va: <code>${esc(q.a[0])}</code>${r.txt && !r.ok ? ` · has puesto <code>${esc(r.txt)}</code>` : ''}${r.mayus ? '. En C# las mayúsculas importan, y el examen lo aprovecha.' : ''}</p>` : ''}
      ${q.k==='traduce' ? `<ul class="ci-chk">${r.chk.map(x=>`<li>${x.ok?'✅':'❌'} ${esc(x.lab)}</li>`).join('')}</ul><p class="cs-lbl" style="margin-top:10px">Una solución</p><pre class="ci-pre">${esc(q.sol)}</pre>` : ''}
      ${q.k==='predice' && q.dotnet ? `<p class="small"><span class="chip good">✓ Comprobado con dotnet</span> Ejecutado con .NET 8: ${dotnetTxt(q.dotnet)}.</p>` : ''}
      <p>${mi(q.pq)}</p></div>
      ${(q.k==='hueco' || q.k==='traduce') && !r.blanco ? `<div class="nav" style="justify-content:flex-start">${r.ok ? '<button class="btn sec" data-cs="no">En realidad no lo sabía</button>' : '<button class="btn sec" data-cs="si">Mi respuesta valía</button>'}</div>` : ''}
      <details class="panel" open><summary class="small" style="cursor:pointer"><b>La ficha: ${esc(f.tit)}</b></summary>${tabla(f)}</details>
      <div class="nav" style="justify-content:flex-start;flex-wrap:wrap">${botones(q)}</div>${editorDif('cs__'+f.id)}`;
  }
  return `<section class="cx-dia ci cs">${cab}${c}</section>`;
}
function vFinRonda(){
  const R = C.R, v = Object.values(R.r), ok = v.filter(Boolean).length, mal = [...new Set(R.l.slice(0,R.n0).filter(x=>R.r[x.q.id]===false).map(x=>x.q.f))];
  return `<section class="cx-dia ci cs"><div class="cx-h" style="margin:0"><div><span class="cx-e">${R.sola ? 'Ficha repasada' : 'Ronda hecha'}</span><h2>${ok} de ${v.length} a la primera</h2><p>${mal.length ? 'Lo fallado vuelve mañana. Repasa ahora estas fichas:' : 'Sin fallos. Cada ejercicio vuelve dentro de unos días para que no se olvide.'}</p></div><button class="btn" data-cs="salir">Terminar</button></div>
    ${mal.map(f=>`<details class="panel"><summary style="cursor:pointer"><b>${esc(f.tit)}</b></summary>${tabla(f)}</details>`).join('')}</section>`;
}

/* ----- test con las preguntas reales de una ficha: opciones barajadas al mostrarlas, A − E/3 ----- */
function empezarT(fs){ const l = []; fs.forEach(f=>visibles(f).forEach(q=>l.push({f, q, ops:shuffle(q.op.map((_,i)=>i))})));
  if (!l.length) return; C.T = {l:shuffle(l), i:0, res:[]}; render(); window.scrollTo({top:0}); }
function respondeT(sel){ const T = C.T, q = T.l[T.i].q, ok = sel===q.ok, x = C.r[q.id] || {a:0, f:0};
  T.res[T.i] = {sel, ok}; C.r = {...C.r, [q.id]:{a:x.a+(ok?1:0), f:x.f+(ok||sel==null?0:1), u:ok?1:sel==null?-1:0, d:hoy()}}; guardar();
  render(); const b = document.querySelector('[data-cs="tsig"]'); if (b) b.focus(); }
const cuentaT = T => { const n = T.l.length, a = T.res.filter(x=>x&&x.ok).length, e = T.res.filter(x=>x&&!x.ok&&x.sel!=null).length; return {n, a, e, b:n-a-e, dir:a-e/3}; };
function vTest(){
  const T = C.T;
  if (T.i>=T.l.length){ const c = cuentaT(T), p = pct(Math.max(c.dir,0), c.n), mal = T.l.filter((_,i)=>!T.res[i] || !T.res[i].ok);
    return `<section class="cx-dia ci cs"><div class="cx-h"><div><span class="cx-e">🔷 Preguntas reales · resultado</span><h2>${c.a} de ${c.n} acertadas</h2><p>${c.e} ${c.e===1?'fallo':'fallos'} y ${c.b} en blanco · A − E/3 = <b>${c.dir.toFixed(2).replace('.',',')}</b> de ${c.n}</p></div>
      <div class="cx-ring" style="--p:${p}" role="img" aria-label="${p} % de nota directa"><b>${p}%</b></div></div>
      ${mal.length ? `<h3>Para repasar</h3><ul>${mal.map(x=>`<li><b>${esc(x.f.tit)}</b> · ${mi(x.q.en)} → <b>${mi(x.q.op[x.q.ok])}</b></li>`).join('')}</ul>` : '<p>Todas bien.</p>'}
      <div class="nav" style="justify-content:flex-start;flex-wrap:wrap">${mal.length ? `<button class="btn" data-cs="trepite">Repetir las ${mal.length} que no acertaste</button>` : ''}<button class="btn sec" data-cs="tsalir">Volver a las fichas</button></div></section>`; }
  const it = T.l[T.i], q = it.q, r = T.res[T.i];
  let h = `<section class="cx-dia ci cs"><div class="cx-h" style="margin:0"><div><span class="cx-e">🔷 ${esc(it.f.tit)}</span><p class="small muted" style="margin:2px 0 0">Pregunta real · ${esc(q.refs.join(' · '))}</p></div><button class="btn sec" data-cs="tsalir">Dejarlo aquí</button></div>
    <div><div class="tprog" role="progressbar" aria-valuemin="1" aria-valuemax="${T.l.length}" aria-valuenow="${T.i+1}"><i style="width:${100*(T.i+1)/T.l.length}%"></i></div><p class="small muted" style="margin:4px 0 0">${T.i+1} de ${T.l.length}</p></div>
    ${q.ctx ? `<details class="panel"><summary class="small" style="cursor:pointer"><b>El caso del supuesto</b></summary><p style="white-space:pre-wrap">${esc(q.ctx)}</p></details>` : ''}
    <p class="ci-q" style="white-space:pre-wrap">${esc(q.en)}</p>
    <div class="ci-ops" role="group" aria-label="Opciones">${it.ops.map((o,k)=>`<button class="ci-op ${r ? (o===q.ok ? 'ok' : r.sel===o ? 'ko' : '') : ''}" ${r?'disabled':''} data-cs="top" data-k="${k}"><span class="l">${L[k]}</span><span style="white-space:pre-wrap">${esc(q.op[o])}</span></button>`).join('')}</div>`;
  if (!r) h += `<div class="nav" style="justify-content:flex-start"><button class="btn sec" data-cs="tblanco">Dejarla en blanco</button></div>`;
  else h += `<div class="ci-r ${r.ok?'':'ko'}" role="status"><b>${r.ok ? 'Bien' : r.sel==null ? 'En blanco' : 'No'}</b><p>La respuesta de la plantilla oficial es la <b>${L[it.ops.indexOf(q.ok)]}</b>: ${esc(q.op[q.ok])}</p></div>
    <details class="panel"><summary class="small" style="cursor:pointer"><b>La ficha: ${esc(it.f.tit)}</b></summary>${tabla(it.f)}</details>
    <div class="nav" style="justify-content:flex-start;flex-wrap:wrap"><button class="btn" data-cs="tsig">${T.i+1<T.l.length ? 'Siguiente' : 'Ver el resultado'}</button>
      <button class="btn sec" data-cs="tanki">＋ Anki</button>
      ${r.ok ? '' : btnDif({id:'csq__'+q.id.replace(/[^\w-]/g,'_'), tema:NOTA, leccion:'', tipo:'seccion', titulo:('C# y .NET · '+q.en).slice(0,150), texto:q.en+'\n\nRespuesta oficial: '+q.op[q.ok]+'\n\nFicha: '+it.f.tit+'\n'+q.refs.join(' · ')})}</div>`;
  return h + '</section>';
}

/* ----- las fichas ----- */
function vFicha(f){
  const ab = !!C.ab[f.id], vis = visibles(f), oc = ocultas(f), g = f.qs.filter(q=>grab(q.id)).length, vistos = f.qs.filter(q=>est(q.id)).length, n = enAnki(f);
  const ult = vis.map(q=>C.r[q.id]).filter(Boolean), uok = ult.filter(x=>x.u===1).length;
  const chips = (f.anios.length ? `<span class="chip acc">Ha caído: ${f.anios.join(' · ')}</span>` : '<span class="chip">No ha caído tal cual: base para el resto</span>')
    + `<span class="chip ${g===f.qs.length?'good':''}">${g} de ${f.qs.length} grabados${vistos>g ? ` · ${vistos-g} en marcha` : ''}</span>`
    + (ult.length ? `<span class="chip ${uok===vis.length?'good':'warn'}">✍️ ${uok} de ${vis.length} reales acertadas</span>` : '');
  return `<article class="cs-f${f.anios.length?' cae':''}"><h3 class="cs-h3"><button class="cs-sum" data-cs="ab" data-f="${esc(f.id)}" aria-expanded="${ab}">
      <span class="cs-tt"><span class="cs-t">${esc(f.tit)}</span><span class="cs-meta">${chips}</span></span><span aria-hidden="true">${ab?'▴':'▾'}</span></button></h3>
    ${ab ? `<div class="cs-cuerpo">${tabla(f)}
      <div><p class="cs-lbl">En tu nota</p><div class="cs-acc">${f.nota.map((h,k)=>`<button class="chip" data-cs="nota" data-f="${esc(f.id)}" data-k="${k}">📄 ${esc(h)}</button>`).join('')}</div></div>
      ${f.reales.length ? `<div><p class="cs-lbl">Así ha caído</p><p class="small" style="margin:0">${vis.map(x=>esc(x.refs.join(' = '))).join(' · ') || 'Solo en 2024–2026.'}${oc ? ` <span class="muted">(+${oc} de 2024–2026, ${oc===1?'oculta':'ocultas'})</span>` : ''}</p></div>` : ''}
      <div class="cs-acc"><button class="btn" data-cs="sola" data-f="${esc(f.id)}">🔁 Hacer sus ${f.qs.length} ejercicios</button>
        ${vis.length ? `<button class="btn sec" data-cs="test" data-f="${esc(f.id)}">✍️ Sus ${vis.length} ${vis.length===1?'pregunta real':'preguntas reales'}</button>` : ''}
        <button class="btn sec" data-cs="anki" data-f="${esc(f.id)}" ${n===f.cz.length?'disabled':''}>${n===f.cz.length ? '✓ En Anki' : `＋ Anki (${f.cz.length-n} cloze)`}</button>
        ${btnDif({id:'cs__'+f.id, tema:NOTA, leccion:'', tipo:'seccion', titulo:('C# y .NET · '+f.tit).slice(0,150), texto:textoDif(f)})}</div>${editorDif('cs__'+f.id)}</div>` : ''}</article>`;
}
function vFichas(){
  const D = C.D, nv = D.fichas.reduce((s,f)=>s+visibles(f).length, 0);
  const grupo = (t, tit, p) => { const fs = D.fichas.filter(f=>f.tipo===t); return `<h2 class="cs-g">${tit}</h2><p class="small muted" style="margin:0">${p}</p><div class="cs-lista">${fs.map(vFicha).join('')}</div>`; };
  return `<section class="panel cs"><h3>Lo que cae de .NET</h3>
    <p>En el examen de acceso libre caen <b>de 4 a 6 preguntas de .NET cada año</b>, y casi siempre la mitad están en el <b>supuesto I</b>. Las del supuesto son de código: la sintaxis buena de C# junto a la de Java o un método que no existe.</p>
    <div class="cs-tw"><table class="cs-cae"><thead><tr><th>Examen LI</th><th>1ª parte</th><th>Supuesto</th></tr></thead><tbody>${D.cae.map(x=>`<tr><td>${x.anio}</td><td>${x.p1}</td><td>${x.sup}</td></tr>`).join('')}</tbody></table></div>
    <div class="cs-acc" style="margin-top:8px"><label class="small"><input type="checkbox" data-csres="1" ${C.res?'checked':''}> Ver también las de 2024–2026</label>
      ${nv ? `<button class="btn sec" data-cs="test-todo">✍️ Test con las ${nv} preguntas reales</button>` : ''}</div>
    <p class="small muted">${C.res ? '⚠️ Estás viendo también las preguntas de 2024, 2025 y 2026, que tienes reservadas en el 🗓️ Calendario de tests para tus simulacros.' : 'Las de 2024, 2025 y 2026 están ocultas: las tienes reservadas en el 🗓️ Calendario de tests para tus simulacros.'}</p></section>
    ${grupo('lenguaje', 'C# desde Java', 'Lo que cambia al escribir C# sabiendo Java. Es lo que pregunta el supuesto.')}
    ${grupo('plataforma', 'La plataforma .NET', 'La teoría de la 1ª parte: CLR, ensamblados, interfaces, ADO.NET y la herramienta dotnet.')}
    <p class="small muted" style="margin-top:18px">Generado el ${esc(D.fecha)} con <span class="mono">examenes/_banco/csharp/construir.py</span>, que comprueba las citas contra tu nota B3-T5.3 y ejecuta con dotnet cada «¿qué pasa?». Las tablas de «C# desde Java» están en tu nota, en el apartado 10, como complemento: no vienen del temario.</p>`;
}

/* ----- supuesto de C# nuevo, con tu nota; comprobado resolviéndolo otra vez sin ver la clave ----- */
const FOCO = f => f ? `sobre todo «${f.tit}» (${f.rows.slice(0,4).map(r=>r.c.replace(/[`*]/g,'')).join('; ')})` : 'mezcla clases y herencia, propiedades, colecciones y LINQ, nulos, excepciones y using, async y await, ADO.NET o EF Core, un controlador de ASP.NET Core, pruebas con NUnit e ILogger';
async function preparar(foco){
  const nt = await notaSim(NOTA), notas = `=== ${NOTA} · .NET ===\n${String(nt.texto||'').slice(0,90000)}\n\n`, f = ficha(foco);
  let pr = promptSimSup({id:'I', bloque:3, n:8, pedir:11, nRes:0, b2:0}, notas, [NOTA]).replace(/ Las 0 últimas son reservas[^\n]*/,'');
  pr = pr.replace('NOTAS:\n', `CENTRA el supuesto en el código C# de una aplicación de la unidad (.NET 8 con ASP.NET Core y EF Core): ${FOCO(f)}. El opositor sabe Java y confunde C# con Java: usa como distractores la sintaxis equivalente de Java (extends, super, getX(), length(), stream(), @Override, throws…) y métodos o atributos que no existen pero suenan bien. AL MENOS 6 preguntas llevan código C#, en el enunciado o en las opciones. Cada pregunta debe tener una sola respuesta válida: compruébalo.\n\nNOTAS:\n`);
  const o = await S.sample.json(pr, {cache:false, ...MOD}), vis = new Set();
  let raw = ((o && Array.isArray(o.preguntas)) ? o.preguntas : []).filter(q=>validaSim(q) && !vis.has(normEnun(q.enunciado)) && vis.add(normEnun(q.enunciado)));
  if (raw.length && o && typeof o.enunciado==='string' && window.antiAdivina) raw = (await window.antiAdivina(raw.map(q=>({...q, explicacion:q.justificacion})), `SUPUESTO:\n${o.enunciado}\n\n${notas}`)).qs.map(q=>({...q, justificacion:String(q.explicacion||q.justificacion||'')}));
  let qs = raw.map(q=>normSim(q, NOTA));
  if (!o || typeof o.enunciado!=='string' || o.enunciado.length<80 || qs.length<5) throw {code:'invalid_json'};
  qs = equilibrar(qs);
  const v = await S.sample.json(`Resuelve este supuesto práctico tipo test de C# y .NET. Razona cada pregunta por dentro y marca la opción correcta. Si hay dos opciones válidas, ninguna, o falta un dato, pon "mal":true.

SUPUESTO
${o.enunciado}

${qs.map((q,i)=>`${i+1}. ${q.enunciado}\n${'abcd'.split('').map(l=>`${l}) ${q.opciones[l]}`).join('\n')}`).join('\n\n')}

Responde SOLO con un array JSON, en el mismo orden: [{"n":1,"r":"a","mal":false}]

APUNTES DE APOYO:
"""
${notas.slice(0,150000)}
"""`, {cache:false, ...MOD});
  const R = new Map((Array.isArray(v)?v:[]).map(x=>[+x.n, x]));
  qs = qs.filter((q,i)=>{ const x = R.get(i+1); return x && !x.mal && String(x.r||'').trim().toLowerCase()[0]===q.correcta; }).slice(0,8);
  if (qs.length<5) throw {code:'invalid_json'};
  const doc = {key:'csq_'+Date.now().toString(36), foco:foco||'', ts:Date.now(), enunciado:o.enunciado.trim(), qs:qs.map(q=>({en:q.enunciado, op:'abcd'.split('').map(l=>q.opciones[l]), ok:'abcd'.indexOf(q.correcta), tema:NOTA, expl:q.justificacion}))};
  C.q[doc.key] = doc; extra(); if (C.db) await C.db.collection('plan_dia').doc(doc.key).set(doc); return doc;
}
function abrirSup(x){
  if (!S.exr) return; if (!S.exr.exams && S.exr.api) S.exr.api.cargar(); extra(); S.exr.f.origen = 'derivadas'; S.exr.cieg = null;
  S.exr.T = {items:aQ(x).map(q=>({q})), pos:0, resp:{}, dud:{}, result:null, confirm:false, fallos:false, cal:'cs-'+x.key};
  C.msg = ''; S.vista = 'exr'; S.menuUlt.pra = 'exr'; setHash('exr'); render(); window.scrollTo({top:0});
}
async function generar(){
  if (C.gen) return; const no = razonSim(); if (no){ C.msg = no; render(); return; }
  C.gen = true; C.msg = 'Claude está escribiendo el supuesto y resolviéndolo otra vez para comprobarlo. Tarda un par de minutos: puedes seguir con otra cosa.'; render();
  try{ const x = await preparar(C.foco); C.gen = false; C.msg = ''; if (S.vista==='cs' && C.pes==='sup' && !C.R && !C.T) abrirSup(x); else { C.msg = 'El supuesto de C# está listo: ábrelo en la pestaña «Supuesto de C#».'; render(); } }
  catch(e){ C.gen = false; C.msg = 'No se ha podido preparar el supuesto. '+errGen(e); render(); }
}
const resSup = k => ((S.exr && S.exr.res) || []).filter(r=>r.cal==='cs-'+k).sort((a,b)=>(b.ts||0)-(a.ts||0));
function vSup(){
  if (S.exr && !S.exr.exams && S.exr.api && !C.pidio){ C.pidio = true; S.exr.api.cargar(); }
  const l = Object.values(C.q).sort((a,b)=>b.ts-a.ts), no = razonSim(), lg = C.D.fichas.filter(f=>f.tipo==='lenguaje');
  return `<section class="panel cs"><h3>Supuesto de C# nuevo</h3>
    <p>Claude escribe un caso de una unidad con su código y <b>8 preguntas nuevas</b> como las del supuesto I, todas de C# y .NET y sacadas de tu nota B3-T5.3. Antes de dártelo lo resuelve otra vez sin ver la clave y quita las preguntas en las que no coincide. Pasa el mismo filtro anti-adivinanza que el resto de la web. Se contesta con el motor de Exámenes reales (A − E/3, dudosas, ＋ Anki), pero no cuenta en 📊 Cómo voy.</p>
    <div class="cs-acc"><label class="small">Céntralo en <select class="dp-sel" data-csfoco="1" style="width:auto">${['', ...lg.map(f=>f.id)].map(id=>`<option value="${id}" ${C.foco===id?'selected':''}>${id ? esc(ficha(id).tit) : 'Un poco de todo'}</option>`).join('')}</select></label>
      <button class="btn" data-cs="gen" ${no||C.gen?'disabled':''}>${C.gen ? 'Preparándolo…' : '✨ Preparar un supuesto de C#'}</button></div>
    ${no ? `<p class="small muted">${esc(no)}</p>` : ''}</section>
  <section class="panel cs"><h3>Tus supuestos de C#</h3>${l.length ? l.map(x=>{ const r = resSup(x.key), f = ficha(x.foco);
      return `<div class="cs-sup"><div><b>${new Date(x.ts).toLocaleDateString('es-ES',{day:'numeric',month:'long'})}</b> · ${x.qs.length} preguntas · ${f ? esc(f.tit) : 'un poco de todo'}<br><span class="small muted">${r.length ? `Hecho ${r.length===1?'1 vez':r.length+' veces'}; la última, ${fmtN(r[0].nota10)}/10` : 'Sin hacer'}</span></div>
        <button class="btn ${r.length?'sec':''}" data-cs="abrir" data-k="${esc(x.key)}">${r.length ? 'Repetirlo' : 'Hacerlo'}</button></div>`; }).join('') : '<p class="muted">Aún no has preparado ninguno.</p>'}</section>`;
}

/* ----- en tu PC: las katas de practicas-csharp ----- */
function vPc(){
  const K = C.D.katas || [], hechas = K.filter(k=>C.kat[k.id]).length;
  return `<section class="panel cs"><h3>Prácticas en tu PC</h3>
    <p>En tu carpeta del proyecto está <span class="mono">practicas-csharp</span>, un proyecto de .NET 8 con <b>${K.length} katas</b>. Cada una trae, en comentarios, lo que harías en Java, y unas pruebas de NUnit que fallan hasta que lo escribes bien en C#. Es la parte que no da la web: compilar, equivocarte y ver el error de verdad.</p>
    <ol class="small"><li>Abre la carpeta con Visual Studio, Rider o VS Code (o una terminal).</li>
      <li>Ejecuta <code>dotnet test</code>: saldrán en rojo las katas que te faltan.</li>
      <li>Abre <span class="mono">Ejercicios/E01…cs</span>, sustituye cada <code>throw new NotImplementedException()</code> por tu código y vuelve a lanzar las pruebas. Para una sola: <code>dotnet test --filter E03</code>.</li>
      <li>Si te atascas, la solución está en <span class="mono">Soluciones/</span>. <code>dotnet test -p:Soluciones=true</code> lanza las pruebas contra las soluciones: todas en verde.</li></ol>
    <p class="small muted">La web no ve tu PC: marca aquí las que tengas en verde.</p>
    <p><b>${hechas} de ${K.length}</b> en verde.</p>
    <ul class="cs-kat">${K.map(k=>{ const f = ficha(k.ficha); return `<li><label><input type="checkbox" data-cskat="${esc(k.id)}" ${C.kat[k.id]?'checked':''}> <span><b>${esc(k.id)}</b> · ${esc(k.tit)} <span class="mono small muted">${esc(k.archivo)}</span></span></label>${f ? `<button class="chip" data-cs="verf" data-f="${esc(f.id)}">Ficha: ${esc(f.tit)}</button>` : ''}</li>`; }).join('')}</ul></section>`;
}

window.vCs = () => {
  cargar(); if (!C.D) return C.err ? `<div class="banner" role="alert">${esc(C.err)}</div>` : '<div class="vacio"><b>Cargando las fichas de C#…</b></div>';
  if (C.R) return `<div class="cx">${C.msg?`<div class="banner" role="status">${esc(C.msg)}</div>`:''}${C.R.fin ? vFinRonda() : vRonda()}</div>`;
  if (C.T) return `<div class="cx">${vTest()}</div>`;
  const h = hoy(), qs = C.D.qs, deb = qs.filter(q=>est(q.id) && est(q.id).p<=h && est(q.id).d!==h).length, nue = qs.filter(q=>!est(q.id)).length;
  const ya = C.h.filter(x=>x.d===h && !x.f).pop(), k = qs.filter(q=>grab(q.id)).length, p = pct(k, qs.length);
  let racha = 0; for (let d = hechaHoy(h) ? h : addDias(h,-1); hechaHoy(d) || (finde(d) && d>addDias(h,-30)); d = addDias(d,-1)) if (hechaHoy(d)) racha++;
  const pes = [['hoy','Ronda de hoy'],['fichas','Las fichas'],['sup','Supuesto de C#'],['pc','En tu PC']];
  const nt = qs.reduce((s,q)=>(s[q.k]=(s[q.k]||0)+1, s), {});
  return `<div class="cx cs">${C.msg?`<div class="banner" role="status">${esc(C.msg)}</div>`:''}
  <section class="cx-dia"><div class="cx-h"><div><span class="cx-e">🔷 C# y .NET · para quien ya sabe Java</span><h2>${ya ? `Hoy ya está: ${ya.ok} de ${ya.n}` : 'Lo que cambia de Java a C#'}</h2>
      <p>${deb} ${deb===1?'ejercicio por repasar':'ejercicios por repasar'} y ${nue} sin ver${racha>1 ? ` · ${racha} días seguidos` : ''}</p></div>
    <div class="cx-ring" style="--p:${p}" role="img" aria-label="${p} % grabado"><b>${p}%</b></div></div>
    <div class="nav" style="justify-content:flex-start;flex-wrap:wrap"><button class="btn ${ya?'sec':''}" data-cs="ir">${ya ? 'Otra ronda' : 'Empezar la ronda'} de ${Math.min(C.n, deb+nue) || C.n}</button></div></section>
  <div class="tabs msub" role="tablist" aria-label="C# y .NET">${pes.map(([k,n])=>`<button role="tab" aria-selected="${C.pes===k}" data-cs="pes" data-k="${k}">${n}</button>`).join('')}</div>
  ${C.pes==='fichas' ? vFichas() : C.pes==='sup' ? vSup() : C.pes==='pc' ? vPc() : `<section class="panel cs"><h3>Cómo funciona</h3>
    <p>Una ronda corta cada día, de lunes a viernes, unos 10 minutos (sale en el 💻 Calendario del supuesto). Mezcla las ${C.D.fichas.length} fichas sin dos seguidas de la misma y tiene cuatro tipos de ejercicio:</p>
    <ul><li><b>Pásalo a C#</b> (${nt.traduce||0}): te doy el código en Java y lo escribes en C#. Se corrige pieza a pieza: cada ✅ o ❌ es una cosa concreta (los dos puntos, <code>base</code>, <code>Length</code> sin paréntesis…). Si lo has escrito de otra forma que también vale, pulsa «Mi respuesta valía».</li>
      <li><b>Elige la buena</b> (${nt.elige||0}): la sintaxis de C# junto a la de Java y a métodos que no existen, como en el INAP.</li>
      <li><b>¿Qué pasa?</b> (${nt.predice||0}): qué imprime un trozo de C#, si compila o si lanza una excepción. Cada respuesta la he comprobado <b>ejecutándola con dotnet</b>.</li>
      <li><b>Completa</b> (${nt.hueco||0}): la pieza exacta. Las mayúsculas cuentan: en C# <code>Length</code> no es <code>length</code>.</li></ul>
    <p>Al corregir sale la <b>ficha</b> con la tabla Java → C# y la cita de tu nota. Lo fallado se repite al final y vuelve al día siguiente; lo acertado, a los 2, 5, 10, 21 y 30 días. Un ejercicio está grabado cuando lo aciertas en ${META} días distintos. Primero entra lo que ha caído en examen.</p>
    <p><b>Ningún ejercicio es una pregunta real:</b> preguntan lo mismo con otro caso y otro código. Las reales están en «Las fichas», para practicarlas aparte.</p>
    <p>Ejercicios por ronda <select class="dp-sel" data-csn="1" style="width:auto">${[8,12,20].map(x=>`<option ${x===C.n?'selected':''}>${x}</option>`).join('')}</select></p>
    <p class="small muted">${C.D.fichas.length} fichas, ${qs.length} ejercicios y ${C.D.fichas.reduce((s,f)=>s+f.cz.length,0)} tarjetas cloze. Las tablas de C# desde Java están en tu nota B3-T5.3, apartado 10, marcadas como complemento.</p></section>`}
  </div>`;
};

function abrirNota(apt){
  if (typeof irTema!=='function' || !TEMA[NOTA]) return; irTema(NOTA); S.tab = 'nota'; render();
  const obj = nqs(apt); let n = 0;
  const t = setInterval(()=>{ n++; const art = document.querySelector('.nt-txt');
    if (art){ const hs = [...art.querySelectorAll('h2,h3,h4,h5,h6')], h = hs.find(x=>nqs(x.textContent).startsWith(obj)) || hs.find(x=>obj.length>10 && nqs(x.textContent).startsWith(obj.slice(0,12)));
      if (h){ clearInterval(t); h.scrollIntoView({behavior:'smooth', block:'start'}); h.classList.add('cs-flash'); setTimeout(()=>h.classList.remove('cs-flash'), 2600); return; } }
    if (n>50) clearInterval(t); }, 200);
}
async function aAnki(fs){
  if (!puedeEscribir()){ C.akMsg = 'No hay permiso para guardar en la base de datos.'; return 0; }
  const ks = new Set(S.akC.map(c=>c.clave)); let n = 0;
  for (const f of fs) for (const z of f.cz){ if (ks.has(akNorm(z))) continue;
    try{ await akCrear({tipo:'cloze', f:z, b:textoDif(f), deck:NOTA, etiquetas:['csharp', f.id], origen:{tipo:'cs', ref:f.id}}); ks.add(akNorm(z)); n++; }catch(e){} }
  return n;
}
function empezarR(sola){ if (C.db && !C.listo) return; const l = montar(sola); if (!l.length) return; C.msg = ''; C.R = {l, n0:l.length, i:0, r:{}, resp:null, txt:'', sola:sola||''}; render(); window.scrollTo({top:0}); }
document.addEventListener('submit', e=>{ if (!e.target.dataset || !e.target.dataset.csf) return; e.preventDefault(); const v = e.target.querySelector('[data-csi]').value; if (v.trim()) responder(v.trim()); });
document.addEventListener('input', e=>{ const d = e.target.dataset; if (d && d.csi && C.R) C.R.txt = e.target.value; });
document.addEventListener('keydown', e=>{ const d = e.target.dataset; if (!d || !d.csi || e.target.tagName!=='TEXTAREA') return;
  if (e.key==='Enter' && (e.ctrlKey||e.metaKey)){ e.preventDefault(); const v = e.target.value; if (v.trim()) responder(v.trim()); }
  else if (e.key==='Tab' && !e.shiftKey){ e.preventDefault(); const t = e.target, s = t.selectionStart; t.value = t.value.slice(0,s)+'    '+t.value.slice(t.selectionEnd); t.selectionStart = t.selectionEnd = s+4; if (C.R) C.R.txt = t.value; } });
document.addEventListener('change', e=>{ const d = e.target.dataset; if (!d) return;
  if (d.csn){ C.n = +e.target.value || 12; guardar(); render(); }
  else if (d.csres){ C.res = e.target.checked; guardar(); render(); }
  else if (d.csfoco!==undefined){ C.foco = e.target.value; }
  else if (d.cskat){ const k = {...C.kat}; if (e.target.checked) k[d.cskat] = hoy(); else delete k[d.cskat]; C.kat = k; guardar(); render(); } });
document.addEventListener('click', async e=>{ const b = e.target.closest && e.target.closest('[data-cs]'); if (!b || !C.D) return; const a = b.dataset.cs, R = C.R, T = C.T;
  if (a==='ir') empezarR();
  else if (a==='sola') empezarR(b.dataset.f);
  else if (a==='op'){ if (!R || R.resp) return; const it = R.l[R.i], o = it.ops[+b.dataset.k]; R.resp = {sel:o}; fija(o===it.q.ok); render(); const x = document.querySelector('[data-cs="sig"]'); if (x) x.focus(); }
  else if (a==='nose'){ if (!R || R.resp) return; const q = R.l[R.i].q; if (q.k==='elige' || q.k==='predice'){ R.resp = {sel:null, blanco:true}; fija(false); render(); } else responder('', true); }
  else if (a==='sig') sig();
  else if (a==='si' || a==='no'){ if (R && R.resp){ fija(a==='si'); render(); } }
  else if (a==='copia'){ const q = R && R.l[R.i].q; if (!q) return; try{ await navigator.clipboard.writeText(q.k==='traduce' ? q.sol : q.code); b.textContent = '✓ Copiado'; }catch(_){ b.textContent = 'No se pudo copiar'; } }
  else if (a==='salir'){ C.R = null; render(); window.scrollTo({top:0}); }
  else if (a==='pes'){ C.pes = b.dataset.k; render(); }
  else if (a==='ab'){ const id = b.dataset.f; C.ab = {...C.ab, [id]:!C.ab[id]}; render(); }
  else if (a==='verf'){ C.pes = 'fichas'; C.ab = {...C.ab, [b.dataset.f]:true}; render(); }
  else if (a==='nota'){ const f = ficha(b.dataset.f); if (f) abrirNota(f.nota[+b.dataset.k||0]); }
  else if (a==='anki'){ const f = ficha(b.dataset.f); if (!f) return; b.disabled = true; const n = await aAnki([f]); C.msg = n ? `${n} tarjeta${n>1?'s':''} cloze en el mazo ${NOTA}.` : (C.akMsg || 'Ya estaban en Anki.'); render(); }
  else if (a==='test'){ const f = ficha(b.dataset.f); if (f) empezarT([f]); }
  else if (a==='test-todo') empezarT(C.D.fichas);
  else if (a==='top'){ if (T && !T.res[T.i]) respondeT(T.l[T.i].ops[+b.dataset.k]); }
  else if (a==='tblanco'){ if (T && !T.res[T.i]) respondeT(null); }
  else if (a==='tsig'){ if (!T) return; T.i++; if (T.i>=T.l.length){ const c = cuentaT(T); C.h = C.h.concat({d:hoy(), n:c.n, ok:c.a, f:'reales'}); guardar(); } render(); window.scrollTo({top:0}); }
  else if (a==='trepite'){ if (!T) return; const l = T.l.filter((_,i)=>!T.res[i] || !T.res[i].ok).map(it=>({...it, ops:shuffle(it.ops)})); C.T = {l:shuffle(l), i:0, res:[]}; render(); window.scrollTo({top:0}); }
  else if (a==='tsalir'){ C.T = null; C.pes = 'fichas'; render(); window.scrollTo({top:0}); }
  else if (a==='tanki'){ if (!T) return; const it = T.l[T.i], q = it.q; akAbrir({tipo:'basica', f:q.en, b:q.op[q.ok], deck:NOTA, etiquetas:['csharp','examen-real'], origen:{tipo:'cs', ref:q.id}}); }
  else if (a==='gen') generar();
  else if (a==='abrir'){ const x = C.q[b.dataset.k]; if (x) abrirSup(x); }
});
if (S.vista==='cs') render();
})();

/* 🎯 B4 sí o sí (#b4) · se carga desde index.html con <script src="js/b4.js">.
   Copia local: respaldo-plataforma/web/js/b4.js (publicar con publish_files como js/b4.js). */
document.head.insertAdjacentHTML('beforeend', `<style>
.b4 .b4-cob{width:auto;border-collapse:collapse;font-size:.92rem;margin:8px 0 2px}
.b4 .b4-cob td,.b4 .b4-cob th{padding:4px 10px;border-bottom:1px solid var(--line);text-align:right}
.b4 .b4-cob th:first-child,.b4 .b4-cob td:first-child{text-align:left}
.b4-niv{margin:26px 0 2px;font-size:1.3rem}
.b4-lista{display:flex;flex-direction:column;gap:10px;margin-top:10px}
.b4-f{background:var(--surface);border-radius:18px;box-shadow:inset 0 0 0 1px var(--line);border-left:5px solid var(--k,var(--line))}
.b4-f.n1{--k:var(--bad)}.b4-f.n2{--k:var(--warn)}.b4-f.n3{--k:var(--line)}
.b4-h3{margin:0;font-size:inherit;text-transform:none;letter-spacing:0}
.b4-sum{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;background:none;border:0;padding:14px 16px;font:inherit;color:var(--fg);cursor:pointer;border-radius:18px}
.b4-sum:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.b4-n{font-family:var(--tit);font-weight:800;font-size:1.15rem;color:var(--k);min-width:1.6em}
.b4-f.n3 .b4-n{color:var(--muted)}
.b4-tt{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.b4-t{font-weight:800;font-size:1.05rem;line-height:1.3}
.b4-meta{display:flex;flex-wrap:wrap;gap:6px}
.b4-cuerpo{padding:0 16px 16px;display:flex;flex-direction:column;gap:6px}
.b4-parte{margin-top:10px;border-top:1px dashed var(--line);padding-top:10px}
.b4-ph{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap}
.b4-ph p{margin:0}
.b4-acc{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center}
.b4-flash{outline:3px solid var(--accent);outline-offset:4px;border-radius:6px}
.b4-fin li{margin:4px 0}
</style>`);
/* ---------- 🎯 B4 sí o sí (#b4): lo del Bloque IV que cae siempre ----------
   Datos: datos/b4.json, generado por examenes/_banco/b4/construir.py desde fichas.txt (extractos literales de las notas
   + preguntas reales de 2018–2026). Progreso en plan_dia/b4: e (estado de cada ficha), r (resultado de cada pregunta real),
   h (tests hechos) y res (ver también 2024–2026, reservados para los simulacros). */
(function(){
const B = S.b4 = {D:null, err:'', cargando:false, db:null, listo:false, sucio:false, e:{}, r:{}, h:[], res:false, niv:'1', est:'', q:'', ab:{}, R:null, msg:''};
(async function(){ try{ const db = await window.claude.use('db'); if (!db){ B.listo = true; return; } B.db = db;
  db.collection('plan_dia').onSnapshot(s=>{ const x = s.docs.find(q=>q.id==='b4'), d = x ? x.data() : {}; if (!B.sucio){ B.e = d.e||{}; B.r = d.r||{}; B.h = d.h||[]; B.res = !!d.res; } B.listo = true; if (S.vista==='b4' && !B.R) softRender(); }, ()=>{ B.listo = true; }); }catch(e){ B.listo = true; } })();
const nqs = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9.]+/g,' ').trim();
function cargar(){ if (B.D || B.cargando) return; B.cargando = true; B.err = '';
  fetch('datos/b4.json').then(r=>{ if (!r.ok) throw new Error(r.status); return r.json(); }).then(j=>{
    j.fichas.forEach(f=>{ f._t = nqs([f.titulo, f.inap.join(' '), f.partes.map(p=>p.md).join(' '), f.extra.map(x=>x.t).join(' ')].join(' ')); }); B.D = j;
  }).catch(()=>{ B.err = 'No se ha podido cargar el temario del B4. Recarga la página.'; }).then(()=>{ B.cargando = false; if (S.vista==='b4') render(); }); }
function guardar(){ B.sucio = true; if (!B.db || !B.listo){ B.sucio = false; return; }
  Promise.resolve(B.db.collection('plan_dia').doc('b4').set({e:B.e, r:B.r, h:B.h.slice(-100), res:B.res, ts:Date.now()})).then(()=>{ B.sucio = false; }).catch(()=>{ B.sucio = false; B.msg = 'No se ha podido guardar tu progreso.'; render(); }); }

const NIV = {1:['🔴','Nivel 1 · Sale siempre','Ha caído en 4 o más de las 6 convocatorias (2018, 2019, 2022, 2024, 2025 y 2026).'],
  2:['🟠','Nivel 2 · Muy probable','Ha caído en 3 convocatorias, o entra nuevo en el programa de 2026.'],
  3:['🟡','Nivel 3 · Si te sobra tiempo','Ha caído en 1 o 2 convocatorias.']};
const EST = {est:['Estudiada','warn','✓'], dom:['La domino','good','★']};
const L = 'ABCD';
const st = id => (B.e[id]||{}).s || '';
const pct = (a,b) => b ? Math.round(100*a/b) : 0;
const qsDe = f => f.qs.filter(q=>q.ok!=null && (B.res || !q.res));
const ocultas = f => f.qs.filter(q=>q.ok!=null && q.res && !B.res).length;
const md = s => window.mdNota ? window.mdNota(s) : `<pre>${esc(s)}</pre>`;
const ficha = id => B.D && B.D.fichas.find(x=>x.id===id);
function filtradas(){ const q = nqs(B.q);
  return B.D.fichas.filter(f=>(!B.niv || String(f.nivel)===B.niv) && (!B.est || (B.est==='pend' ? !st(f.id) : st(f.id)===B.est)) && (!q || f._t.includes(q))); }
function ultimo(f){ const qs = qsDe(f), r = qs.map(q=>B.r[q.id]).filter(Boolean); if (!r.length) return '';
  const ok = r.filter(x=>x.u===1).length; return `<span class="chip ${ok===qs.length?'good':ok?'warn':''}">✍️ ${ok} de ${qs.length} acertadas la última vez</span>`; }
function textoDif(f){ return [f.titulo, ...f.inap.filter(x=>!x.includes('🔒')), ...f.extra.filter(x=>!x.res).map(x=>x.t), ...f.partes.map(p=>p.tema+' › '+p.apt+'\n'+p.md)].join('\n\n'); }

function cuerpo(f){
  const s = st(f.id), qn = qsDe(f).length, oc = ocultas(f), ex = f.extra.filter(x=>!x.res), exr = f.extra.filter(x=>x.res);
  let c = '';
  if (f.porque) c += `<p>${esc(f.porque)}</p>`;
  if (f.tambien.length) c += md('> [!tip] Ya lo estudias en otro bloque\n' + f.tambien.map(t=>`> - **${t.tema}**: ${t.txt}`).join('\n'))
    + `<div class="b4-acc" style="margin-top:0">${f.tambien.filter(t=>TEMA[t.tema]).map(t=>`<button class="btn sec" data-b4="tema" data-t="${esc(t.tema)}">Abrir ${esc(t.tema)}</button>`).join('')}</div>`;
  if (f.inap.length) c += md('> [!example] 🎯 Así lo ha preguntado el INAP\n' + f.inap.map(x=>'> - '+x).join('\n'));
  f.partes.forEach((p,k)=>{ c += `<section class="b4-parte"><div class="b4-ph"><p class="small"><b>De tu nota</b> · ${esc(p.tema)} › ${esc(p.apt)}</p><button class="btn sec" data-b4="nota" data-f="${esc(f.id)}" data-k="${k}">📄 Abrir en la nota</button></div>${md(p.md)}</section>`; });
  if (ex.length) c += md('> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)\n' + ex.map(x=>'> - '+x.t).join('\n'));
  if (exr.length) c += B.res ? md('> [!complemento] 🔒 Lo preguntó el INAP en 2024–2026 y no está en tu nota\n' + exr.map(x=>'> - '+x.t).join('\n'))
    : `<p class="small muted">🔒 Hay ${exr.length===1?'otro dato':exr.length+' datos más'} de 2024–2026 que no ${exr.length===1?'está':'están'} en tu nota. Sale${exr.length===1?'':'n'} con «Ver también lo de 2024–2026».</p>`;
  c += `<div class="b4-acc">
    ${qn ? `<button class="btn" data-b4="test" data-f="${esc(f.id)}">✍️ Practicar sus ${qn} ${qn===1?'pregunta real':'preguntas reales'}</button>` : '<span class="small muted">Aún no hay preguntas reales que practicar.</span>'}
    ${oc ? `<span class="small muted">(+${oc} de 2024–2026, ocultas)</span>` : ''}
    <button class="btn sec" data-b4="st" data-f="${esc(f.id)}" data-s="est" aria-pressed="${s==='est'}">${s==='est'?'✓ Estudiada':'Marcar como estudiada'}</button>
    <button class="btn sec" data-b4="st" data-f="${esc(f.id)}" data-s="dom" aria-pressed="${s==='dom'}">★ La domino</button>
    <button class="btn sec" data-b4="anki" data-f="${esc(f.id)}">＋ Anki</button>
    ${btnDif({id:'b4__'+f.id, tema:f.temas[0], leccion:'', tipo:'seccion', titulo:('B4 sí o sí · '+f.titulo).slice(0,150), texto:textoDif(f)})}</div>`;
  return c;
}
function vFicha(f){
  const ab = !!B.ab[f.id], s = st(f.id);
  const chips = `<span class="chip">${NIV[f.nivel][0]} Nivel ${f.nivel}</span>`
    + (f.anios.length ? `<span class="chip">Cayó en ${f.anios.join(' · ')}</span>` : '<span class="chip warn">🆕 Aún no ha caído</span>')
    + (f.nP1 ? `<span class="chip">${f.nP1} ${f.nP1===1?'pregunta':'preguntas'} en la 1ª parte</span>` : '')
    + (f.rep ? `<span class="chip warn" title="La misma pregunta, casi literal, en años distintos">🔁 ${f.rep} ${f.rep===1?'repetida':'repetidas'}</span>` : '')
    + (s ? `<span class="chip ${EST[s][1]}">${EST[s][2]} ${EST[s][0]}</span>` : '') + ultimo(f);
  return `<article class="b4-f n${f.nivel}"><h3 class="b4-h3"><button class="b4-sum" data-b4="ab" data-f="${esc(f.id)}" aria-expanded="${ab}">
      <span class="b4-n">${f.n}</span><span class="b4-tt"><span class="b4-t">${esc(f.titulo)}</span><span class="b4-meta">${chips}</span></span><span aria-hidden="true">${ab?'▴':'▾'}</span></button></h3>
    ${ab ? `<div class="b4-cuerpo">${cuerpo(f)}</div>` : ''}</article>`;
}

window.vB4 = () => {
  if (!B.D){ cargar(); return B.err ? `<div class="vacio"><b>${esc(B.err)}</b></div>` : '<p class="muted">Cargando el temario del B4…</p>'; }
  if (B.R) return `<div class="b4">${B.R.i < B.R.l.length ? vTest() : vFin()}</div>`;
  const D = B.D, g = D.glob, fs = filtradas(), n1 = D.fichas.filter(f=>f.nivel===1), e1 = n1.filter(f=>st(f.id)).length;
  const dom = D.fichas.filter(f=>st(f.id)==='dom').length, nq = fs.reduce((s,f)=>s+qsDe(f).length, 0);
  const chip = (k, v, n, a) => `<button class="chip ${v===k?'good':''}" aria-pressed="${v===k}" data-b4="${a}" data-k="${k}">${n}</button>`;
  return `<div class="b4">
  <section class="cx-dia"><div class="cx-h"><div><span class="cx-e">🎯 B4 sí o sí · el Bloque IV a mínimo esfuerzo</span><h2>Lo que el INAP pregunta siempre</h2>
      <p>${e1} de ${n1.length} fichas del nivel 1 estudiadas · ${dom} de ${D.fichas.length} dominadas</p></div>
    <div class="cx-ring" style="--p:${pct(e1,n1.length)}" role="img" aria-label="${pct(e1,n1.length)} % del nivel 1 estudiado"><b>${pct(e1,n1.length)}%</b></div></div>
    <p>Sale de las <b>${g.total} preguntas del Bloque IV</b> en la 1ª parte de los 11 exámenes reales (2018–2026, LI y PI). Cada ficha es un concepto que el INAP repite: copia <b>literalmente</b> el trozo de tu nota que lo explica, dice qué preguntó el INAP y añade lo que tu nota no trae. No es el tema entero, solo lo que cae.</p>
    <p>Las fichas del <b>nivel 1</b> cubren <b>${g.n1} de esas ${g.total} preguntas (${pct(g.n1,g.total)} %)</b>; hasta el nivel 2, ${g.n2} (${pct(g.n2,g.total)} %); las tres, todas.</p>
    <details><summary class="small">Cuánto habría cubierto en cada examen</summary><table class="b4-cob"><thead><tr><th>Examen (LI, 1ª parte)</th><th>Preguntas del B4</th><th>Nivel 1</th><th>Hasta el 2</th><th>Hasta el 3</th></tr></thead>
      <tbody>${D.cob.map(c=>`<tr><td>${c.anio}</td><td>${c.total}</td><td>${c.n1} (${pct(c.n1,c.total)} %)</td><td>${c.n2} (${pct(c.n2,c.total)} %)</td><td>${c.n3}</td></tr>`).join('')}</tbody></table></details>
    <div class="filtros" style="margin-top:12px">${[['1','🔴 Nivel 1'],['2','🟠 Nivel 2'],['3','🟡 Nivel 3'],['','Todas']].map(([k,n])=>chip(k, B.niv, n, 'niv')).join('')}</div>
    <div class="filtros">${[['','Cualquier estado'],['pend','Por estudiar'],['est','Estudiadas'],['dom','Dominadas']].map(([k,n])=>chip(k, B.est, n, 'est')).join('')}</div>
    <div class="b4-acc"><input type="search" class="dp-sel" data-b4q="1" placeholder="Buscar: SNMP, 993, Tier…" value="${esc(B.q)}" aria-label="Buscar en las fichas" style="max-width:260px">
      <label class="small"><input type="checkbox" data-b4res="1" ${B.res?'checked':''}> Ver también lo de 2024–2026</label>
      ${nq ? `<button class="btn" data-b4="test-todo">✍️ Test de ${fs.length===1?'esta ficha':'estas '+fs.length+' fichas'} (${nq} preguntas reales)</button>` : ''}</div>
    <p class="small muted">${B.res ? '⚠️ Estás viendo también las preguntas de 2024, 2025 y 2026, que tienes reservadas en el 🗓️ Calendario de tests para tus simulacros.' : 'Las preguntas de 2024, 2025 y 2026, y lo que solo preguntaron ellas, están ocultas: las tienes reservadas en el 🗓️ Calendario de tests para tus simulacros. Se dice qué preguntaron, pero no la respuesta.'}</p>
    ${B.msg ? `<p class="small" role="alert">${esc(B.msg)}</p>` : ''}</section>
  ${[1,2,3].filter(nv=>fs.some(f=>f.nivel===nv)).map(nv=>`<h2 class="b4-niv">${NIV[nv][0]} ${NIV[nv][1]}</h2><p class="small muted" style="margin:0">${NIV[nv][2]}</p>
    <div class="b4-lista">${fs.filter(f=>f.nivel===nv).map(vFicha).join('')}</div>`).join('') || '<div class="vacio"><b>Ninguna ficha con ese filtro</b></div>'}
  <p class="small muted" style="margin-top:18px">Generado el ${esc(D.fecha)} con <span class="mono">examenes/_banco/b4/construir.py</span>. Si cambias una nota del B4, hay que volver a generarlo. Lo mismo está en tu bóveda, en <span class="mono">Boveda - Bloque 4/notas/B4 - Lo que cae sí o sí.md</span>.</p>
  </div>`;
};

/* ----- test con las preguntas reales: opciones barajadas al mostrarlas, corrección al momento, A − E/3 al final ----- */
function empezar(fs){ const l = [];
  fs.forEach(f=>qsDe(f).forEach(q=>l.push({f, q, ops:shuffle(q.op.map((_,i)=>i))})));
  if (!l.length) return; B.R = {l:shuffle(l), i:0, res:[], verF:false}; render(); window.scrollTo({top:0}); }
function responde(sel){ const R = B.R, q = R.l[R.i].q, ok = sel===q.ok, x = B.r[q.id] || {a:0, f:0};
  R.res[R.i] = {sel, ok}; B.r = {...B.r, [q.id]:{a:x.a+(ok?1:0), f:x.f+(ok||sel==null?0:1), u:ok?1:sel==null?-1:0, d:hoy()}}; guardar();
  render(); const b = document.querySelector('[data-b4="sig"]'); if (b) b.focus(); }
function cuenta(R){ const n = R.l.length, a = R.res.filter(x=>x&&x.ok).length, e = R.res.filter(x=>x&&!x.ok&&x.sel!=null).length; return {n, a, e, b:n-a-e, dir:a-e/3}; }
function vTest(){
  const R = B.R, it = R.l[R.i], q = it.q, r = R.res[R.i];
  let h = `<section class="cx-dia ci"><div class="cx-h" style="margin:0"><div><span class="cx-e">🎯 B4 sí o sí · ${esc(it.f.titulo)}</span><p class="small muted" style="margin:2px 0 0">Pregunta real · ${esc(q.refs.join(' · '))}</p></div><button class="btn sec" data-b4="salir">Dejarlo aquí</button></div>
    <div><div class="tprog" role="progressbar" aria-valuemin="1" aria-valuemax="${R.l.length}" aria-valuenow="${R.i+1}"><i style="width:${100*(R.i+1)/R.l.length}%"></i></div><p class="small muted" style="margin:4px 0 0">${R.i+1} de ${R.l.length}</p></div>
    <p class="ci-q">${esc(q.en)}</p>
    <div class="ci-ops" role="group" aria-label="Opciones">${it.ops.map((o,k)=>`<button class="ci-op ${r ? (o===q.ok ? 'ok' : r.sel===o ? 'ko' : '') : ''}" ${r?'disabled':''} data-b4="op" data-k="${k}"><span class="l">${L[k]}</span><span>${esc(q.op[o])}</span></button>`).join('')}</div>`;
  if (!r) h += `<div class="nav" style="justify-content:flex-start"><button class="btn sec" data-b4="blanco">Dejarla en blanco</button></div>`;
  else {
    h += `<div class="ci-r ${r.ok?'':'ko'}" role="status"><b>${r.ok ? 'Bien' : r.sel==null ? 'En blanco' : 'No'}</b><p>La respuesta de la plantilla oficial es la <b>${L[it.ops.indexOf(q.ok)]}</b>: ${esc(q.op[q.ok])}</p></div>
      <div class="nav" style="justify-content:flex-start;flex-wrap:wrap"><button class="btn" data-b4="sig">${R.i+1<R.l.length ? 'Siguiente' : 'Ver el resultado'}</button>
      <button class="btn sec" data-b4="ver" aria-expanded="${!!R.verF}">${R.verF ? 'Ocultar la ficha' : 'Ver la ficha'}</button>
      <button class="btn sec" data-b4="qanki">＋ Anki</button>
      ${r.ok ? '' : btnDif({id:'b4q__'+q.id.replace(/[^\w-]/g,'_'), tema:it.f.temas[0], leccion:'', tipo:'seccion', titulo:('B4 sí o sí · '+q.en).slice(0,150), texto:q.en+'\n\nRespuesta oficial: '+q.op[q.ok]+'\n\nFicha: '+it.f.titulo+'\n'+q.refs.join(' · ')})}</div>
      ${R.verF ? `<div class="b4-f n${it.f.nivel}"><div class="b4-cuerpo" style="padding-top:12px">${cuerpo(it.f)}</div></div>` : ''}`;
  }
  return h + '</section>';
}
function vFin(){
  const R = B.R, c = cuenta(R), p = pct(Math.max(c.dir,0), c.n), mal = R.l.map((it,i)=>({it, r:R.res[i]})).filter(x=>!x.r || !x.r.ok);
  return `<section class="cx-dia ci"><div class="cx-h"><div><span class="cx-e">🎯 B4 sí o sí · resultado</span><h2>${c.a} de ${c.n} acertadas</h2>
      <p>${c.e} ${c.e===1?'fallo':'fallos'} y ${c.b} en blanco · A − E/3 = <b>${c.dir.toFixed(2).replace('.',',')}</b> de ${c.n}</p></div>
    <div class="cx-ring" style="--p:${p}" role="img" aria-label="${p} % de nota directa"><b>${p}%</b></div></div>
    ${mal.length ? `<h3>Para repasar</h3><ul class="b4-fin">${mal.map(x=>`<li><b>${esc(x.it.f.titulo)}</b> · ${esc(x.it.q.en)} → <b>${esc(x.it.q.op[x.it.q.ok])}</b></li>`).join('')}</ul>`
      : '<p>Todas bien. Si era el test de una sola ficha, ya puedes marcarla como «★ La domino».</p>'}
    <div class="nav" style="justify-content:flex-start;flex-wrap:wrap">${mal.length ? `<button class="btn" data-b4="repite">Repetir las ${mal.length} que no acertaste</button>` : ''}<button class="btn sec" data-b4="salir">Volver a las fichas</button></div></section>`;
}
function abrirNota(tema, apt){
  if (typeof irTema!=='function' || !TEMA[tema]) return; irTema(tema); S.tab = 'nota'; render();
  const obj = nqs(apt); let n = 0;
  const t = setInterval(()=>{ n++; const art = document.querySelector('.nt-txt');
    if (art){ const hs = [...art.querySelectorAll('h2,h3,h4,h5,h6')], h = hs.find(x=>nqs(x.textContent).startsWith(obj)) || hs.find(x=>obj.length>10 && nqs(x.textContent).startsWith(obj.slice(0,12)));
      if (h){ clearInterval(t); h.scrollIntoView({behavior:'smooth', block:'start'}); h.classList.add('b4-flash'); setTimeout(()=>h.classList.remove('b4-flash'), 2600); return; } }
    if (n>50) clearInterval(t); }, 200);
}
document.addEventListener('click', e=>{ const b = e.target.closest && e.target.closest('[data-b4]'); if (!b || !B.D) return; const a = b.dataset.b4, R = B.R;
  if (a==='ab'){ const id = b.dataset.f; B.ab = {...B.ab, [id]:!B.ab[id]}; render(); }
  else if (a==='niv'){ B.niv = b.dataset.k; render(); }
  else if (a==='est'){ B.est = b.dataset.k; render(); }
  else if (a==='st'){ const id = b.dataset.f, s = b.dataset.s; if (st(id)===s){ const x = {...B.e}; delete x[id]; B.e = x; } else B.e = {...B.e, [id]:{s, d:hoy()}}; guardar(); render(); }
  else if (a==='test'){ const f = ficha(b.dataset.f); if (f) empezar([f]); }
  else if (a==='test-todo') empezar(filtradas());
  else if (a==='op'){ if (R && !R.res[R.i]) responde(R.l[R.i].ops[+b.dataset.k]); }
  else if (a==='blanco'){ if (R && !R.res[R.i]) responde(null); }
  else if (a==='sig'){ if (!R) return; R.i++; R.verF = false;
    if (R.i>=R.l.length){ const c = cuenta(R); B.h = B.h.concat({d:hoy(), n:c.n, a:c.a, e:c.e, b:c.b, f:[...new Set(R.l.map(x=>x.f.id))].slice(0,40)}); guardar(); }
    render(); window.scrollTo({top:0}); }
  else if (a==='repite'){ if (!R) return; const l = R.l.filter((it,i)=>!R.res[i] || !R.res[i].ok).map(it=>({...it, ops:shuffle(it.ops)})); B.R = {l:shuffle(l), i:0, res:[], verF:false}; render(); window.scrollTo({top:0}); }
  else if (a==='salir'){ B.R = null; render(); window.scrollTo({top:0}); }
  else if (a==='ver'){ if (R){ R.verF = !R.verF; render(); } }
  else if (a==='qanki'){ if (!R) return; const it = R.l[R.i], q = it.q; akAbrir({tipo:'basica', f:q.en, b:q.op[q.ok], deck:it.f.temas[0], etiquetas:['b4-si-o-si','examen-real'], origen:{tipo:'b4', ref:q.id}}); }
  else if (a==='anki'){ const f = ficha(b.dataset.f); if (f) akAbrir({tipo:'basica', f:`¿Qué ha preguntado el INAP de «${f.titulo}»?`, b:f.inap.filter(x=>!x.includes('🔒')).join('\n'), deck:f.temas[0], etiquetas:['b4-si-o-si'], origen:{tipo:'b4', ref:f.id}}); }
  else if (a==='nota'){ const f = ficha(b.dataset.f), p = f && f.partes[+b.dataset.k]; if (p) abrirNota(p.tema, p.apt); }
  else if (a==='tema'){ if (typeof irTema==='function') irTema(b.dataset.t); }
});
document.addEventListener('input', e=>{ const d = e.target.dataset; if (!d || !d.b4q) return; B.q = e.target.value; const pos = e.target.selectionStart; render();
  const x = document.querySelector('[data-b4q]'); if (x){ x.focus(); try{ x.setSelectionRange(pos,pos); }catch(_){} } });
document.addEventListener('change', e=>{ const d = e.target.dataset; if (d && d.b4res){ B.res = e.target.checked; guardar(); render(); } });
if (S.vista==='b4') render();
})();

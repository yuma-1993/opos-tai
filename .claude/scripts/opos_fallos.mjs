// Vuelca la colección "fallos" (Cuaderno de errores de la plataforma web) a la bóveda.
// Uso: node .claude/scripts/opos_fallos.mjs <carpeta_exportada> [<carpeta_exportada_afondo>]
// El 2º argumento (opcional) es la exportación de la colección "afondo": añade a _fallos.md
// los errores que anotó el preparador de ★★ A fondo.
// La carpeta es la de ArtifactData list con out_dir (un <doc_id>.json por fallo, o una subcarpeta "fallos").
// Escribe:
//   - "Boveda - Bloque 2/_fallos.md": registro único (se reescribe entero; la fuente de verdad es la web).
//   - "Boveda - Bloque N/notas/Fallos <simulacro> (Bloque N).md": una nota por simulacro y bloque,
//     con enlaces al tema y la lista de posibles huecos de la bóveda.
//   - Un aviso al final de cada nota de tema, entre <!-- fallos:inicio --> y <!-- fallos:fin -->
//     (solo se toca ese bloque; el resto de la nota no se modifica).
//   - "examenes/anki/fallos.txt": tarjetas para importar en Anki (tabulador, con HTML).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
let dir = process.argv[2];
if (!dir) { console.error('Falta la carpeta exportada'); process.exit(1); }
if (fs.existsSync(path.join(dir, 'fallos'))) dir = path.join(dir, 'fallos');

const hoy = new Date().toISOString().slice(0, 10);
const TIPOS = { concepto: 'Concepto', normativa: 'Normativa', aplicacion: 'Aplicación', lectura: 'Lectura del enunciado' };
const celda = s => String(s ?? '').replace(/\s+/g, ' ').replace(/\|/g, '/').trim();
const corta = (s, n = 110) => { const t = celda(s); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
const bloqueDe = t => (/^B(\d)-/.exec(t) || [])[1];
const tipoDe = f => f.tipo || f.tipoIA || '';
const txtOp = (f, l) => (f.opciones && f.opciones[l]) || '';

const leer = d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.json'))
  .map(f => ({ id: f.slice(0, -5), ...JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')) })) : [];
const fallos = leer(dir).sort((a, b) => (a.sim || '').localeCompare(b.sim || '') || (a.ts || 0) - (b.ts || 0));

// errores del preparador de ★★ A fondo (opcional: 2º argumento, la carpeta exportada de la colección "afondo")
let dirAf = process.argv[3];
if (dirAf && fs.existsSync(path.join(dirAf, 'afondo'))) dirAf = path.join(dirAf, 'afondo');
const errAf = (dirAf ? leer(dirAf) : []).flatMap(a => (a.errores || []).map(e => ({ ...e, concepto: a.titulo, tema: e.tema || a.tema || '' })))
  .sort((a, b) => (a.estado === 'superado') - (b.estado === 'superado') || (a.tema || '').localeCompare(b.tema || '', 'es', { numeric: true }));
if (!fallos.length && !errAf.length) { console.log('La colección fallos está vacía: nada que volcar.'); process.exit(0); }

// nombre del archivo de la nota de tema (sin .md) para enlazar: B1-T3 -> "B1 - T3 EL GOBIERNO"
const notaTema = id => {
  const m = /^B(\d)-T(.+)$/.exec(id); if (!m) return null;
  const carpeta = path.join(raiz, `Boveda - Bloque ${m[1]}`, `Bloque ${m[1]}`);
  if (!fs.existsSync(carpeta)) return null;
  const pref = `B${m[1]} - T${m[2]} `;
  const f = fs.readdirSync(carpeta).find(x => x.startsWith(pref) && x.endsWith('.md'));
  return f ? { carpeta, archivo: f, nombre: f.slice(0, -3) } : null;
};

const filaMia = f => f.blanco ? 'en blanco' : `${f.mia}) ${corta(txtOp(f, f.mia), 60)}`;
const apartado = f => celda((f.ayuda && f.ayuda.apartado) || f.fuente || '');
const hueco = f => f.ayuda && !String(f.ayuda.fragmento || '').trim();

// ---- 1. registro _fallos.md ----
const cron = f => (f.repasos || []).filter(r => !r.ok).length >= 2;
const orden = [...fallos].sort((a, b) => (a.sig || '').localeCompare(b.sig || '') || (a.ts || 0) - (b.ts || 0));
let reg = `# Cuaderno de errores

> Volcado de la pestaña «Cuaderno de errores» de la plataforma web (colección \`fallos\`). **No se edita a mano**: la fuente de verdad es la base de datos de la web y este archivo se reescribe con \`node .claude/scripts/opos_fallos.mjs\`. Último volcado: ${hoy}.
> Lo usan \`/opos\`, \`opos-dia\`, \`/socratico\` y \`opos-memoriza\` para priorizar. Los fallos nunca salen del cuaderno: solo bajan de prioridad al espaciarse.

## Resumen

- Fallos: ${fallos.length} · que tocan hoy o antes: ${fallos.filter(f => !f.sig || f.sig <= hoy).length} · crónicos (2 o más repasos fallados): ${fallos.filter(cron).length}
- Por tipo: ${Object.entries(TIPOS).map(([k, v]) => `${v} ${fallos.filter(f => tipoDe(f) === k).length}`).join(' · ')} · sin tipo ${fallos.filter(f => !tipoDe(f)).length}

## Registro (más antiguo sin repasar primero)

| Próximo repaso | Tema | Simulacro | Pregunta | Tipo | Confirmado | Repasos (ok/total) | Id |
|---|---|---|---|---|---|---|---|
${orden.map(f => `| ${f.sig || 'hoy'} | ${celda(f.tema)} | ${celda(f.sim)} | ${f.k}: ${corta(f.enunciado)} | ${TIPOS[tipoDe(f)] || '—'} | ${f.tipo ? 'Sí' : 'No'} | ${(f.repasos || []).filter(r => r.ok).length}/${(f.repasos || []).length}${cron(f) ? ' (crónico)' : ''} | ${f.id} |`).join('\n')}
`;
if (errAf.length) reg += `
## ★★ A fondo: errores que anotó el preparador

Errores de razonamiento detectados por el preparador («👨‍🏫 Repasar con el preparador») al corregir los supuestos de ★★ A fondo. Cada supuesto nuevo trae una trampa para los activos; se superan acertándolos sin dudar 3 días distintos seguidos. Activos: ${errAf.filter(e => e.estado !== 'superado').length} · superados: ${errAf.filter(e => e.estado === 'superado').length}.

| Estado | Tema | Concepto | Error | Desde | Veces | Días acertando |
|---|---|---|---|---|---|---|
${errAf.map(e => `| ${e.estado === 'superado' ? `superado ${e.fechaSup || ''}` : 'activo'} | ${celda(e.tema)} | ${corta(e.concepto, 60)} | ${corta(e.tipo, 120)} | ${e.d || ''} | ${e.veces || 1} | ${(e.aciertos || []).length}/3 |`).join('\n')}
`;
fs.writeFileSync(path.join(raiz, 'Boveda - Bloque 2', '_fallos.md'), reg);

// ---- 2. notas por simulacro y bloque ----
const grupos = {};
for (const f of fallos) { const b = bloqueDe(f.tema); if (!b) continue; ((grupos[`${f.sim}|${b}`] ||= []).push(f)); }
let notas = 0;
for (const [clave, fs_] of Object.entries(grupos)) {
  const [sim, b] = clave.split('|');
  const carpeta = path.join(raiz, `Boveda - Bloque ${b}`, 'notas');
  if (!fs.existsSync(carpeta)) continue;
  const temas = [...new Set(fs_.map(f => f.tema))].sort((x, y) => x.localeCompare(y, 'es', { numeric: true }));
  let md = `# Fallos ${sim} (Bloque ${b})\n\n> Generado desde el Cuaderno de errores de la plataforma. Fallos y preguntas en blanco del simulacro \`${sim}\`, agrupados por tema. Volcado: ${hoy}.\n\n`;
  for (const t of temas) {
    const nt = notaTema(t), xs = fs_.filter(f => f.tema === t);
    md += `## ${nt ? `[[${nt.nombre}]]` : t} (${xs.length})\n\n| Pregunta | Tu respuesta | Correcta | Tipo | Apartado de la nota |\n|---|---|---|---|---|\n`;
    md += xs.map(f => `| ${f.k}: ${corta(f.enunciado)} | ${filaMia(f)} | ${f.correcta}) ${corta(txtOp(f, f.correcta), 60)} | ${TIPOS[tipoDe(f)] || '—'}${f.tipo ? '' : ' (sin confirmar)'} | ${apartado(f)} |`).join('\n') + '\n\n';
    md += xs.map(f => `- **${f.k}** — ${celda(f.justificacion)}${f.fuente ? ` _[${celda(f.fuente)}]_` : ''}`).join('\n') + '\n\n';
  }
  const hs = fs_.filter(hueco);
  if (hs.length) md += `## Posibles huecos de la bóveda\n\nPreguntas cuya respuesta no aparece literalmente en la nota del tema: conviene completar la nota o crear un concepto suelto.\n\n${hs.map(f => `- ${f.tema} · ${f.k}: ${corta(f.enunciado, 140)}`).join('\n')}\n`;
  fs.writeFileSync(path.join(carpeta, `Fallos ${sim} (Bloque ${b}).md`), md);
  notas++;
}

// ---- 3. aviso en cada nota de tema ----
const INI = '<!-- fallos:inicio -->', FIN = '<!-- fallos:fin -->';
let avisos = 0;
for (const t of [...new Set(fallos.map(f => f.tema))]) {
  const nt = notaTema(t); if (!nt) continue;
  const xs = fallos.filter(f => f.tema === t).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 8);
  const bloque = `${INI}\n> [!warning] Fallos en simulacros (${fallos.filter(f => f.tema === t).length})\n${xs.map(f => `> - ${f.sim} · ${f.k} (${TIPOS[tipoDe(f)] || 'sin tipo'}): ${corta(f.enunciado, 90)}${apartado(f) ? ' → ' + apartado(f) : ''}`).join('\n')}\n${FIN}`;
  const ruta = path.join(nt.carpeta, nt.archivo);
  let txt = fs.readFileSync(ruta, 'utf8');
  const nl = txt.includes('\r\n') ? '\r\n' : '\n';
  const b2 = bloque.replace(/\n/g, nl);
  const i = txt.indexOf(INI), j = txt.indexOf(FIN);
  txt = (i >= 0 && j > i) ? txt.slice(0, i) + b2 + txt.slice(j + FIN.length) : txt.replace(/\s*$/, '') + nl + nl + b2 + nl;
  fs.writeFileSync(ruta, txt);
  avisos++;
}

// ---- 4. Anki ----
const lim = s => String(s || '').replace(/\t/g, ' ').replace(/\r?\n/g, '<br>');
const anki = fallos.map(f => {
  const a = f.ayuda && f.ayuda.tarjeta && f.ayuda.tarjeta.p ? f.ayuda.tarjeta : null;
  const frente = a ? a.p : (f.contexto ? 'Caso: ' + String(f.contexto).slice(0, 300) + '... ' : '') + f.enunciado;
  const atras = a ? a.r : `${txtOp(f, f.correcta)} — ${f.justificacion || ''}`;
  return `${lim(frente)}\t${lim(atras)}\t${f.tema} ${tipoDe(f) || 'sin-tipo'} fallos`;
}).join('\n');
fs.mkdirSync(path.join(raiz, 'examenes', 'anki'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'examenes', 'anki', 'fallos.txt'), anki + '\n');

console.log(`Fallos: ${fallos.length} · errores de A fondo: ${errAf.length} · _fallos.md reescrito · ${notas} notas por simulacro · ${avisos} avisos en notas de tema · examenes/anki/fallos.txt`);

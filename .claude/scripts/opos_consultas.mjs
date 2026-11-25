// Vuelca la colección "consultas" de la plataforma (botón «✨ Explicar con Claude» y chat) a la bóveda.
// Uso: node .claude/scripts/opos_consultas.mjs <carpeta_exportada>
// La carpeta es la de ArtifactData list con out_dir (un <doc_id>.json por consulta, o una subcarpeta "consultas").
// Escribe:
//  - "Boveda - Bloque 2/_consultas.md" entero (solo lectura, la fuente de verdad es la base de datos de la web):
//    conceptos consultados más de una vez primero, para priorizar el repaso (/opos, opos-dia, opos-memoriza).
//  - Una nota "Boveda - Bloque N/notas/Consulta - <texto>.md" por cada consulta marcada «Guardar como nota»
//    (patrón ligero de notas/: sin frontmatter, enlace de vuelta al tema). Se reescribe entera cada vez.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
let dir = process.argv[2];
if (!dir) { console.error('Falta la carpeta exportada'); process.exit(1); }
if (fs.existsSync(path.join(dir, 'consultas'))) dir = path.join(dir, 'consultas');

const hoy = new Date().toISOString().slice(0, 10);
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
const celda = s => String(s ?? '').replace(/\s+/g, ' ').replace(/\|/g, '/').trim();
const fecha = ts => new Date(ts || Date.now()).toISOString().slice(0, 10);
const titulo = d => celda(d.texto || ((d.msgs || []).find(m => m.r === 'u') || {}).t || '(sin título)').slice(0, 110);

const docs = fs.readdirSync(dir).filter(f => f.endsWith('.json'))
  .map(f => ({ id: f.slice(0, -5), ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }))
  .filter(d => (d.msgs || []).some(m => m.r === 'a' && m.t))
  .sort((a, b) => (b.upd || 0) - (a.upd || 0));

// Frecuencia: mismo texto consultado varias veces (primeros 80 caracteres normalizados)
const grupos = new Map();
for (const d of docs) {
  const k = norm(d.texto).slice(0, 80) || d.id;
  if (!grupos.has(k)) grupos.set(k, []);
  grupos.get(k).push(d);
}
const lista = [...grupos.values()].sort((a, b) => b.length - a.length || (b[0].upd || 0) - (a[0].upd || 0));
const repetidas = lista.filter(g => g.length > 1);

let md = `# Consultas a Claude

> Volcado de las consultas hechas con «✨ Explicar con Claude» y el chat de la plataforma web (colección \`consultas\`). **No se edita a mano**: la fuente de verdad es la base de datos de la web y este archivo se reescribe con \`node .claude/scripts/opos_consultas.mjs\`. Último volcado: ${hoy}.
> Lo que se consulta una y otra vez es lo que no se fija: \`opos-dia\` y \`opos-memoriza\` pueden priorizarlo igual que «Lo que me cuesta».

## Consultadas más de una vez (${repetidas.length})

${repetidas.length ? '| Veces | Tema | Texto | Última |\n|---|---|---|---|\n' + repetidas.map(g => `| ${g.length} | ${celda(g[0].tema)} | ${titulo(g[0])} | ${fecha(g[0].upd)} |`).join('\n') : '_Ninguna todavía._'}

## Todas las consultas (${docs.length})

${docs.length ? '| Fecha | Tema | Texto | Respuestas | Nota en bóveda | Id |\n|---|---|---|---|---|---|\n' + docs.map(d => `| ${fecha(d.upd)} | ${celda(d.tema)}${d.temaAuto ? ' (probable)' : ''} | ${titulo(d)} | ${(d.msgs || []).filter(m => m.r === 'a').length} | ${d.nota ? 'Sí' : 'No'} | ${d.id} |`).join('\n') : '_Sin consultas._'}
`;
fs.writeFileSync(path.join(raiz, 'Boveda - Bloque 2', '_consultas.md'), md);

// Notas sueltas para las marcadas «Guardar como nota»
let n = 0;
for (const d of docs.filter(x => x.nota)) {
  const m = /^B(\d)-T/.exec(d.tema || '');
  if (!m) { console.log(`AVISO: ${d.id} marcada como nota pero sin tema; se salta`); continue; }
  const carpetaTema = path.join(raiz, `Boveda - Bloque ${m[1]}`, `Bloque ${m[1]}`);
  const fTema = fs.existsSync(carpetaTema) ? fs.readdirSync(carpetaTema).find(f => f.startsWith(`B${m[1]} - T${d.tema.split('-T')[1]} `)) : null;
  const enlace = fTema ? `[[${fTema.replace(/\.md$/, '')}]]` : d.tema;
  const slug = titulo(d).replace(/[\\/:*?"<>|#^\[\]]/g, '').replace(/«|»/g, '').trim().slice(0, 70) || d.id;
  const carpetaNotas = path.join(raiz, `Boveda - Bloque ${m[1]}`, 'notas');
  fs.mkdirSync(carpetaNotas, { recursive: true });
  let cuerpo = `# ${slug}\n\n`;
  cuerpo += `Consulta hecha a Claude desde la plataforma el ${fecha(d.ts)}. Tema: ${enlace}.\n\n`;
  if (d.texto) cuerpo += `> ${d.texto.replace(/\n/g, '\n> ')}\n\n`;
  cuerpo += `> [!note] Fuente\n> Explicación generada por Claude apoyándose en la nota del tema; lo que no está en las notas va marcado como conocimiento general.\n\n`;
  for (const msg of d.msgs || []) {
    if (msg.r === 'u') { if (!msg.auto) cuerpo += `**Pregunta:** ${msg.t}\n\n`; }
    else if (msg.t) cuerpo += `${msg.t}\n\n`;
  }
  fs.writeFileSync(path.join(carpetaNotas, `Consulta - ${slug}.md`), cuerpo);
  n++;
}
console.log(`${docs.length} consultas (${repetidas.length} repetidas) -> _consultas.md; ${n} notas escritas en notas/`);

// Vuelca la colección "dificiles" de la plataforma ("Lo que me cuesta") a _dificiles.md.
// Uso: node .claude/scripts/opos_dificiles.mjs <carpeta_exportada>
// La carpeta es la de ArtifactData list con out_dir (con un <doc_id>.json por marca, o con una
// subcarpeta "dificiles"). Reescribe "Boveda - Bloque 2/_dificiles.md" entero: la fuente de verdad
// es la base de datos de la web, así que no se edita a mano.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
let dir = process.argv[2];
if (!dir) { console.error('Falta la carpeta exportada'); process.exit(1); }
if (fs.existsSync(path.join(dir, 'dificiles'))) dir = path.join(dir, 'dificiles');

const NIVEL = { muy: ['Muy difícil', 3], cuesta: ['Me cuesta', 2], casi: ['Casi lo tengo', 1] };
const TIPO = { leccion: 'Lección', seccion: 'Sección', minitest: 'Mini-test', pregunta: 'Pregunta de test' };
const celda = s => String(s ?? '').replace(/\s+/g, ' ').replace(/\|/g, '/').trim();
const hoy = new Date().toISOString().slice(0, 10);

const docs = fs.readdirSync(dir).filter(f => f.endsWith('.json'))
  .map(f => ({ id: f.slice(0, -5), ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }));
const pend = docs.filter(d => !d.resuelta)
  .sort((a, b) => (NIVEL[b.nivel]?.[1] || 0) - (NIVEL[a.nivel]?.[1] || 0) || (a.ts || 0) - (b.ts || 0));
const res = docs.filter(d => d.resuelta).sort((a, b) => (b.fechaResuelta || '') < (a.fechaResuelta || '') ? -1 : 1);

const fila = d => `| ${d.fecha || ''} | ${celda(d.tema)} | ${TIPO[d.tipo] || d.tipo || ''} | ${NIVEL[d.nivel]?.[0] || d.nivel || ''} | ${celda(d.titulo)} | ${celda(d.nota)} | ${celda((d.etiquetas || []).join(', '))} | ${d.resuelta ? 'Sí (' + (d.fechaResuelta || '') + ')' : 'No'} | ${d.id} |`;
const cab = '| Fecha | Tema | Tipo | Nivel | Título | Nota | Etiquetas | Resuelta | Id |\n|---|---|---|---|---|---|---|---|---|';

let md = `# Lo que me cuesta

> Volcado de la pestaña «Lo que me cuesta» de la plataforma web (colección \`dificiles\`). **No se edita a mano**: la fuente de verdad es la base de datos de la web y este archivo se reescribe con \`node .claude/scripts/opos_dificiles.mjs\`. Último volcado: ${hoy}.
> Lo usan \`/socratico\`, \`opos-dia\` y \`opos-memoriza\` para priorizar lo que cuesta.

## Pendientes (${pend.length})

${pend.length ? cab + '\n' + pend.map(fila).join('\n') : '_Nada pendiente._'}

## Resueltas (${res.length})

${res.length ? cab + '\n' + res.map(fila).join('\n') : '_Nada resuelto todavía._'}

## Contenido guardado de los pendientes

`;
for (const d of pend) {
  md += `### ${d.id} — ${celda(d.titulo)}\n\n`;
  md += `- Tema: ${d.tema} · ${TIPO[d.tipo] || d.tipo} · ${NIVEL[d.nivel]?.[0] || d.nivel} · marcado el ${d.fecha || '?'}\n`;
  if (d.nota) md += `- Lo que no entiendo (mis palabras): ${celda(d.nota)}\n`;
  if ((d.etiquetas || []).length) md += `- Etiquetas: ${d.etiquetas.join(', ')}\n`;
  md += `\n${String(d.texto || '').split('\n').map(l => '> ' + l).join('\n')}\n\n`;
}
const destino = path.join(raiz, 'Boveda - Bloque 2', '_dificiles.md');
fs.writeFileSync(destino, md);
console.log(`${pend.length} pendientes y ${res.length} resueltas -> ${destino}`);

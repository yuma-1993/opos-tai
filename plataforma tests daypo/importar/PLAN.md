# Importar tests de Daypo a la web (subpestañas en «Test Daypo»)

Pedido el 25-11-2026. Objetivo: cada test de Daypo, con sus respuestas y **sin erratas**,
como subpestaña propia dentro de «Test Daypo», con el **título que pone en Daypo**
(no «TAI 1», «TAI 2»…). Regla: no pasar del 75 % de la ventana diaria; se hace por tandas.

## Estado

| Paso | Estado |
|---|---|
| 1. Enlaces guardados (`enlaces.txt`, 47 sin repetidos) | ✅ |
| 2. XML descargados con respuestas (`xml/`, `estado.json`, ~1.600 preguntas) | ✅ 47/47 |
| 3. TAI 0 convertido y revisado a mano (162 erratas) | ✅ `../tai0/` |
| 4. Página: pestaña genérica + arreglo de letras A–Z | ⏳ hecha en `../tai0/pagina_con_pestana_tai0.html` (solo TAI 0, **falta hacerla genérica**) y **sin publicar** |
| 5. Convertir + revisar erratas de los 47 | ✅ **47/47 revisados (1.470 preguntas)** el 25-11-2026, en 5 tandas. `examen-1-151` cotejado entero con las plantillas INAP: preguntas 1-88 = 2018 LI (1ª parte), 89-129 = 2018 PI (1ª parte + reserva); se corrigieron 3 claves (107, 111 y 123) y 3 distractores copiados mal (15, 63, 66); el resto de claves coincide. Las erratas aceptan `si_hay: true` (no falla si no aparece), útil en `n: 0`. `tecnologia-1-desordenado` repite casi todo `tecnologia-1-4`: se quitaron sus 3 preguntas duplicadas |
| 6. Subir a `daypo_banco` (docs aparte, `f:[título]`) | ⏳ TAI 0 tampoco subido aún |

## Cómo seguir (en orden)

1. **Página (una sola vez, la parte cara: ~290 k tokens de lectura, 15–25 min).**
   - `Artifact read` de https://claude.ai/artifact/1gX5KT2M8enHpRABNEhDTX y leer TODAS sus líneas
     (lo exige la herramienta para republicar).
   - Aplicar sobre esa copia los cambios de `../tai0/pagina_con_pestana_tai0.html`
     (buscar `dpEnSec`, `sec:'banco'`, `LET = 'ABC…'`, `data-dp="sec"`), pero **genéricos**:
     una subpestaña por cada test importado, sacada de los datos (campo `test` en cada pregunta,
     p. ej. `test:'tai 0'`), para no volver a publicar la página al añadir tests.
   - Comprobar y publicar.
2. **Cada test (por tandas, barato):**
   - Convertir con `../tai0/convertir_tai0.py` (generalizarlo: título desde `<p><t>` del XML,
     id `<slug>-NNN`).
   - Revisar erratas: **revisión COMPLETA** (elegida el 25-11-2026), leyendo todas las preguntas
     como con TAI 0 (~60 k tokens por cada 300 preguntas).
   - **Trabajar test a test y guardar al terminar cada uno** (`revisado/<slug>.json` + `revisado/<slug>_erratas.json`
     y «revisado» en `estado.json`), para poder cortar en cualquier momento sin perder nada.
   - **Por tandas de ~300–400 preguntas por sesión**; al acabar la tanda, PARAR y decir cuántos tests
     quedan. El usuario no quiere pasar del 75 % de su ventana diaria; si dice «para», se para en el
     siguiente test terminado.
   - Orden: de los tests más pequeños a los más grandes, y la página (paso 1) en una sesión propia.
     Los distractores mal escritos a propósito (p. ej. `lusmgr.msc`) **no** se corrigen.
   - Marcar «revisado» en `estado.json`.
3. **Subir** con ArtifactData `batch` a `daypo_banco` (trozos de ≤110 KB, `orden` ≥ 100) y copia en
   `respaldo-plataforma/`.
4. Actualizar el apartado «Test Daypo» de `CLAUDE.md`.

## Frases para arrancar una sesión nueva

- Revisión: «Sigue con la importación de Daypo: lee plataforma tests daypo/importar/PLAN.md y estado.json y haz la siguiente tanda de revisión completa de erratas, test a test, guardando al terminar cada uno. Para cuando acabes la tanda o cuando te diga "para".»
- Página: «Sigue con Daypo: haz el paso 1 de plataforma tests daypo/importar/PLAN.md (publicar la página con subpestañas genéricas).»

## Herramientas (tanda 1, 25-11-2026)

- `convertir.py <slug> --volcar` imprime el test en texto compacto para revisarlo; sin `--volcar` escribe `revisado/<slug>.json`.
- `guardar.py <slug>…` convierte, guarda y marca «revisado» (fecha, título Daypo, nº de arreglos) en `estado.json`.
- `revisado/<slug>_erratas.json`: lista de arreglos `{n, de, a, re?}` (n = 0 → todo el test), `{n, quitar:"e"}`,
  `{n, poner:{…}}`, `{n, quitar_d:"texto"}` (quita un elemento repetido de relacionar), `{n, fuera:true}`, `{titulo}` y `{n, aviso}` (dudas de contenido que **no** se cambian, para que las vea el usuario).
- Título de cada test = `<p><t>` del XML (p. ej. «networking 1», «simulacro b3»), en `f:[título]`; id `<slug>-NNN`.

## Pendiente para la página (paso 1)

- **Tipo nuevo `t:'w'` (respuesta escrita, `t=2` de Daypo)**: `{q, a:[respuestas válidas], e?, img?}`. Hay ~130 en
  9 tests (comandos-windows-2-1/3/4/5, comandos-powershell, chicas-ccn-cert, networking-2-1, tipos-joins, virtualizacion).
  La página debe corregirlas comparando sin mayúsculas, espacios dobles ni tildes, o filtrarlas si no se implementa.
  Casi todas llevan `img:true` (en Daypo tenían captura), pero el enunciado se entiende sin ella.

## Decisiones ya tomadas (TAI 0)

- Relacionar con un elemento que va a varias opciones → se pregunta cada pareja «Correcta/Incorrecta».
- Opción múltiple con varias correctas → cada opción «Correcta/Incorrecta».
- Preguntas con gráfico (no viene en el XML) → `img:true`, ocultas por defecto.
- Explicaciones pegadas en la pregunta equivocada → se quitan y se avisa.

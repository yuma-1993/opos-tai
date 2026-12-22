# Opos TAI — Bóveda de estudio

Este proyecto es el temario de las oposiciones de **TAI (Técnico
Auxiliar de Informática)**, abierto en VS Code para poder editarlo y
trabajar sobre él con Claude Code. El objetivo no es solo tener el
temario transcrito, sino **fijarlo a largo plazo**: notas bien
conceptualizadas, no solo bien resumidas.

## Estructura

La raíz del proyecto **no** es un único vault de Obsidian: contiene
**4 vaults de Obsidian independientes**, uno por Bloque del temario
(cada uno con su propia carpeta `.obsidian/`), más la configuración de
Claude Code:

```
Boveda - Bloque 1/           ← vault de Obsidian independiente
  .obsidian/
  Bloque 1/
    B1 - T1 <TÍTULO>.md
  notas/
  Ejercicios/
Boveda - Bloque 2/           ← vault de Obsidian independiente
  .obsidian/
  Bloque 2/
    B2 - T1 INFORMATICA BASICA.md
  notas/
  _repasos.md                ← registro de repaso espaciado (compartido
  _calibracion.md              entre los 4 bloques, vive aquí por ahora
  _examenes.md                  aunque no es específico del Bloque 2)
  _dudas.md                  ← registro de dudas/puntos flojos (mismo caso)
Boveda - Bloque 3/            ← vault de Obsidian independiente
  ...
Boveda - Bloque 4/            ← vault de Obsidian independiente
  ...
.claude/
  commands/
    socratico.md            ← comando de estudio activo (ver abajo)
  agents/                    ← subagentes de /opos
CLAUDE.md                    ← este archivo, en la raíz
```

Convención de carpetas dentro de cada `Boveda - Bloque N/`: la carpeta
`Bloque N/` tiene un archivo `.md` por **Tema** (nombrado `B<bloque> -
T<tema> <TÍTULO>.md`), y `notas/` tiene los conceptos sueltos
enlazables trocados de esos temas (ver `opos-conceptos`).

> Los registros compartidos del sistema de repaso (`_repasos.md`,
> `_calibracion.md`, `_examenes.md`, `_dudas.md`) están hoy dentro de
> `Boveda - Bloque 2/` por herencia histórica, no porque sean del
> Bloque 2 — son el registro único para los 4 bloques. Si en el futuro
> se mueven a la raíz del proyecto, hay que actualizar las rutas
> hardcodeadas en `.claude/agents/*.md` (`opos-dia`, `opos-repaso`,
> `opos-test`, `opos-examen`, `opos-memoriza`, `opos-metacognicion`,
> `opos-simulacro`)
> que hoy apuntan a esa ruta.

## Convención de cada nota de tema

Toda nota de tema sigue este esquema:

1. **Frontmatter YAML** al principio:
   ```yaml
   ---
   tags:
     - bloque<N>
     - tema<N>
     - <tags temáticos específicos, ej. arquitectura-computadores>
   bloque: <N>
   tema: <N>
   titulo: <título del tema>
   estado: por-repasar   # o: en-progreso / dominado
   ---
   ```
2. **Callout de apertura** (`> [!abstract]`) con un resumen de una o
   dos frases de qué contiene el tema y cómo se relacionan sus partes.
3. Contenido organizado en `##` (bloques temáticos grandes) y `###`
   (subtemas), nunca negrita usada como si fuera un encabezado.
4. **Callouts de Obsidian** para resaltar lo que hay que memorizar de
   forma distinta al resto:
   - `> [!important]` — idea clave para el examen, diferencia crítica
     entre dos conceptos que se prestan a confusión.
   - `> [!tip]` — truco mnemotécnico.
   - `> [!example]` — ejemplo resuelto o cálculo.
   - `> [!note]` — aclaración menor.
   - `> [!complemento]` (naranja, snippet `complemento.css` activado en
     cada vault) — lo añadido después de la v1.0: del «Temario
     complementario» (con el archivo de origen en el título) o
     conocimiento general de Claude (dicho así en el título). Ver
     `Especificaciones/Temario complementario - análisis.md`.
5. Tablas de Markdown siempre que el contenido sea comparativo o tipo
   glosario (mejor que listas largas de bullets).
6. Sección final **"🔑 Resumen ultra-rápido"**: lista compacta de todas
   las ideas clave del tema, pensada para repasos rápidos por
   repetición espaciada, no para primera lectura.

**Regla de oro al editar o generar notas: nunca se pierde información
del contenido original** (apuntes propios, fuente, PDF). Se puede
reestructurar, reordenar, convertir prosa en tabla/lista o completar
una frase cortada a partir de contenido que ya aparece en el propio
documento — pero no se inventan datos, cifras ni definiciones que no
estén ya en la fuente. Si hace falta un dato externo para que algo
tenga sentido, se dice explícitamente que es conocimiento general y no
parte del temario/fuente.

## Comandos disponibles

### `/socratico <tema o concepto>`

Sesión de estudio por diálogo socrático sobre un concepto ya existente
en la bóveda. Busca las notas relevantes (por contenido, título y
enlaces `[[...]]`), y luego hace preguntas una a una, exigiendo
comprensión real (no memorización de vocabulario), contrastando mis
respuestas contra el contenido literal de mis notas. No cierra la
sesión ni escribe nada en la bóveda por su cuenta — solo lo hace si yo
lo pido explícitamente.

Ver `.claude/commands/socratico.md` para el detalle completo de reglas.

### `/memorizar [tema(s) o vacío]`

Sesión de machaque intensivo de datos duros: cifras, artículos,
plazos, mayorías, jerarquías, listas cerradas y pares confundibles.
Mezcla modos de pregunta (recall en blanco, respuesta exacta,
enumeración, test tipo oposición con distractores reales) con
corrección inmediata y reintento dentro de la misma sesión — a
diferencia de `/socratico` (comprensión, no memorización literal) y de
`opos-test`/`opos-examen` (un único tema fijo). Si se invoca sin tema,
calcula el alcance solo cruzando `_repasos.md` (lo que toca repasar
hoy) y `_dudas.md` (dudas sin resolver), y lo propone antes de
empezar. Por defecto no modifica la bóveda: solo si se pide, registra
dudas nuevas/resueltas en `_dudas.md` o exporta a Anki.

Es un comando delegador: `.claude/commands/memorizar.md` invoca al
subagente `opos-memoriza` (`.claude/agents/opos-memoriza.md`), donde
vive toda la lógica real, para no duplicarla entre comando y agente.

### `/simulacro [temas | corregir <id> <respuestas>]`

Simulacro del examen oficial de TAI por **acceso libre**, con el
formato de la convocatoria del 22-12-2025 y los criterios de la CPS del
18-05-2026. Se genera en PDF.

- **Disparadores**: se activa (vía `/simulacro`) cuando digo algo como
  «vamos a hacer un examen real», «examen real», «examen de verdad»,
  «simulacro» o «examen en PDF». No confundir con `opos-examen` (50
  preguntas de un solo tema en el chat).
- **Arranque**: lo primero que hace es preguntar los temas de la bóveda.
- **Tamaño**: proporcional al peso real de cada epígrafe en los
  exámenes de 2024–2025, con un mínimo de 8 preguntas por tema y un
  máximo de 80 + 5 de reserva.
- **Supuesto práctico**: se añade si entran temas del Bloque 3
  (Supuesto I) o del Bloque 4 (Supuesto II). Si entran los dos, hay que
  elegir uno, como en el examen real. Desde la convocatoria de 2026 los
  supuestos son de los bloques II+III y II+IV: si entran temas del
  Bloque 2, unas 5 de las 20 preguntas salen de ellos.
- **Preguntas**: son nuevas y salen solo de las notas, con el estilo
  INAP.
- **Entrega**: dos PDF en `examenes/simulacros/<fecha>_<temas>/`.
  `cuestionario.pdf` incluye la hoja de respuestas. `plantilla.pdf`
  lleva las respuestas justificadas con su cita de la nota.
- **Corrección**: `/simulacro corregir <id> 1a 2c 3- … S1b …`. Aplica
  A − E/3, el corte del 50 % y la escala 0–50, admite impugnaciones
  (que anulan la pregunta y entra la reserva) y registra el resultado
  en `_examenes.md`.

Es un comando delegador: la lógica vive en el agente `opos-simulacro`
(`.claude/agents/opos-simulacro.md`), y la maquetación y las cuentas en
`.claude/scripts/simulacro.py` (HTML → PDF con Edge en modo headless).

El material de referencia está en `examenes/_banco/`:
- texto de los exámenes 2018–2025, con OCR de los escaneados;
- plantillas de 2025;
- criterios y bases;
- un `README.md` con la guía de estilo, el peso por epígrafe y la
  correspondencia entre programa y bóveda. Hay que actualizar esa tabla
  si se añaden temas o exámenes.

### `/opos`

Orquestador del sistema de estudio: repasar, testear, examen tipo
test, simulacro oficial en PDF (`opos-simulacro`), machacar datos duros (`opos-memoriza`), auditar la bóveda,
completar/crear un tema a partir de recuerdo activo (`opos-sintesis`),
importar un PDF externo de golpe ampliándolo y enlazándolo con el
resto de la bóveda (`opos-importar`), o trocear un tema ya escrito en
conceptos sueltos enlazables dentro de `notas/` (`opos-conceptos`).
Ver `.claude/commands/opos.md` y los agentes en `.claude/agents/`.

### Lo que me cuesta (plataforma web)

El curso de la plataforma web tiene el botón «⚑ Me cuesta» (en cada
lección, cada bloque, cada mini-test y cada pregunta fallada de un
test) para guardar lo que cuesta retener. Las marcas están en la
colección `dificiles` de la base de datos del artifact y se vuelcan a
`Boveda - Bloque 2/_dificiles.md` (solo lectura, lo reescribe
`.claude/scripts/opos_dificiles.mjs` al usar `/opos`; ver «Lo que me
cuesta» en `.claude/commands/opos.md`). `/socratico`, `opos-dia` y
`opos-memoriza` leen ese archivo para priorizar. «Crear 5 preguntas»
genera preguntas tipo test que se contestan ahí mismo (desde la web
v62): se corrigen al pulsar, la última respuesta se guarda en cada
pregunta (`res` dentro de `preguntas` del documento de `dificiles`),
«Volver a intentarlo» la deja en blanco, y si aciertas todas sale
«¿ya lo dominas?». Pendiente: exportar a Anki.

**«Explícamelo» (web v102, 21-12-2026):** el botón que antes era «Trabajar con socrático» ahora **explica** en vez de preguntar (el usuario dijo que el socrático le liaba). Claude (con la nota del tema) da, en unas 250 palabras, la idea en una frase, los datos de la nota en una lista, un ejemplo o una analogía y con qué se confunde. Después contesta dudas explicando y no termina con preguntas. Debajo están «Más sencillo, con otro ejemplo», «Pregúntame 3 datos» (de dato, nunca de «por qué»; si fallas, te da la respuesta) y «Resumen para el examen». El prompt sigue en la constante `SOCRATICO`, para no tocar el resto del código. El comando `/socratico` de Claude Code no cambia.

### Claude en cualquier parte (plataforma web)

En toda la web, al seleccionar un texto aparece la burbuja «✨ Explicar con Claude»: abre un panel lateral derecho con una explicación breve y sencilla (Sonnet 5.5) apoyada en las notas del tema —la web tiene una copia de todas las notas en la colección `notas`; hay que volver a sincronizarla si se editan— y un chat de seguimiento. También se abre con el botón flotante «✨ Claude» o con Ctrl+K (chat libre); seleccionar texto dentro del panel añade la pregunta al mismo hilo. Prioriza las notas, cita de cuál sale y marca lo externo como conocimiento general. El tema de la consulta (que hereda «⚑ Me cuesta») sale del tema abierto, del código `B4-T9` del texto o, si no, de la nota que cita la respuesta (web v69); se puede cambiar en el desplegable del panel. Cada consulta es un hilo en la colección `consultas`, con historial y buscador en el propio panel; desde el hilo: «⚑ Me cuesta», «＋ Anki» y «Guardar como nota». Se vuelcan a `Boveda - Bloque 2/_consultas.md` (lo consultado varias veces primero) y a notas `Consulta - …` en `notas/` con `.claude/scripts/opos_consultas.mjs` (ver «Consultas a Claude» en `.claude/commands/opos.md`).

### Vídeos explicativos (plataforma web)

Pestaña «Vídeos» (y botón «🎬 Hacer vídeo» en cada tema): se eligen los apartados (`##`) de la nota de un tema y Claude (Sonnet 5.5) genera, capítulo a capítulo, un guion de escenas fiel a la nota, de lo general a lo concreto, con analogías y pausas de recuerdo activo; una segunda pasada lo contrasta con la nota y corrige cifras, listas y datos inventados. No es vídeo de IA generativa: son escenas animadas hechas en la propia web (puntos, tablas, comparativas, flujos, datos, analogías, mnemotecnias) sincronizadas con la voz (la de Claude vía `tts`, con respaldo de la voz del navegador). Se guardan en `videos` / `video_caps` / `video_prog` (progreso y respuestas de las pausas). Las pausas falladas pasan solas a «Lo que me cuesta», y se pueden pasar a Anki. «No lo entendí» abre el panel ✨ con esa escena. Sin MP4 descargable. Desde la web v79, los capítulos largos se escriben en dos entregas y el lector arregla el JSON mal formado o cortado; si aun así falla, «Reintentar» sigue por ese capítulo.

### 🔤 La rueda (plataforma web)

Desde la web v90 (14-12-2026). Es una rueda de términos: se lee una definición y hay que escribir el término de memoria. Cada letra pide un término que «empieza por» o «contiene la» letra. Se puede responder o pulsar «Paso», que la deja para la segunda vuelta. Hay reloj opcional y «Mi respuesta valía» para corregir a mano. Tiene nombre y aspecto propios, sin copiar ningún programa de televisión.

- **Términos:** por apartado (`##`). Claude (Sonnet 5.5) saca de 6 a 9 de la nota, cada uno con sus variantes, una definición que no puede contener el término y una cita. El código descarta los términos cuya cita no es literal o cuya definición chiva el término. Se guardan en `rueda_terms`, con el id `<tema>__<slug del apartado>`.
- **Mini-rueda:** al final de cada capítulo de vídeo, con hasta 8 letras. Se prepara al empezar el capítulo y sustituye a su última pausa de recuerdo. Se puede saltar y se apaga con el chip «🔤 Rueda» del reproductor.
- **Rueda completa del tema:** hasta 25 letras, empezando por lo fallado. Se abre desde el panel de la pestaña Vídeos, que también saca los términos de los apartados que falten. Sale en el 📅 Calendario (tarea `rueda`) a los 2 días de la mini-rueda; si se acierta el 80 %, vuelve a los 7, 15, 30 y 60 días, y si no, a los 2.
- **Fallos:** ⚑ Me cuesta (id `rueda__…`) y ＋ Anki.
- **Datos:** `rueda_st/<tema>` (`terms` con aciertos y fallos por término, `paso`, `prox` e `hist`).

### Test Daypo (plataforma web)

**Menú único (web v93, 16-12-2026):** ya no hay subpestañas ni «Test de origen». Hay un botón «🎲 Banco de tests» (todo mezclado, sin repetir preguntas) y «Elegir un test ▾», un menú con buscador y los 95 tests por bloques: se pulsa un nombre para abrirlo o se marcan varias casillas para mezclarlos. El grupo de cada test sale de su nombre (`DPG`); si uno nuevo no encaja, va a «Otros». La selección está en `S.dp.sel` (`b:<origen>` del banco, `s:<título>` importado). «Examen 1» estaba en los dos sitios: se usa la versión importada. En `daypo_res`, `sec` es el título del test importado, `banco` o `mezcla`, y `fuentes` lleva los nombres. Donde abajo dice «subpestaña», léase una entrada de ese menú.

Pestaña de la web con un banco de **1.983 preguntas** importadas de los 51 XML de Daypo de `plataforma tests daypo/` (1.575 de opción múltiple y 408 de «Relaciona», sin duplicadas). Se elige el número de preguntas, el tipo y los tests de origen; el test sale al azar y se corrige con A − E/3. El banco está en la colección `daypo_banco` (10 documentos) y una copia en `respaldo-plataforma/daypo_banco.json`; los resultados, en `daypo_res`, de donde sale «repasar solo mis fallos». No entraron 65 preguntas (relacionar ambiguas o con 10 o más elementos, «ordena la frase»); las 20 con imagen están ocultas por defecto porque la imagen no está en el XML.

Además hay **48 tests importados aparte** (TAI 0 y 47 tests de Daypo), cada uno en su **subpestaña** con el título que tiene en Daypo, junto a «Banco Daypo»: **1.791 preguntas** revisadas una a una para quitar erratas (`examen-1-151` cotejado con las plantillas INAP 2018). Traen opciones hasta la letra Z y un tipo nuevo de **respuesta escrita** (no distingue mayúsculas, tildes ni espacios). Los resultados y «mis fallos» van por subpestaña (`sec` en `daypo_res`). Como Daypo usa «Relaciona» para casi todo, el 26-11-2026 se reorientaron las de los dos bancos (`importar/reorientar.py`): las de una sola pregunta pasan a opción múltiple, las de varias correctas a Correcta/Incorrecta, y las de parejas se invierten (la fila es la pregunta y el desplegable, la respuesta); las de clasificar quedan igual. Están en `daypo_banco` como documentos `i00`…`i11` (campo `s` = subpestaña; añadir un test no exige volver a publicar la página), con copia en `respaldo-plataforma/daypo_importados.json`. Scripts y plan en `plataforma tests daypo/importar/` (`PLAN.md`). Una subpestaña puede llevar el botón «📖 Leer la teoría de este test», que abre una lectura desarrollada escrita por Claude a partir de `lecturas/<título de la subpestaña>.md`. Se guarda en `daypo_banco/lecturas` (campo `info`) y añadir una no exige volver a publicar la página. La primera es la de «libertades del software libre».

**Teoría en los 95 tests (web v94, 16-12-2026):** todos llevan «📖 Leer la teoría de este test», también los del banco (📖 en el menú). Las nuevas están en `daypo_banco/lecturas4` y `lecturas5`, generadas con `plataforma tests daypo/importar/construir_lecturas.py` y subidas con `datos/sync.json`. Las claves erróneas de Daypo se corrigen en `DPFIX`, dentro de `cargarDaypo()`. Detalle en `importar/PLAN.md`.

### 📝 Exámenes reales (plataforma web)

Pestaña junto a Test Daypo con las **1.258 preguntas** utilizables de los 11 exámenes oficiales de TAI (2018–2026, LI y PI; `2026LI` es el llamamiento extraordinario de julio de 2026). Las respuestas salen de las plantillas definitivas del INAP (`examenes/_banco/plantillas_oficiales.json`); las 15 anuladas no se usan. Están en la colección `examenes_q`, generada con `examenes/_banco/clasificacion/banco_web.py`.

- **Practicar:** se filtra por año, LI/PI, 1ª parte o supuestos, bloque y tema. Los supuestos traen el texto del enunciado, pero no las figuras. Se corrige con A − E/3; tiene «Repasar mis fallos y blancos», dudosas, «＋ Anki» y resultados en `examenes_res`.
  - **Reparto «Como en el examen»** (web v105, 22-12-2026, pedido por el usuario; es la opción por defecto). Se aplica con todos los bloques, todos los temas y la 1ª parte:
    - **por bloques**, las N preguntas salen como la media de la 1ª parte de los exámenes de acceso libre de 80 preguntas (hoy, con 80: 21 · 14 · 24 · 21);
    - **dentro de cada bloque**, por temas, según lo que ha caído de cada uno en todas las 1ª partes (`pesosExamen` y `repartoExamen`);
    - lo que un tema o un bloque no puede dar pasa a los demás.
    - «Al azar» baraja sin más. Antes era la única forma, y con derivadas salía mucho B3 y poco B4.
  - **Carga** (web v105c): `examenes_q`, `derivadas` y `examenes_res` se leen con `window.leerCol`:
    - en trozos de unos 400 KB como mucho (`TROZOS`: las derivadas por tema y los exámenes por año);
    - como mucho 3 lecturas a la vez;
    - con reintentos si la base de datos responde «unavailable».
    - Si una colección crece, se añade un corte. Origen: el 22-12, con 2,7 MB de derivadas, la pestaña dejó de cargar.
- **Derivadas:** por lotes y por tema, Claude (Sonnet 5.5) escribe preguntas nuevas a partir de cada pregunta real: primero una con el mismo dato preguntado de otra forma y otra con un dato vecino o una mezcla de ambos. Sale de la nota, con su cita verificada por código; si la nota no lo trae, se usa conocimiento general y aparece el aviso «falta en tu nota». Se pueden reanudar y se guardan en `derivadas`.
  - **Hasta 5 por pregunta (web v104, 22-12-2026, pedido por el usuario para practicar con derivadas y guardar las oficiales):**
    - **Cuántas:** se eligen 2, 3 o 5 por pregunta (5 por defecto; `localStorage` `opos_der_n`).
    - **Rondas:** cada tema hace sus rondas seguidas, con 2 en la primera y hasta 3 más en las siguientes. Como mucho 3 intentos por pregunta.
    - **Qué preguntan las nuevas:** el prompt recibe las ya hechas («Ya hechas») y pide datos distintos de la nota. Como mucho 2 por pregunta repiten su dato.
    - **Repetidas:** el código descarta las que se parecen a la oficial o a otra derivada de la misma oficial (`parecidoD`: Jaccard > 0,6, o misma respuesta con enunciado > 0,45).
    - **Casi repetidas ya guardadas:** `repesDer` las oculta sin borrarlas, y no cuentan para el objetivo. Hay unas 170, de una doble pasada del 22-12 desde dos pestañas.
    - **Botones y orden:** hay un botón por bloque, y dentro de cada bloque se sigue el orden del 📅 Calendario (`ORD_CAL`, copia de `T23`).
    - **Candado:** `opos_meta/der_gen`, con un latido cada 30 s. No se genera desde dos pestañas a la vez, y lo guardado se vuelve a leer al empezar.
    - **Lotes rotos:** un lote que sale mal dos veces se salta y se reintenta la próxima vez.
    - **Reservados (2024–2026):** sus derivadas no se generan salvo con «Generar también de los reservados». En Practicar no salen ni esos exámenes ni sus derivadas hasta pulsar «🔒 2024–2026 reservados» (`E.f.res`).
- **🕵️ ¿Real o IA?:** test a ciegas con 20 preguntas reales y 20 hechas por la IA, con el formato igualado. Mide si las preguntas generadas se distinguen de las oficiales. Se puede hacer con las preguntas antiguas de la web, con las nuevas (`estilo:2`) o con las derivadas, y se guarda en `ciegas`.

**Estilo INAP en todas las preguntas generadas.** Los prompts del test por tema, del repaso de fallos, del simulacro web, de los mini-tests y de las variantes incluyen `GUIA_INAP` (moldes reales y lista de lo prohibido) y ejemplos reales del tema, sacados de la colección `estilo_inap`. Los distractores pueden ser términos reales que no estén en la nota; la respuesta correcta sale siempre de la nota. Cada lote pasa además por el filtro anti-adivinanza:

1. Comprobaciones por código.
2. Un «opositor listillo» intenta acertar solo por la forma.
3. Lo que adivina se reescribe.

Las preguntas nuevas del test por tema llevan `estilo:2`.

**Listillo automático por código (web v100, 21-12-2026).** Viene del análisis de patrones de las 1.258 preguntas reales (`Especificaciones/Patrones de respuesta INAP - análisis.md`; scripts e informes en `examenes/_banco/patrones/`). El paso 1 del filtro son ahora las pistas de forma de `patrones/scripts/listillo.py`, portadas a JS como `pistasForma`. Con ellas, el listillo acierta el 29,8 % de las reales.

- **Pistas duras**, que se reescriben siempre (y si no se arreglan, la pregunta se descarta):
  - el eco del enunciado solo en la correcta;
  - «todas/ninguna de las anteriores» o «A y C»;
  - nombrar la nota;
  - opciones iguales;
  - la respuesta de una pregunta dentro del enunciado de otra.
- **Pistas blandas:**
  - cuáles son: la correcta central, en un par gemelo, la única con paréntesis o coletilla, la cifra en medio, la que tiene más comas o la más larga;
  - funcionan con un **cupo con saldo** (`RATE_F`, guardado en el navegador en `opos_forma_cupo`): se deja la misma proporción que en el INAP y solo se reescribe el exceso, para no crear la pista contraria.
- **Dónde se aplica:** el filtro, con el mismo motivo concreto en el prompt de reescritura, lo usan todos los generadores tipo test: tema, fallos, simulacro y sus supuestos, derivadas, supuesto del calendario, mini-tests, «Crear 5 preguntas», variantes e Imprescindibles.
- **El código pone:**
  - la letra (`letrasEq`, sin el sesgo de `i%4`);
  - el orden de las cifras (`colocaOps`);
  - el punto final como el INAP (`puntoFinal`).
- **Prompts:** `GUIA_INAP` y `reglaLey` llevan las reglas del análisis: distractores verdaderos en otro sitio, piezas cruzadas en 2×2 y nunca en estrella, la mitad de los enunciados en «:» y entre un 12 y un 18 % de negativas.
- **Reparar lo guardado:** el botón «🧹 Revisar la forma de lo guardado», en Derivadas, revisa el test por tema, las derivadas y Daypo (`daypo_banco/forma`).
- **Fuera de la web:** `opos-simulacro`, `opos-examen` y `opos-memoriza` usan `.claude/scripts/simulacro.py forma` y `colocar`.
- **Volver a medir:** con los mismos scripts (ver el README del banco).

**Bloque I: desde la letra de la ley.** El test a ciegas del 24-11-2026 mostró que en el Bloque I las preguntas de la IA se notaban mucho: el INAP pregunta el texto de la norma y la IA preguntaba casos sacados de la nota. Por eso, en los temas B1 que tienen leyes asignadas:

- la respuesta correcta sale del **texto consolidado vigente del BOE**;
- la nota sirve para priorizar;
- los enunciados siguen la fórmula «Según el artículo X de la Ley…»;
- los distractores suenan a ley: el artículo vecino, una norma hermana o piezas cambiadas cruzadas en 2×2, nunca tres variaciones de la correcta (web v100);
- la explicación empieza con el artículo y la cita, comprobada por código, y avisa con «no está en tu nota» si la nota no lo trae.

Esto afecta al test por tema, al repaso de fallos, al simulacro web, a las derivadas y a `opos-simulacro`. Desde la web v89 también a las **explicaciones** de los temas B1: el panel ✨ y los cuatro pasos de 📖 Primera lectura («No lo entiendo», tu versión, preguntas y cierre) reciben los artículos del BOE más parecidos a lo consultado (`leyCtx`). La ley manda sobre la nota y sobre la memoria de Claude, que ya no puede afirmar de memoria reformas o derogaciones que contradigan el texto. Origen: el 14-12-2026, Claude dijo que el recurso previo «se suprimió en 2015», cuando en realidad la LO 12/2015 lo recuperó para los Estatutos.

- **Leyes:** 28 normas en `examenes/_banco/leyes/` (`descargar_leyes.py`, con un `.json` y un `.txt` por norma, y `temas.json` con el tema → normas y artículos). En la web están en la colección `leyes`: 36 documentos más `_indice`.
- **Actualizar:** si cambia una ley, vuelve a ejecutar el script y vuelve a subir los documentos.
- **Fuera de este sistema:** B1-T4.3 (Agenda 2030) y B1-T6.2 (Agenda Digital) no son leyes y siguen saliendo de la nota. eIDAS (Reglamento 910/2014) no está: el BOE no tiene su texto consolidado.

Esto es una excepción a la regla de oro, pedida por el usuario: en el Bloque I la ley es fuente primaria, igual que el PDF del tema. La guía está en `examenes/_banco/README.md`, en el apartado «Moldes y anti-adivinanza».

**Regla obligatoria para toda pregunta tipo test (web v98, 18-12-2026), en la web, en los PDF y en los agentes:**

1. **Nunca se cortan las opciones ni la respuesta.** Si hace falta un tope de seguridad, que sea de 600 caracteres o más, nunca uno de 60, 160 o 300. Y si una opción no cabe, la pregunta se descarta, nunca se acorta.
2. **La posición de la correcta la decide el código, nunca Claude.** Se reparte de forma equilibrada con `colocarCheck` o `equilibrar` (desde la v100 con `letrasEq` y `colocaOps`), o se baraja con `shuffle` al crear la pregunta o al mostrarla. Claude tiende a poner la correcta la primera. En los agentes, con `simulacro.py pdf` o `colocar`.
3. **Pasa el listillo automático** (`antiAdivina`, `formaMala` o `simulacro.py forma`), desde la v100.

Lo que hay que comprobar en cualquier generador nuevo es exactamente esto. Origen: en ★★ A fondo, las opciones de `CREATE TABLE` salían cortadas en 160 caracteres y la correcta era casi siempre la A.

### Anki (plataforma web)

Pestaña de la web para estudiar tarjetas con repetición espaciada **FSRS-4.5** (pesos por defecto, retención objetivo 90 %, 20 nuevas y 200 repasos al día, intervalo máximo de 30 días —«Fácil» hasta el máximo, «Bien» hasta el 60 % y «Difícil» hasta el 30 %—, todo ajustable). Tarjetas de pregunta→respuesta y cloze, en mazos por tema (`B1-T3`…) más el mazo `Daypo`. El botón «＋ Anki» abre un editor (con aviso de duplicados) en las preguntas de test, de simulacro, de Daypo, en los fallos del cuaderno y en «Lo que me cuesta»; en las lecciones, con el texto seleccionado o con «✨ Tarjetas con IA» (hasta 10). Las tarjetas con 8 fallos se avisan como sanguijuelas y se ofrece reescribirlas con IA. Estadísticas: pendientes, retención real, previsión a 14 días, racha y difíciles. Importa texto de Anki o copia JSON y exporta `.txt` (Basic y Cloze) y JSON. Datos en las colecciones `anki_cards` y `anki_cfg`; las tarjetas pendientes salen en el plan de hoy de la pestaña /opos. Limitación: desde el texto de Anki no se importa el calendario.

### Cuaderno de errores (plataforma web)

Pestaña de la web para estudiar lo fallado en los simulacros: tipo de
error (la IA propone, el usuario confirma), concepto detrás con el
fragmento literal de la nota, solución a demanda, sesión de fallos
(test, recuerdo libre, variante nueva o Feynman) con repaso a 1, 3, 7 y
15 días, informe de fallos, predicción de nota antes de entregar y texto
para Anki. Los fallos no salen nunca del cuaderno. Se vuelcan a
`Boveda - Bloque 2/_fallos.md`, a notas `Fallos <simulacro> (Bloque N)`
en cada `notas/`, a un aviso al final de cada nota de tema y a
`examenes/anki/fallos.txt` con `.claude/scripts/opos_fallos.mjs`
(ver «Cuaderno de errores» en `.claude/commands/opos.md`).

### 🤔 Dudosas (plataforma web)

Para no perder las preguntas acertadas por suerte. En el simulacro web, el test por tema (también «Crear test» y repaso de fallos), el test Daypo y el test tipo examen de ★ Imprescindibles, debajo de las opciones están «Dudo entre 2», «Dudo entre 3» y «Ni idea». Con «entre 2» se marcan además las dos opciones dudadas. La web recuerda la regla: entre 2 → contesta; entre 3 o ni idea → en blanco. Las dudosas se marcan en el navegador de preguntas (en el simulacro se guardan con las respuestas). Al corregir aparece el panel «Tus dudas»: cuántas de cada grado se acertaron, fallaron o quedaron en blanco, la **nota segura** (la que sale dejando en blanco todas las dudosas; en el simulacro, en la escala 0–50) y cuánto sumó o restó la regla. Las dudosas se guardan solas en la colección `dudosas`, una por pregunta, y si se repite la duda se cuenta cuántas veces. La pestaña «🤔 Dudosas» tiene filtros por estado, origen, grado y resultado, y estadísticas de si la regla te funciona (% de aciertos al dudar; contestar compensa por encima del 25 %). También tiene un repaso a 1, 3, 7, 15 y 30 días, con «Sigo dudando»: acertar con duda no cuenta, y tres aciertos seguros seguidos la dan por resuelta. Cada pregunta tiene «⚑ Me cuesta» y «＋ Anki». En Imprescindibles, acertar con duda cuenta como «con dudas» y la ficha vuelve al día siguiente. Pendiente: volcado a la bóveda.

### ★ Imprescindibles (plataforma web)

Lista aparte (pestaña «★ Imprescindibles» y pestaña dentro de cada tema) para lo que cae seguro y cuesta memorizar. Se marca seleccionando texto y pulsando la estrella «★ Imprescindible» junto a la burbuja de Claude. Claude (Sonnet 5.5) prepara una **ficha** a partir de la nota —dato literal, 1-3 preguntas de recuerdo, truco mnemotécnico y con qué se confunde— y cada cita se **verifica por código** contra el texto de la nota (chip «✓ literal en tu nota» o aviso); la ficha no se guarda hasta que el usuario la revisa y la acepta. «✨ Sugerir imprescindibles» propone candidatos de un tema apoyándose en los exámenes reales (`examenes_banco`, subidos literalmente desde `examenes/_banco`). Estudio: repaso, test tipo examen (preguntas nuevas creadas por Claude en estilo INAP, fieles a la nota; los exámenes viejos solo marcan estilo y temas) y recuerdo libre corregido por Claude; «🎬 Mini vídeo» por tema. Calendario intenso (1, 2, 4, 7, 12, 20, 35, 60 días) que se adapta a aciertos y fallos, «grabado» tras 3 aciertos seguidos en ≥2 modos y en días distintos, y mantenimiento a 30/60/90/120 días; fecha de examen opcional que comprime el calendario. Datos en `imprescindibles` e `imp_cfg`. Pendiente: volcado a la bóveda y exportar a Anki.

### Menú y 🔥 Temas clave (plataforma web)

Desde la web v64 (03-12-2026) el menú va en **6 grupos**. Al pulsar un grupo se abre una segunda fila con sus pestañas, y el grupo recuerda la última que se usó. Cada grupo muestra la suma de lo que toca hoy (Anki, Al límite, Imprescindibles, Dudosas y Cuaderno de errores).

| Grupo | Pestañas |
|---|---|
| 📅 Calendario | Calendario, Calendario del supuesto, Repasos de /opos |
| 🔟 A fuego | — |
| 🔥 Temas clave | — |
| 🎯 B4 sí o sí | — |
| 🔷 C# y .NET | — |
| 📚 Estudiar | Temas y tests, Vídeos, Técnica de examen |
| ✍️ Practicar | Simulacro, Exámenes reales, Test Daypo |
| 🔁 Repasar | Anki, ⚖️ Casi iguales, Al límite, Imprescindibles, Mis artículos, Lo que me cuesta, Dudosas, Cuaderno de errores |
| 📊 Seguimiento | Cómo voy, Prioridades |

Los grupos están en `MENU_G`. Si se añade una pestaña, hay que meterla en un grupo.

**🔥 Temas clave** (`#clave`) es la referencia directa de lo que hay que estudiar sobre todo:

- arriba, los 🔥🔥🔥🔥 (lo nuevo de 2026);
- debajo, los 🔥🔥🔥 (los que más caen).

Cada tema muestra:

- **Estado:** último test, apartados leídos en Primera lectura, apartados con volcado en Al límite con su media, e Imprescindibles.
- **Lo que te falta:** apartados sin leer, apartados sin volcado, pruebas en frío de hoy, repaso del test y fallos por repasar.
- **Accesos directos:** Primera lectura, Al límite, Tests, Curso y fallos.

La pestaña no guarda datos propios. Copia de la versión anterior: `respaldo-plataforma/web/tests-opos-tai_2026-12-03_antes-de-menu-agrupado.html`.

### 🎯 B4 sí o sí (plataforma web)

Desde la web v102 (21-12-2026), `#b4`, con entrada propia en el menú. Es el temario mínimo del Bloque IV, que el usuario casi no va a estudiar (B2 y B3 al 100 %, B1 al 75 %): solo los conceptos que el INAP pregunta siempre, no los temas enteros.

- **Análisis:** se cruzaron las 237 preguntas del B4 de la 1ª parte de los 11 exámenes reales (2018–2026, LI y PI; 210 distintas) con 48 conceptos (`examenes/_banco/b4/conceptos.py` y `analisis.py` → `informe.md`).
- **Las fichas:** son 37, en 3 niveles:
  - **nivel 1** (19 fichas, cae en 4 o más de las 6 convocatorias): cubre 156 de las 237 preguntas, el 66 %;
  - **hasta el nivel 2** (11 fichas más, 3 convocatorias o nuevo en 2026): 214, el 90 %;
  - **nivel 3** (7 fichas, 1 o 2 convocatorias): el resto.
- **Cada ficha trae:**
  - **extractos literales de la nota** (apartado a apartado, con filtros por tabla, fila, callout o línea);
  - qué ha preguntado el INAP, comprobado contra la pregunta real;
  - lo que se estudia ya en otro bloque;
  - lo que preguntó el INAP y la nota no trae, como complemento con la respuesta de la plantilla oficial;
  - sus preguntas reales.
- **Hueco detectado:** las topologías de red (estrella, anillo y bus) cayeron en 2022, 2024 y 2025, y ninguna nota del B4 las explica. Van como extra.
- **En la web:**
  - filtros por nivel, estado y búsqueda;
  - «📄 Abrir en la nota» salta al apartado;
  - «Marcar como estudiada» y «★ La domino»;
  - test con las preguntas reales de la ficha o de todas las filtradas, con las opciones barajadas al mostrarlas, A − E/3 y «Repetir las que no acertaste»;
  - ⚑ Me cuesta y ＋ Anki.
- **Reservados:** 2024, 2025 y 2026 están ocultos por defecto, porque están guardados en el 🗓️ Calendario de tests. Se ven con «Ver también lo de 2024–2026».
- **Archivos:**
  - `examenes/_banco/b4/fichas.txt`, las fichas a mano;
  - `construir.py` comprueba que cada extracto existe y genera `respaldo-plataforma/web/datos/b4.json` y la nota `Boveda - Bloque 4/notas/B4 - Lo que cae sí o sí.md`;
  - el código de la pestaña está aparte, en `respaldo-plataforma/web/js/b4.js`.
- **Cómo se actualiza:** `datos/b4.json` y `js/b4.js` se suben con `publish_files` sin tocar la página. Si cambia una nota del B4 o sale otro examen, hay que volver a ejecutar `construir.py` (y `analisis.py` si hay preguntas nuevas) y volver a subir `datos/b4.json`.
- **Datos:** `plan_dia/b4`, con estos campos:
  - `e`: el estado de cada ficha;
  - `r`: el último resultado de cada pregunta real;
  - `h`: los tests hechos;
  - `res`: si se ven las reservadas.

### 🔷 C# y .NET (plataforma web)

Desde la web v103 (22-12-2026), `#cs`, con entrada propia en el menú. Al usuario le cuesta mucho más C# que Java. Esta pestaña le enseña C# partiendo de lo que ya sabe en Java, y para practicar con código de verdad tiene además el proyecto local `practicas-csharp/`.

- **Fichas:** 19.
  - 15 son de «C# desde Java», una por tema: clases, override, tipos, propiedades, colecciones, LINQ, nulos, excepciones, async, delegados, ADO.NET, EF Core, ASP.NET Core, NUnit e ILogger.
  - 4 son de «La plataforma .NET», lo que se pregunta en la 1ª parte.
  - Cada ficha tiene su tabla Java → C#, y cada fila lleva una cita de la nota B3-T5.3 comprobada por código.
  - Para que esas citas existieran, la nota ganó el apartado «10. C# para quien sabe Java», en callouts `[!complemento]` de conocimiento general.
- **Las preguntas reales:** las 33 de .NET de 2018 a 2026 están repartidas entre las fichas. Las de 2024–2026 están ocultas por defecto, porque están reservadas.
- **Ronda diaria** (8, 12 o 20; tarea `cs` de 10 min de lunes a viernes en el 💻 Calendario del supuesto), con 84 ejercicios de cuatro tipos:
  - **pásalo a C#:** código Java que se escribe en C#; se corrige pieza a pieza con regex, y hay comprobaciones que no pueden aparecer, como `super` o `getX()`;
  - **elige la buena;**
  - **¿qué pasa?:** cada respuesta está comprobada ejecutándola con `dotnet`;
  - **completa:** las mayúsculas cuentan, y hay «Mi respuesta valía».
  - Ninguno es una pregunta real: el constructor los compara con las reales y con los de ⚖️ Casi iguales.
  - Espaciado a los 2, 5, 10, 21 y 30 días; un ejercicio está grabado cuando se acierta en 4 días distintos.
- **Supuesto de C#:** 8 preguntas nuevas con `promptSimSup`, centradas en una ficha o mezcladas. Pasan el filtro anti-adivinanza y una segunda resolución sin ver la clave. Se contestan en el motor de Exámenes reales (`cal: 'cs-…'`), no cuentan en 📊 Cómo voy, y se guardan en `plan_dia/csq_…` (sus preguntas se suman a `S.exr.extra` junto a las del calendario del supuesto).
- **En tu PC:** `practicas-csharp/` es un proyecto NUnit de .NET 8 con 15 katas:
  - en cada una, la versión Java va en comentarios y el esqueleto en C# en `Ejercicios/`, con las soluciones en `Soluciones/`;
  - `dotnet test` da 70 pruebas en rojo hasta hacerlas, y `dotnet test -p:Soluciones=true` las 74 en verde;
  - E11 y E12 usan SQLite en memoria y E13 ASP.NET Core;
  - la web lista las katas y el usuario marca las que tiene en verde.
- **Archivos:**
  - `examenes/_banco/csharp/banco.txt`, el banco a mano;
  - `construir.py`, que comprueba las citas, los encabezados, las regex (la solución las pasa y el Java no), ejecuta los «¿qué pasa?» con dotnet (caché en `verificados.json`) y genera `respaldo-plataforma/web/datos/csharp.json`;
  - el código de la pestaña, en `respaldo-plataforma/web/js/cs.js`.
- **Cómo se actualiza:** `datos/csharp.json` y `js/cs.js` se suben con `publish_files` sin tocar la página. El `id` de cada ejercicio sale de su enunciado: si se cambia, se pierde su progreso.
- **Datos:** `plan_dia/cs`, con estos campos:
  - `e`: el estado de cada ejercicio;
  - `n`: los ejercicios por ronda;
  - `h`: las rondas hechas;
  - `r`: las preguntas reales;
  - `res`: si se ven las reservadas;
  - `kat`: las katas en verde.

### 📄 Nota (plataforma web)

Desde la web v67, la primera pestaña de cada tema es **📄 Nota**: la nota `.md` completa, pintada como en Obsidian (callouts con su color, tablas, listas y enlaces). Sale de la copia de la colección `notas`, así que hay que volver a sincronizar si se edita la nota.

- **Navegación:** «Ir a un apartado…» salta a cada `##`. «⛶ Ancho completo» oculta la lista de temas. También hay «↑ Arriba».
- **Selección de texto:** funciona igual que en el resto de la web (✨, ★ y ★★).
- **Acceso:** también desde cada ficha de 🔥 Temas clave.

**Segunda ampliación de B2-T6 (web v97, 17-12-2026):** la nota B2-T6 tiene al final cuatro `##` nuevos («Ampliación 2» de IA, de BI y de OLAP, y «Trampas y supuesto resuelto»), redactados a partir de los huecos frente a oposicionesgratis.com (nunca se copia su texto), con los datos delicados contrastados con el Reglamento de IA y la guía oficial. Están en `SEC` del Calendario. Los callouts plegados de Obsidian (`[!tipo]-`) también salen plegados en la web.

### ★★ A fondo (plataforma web)

Pestaña dentro de 🔁 Repasar (web v66), para los «imprescindibles de los imprescindibles»: lo que se olvida fácil y hay que practicar aplicándolo, como los símbolos de la notación Chen o la matriz de confusión con sus métricas.

**Cómo se añade algo:**

- seleccionando texto y pulsando «★★ A fondo», junto a la estrella;
- con «★★ Practicar a fondo» en una ficha de ★ Imprescindibles.

**Generar supuesto.** Claude (Sonnet 5.5) crea un caso nuevo cada vez, a partir de los apartados de la nota relacionados con lo marcado. Hay tres formas:

1. **Figura:** un diagrama que la web dibuja en SVG con las formas numeradas (rectángulo, doble rectángulo, rombo, óvalo doble, discontinuo o subrayado, triángulo, almacén…). Se elige qué es cada número en un desplegable, y los nombres se pueden ocultar.
2. **Cálculo:** un caso con números, con tabla y campos. La web **recalcula cada valor con su fórmula**, así que las cuentas están comprobadas. Se aceptan decimales o porcentaje.
3. **Clasificar:** cada elemento se coloca en su categoría.

4. **Caso con preguntas** (desde la web v68): tablas de datos pequeñas y preguntas de 4 opciones que se resuelven aplicando el concepto, por ejemplo álgebra relacional o SQL. Desde la v70, los árboles, grafos (dirigidos o con pesos) y listas enlazadas del caso los dibuja la web en SVG en vez de describirlos en una tabla; lo que hay que deducir (por ejemplo, el árbol a reconstruir) no se dibuja.

**Corrección:** la hace el código al momento, con el porqué de cada respuesta. La cita de la nota se verifica.

**Generación (v68):**

1. **Tema:** se toma del tema abierto o del código `B3-T1.2` que aparezca en el texto. Si no hay ninguno, se deduce, y siempre se puede cambiar en la ficha.
2. **Enfoque:** Claude identifica el concepto a practicar (título, «qué practicar» y palabras clave) ignorando los restos de la pantalla. Con eso se eligen los apartados `##` y `###` de la nota.
3. **Creación:** cada elemento preguntado lleva una cita literal, comprobada por código. Si más del 40 % de las citas no son literales, se rehace.
4. **Revisión:** una segunda pasada contrasta el supuesto con la nota y lo corrige o lo rechaza.

**«⚠️ Tiene un fallo»** anula el supuesto, también si ya estaba corregido, y deshace su efecto en la racha. El fallo se guarda en `fallos` y se pasa a los siguientes supuestos.

**👨‍🏫 Preparador (web v71):** cada respuesta tiene «🤔 Dudo». Al corregir, «Repasar con el preparador» recorre lo fallado, lo dejado en blanco y lo acertado con duda, punto a punto:

1. **Explicación en 4 tarjetas (web v73):**
   - **📖 Lo que dice tu nota:** el trozo de la nota con la cita resaltada y su apartado; el código lo localiza en la nota.
   - **💡 La explicación:** la idea en una frase, de 3 a 5 puntos y una analogía.
   - **🔎 En tu supuesto:** las tablas del caso con las filas que importan resaltadas, o el diagrama con el elemento resaltado, y la regla aplicada paso a paso con los datos.
   - **🎯 Dónde fallaste:** el diagnóstico, por qué tu opción parecía buena y una regla para el examen.

   Los dibujos los genera Claude como especificación y la web los pinta: arrays paso a paso, comparativas, flujos, tablas resaltadas, barras, árboles y grafos. No hay imágenes de IA generativa.
2. **«Explícamelo tú»:** lo explicas con tus palabras y Claude lo comprueba.
3. **Comprobación:** una pregunta nueva sobre el mismo error, resuelta dos veces por separado (si no coinciden, se rehace). Si fallas, te lo explica de otra forma y te pone otra, hasta 3.
4. **Al terminar:** ⚑ Me cuesta y ＋ Anki por cada error.

Cada error queda en el campo `errores` del documento de `afondo`. Los siguientes supuestos traen una trampa para hasta 3 errores activos (campo `err` del elemento). Un error se supera acertándolo sin dudar 3 días distintos seguidos; fallar lo pone a 0. Las sesiones están en `afondo_prep`. Se vuelcan a `_fallos.md` con `opos_fallos.mjs <fallos> <afondo>`.

**Calendario:** todos los días hasta 3 supuestos perfectos seguidos, en días distintos. Después, a los 3, 7, 15 y 30 días. Si falla uno, vuelve a diario.

**Variedad y dificultad (web v72):** el nivel sigue a la racha: racha 0 → nivel 1 (fácil), 1 → nivel 2 (medio), 2 o más → nivel 3 (difícil), y fallar vuelve al nivel 1. El código elige un escenario (`ESCENARIOS`, sin repetir los últimos 12) y 2 enfoques (`ENFOQUES`, distintos de los de los 3 últimos), y Claude recibe el resumen de los supuestos anteriores. Si el nuevo se parece demasiado a uno de los 8 últimos (más de 0,5 de palabras en común), se rehace. El historial guarda `nivel`, `esc`, `enf` y `res`.

**Opciones (web v98, 18-12-2026):** en el caso con preguntas, las opciones se barajan al generarlo y admiten hasta 600 caracteres. Antes se cortaban en 160, y la correcta solía salir la primera, porque se dejaba el orden en que Claude las escribía. Si Claude responde que la nota no trae lo necesario, se repite una vez con mucha más nota (hasta 45.000 caracteres en vez de unos 9.000) antes de rendirse, porque la elección de apartados por palabras clave puede dejar fuera el bueno.

Los datos están en la colección `afondo` (y `afondo_prep` para el preparador).

### Pestaña /opos · Hoy (plataforma web)

Centrada en los temas 🔥🔥🔥 y 🔥🔥🔥🔥 (importancia ≥ 3 en `FUEGO`: los que más caen y, con 4, lo nuevo del programa de 2026: B2-T6, B1-T7, B1-T8, B2-T2, B3-T9 y B4-T3.2.1). El plan de hoy, los próximos repasos, el contador de la pestaña y las dudas pendientes solo cuentan esos temas. Los 🔥🔥🔥 que aún no tienen fila en `_repasos.md` salen como «sin empezar · Fase 0». Los repasos y dudas de los demás temas no se borran: quedan plegados en «Otros temas» y «Dudas de otros temas» por si se quiere uno concreto.

### 📊 Cómo voy (plataforma web)

Pestaña con la **nota prevista si el examen fuera hoy** (1ª parte, 80 preguntas): por cada tema, las preguntas que suele tener (las de 🎯 Prioridades, ajustadas a 80) × tu % de aciertos y fallos. Ese % sale de tus tests por tema y simulacros (`intentos`), de tus preguntas de exámenes reales y derivadas de ese tema (`examenes_res`) y de tu última nota de Al límite por apartado. Pesa más lo reciente (vida media de 21 días) y se mezcla con tu nivel de 🎯 Prioridades como estimación previa. Muestra directa A − E/3, nota sobre 50, margen razonable y qué parte del examen está medida con datos tuyos; tabla por bloque; los temas que más suben la nota por hora; gráfica de evolución (un punto al día en `voy_hist`); y hábitos de memoria (Anki, Imprescindibles, Al límite, Dudosas, Lo que me cuesta, Daypo), que no entran en la nota. Daypo no cuenta porque sus preguntas no tienen tema.

### 🗺️ Roadmap (pestaña Calendario)

Arriba del Calendario: las 3 fases del protocolo del usuario (`C:\Users\PC\OneDrive\Johaniel\AgenteIA\Protocolo - Técnicas de estudio.md`: construir, consolidar y aplicar, afinar y simular), comprimidas a las semanas que quedan hasta la fecha del examen, con el reparto de horas de cada fase, las técnicas con enlace a su pestaña, lo que no se hace, una semana tipo y un hito con objetivo de directa prevista (35 / 45 / 50) comparado con 📊 Cómo voy. Matiz pedido sobre el protocolo: el test tipo examen entra ya en la fase 1, corto y a los 3–7 días de cada tema, para calibrar; sigue sin haber simulacros completos sin base.

### 📜 Mis artículos (plataforma web)

Recoge las preguntas del Bloque I falladas o en blanco: tests por tema (última respuesta en `intentos`), simulacros (Cuaderno de errores, `fallos`) y exámenes reales y derivadas (`examenes_res`, sin las acertadas después). Las agrupa por **artículo** de la colección `leyes` (texto consolidado del BOE). El artículo sale de la cita «📜 … art. N» de la explicación, del campo `art` de las derivadas, de «artículo N de la Ley…» en el enunciado o, si no hay nada, del artículo más parecido de las leyes del tema (marcado «por parecido»). Cada artículo se estudia en 3 pasos, en una pantalla superpuesta:

1. Una lectura con lo preguntado resaltado.
2. Huecos generados por código (cifras, mayorías, plazos, «podrá/deberá») que se rellenan de memoria.
3. Las preguntas falladas otra vez.

Después, «Lo tengo / Con dudas / No lo sé» programa el repaso a 1, 3, 7, 15 y 30 días (colección `art_rep`). Tiene «⚑ Me cuesta» y «＋ Anki» (tarjeta cloze con esos huecos). Las preguntas de temas sin ley en la web (Agenda 2030, Agenda Digital, eIDAS) salen aparte, «sin artículo localizado». Con el botón «🧠 Pasar a Al límite» (desde la web v99 ya no pasa solo) entra en **Al límite** (documento `limite_ap/art__<LEY>_<N>` con el texto del BOE) con la primera prueba en frío a los 3 días: se escribe entero de memoria y Claude lo corrige contra el texto del artículo.

### 💡 Técnica de examen (plataforma web)

Pestaña de consulta con la regla de las dudas (cuándo compensa contestar con A − E/3) y 12 consejos: cómo responder durante el examen (en varias vueltas, usar unas preguntas como pista de otras, cuándo cambiar una respuesta, negaciones, reservas, pasar a la hoja por bloques), pistas para desempatar, estrategia de nota (plazas y supuesto) y técnicas de estudio (recuerdo activo, espaciado e intercalado, análisis de errores, simulacros en condiciones reales). Es estática: no guarda datos.

### 🆕 Cambios legislativos 2026 (plataforma web)

Pestaña de 📚 Estudiar (`#cambios`, web v88): cada artículo de las leyes del Bloque I que una reforma de 2026 ha tocado, **entero y con el texto vigente** (BOE consolidado), sin comparativas con la redacción anterior (decisión del usuario: quiere conocer el artículo completo, no qué ha cambiado). Entran:

- Ley 53/1984, por el RDL 40/2026;
- TREBEP, arts. 48 y 49, por el RDL 42/2026 (pendiente de convalidar);
- Ley 39/2006, por la Ley 4/2026 y el RDL 36/2026;
- RDLeg 1/2013, por la Ley 4/2026;
- Reglamento de IA, por el Ómnibus 2026/1744. No hay texto consolidado, así que va el texto de 2024 más lo que el Ómnibus sustituye o añade, literal.

Cada artículo tiene «✨ Explícame el artículo» (Sonnet 5.5): idea, apartado a apartado, datos preguntables con su cita comprobada por código, trampas y un ejemplo. Hay también «Explicar todos los de esta ley». Las explicaciones se guardan en la colección `cambios_exp` (id `<LEY>__<artículo>`). Además: buscador, «Ir a un artículo» y un test de 27 preguntas tipo INAP (A − E/3).

Archivos: en `examenes/_banco/cambios_2026/`, `extraer.py` (API del BOE → `cambios.json`), `construir.py`, que genera `Boveda - Bloque 1/notas/Cambios legislativos 2026.md` y `respaldo-plataforma/web/datos/cambios.md`, y `test.json` (copiado a `datos/cambios_test.json`). `claves.md` es el resumen de cambios de la v87 y ya no se usa. Si sale otra reforma, hay que volver a ejecutar los dos scripts y publicar `datos/cambios.md`, sin tocar la página.

### 📖 Primera lectura (plataforma web)

Pestaña dentro de cada tema, para **empezar un tema nuevo**: se lee la nota apartado a apartado (`##`, con los mismos ids que Al límite) con Claude (Sonnet 5.5) como compañero. Cada apartado tiene 4 pasos, y en cada momento solo se ve el paso actual:

1. **Antes de leer:** hasta 3 preguntas reales del INAP (`examenes_q`) asignadas por código al apartado que más se les parece, contestadas a ciegas. Las soluciones se ven después de leer. Si no hay ninguna, se salta.
2. **Leer:** la nota limpia. Al seleccionar un trozo, «🤔 No lo entiendo» da una explicación de 4 a 8 líneas con cada frase etiquetada como *nota*, *interpretación* o *conocimiento general*. Desde ahí se puede pedir «más sencillo» o seguir en el panel ✨. Después se escribe **tu versión** con tus palabras y Claude la revisa en una frase. El código avisa de las frases copiadas casi literalmente de la nota (7 palabras seguidas o más).
3. **Preguntas:** de 3 a 5 para fijar los conceptos, una a una (desde el 20-12-2026, a petición del usuario: el examen es tipo test, así que se pregunta qué es cada cosa, el dato exacto, listas cerradas, clasificaciones y la pieza que distingue dos conceptos; nada de «por qué», «qué pasaría si» ni reflexión). Se corrige exigiendo el dato, no la redacción. Lo mismo en «Explícaselo al profesor» del Curso: las preguntas llevan `est:2` en `explicaTe` y las de antes, de reflexión, se vuelven a preparar al abrir ese paso. Su cita se verifica por código contra la nota. Si la respuesta falla, Claude no da la solución: indica qué parte de la nota mirar y deja reintentar; «Ver la respuesta» queda como última opción.
4. **Cierre:** 3 frases de memoria. Claude marca como mucho 3 cosas (error, lo que falta o lo que no está en la nota), con la cita verificada, y el usuario decide si pasan a ⚑ Me cuesta, ＋ Anki o ★ Imprescindible.

Al terminar, el apartado **no** entra solo en Al límite (web v99, decisión del usuario): hay un botón «🧠 Pasar a Al límite» en el cierre y en la lista de apartados, con la primera prueba en frío a 1, 2 o 3 días según lo que haya costado. Los apartados de menos de 300 caracteres no entran.

**Casilla «Leído» (web v99):** en la lista de apartados se puede marcar uno como leído sin pasar por los 4 pasos (`lectura_ses` con `fin:true, manual:true`); cuenta como leído en el 📅 Calendario. Solo se puede desmarcar si se marcó a mano. En el **Curso**, la casilla «Hecha» (y el botón «✓ Marcar como hecha sin el mini-test» dentro de la lección) da la lección por superada (`progreso_curso` con `manual:true`): desbloquea la siguiente y no genera repasos de lección.

Datos:

- `lectura_ses`: un documento por apartado, con el progreso, que se puede reanudar.
- `lectura_ver`: las versiones y los resúmenes. Se muestran como «📖 Así lo entendiste» en el Curso del tema y en la corrección de Al límite.

No escribe nada en la bóveda. Pendiente: usar también el PDF del temario; hoy, si algo no está en la nota, Claude dice «no está en tu nota».

### Al límite (plataforma web)

Pestaña de recuerdo exigente basada en las *dificultades deseables* (Bjork; Roediger y Karpicke 2006): si recordar cuesta, se almacena mejor. Sesión de 15 a 20 minutos sobre **un apartado (`##`)** de la nota: estructura de memoria → escritura libre → huecos que detecta el propio usuario → segundo intento → corrección de Claude (Sonnet 5.5) contra la nota. La nota (% de puntos de la nota recordados, sin ponderar) solo cuenta puntos cuya cita se verifica por código como literal en la nota. La dificultad (niveles 0 a 3, por apartado) sube con dos notas seguidas por encima del 85 % y baja con menos del 30 %; las pruebas en frío siguen 1, 3, 7, 15, 30, 60 y 90 días. Los fallos se enseñan y el usuario decide qué va a «⚑ Me cuesta» y a Anki. Aviso al releer un tema sin volcado reciente (solo en temas 🔥🔥🔥) y meta diaria de un apartado. El selector de tema muestra solo los 🔥🔥🔥; «Otro tema…» abre la lista completa, y las pruebas en frío ya programadas de otros temas siguen saliendo. Datos en `limite_ap`, `limite_ses`. **Desde la web v99 solo entra lo que añade el usuario** (botones «🧠 Pasar a Al límite» o una sesión hecha desde la propia pestaña); el 19-12-2026 se borraron los 69 apartados y las 5 sesiones que había (copia en `respaldo-plataforma/al-limite-borrado_2026-12-19/`), y la tarea de Al límite del 📅 Calendario solo sale si hay apartados añadidos con prueba pendiente. Especificación completa y decisiones en `Especificaciones/Al límite - especificación.md`. Pendiente: plan de hoy de /opos, volcado a la bóveda y tipo test en fase avanzada.

### 📍 Cáceres: notas de corte y destinos (plataforma web)

Desde la web v93, cada plaza de 2025 y 2024 lleva la directa de cada parte y la nota sobre 10 ((1ª parte + supuesto × 4) / 16) de quien la cogió, sacadas de las listas de aprobados del BOE (PDF en `DESTINOS/`, constante `NT`); también hay una tabla de la nota necesaria según las plazas que salgan. No se publican nombres.

Grupo propio del menú (`#dest`, web v74). El objetivo del usuario es destino por este orden: **Cáceres ciudad → resto de municipios de la provincia → provincia de Badajoz → colindantes (Salamanca, Toledo, Ávila)**, hasta 1 h 30 (2 h como mucho), por turno libre general. Todo el apartado va por esas zonas (web v75). Pestañas: «¿Me llega a Cáceres?» (calculadora), «Destinos», «Notas de corte», «Si no llega» y «Otras oposiciones». Los datos son fijos, dentro de la página (BOE e INAP, 10-12-2026): hay que actualizarlos a mano cuando salgan los nombramientos del examen de 2026. Detalle en `Especificaciones/Cáceres - notas de corte y destinos.md`.

El corte real de 2026 (24 de 80) sustituye al 40 en 📊 Cómo voy y 🎯 Prioridades.

### 📅 Calendario único (plataforma web)

Pantalla de inicio (`#dia`, web v78): un calendario de mes o de semana que integra «Mi plan», el Calendario de tests y la pestaña Calendario (las dos últimas siguen accesibles desde «Ajustes y cómo funciona»). Al pulsar un día salen sus tareas, con tiempo, botón «Abrir» y casilla.

- **Horas:** 3 h al día hasta el 31 de diciembre y 5 h desde enero (ajustable). Aparte, un bloque «Si puedes» que no se acumula. Domingos suaves (repaso y test); festivos, solo Anki.
- **Fórmula de cada tema:** vídeo → leer apartado a apartado → tarjetas Anki → Al límite → test del tema (10 preguntas al día siguiente y 15 a la semana) → examen real (2 días después o más) → Daypo → derivadas. Además, 10 derivadas mezcladas lunes, miércoles y sábado, solo de temas con su test de reales ya hecho; y 20 minutos de errores de lunes a sábado (Cuaderno, Dudosas, Mis artículos y Lo que me cuesta, por turnos). Cada día: Anki, la ronda de 🔟 A fuego, estudio y lo que toque (lunes A fondo, viernes Daypo, domingo fallos o simulacro con lo ya estudiado).
- **Temas:** los 23 de `T23` y, si sobra tiempo, los de `RES`; después, segunda vuelta de dos en dos. Los apartados y sus minutos están fijos en `SEC` (generados desde las notas): si cambian los `##` de una nota, hay que regenerarlos.
- **Qué se marca solo** (web v80): casi todo, al terminarlo (vídeos, Primera lectura, tests, Anki, tarjetas, Al límite, A fondo…). Si algo no se marca, se pulsa el círculo. Lo no estudiado pasa al día siguiente.
- **Datos:** `plan_dia/estado` (`m` = marcas, `h` = horas).

### 💻 Calendario del supuesto (plataforma web)

Desde la web v95 (16-12-2026), `#sdia`: segundo calendario, complementario a 📅 Calendario y pedido expresamente por el usuario, solo para el Supuesto I de 2026 (bloques II + III). Son 45 min al día en diciembre y 60 desde enero (ajustable), **aparte** de las horas del principal; domingos y festivos, nada.

- **Sesiones:** 41 (`SES`; la de sistemas operativos, B2-T4.1, se añadió en la v96), repartidas según la estimación de `Especificaciones/Supuestos prácticos - análisis.md`. Cada una: leer la nota (solo si el tema no está en el otro calendario: HTML, CSS, XML, PHP y Python, UML, normalización, sistemas operativos, Linux y Windows) → escribir el código de memoria, corregido por Claude contra la nota → supuesto corto de 8 preguntas nuevas.
- **Espera:** una sesión no sale hasta que su tema está estudiado en el otro calendario (`finT`), salvo en los últimos 28 días. Lo no hecho pasa al día siguiente.
- **Repasos:** cada ejercicio vuelve a los 5, 14 y 30 días, o a los 2 si la nota es menor de 7. Sábados, supuesto mezclado 70/30 (10 preguntas; 20 desde febrero).
- **Supuestos generados:** usan `promptSimSup`; una segunda pasada los resuelve sin ver la clave y se descartan las preguntas que no coinciden. Se contestan con el motor de Exámenes reales (`cal: 'sx-…'` en `examenes_res`), no cuentan en 📊 Cómo voy. Los supuestos oficiales siguen en el calendario principal y los de 2024–2026, reservados.
- **Datos:** `plan_dia/supuesto` (`m` marcas, `ej` notas de los ejercicios, `min` minutos) y `plan_dia/supq_…` (supuestos generados).
- **C# (web v103):** de lunes a viernes, 10 min de la ronda de 🔷 C# y .NET (tarea `cs`, que se marca sola al terminar la ronda), dentro de los minutos del día.

### ⚖️ Casi iguales (plataforma web)

Desde la web v99 (19-12-2026), `#casi`, en 🔁 Repasar: pares confundibles de HTML, CSS, Java, Java EE (con Spring Boot, Spring Data y Spring Security), .NET y Java ↔ C#, que es como pregunta el INAP (la sintaxis buena junto a tres que se le parecen). **Ninguna pregunta es una real** (decisión del usuario, para no memorizar las del examen): preguntan lo mismo con otro caso, código y opciones, y `construir.py` rechaza las que se parecen demasiado a una de `estilo/*.json` (palabras del enunciado o 2-3 opciones iguales). Hay 69 fichas, cada una con su **tabla de diferencias** (cita literal de la nota comprobada por código, o el aviso «conocimiento general · no está en tu nota»), ejercicios y tarjetas cloze.

- **Ronda diaria** (8, 12 o 20; tarea `casi` de 10 min de lunes a sábado en el 📅 Calendario): mezcla los grupos sin dos seguidos iguales. Tipos: elegir (opciones barajadas por código), predecir qué pasa (HTML/CSS «▶ Verlo en vivo» en un iframe sin scripts; Java/C#, copiar al IDE), hueco escrito y escribir código de memoria (comprobado con regex; en HTML/CSS se ve tu resultado junto a la solución). Espaciado 2, 5, 10, 21 y 30 días; grabado = 4 días distintos. Primero entra lo que ha caído en examen.
- **Las tablas** (buscador, «＋ Anki» por ficha o todas: cloze en el mazo del tema) y **Lo que cae** (preguntas reales por tema y patrones del INAP).
- **Banco:** `examenes/_banco/pares/banco.txt` → `construir.py` (comprueba citas, opciones ≤ 600 y que la solución pase sus regex) → `respaldo-plataforma/web/datos/pares.json`, que se publica como `datos/pares.json` sin tocar la página. El `id` del ejercicio sale del enunciado: si se cambia, se pierde su progreso.
- **Datos:** `plan_dia/casi` (`e` estado por ejercicio, `n`, `h`, `off` grupos apagados).

### 🔟 A fuego (plataforma web)

Desde la web v96 (16-12-2026), `#diez`, con entrada propia en el menú: ronda diaria de 15 minutos con los 10 temas que más nota dan (63 % estimado del total): B3-T5, B3-T7, B2-T4, B3-T3, B2-T5, B3-T9, B3-T8, B2-T3, B3-T6 y B2-T6.

- **Ronda:** 20 preguntas (12 o 30, en Ajustes), sin opciones, mezcladas y con más sitio para lo que más pesa. Corrige el código (sin mayúsculas, tildes ni una errata en palabras largas) y hay «Mi respuesta valía». Lo fallado se repite al final y vuelve al día siguiente.
- **Espaciado:** 2, 5, 10, 21 y 30 días. «Grabado» = 4 aciertos en días distintos, o 3 si se sabía a la primera. Los repasos van antes que lo nuevo y en los últimos 21 días no entra nada nuevo.
- **Qué entra:** solo los temas empezados (calendarios, Primera lectura o tests), o los que se activan a mano en el mapa.
- **Domingos:** test de 20: derivadas si hay al menos 20 de esos temas; si no, un supuesto nuevo con el generador de 💻 Calendario del supuesto.
- **Banco:** 373 preguntas en `plataforma tests daypo/importar/afuego/banco.txt` (`pregunta ¦ respuesta;;variantes ¦ cita literal`). `construir.py` comprueba que cada cita está en su nota, calcula `pr` (en cuántos exámenes reales aparece la respuesta, para dar antes lo que más sale) y genera `respaldo-plataforma/web/datos/afuego.json`, que se publica como `datos/afuego.json`, sin tocar la página. El `id` sale del texto de la pregunta: si se cambia, se pierde su progreso.
- **En el 📅 Calendario:** tarea `diez`. Ocupa el hueco de un repaso de Al límite y del de Imprescindibles, que pasan a «Si puedes» (con 4 h o más al día queda un Al límite obligatorio).
- **Datos:** `plan_dia/fuego` (`e` estado por pregunta, `on` temas activados a mano, `n`, `h` historial).

### 🗓️ Calendario de tests (plataforma web)

Pestaña de ✍️ Practicar (`#ctest`, web v76): qué test hacer cada día, con un botón que lo abre ya preparado. El plan empieza el 14-12-2026 y se calcula con la fecha de examen del Calendario (`cal_cfg`). Martes y jueves, reales por temas (solo 2018, 2019 y 2022); sábados, derivadas de los temas de la semana anterior; domingos, supuesto, simulacro o examen completo. **Reservados:** 2024, 2025 y 2026 (LI y PI) no salen hasta su día, tampoco en derivadas. Un test hecho desde aquí lleva `cal` (id de la sesión) y `partes` en `examenes_res`; las marcas a mano están en `ctest/estado`.

### Estilo y sincronización (web v74)

Estilo cálido (crema, verde hierba y oro; Nunito y Baloo 2), en un último `<style>` de la página, con modo oscuro. Para subir muchas notas o exámenes a la base de datos sin reescribirlos, se publican en `datos/sync.json` (`[{col,id,data}]`) con `publish_files`; la página los escribe al abrirse si `opos_meta/sync.marca` no coincide con la constante `MARCA` del script. Para otra tanda, hay que cambiar las dos cosas.

## Pendiente / próximos pasos

- Extender `opos-importar` a un directorio completo de PDFs (una nota
  por PDF en lote), en vez de un PDF a la vez.

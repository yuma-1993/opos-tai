---
tags:
  - convocatoria
  - plan
fecha: 2026-12-02
---

# Convocatoria TAI 2026: adaptar la bóveda y la plataforma

> [!abstract] Punto de partida para una sesión nueva
> La convocatoria conjunta de la AGE se publicó el **26-11-2026** (BOE-A-2026-24839): **1.103 plazas** de acceso libre, 183 de ellas para personas con discapacidad. Cambia el formato del supuesto práctico y amplía el programa. La bóveda, el agente `opos-simulacro` y la web siguen la convocatoria de 2025. Este documento recoge lo encontrado el 02-12-2026 y el plan.

Fuente: `examenes/_banco/bases_2026_anexoV_TAI-LI.txt` (Anexo V de 2026, extraído del BOE). El de 2025 es `bases_2025_anexoV_TAI-LI.txt`.

## Fuentes revisadas (02-12-2026)
- **BOE-A-2026-24839** (Resolución de 24-11-2026, BOE del 26-11): normas comunes y Anexo V.
- **Página del INAP** de la convocatoria TAI-LI 2026. Solo enlaza:
  - la convocatoria del BOE;
  - `TAI_L_Normas_Especificas_2026.pdf`: es **idéntico** al Anexo V del BOE (comparado frase a frase);
  - el portal de inscripción y la guía de inscripción.
  No hay criterios de la CPS, fecha de examen ni correcciones de errores. Cuando publiquen criterios de corrección, hay que volver a mirarla.
- **Calendario:**
  - **inscripción del 27-11-2026 al 29-12-2026**;
  - la fecha del examen no está fijada; todos los ejercicios únicos de la convocatoria se celebran el mismo día y a la misma hora (norma 8.6);
  - la fase de oposición tiene que hacerse en el plazo de **un año** desde la publicación (norma 7.1), es decir, antes del 26-11-2027 salvo causa justificada.

## Qué cambia

### Ley aplicable
Norma común 11.1: «siendo la legislación aplicable la que esté vigente a la fecha de celebración de cada ejercicio». Cuenta **el día del examen**, no la fecha de la convocatoria. Ejemplo: los permisos del RDL 42/2026, si se convalidan; ver `Auditoría Bloque 1 - letra de la ley.md`.

### Formato del ejercicio

| | 2025 | 2026 |
|---|---|---|
| 1ª parte | 80 + 5 de reserva | igual |
| 2ª parte | un supuesto a elegir entre dos: **bloque III** o **bloque IV** | un supuesto a elegir entre dos: **bloques II y III** o **bloques II y IV** |
| Preguntas del supuesto | 20 + 5 de reserva | igual |
| Tiempo | 120 min | 120 min |

Consecuencia: **el Bloque II (Tecnología básica) entra ahora en el supuesto**, elijas el que elijas. El usuario elige el de desarrollo (memoria `supuesto-elegido-I`), que pasa a ser II + III.

### Programa: temas nuevos o ampliados

| Tema | Novedad 2026 | Qué hay en la bóveda (búsqueda del 02-12) |
|---|---|---|
| B1-T7 | **Reglamento europeo de inteligencia artificial** y su adaptación española | Nada. Hay que crearlo: Reglamento (UE) 2024/1689 y la norma española que lo adapte, si ya está en el BOE. |
| B1-T8 | **Guías CCN-STIC 800** | Mención en T8 y la nota suelta `notas/CCN-STIC.md`. Falta la serie 800. |
| B2-T2 | **Elementos de videoconferencia** | Solo menciones sueltas en B4 (T4, T7.1, T7.2). |
| **B2-T6 (nuevo)** | Fundamentos de **IA**, tecnologías y áreas de aplicación, uso responsable y riesgos; **inteligencia de negocio y cuadros de mando; OLTP y OLAP** | No existe la nota. Hay algo de OLAP y BI en B2-T1 y B3-T1.x. **Nada de OLTP.** |
| B3-T9 | Metodologías **clásicas y ágiles**; **integración continua** | B3-T9 ya trata metodologías y CI/CD. Falta comprobar si cubre lo de «clásicos frente a ágiles» y las herramientas de CI. |
| B4-T3 | **Cloud computing**: IaaS, PaaS, SaaS; nubes privadas, públicas e híbridas | Algo en B3-T9 y B4-T3.2.1 (virtualización). No hay apartado propio. |
| Otros | El resto del programa es igual, con cambios de redacción | **Verificado el 03-12-2026:** IV.6 a IV.10 son **iguales** en 2025 y 2026, según el texto del BOE-A-2025-26262, anexo V (IV.7, IV.8 e IV.10 coinciden literalmente; IV.6 e IV.9, en todos los fragmentos cotejados). El diff los daba como «nuevos» porque la copia local `bases_2025_anexoV_TAI-LI.txt` está cortada en IV.5, en un salto de página del BOE. |

## Plan

### Parte A: temario (empezar por aquí)
1. **B1-T7 · Reglamento de IA.** Es ley, así que la letra va desde el texto oficial, igual que en la auditoría del Bloque 1: añadirlo a `examenes/_banco/leyes/` si es posible (DOUE o BOE) y a la colección `leyes` y a `temas.json`.
2. **B2-T6 · nota nueva:** IA, BI, cuadros de mando, OLTP/OLAP. Crearla con `opos-importar` o `opos-sintesis` si hay un PDF fuente; si no, con contenido marcado `[!complemento]` como conocimiento general.
3. **B4-T3 · cloud**, **B2-T2 · videoconferencia** y **B1-T8 · CCN-STIC 800**: apartados nuevos en notas que ya existen, sin cambiar los títulos `##` existentes.
4. Revisar B3-T9.
5. Después: `opos-conceptos` para las notas sueltas; sincronizar `notas/` en la web; actualizar la tabla programa → bóveda en `examenes/_banco/README.md` y `FUEGO` (importancia) en la web si hay temas nuevos.

#### Estado de la parte A (02-12-2026)

| Paso | Hecho | Dónde |
|---|---|---|
| 1. Reglamento de IA | Sí | Leyes nuevas en `examenes/_banco/leyes/`: `RIA` (Reglamento 2024/1689, DOUE-L-2024-81079, 113 artículos y 13 anexos), `OMNIBUSIA` (**Reglamento 2026/1744, «Ómnibus digital sobre IA», en vigor desde el 27-07-2026**, que modifica el RIA; solo hay PDF en boe.es), `AESIA` (RD 729/2023) y `SANDBOXIA` (RD 817/2023). El texto del RIA es el original: los artículos tocados por el Ómnibus llevan `aviso`. Subidas a la colección `leyes` (`_indice` v3) y a `temas.json` (B1-T7). Apartado nuevo en B1-T7 desde la letra de la ley. La **ley orgánica española de IA no está en el BOE** (proyecto publicado en el BOCG el 12-06-2026; puede haber caducado con la disolución de las Cortes, sin verificar): revisar antes del examen |
| 2. B2-T6 | Sí | Nota nueva `B2 - T6 INTELIGENCIA ARTIFICIAL Y BI.md`. No hay fuente (ni PDF ni Temario complementario): todo es conocimiento general, marcado `[!complemento]`. Enlaza con B2-T1, donde ya estaban BI, cubos y operaciones OLAP y ETL |
| 3. Cloud, videoconferencia, CCN-STIC 800 | Sí | B4-T3.2.1 §6 (cloud), B2-T2 parte VI (videoconferencia), B1-T8 «Guías CCN-STIC de la serie 800». En la serie 800 solo van las guías contrastadas (800–811, 817, 823, 825, 836); la web del CCN-CERT bloquea las descargas automáticas |
| 4. B3-T9 | Sí | Faltaban los modelos clásicos (cascada, V, espiral…), la comparación con los ágiles, los 12 principios del Manifiesto Ágil (dos preguntas INAP los retuercen) y CI frente a entrega y despliegue continuos: añadidos en 1.5 y al final del apartado 2 |
| 5. Después | En parte | Colección `notas` sincronizada (B1-T7, B1-T8, B2-T2, B2-T6 nueva, B3-T9, B4-T3.2.1, y `opos_meta/notas` con B2-T6). Tabla programa → bóveda de `examenes/_banco/README.md` rehecha entera para 2026. `opos-conceptos` hecho: 38 notas sueltas nuevas (11 en B1, 18 en B2, 5 en B3 y 4 en B4), `CCN-STIC.md` ampliada y enlaces en B1-T7, B1-T8, B2-T1, B2-T2, B2-T6, B3-T9 y B4-T3.2.1, que se han vuelto a sincronizar en `notas`. **Pendiente: `FUEGO`**: está fijo en el código de la página, y la lista de temas de la web probablemente también, así que B2-T6 no saldrá como tema hasta que se vuelva a publicar; se decide en la parte B junto con el peso de los temas sin histórico |

Otros cambios del programa de 2026 que no estaban en la tabla de arriba: IV.2 añade «**virtualización de puestos de usuario**» (ya hay algo en B4-T3.2.1 §2.4, VDI) y II.5 pasa a «SGBD relacionales, orientados a objetos y NoSQL» (B2-T5 ya tiene BDOO desde el 30-11).

### Parte B: auditoría de la plataforma
Comprobar cada pieza que supone el formato o el programa de 2025:

| Pieza | Qué supone hoy | Qué revisar |
|---|---|---|
| `opos-simulacro` (agente) | Solo hay supuesto con notas de B3 (Supuesto I) o B4 (Supuesto II) | Supuestos II+III y II+IV, con preguntas del Bloque II ancladas al escenario |
| `.claude/scripts/simulacro.py` | Texto «correspondientes a los bloques III y IV» en las instrucciones del cuestionario | Texto nuevo y campo `bloque` del supuesto |
| `examenes/_banco/README.md` | Formato 2025, guía de estilo de supuestos I y II y tabla programa → bóveda | Formato 2026 y tabla con los temas nuevos |
| Web: simulacro | Por comprobar cómo arma la 2ª parte | Que incluya preguntas del B2 en el supuesto |
| Web: 🎯 Prioridades y 📊 Cómo voy | Pesos por tema de 2024–2025 | Temas nuevos sin histórico: decidir qué peso darles |
| Web: 🗺️ Roadmap y Calendario | Fecha de examen y temas | Temas nuevos en el plan |
| Web: Exámenes reales, derivadas, Daypo | Preguntas antiguas | Siguen valiendo como práctica. Avisar cuando la ley haya cambiado (permisos, DNIe) |
| `_repasos.md` y la pestaña /opos | Temas existentes | Añadir filas para los temas nuevos |

#### Estado de la parte B (02-12-2026)

Decisión del usuario: **lo nuevo del programa de 2026 lleva 🔥🔥🔥🔥** (nivel 4, por encima de los 🔥🔥🔥 de siempre). Las llamas van de 0 a 4.

| Pieza | Hecho |
|---|---|
| `opos-simulacro` | Supuestos II+III / II+IV; unas 5 de 20 preguntas (y 1 reserva) del Bloque II ancladas al escenario; campo `bloque` en el JSON |
| `simulacro.py` | Texto nuevo de las instrucciones del cuestionario (probado) |
| `examenes/_banco/README.md` | Formato 2026 y tabla programa → bóveda (no está en git) |
| Web (v63, copia previa en `respaldo-plataforma/web/…_antes-de-convocatoria-2026.html`) | Tema B2-T6 en el catálogo; `FUEGO` con nivel 4 para B2-T6 (~2,5 preguntas estimadas), B1-T7, B1-T8, B2-T2, B3-T9 y B4-T3.2.1, con el motivo en el título de las llamas; todo lo que miraba «🔥🔥🔥» (Hoy, Al límite, aviso de relectura) mira ahora «≥ 3»; Calendario ×1,8 para 🔥🔥🔥🔥; 🎯 Prioridades y 📊 Cómo voy con fila B2-T6 estimada; simulacro web con preguntas del Bloque II dentro del supuesto y aviso si no se eligen temas del B2 |
| Roadmap, Calendario, `_repasos.md` | No hace falta tocar: salen solos de `FUEGO` y `TEMAS` (los 🔥≥3 sin fila salen como «sin empezar») |
| Exámenes reales, derivadas, Daypo | Sin cambios: siguen valiendo como práctica |

Pendiente: comprobar en la web que B2-T6 aparece y que el simulacro con temas del B2 genera el supuesto mixto.

## Ya hecho (02-12-2026)
- El Anexo V de 2026 está guardado en `examenes/_banco/`.
- La memoria `convocatoria-2026` resume estos cambios.
- La auditoría del Bloque 1 contra la letra de la ley está terminada (`Auditoría Bloque 1 - letra de la ley.md`).

## Preguntas antiguas con normativa cambiada (revisado el 03-12-2026)

Se buscaron en los 10 exámenes (2018–2025) las preguntas que citan normas derogadas o cambiadas: Ley 59/2003, RD 3/2010, Ley 11/2007, Ley 30/1992, RD 1671/2009, RD 1553/2005, LOPD 15/1999, EBEP 7/2007, permisos del TREBEP, WCAG 2.0/2.1 e ISO 27001:2013. **Ninguna tiene hoy una respuesta que haya dejado de valer:**

- **2019 LI 14** (los certificados del DNIe duran 24 meses): sigue siendo correcta, porque el art. 11.3 del RD 255/2025 fija dos años.
- **2019 PI 1** (art. 11 del RD 1553/2005, derogado): el RD 255/2025 mantiene el mismo contenido del chip. Solo cambia el nombre: los certificados «reconocidos» pasan a llamarse «cualificados». Está en la nota B1-T6.1.
- **WCAG 2.1** (5 preguntas): WCAG 2.2 conserva los principios y las pautas de la 2.1, así que siguen valiendo.
- **Agenda Digital** (2 preguntas): el programa de 2026 sigue diciendo «La Agenda Digital para España».

Por eso **no se añade un aviso en la web**: no hay ninguna pregunta que lo necesite. Hay que repetir esta revisión si se convalida o se deroga el RDL 42/2026 (permisos), si cambia la LOPDGDD o el ENS, o si se publica WCAG 3.0 como norma.

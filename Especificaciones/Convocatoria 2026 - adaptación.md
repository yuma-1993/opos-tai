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
| Otros | El resto del programa es igual, con cambios de redacción | Falta verificar con detalle: el diff de los bloques IV.6 a IV.10 sale «nuevo» por cómo se cortó el texto de 2025. |

## Plan

### Parte A: temario (empezar por aquí)
1. **B1-T7 · Reglamento de IA.** Es ley, así que la letra va desde el texto oficial, igual que en la auditoría del Bloque 1: añadirlo a `examenes/_banco/leyes/` si es posible (DOUE o BOE) y a la colección `leyes` y a `temas.json`.
2. **B2-T6 · nota nueva:** IA, BI, cuadros de mando, OLTP/OLAP. Crearla con `opos-importar` o `opos-sintesis` si hay un PDF fuente; si no, con contenido marcado `[!complemento]` como conocimiento general.
3. **B4-T3 · cloud**, **B2-T2 · videoconferencia** y **B1-T8 · CCN-STIC 800**: apartados nuevos en notas que ya existen, sin cambiar los títulos `##` existentes.
4. Revisar B3-T9.
5. Después: `opos-conceptos` para las notas sueltas; sincronizar `notas/` en la web; actualizar la tabla programa → bóveda en `examenes/_banco/README.md` y `FUEGO` (importancia) en la web si hay temas nuevos.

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

## Ya hecho (02-12-2026)
- El Anexo V de 2026 está guardado en `examenes/_banco/`.
- La memoria `convocatoria-2026` resume estos cambios.
- La auditoría del Bloque 1 contra la letra de la ley está terminada (`Auditoría Bloque 1 - letra de la ley.md`).

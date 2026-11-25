---
tags:
  - especificacion
  - plataforma-web
  - dificultades-deseables
estado: borrador-para-revisar
---

# «Al límite» — especificación de la funcionalidad

> [!abstract]
> Pestaña nueva de la plataforma web para estudiar **a base de recuerdo exigente**: volcar de memoria un apartado del tema, escribirlo con detalle y rellenar huecos antes de ver la corrección. Se basa en el principio de las *dificultades deseables*: si recordar cuesta, se almacena mejor. La dificultad se ajusta sola según la nota que Claude da al volcado.

Nombre de trabajo: **«Al límite»** (alternativa: «Dificultad deseable»). Pendiente de confirmar.

---

## 1. Fundamento (qué dicen las fuentes)

Fuentes: los 4 PDF de `AgenteIA/literatura/` (Roediger y Karpicke 2006; McCabe 2011; Slamecka y Graf 1978; McCabe 2015) y las notas de `AgenteIA/notas/`.

| Principio | Qué dice la fuente | Cómo lo usa la funcionalidad |
|---|---|---|
| Dificultades deseables (Bjork) | Las técnicas que ralentizan el aprendizaje inicial mejoran la retención a largo plazo (Roediger 2006; McCabe 2011, 2015). | Es el principio rector: el esfuerzo es el mecanismo, no un obstáculo. |
| Fuerza de almacenamiento vs. de recuperación | La recuperación fácil no aumenta el almacenamiento; la esforzada sí (Bjork y Bjork, citado en Roediger 2006). | Se premia el recuerdo sin ayuda, no la sensación de fluidez. |
| Ilusión de competencia | Los estudiantes guían su estudio por la fluidez y eligen mal: releer y estudiar de golpe (McCabe 2011: solo el 23 % acierta). | Aviso al releer; prueba en frío; historial de notas. |
| Paradoja de Tulving | Recuperar rinde peor a corto plazo y mejor a largo plazo (Roediger 2006). | Se mide con retraso, no justo después de estudiar. |
| Esfuerzo de recuperación | Cuanto más cuesta producir una respuesta, más se recuerda después (Gardiner 1973; Auble y Franks 1978, citados en Roediger 2006). | Escritura libre y sin pistas como núcleo. |
| Recuerdo vs. reconocimiento | Las pruebas de recuerdo producen más efecto que las de reconocimiento y transfieren incluso a un test final de opción múltiple (Roediger 2006). | El tipo test solo entra en fase avanzada. |
| Espaciado | Espaciar vence a concentrar; alargar el primer intervalo exige más esfuerzo y mejora la retención si el material sigue siendo accesible o hay feedback (Roediger 2006). | Calendario creciente por apartado. |
| Feedback | Ayuda sobre todo con lo fallado; sin él, lo no recuperable no se aprende (Pashler 2003, citado en Roediger 2006). | Corrección de Claude tras el segundo intento. |
| Sugestión negativa del tipo test | Si el acierto en opción múltiple no es alto, los distractores pueden sembrar errores (Roediger 2006). | No usar tipo test en apartados no dominados. |
| Generación | Generar la respuesta vence a leerla (Slamecka y Graf 1978); crear material propio ayuda (McCabe 2015), según la dificultad del material. | El volcado y los huecos son producción propia. |
| Procesamiento apropiado para la transferencia | El rendimiento mejora cuando lo practicado se parece a lo que exige la prueba (Roediger 2006). | Fase final: condiciones de examen. |

> [!important]
> **Lo que NO está en los 4 PDF** y por tanto es decisión de diseño, no resultado científico: los umbrales numéricos de la sección 4, el orden exacto de los niveles, el interleaving como palanca (solo citado de pasada en McCabe 2011), el tiempo limitado como dificultad, y las cifras de sueño/Ebbinghaus de `Memoria y olvido.md`. Están marcados como *propuesta*.

---

## 2. Decisiones del usuario (resumen de las 15 preguntas)

| # | Tema | Decisión |
|---|---|---|
| 1 | Qué es | Modo de entrenamiento aparte, activado por el usuario; la dificultad es el mecanismo. |
| 2 | Corrección | Claude corrige el volcado contra la nota: bien, faltó, inventado. |
| 3 | Cuándo ver la corrección | Después de intentar rellenar los huecos que uno mismo detecta. |
| 4 | Ajuste de dificultad | Automático: sube si acierta mucho, baja si se hunde. |
| 5 | Señal del ajuste | La nota de Claude al volcado (% de la nota recordado). |
| 6 | Alcance | Un apartado (`##`) del tema por sesión. |
| 7 | Palancas de dificultad | Las que mejor respalden las fuentes (ver sección 4). |
| 8 | Si sale muy mal | Baja de nivel y da más pistas hasta recordar algo. |
| 9 | Fallos | Se enseñan primero; el usuario decide qué va a «⚑ Me cuesta» y qué a Anki. |
| 10 | Duración | Sesiones cortas y fijas, 15–20 min. |
| 11 | Ilusión de competencia | Aviso al releer + prueba en frío + historial de notas. Sin predicción previa. |
| 12 | Prueba en frío | Según el calendario 1, 3, 7 y 15 días. |
| 13 | Tipo test | Solo cuando el apartado esté dominado en recuerdo libre. |
| 14 | Constancia | Meta diaria de un apartado + evolución de nota por apartado. |
| 15 | Ubicación | Pestaña propia. |

---

## 3. Flujo de una sesión (15–20 min)

```
Elegir apartado ──► [1] Estructura ──► [2] Escritura libre ──► [3] Huecos propios
                                                                      │
                  [6] Decidir qué guardar ◄── [5] Corrección ◄── [4] 2.º intento
```

1. **Estructura (≈3–4 min).** Se muestra el apartado según el nivel (ver sección 4). El usuario escribe, sin ayuda, la estructura del apartado: puntos principales y su orden.
2. **Escritura libre (≈6–8 min).** Texto abierto con detalle de cada punto. Sin límite de longitud, sin pistas adicionales.
3. **Huecos propios (≈1–2 min).** El usuario lista lo que cree que le falta o no está seguro de haber puesto. No se muestra nada de la nota.
4. **Segundo intento (≈2–3 min).** Intenta rellenar esos huecos, todavía sin ver la nota (feedback demorado).
5. **Corrección de Claude.** Se muestra, con el fragmento literal de la nota como evidencia: 
   - ✅ Recordado correctamente.
   - ➖ Faltó.
   - ❌ Inventado o erróneo.
   - Nota (% de la nota recordado) → alimenta el ajuste de nivel.
6. **Qué guardar (≈2 min).** Lista de fallos y blancos. Por cada uno, dos botones: «⚑ Me cuesta» y «＋ Anki». Nada se guarda sin pulsar.

Las sesiones se cortan a 20 min. Si no se llega al paso 6, se ofrece guardar lo que haya.

---

## 4. Dificultad adaptativa

### 4.1 Niveles (propuesta)

| Nivel | Qué se ve del apartado | Qué se exige | Respaldo |
|---|---|---|---|
| 0 · Con pistas | Título y los subtítulos (`###`) | Rellenar cada subtítulo | Recuerdo con pistas (Roediger) |
| 1 · Solo título | Título del apartado | Estructura + contenido | Menos pistas = más esfuerzo |
| 2 · Libre | Solo el nombre del tema | Todo el apartado sin pistas | Recuerdo libre (Roediger 2006) |
| 3 · Detalle duro | Solo el nombre del tema | Además: cifras, artículos, plazos y listas cerradas | Profundidad de recuperación |
| 4 · Mezcla | Varios apartados de distintos temas en la sesión | Reconocer de cuál es cada pieza y volcarlas | Interleaving (respaldo débil en los PDF) |
| 5 · Examen | Como el nivel 3 o 4, con tiempo límite | Igual, con cronómetro | Transferencia (Roediger 2006) |

El espaciado (sección 5) crece en paralelo a los niveles; no es un nivel aparte.

### 4.2 Reglas de ajuste (propuesta, umbrales a calibrar)

Con la nota de Claude (% de la nota recordado):

| Resultado | Regla |
|---|---|
| **< 30 %** | Baja un nivel y la siguiente sesión ofrece más pistas. En la misma sesión se activa una repetición con pistas (nivel 0 o 1) hasta recordar algo. El 30 % lo propuso el usuario. |
| 30–60 % | Se mantiene el nivel. |
| 60–85 % | Se mantiene; sube con el siguiente buen resultado. |
| **> 85 % dos veces seguidas** | Sube un nivel. |

El nivel es **por apartado**, no global.

> [!note]
> Los límites 60 y 85 % y las "dos veces seguidas" son punto de partida, no de las fuentes. Conviene revisarlos con los datos reales del usuario tras unas semanas. Roediger solo establece que el esfuerzo ayuda mientras el material siga siendo recuperable y que sin feedback lo no recuperable no se aprende.

---

## 5. Calendario y prueba en frío

- Cada apartado trabajado entra en el calendario **1, 3, 7 y 15 días** (el mismo del sistema actual).
- En el día que toca, el apartado sale como **prueba en frío**: sin repaso previo, con el nivel que tenga en ese momento, y la misma corrección.
- Si la nota baja respecto a la anterior, se acorta el intervalo; si sube, se mantiene el calendario. *(propuesta)*
- Tras el día 15, mantenimiento a intervalos más largos *(propuesta; a definir con el usuario)*.

### Aviso al releer

Si el usuario abre una lección, una nota o un vídeo de un tema y el apartado correspondiente **no tiene un volcado en los últimos N días** (propuesta: 3), se muestra un aviso breve:

> «Releer da sensación de saber, no la comprueba. ¿Haces primero un volcado de este apartado?» → [Hacer volcado] [Seguir leyendo]

No bloquea; solo avisa. Se enlaza con la sesión de ese apartado.

---

## 6. Tipo test (fase avanzada)

- Solo se ofrece cuando un apartado cumple: **nivel ≥ 3 y las dos últimas notas > 85 %**.
- Se usan las preguntas ya existentes de la plataforma (tests, Daypo, simulacros, imprescindibles) filtradas por ese apartado, o preguntas nuevas de Claude fieles a la nota.
- Motivo (Roediger y Butler): con acierto bajo, los distractores pueden sembrar errores.

---

## 7. Constancia

- **Meta diaria:** un apartado al día. Se marca cumplida al terminar una sesión (cuenta aunque se corte por tiempo).
- **Evolución:** gráfica de la nota por apartado a lo largo del tiempo, con el nivel marcado. Sin rachas ni insignias.

---

## 8. Integración con lo que ya existe

| Pieza existente | Uso |
|---|---|
| Colección `notas` (copia de las notas del vault) | Fuente del texto del apartado contra la que Claude corrige. |
| `dificiles` / botón «⚑ Me cuesta» | Destino de los fallos que el usuario elija. |
| Anki (`anki_cards`, botón «＋ Anki») | Tarjetas de los fallos, con editor y aviso de duplicados. |
| Panel «✨ Claude» y `S.sample` | Corrección y generación con el modelo ya usado en la web. |
| Calendario /opos | Los apartados que tocan salen en el plan de hoy. |
| Verificación literal de citas (como en Imprescindibles) | Cada ✅/➖/❌ lleva la cita de la nota y se comprueba por código que es literal. |

### Datos nuevos (colecciones propuestas)

| Colección | Contenido |
|---|---|
| `limite_ses` | Una sesión: tema, apartado, nivel, texto de estructura, texto libre, huecos, segundo intento, resultado de la corrección, nota, fecha, duración. |
| `limite_ap` | Estado por apartado: nivel actual, historial de notas, próxima fecha de prueba en frío, fecha del último volcado. |
| `limite_cfg` | Meta diaria, umbrales, ajustes. |

---

## 9. Reglas para la corrección de Claude

- Se corrige **solo contra la nota** del apartado. Lo externo se marca como conocimiento general y no cuenta para la nota.
- Cada punto de la nota se clasifica en recordado / faltó; lo que el usuario escribe y no está en la nota se clasifica como inventado o erróneo.
- La nota (%) sale de puntos de la nota recordados sobre puntos totales, ponderando por importancia *(a definir; por defecto sin ponderar)*.
- Cada afirmación lleva cita literal de la nota, verificada por código.
- Claude **no reescribe** el texto del usuario; solo señala.

---

## 10. Fuera de alcance de la primera versión

- Interleaving (nivel 4) y tiempo limitado (nivel 5): se dejan para una segunda versión.
- Exportación automática a Anki sin confirmar.
- Volcado a la bóveda de las sesiones (`_limite.md`).

## 11. Preguntas abiertas → resueltas

1. Nombre: **«Al límite»**.
2. Umbrales 30 / 60 / 85 %: se mantienen como punto de partida; recalibrar con datos reales.
3. Tras el día 15: intervalos crecientes 30, 60 y 90 días mientras la nota siga alta; si baja, vuelve al calendario corto.
4. Nota **sin ponderar** (puntos recordados entre puntos de la nota).
5. Solo **escritura**; el dictado por voz queda para más adelante.

## 12. Versión 1 (implementada) y diferencias con esta especificación

- Niveles 0 a 3. El nivel 2 («solo el nombre del tema») no era viable con sesiones por apartado, así que quedó así: nivel 0 título y subtítulos; nivel 1 título y número de subapartados; nivel 2 solo título; nivel 3 solo título con exigencia de detalle duro. Interleaving y tiempo limitado, fuera.
- Se empieza en nivel 1. Sube con dos notas seguidas por encima del 85 %; baja con menos del 30 %, y se ofrece repetir ya con más pistas.
- Calendario por apartado: 1, 3, 7, 15, 30, 60 y 90 días. Si la nota cae más de 10 puntos respecto a la anterior (o es menor del 30 %), el intervalo se acorta.
- La nota solo cuenta los puntos cuya cita se verifica por código como literal en la nota; los demás se descartan y se avisa.
- El aviso al releer es por **tema** (3 días sin volcado) y solo sale en la pestaña de curso del tema.
- Pendiente: integrar los apartados que tocan en el plan de hoy de /opos, volcado a la bóveda, tipo test en fase avanzada, meta diaria configurable.

---

## 🔑 Resumen ultra-rápido

- Principio: **si cuesta, se almacena**. Releer da fluidez, no aprendizaje.
- Sesión de 15–20 min sobre **un apartado**: estructura → escritura libre → huecos propios → segundo intento → corrección de Claude → decidir qué guardar.
- Feedback **demorado**: primero se intenta rellenar, después se corrige.
- Dificultad **automática por apartado** según la nota de Claude; si baja del 30 %, vuelve a dar pistas.
- Niveles: más detalle y menos pistas primero; mezcla y tiempo al final (respaldo menor).
- Prueba **en frío** a 1, 3, 7 y 15 días; aviso al releer sin volcado previo.
- Tipo test solo cuando el apartado está dominado en recuerdo libre.
- Fallos: se muestran; el usuario manda a «⚑ Me cuesta» y/o Anki.
- Constancia: meta de un apartado al día y gráfica de nota por apartado. Sin rachas.

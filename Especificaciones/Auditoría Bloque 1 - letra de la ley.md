---
tags:
  - auditoria
  - bloque1
fecha: 2026-12-02
---

# Auditoría del Bloque 1: ¿las notas están basadas en la letra de la ley?

> [!abstract] Conclusión
> La intuición es **en parte correcta**. Donde las notas hablan de un artículo, casi siempre lo hacen bien y a menudo casi con la letra (Constitución, faltas del TREBEP, definición de dependencia). El problema es otro, y tiene tres partes:
> 1. **Faltan artículos que el INAP pregunta.** Con tus notas se pueden contestar unas **100 de las 156** preguntas reales del Bloque 1 (2018–2025), un **64 %**. En LPAC, el RD 203/2021 y los derechos digitales de la LOPDGDD el hueco es grande.
> 2. **Casi no se citan los números de artículo.** El **43 %** de las preguntas reales empiezan por «Según el artículo X de…». En 8 de los 13 temas la nota cita menos de 10 artículos. Así es difícil relacionar «artículo 78 TREBEP» con lo que sabes.
> 3. **Algunos textos copiados están anticuados.** Por ejemplo, las faltas muy graves del TREBEP (art. 95) no tienen las reformas de 2022–2023.

## Método

- **Preguntas:** las 156 preguntas oficiales del Bloque 1, sacadas de `examenes/_banco/web/estilo/B1-*.json` y clasificadas por tema en `clasificacion/labels.txt`.
- **Cobertura:** para cada pregunta, una búsqueda automática del trozo de la nota que más se parece a la respuesta correcta y después una **revisión a mano** de las dudosas. Una pregunta cuenta como «cubierta» si con la nota se puede elegir la opción correcta.
- **Exactitud:** se compararon con el texto consolidado del BOE (`examenes/_banco/leyes/*.txt`) varias cifras y listas de las notas. Coincidieron, salvo los casos que se señalan abajo.
- **Límite:** las cifras de cobertura son una estimación revisada a mano, no un recuento exacto. Las preguntas repetidas en LI y PI cuentan dos veces, como en el examen.

## Resultado por tema

Ordenado por preguntas reales (las que más caen arriba).

| Tema | Preguntas reales | Cubiertas | Citan artículo | Arts. citados en la nota | Diagnóstico |
|---|---|---|---|---|---|
| B1-T8 Acceso electrónico, ENS y ENI | 24 | **~9 (38 %)** | 7 | 3 | Fuerte en ENS y firma (técnico). **Casi nada de la Ley 39/2015**: arts. 11, 14, 30, 41–44 (notificaciones, edictos en el BOE, plazos en días hábiles). Sin la definición literal de incidente de seguridad ni la del ENI (art. 156 LRJSP). Lista de NTI incompleta. |
| B1-T5 Igualdad, discapacidad, dependencia, LGTBI | 19 | **~11 (58 %)** | 15 | 14 | Buenas definiciones (directa, indirecta, dependencia, grados). Faltan arts. **8, 9, 49, 51** y la **composición equilibrada 60/40** de la LO 3/2007, la **revisión del grado** (art. 30 Ley 39/2006) y las **infracciones de la Ley 4/2023**. En la tabla de infracciones de la discapacidad faltan los plazos y multas de las graves. |
| B1-T7 Protección de datos | 19 | **~9 (47 %)** | 6 | 6 | RGPD (principios, derechos) bien. La **LOPDGDD casi no está**: art. 3 (fallecidos), **art. 34** (lista de quién debe tener DPD), **art. 78** (prescripción de sanciones: ≤ 40.000 € → 1 año), **arts. 79–97** (derechos digitales: solo hay una lista de nombres) y art. 32 RGPD (resiliencia). |
| B1-T6.1 Sociedad de la información | 17 | **~14 (82 %)** | 5 | 2 | El mejor cubierto. Faltan el **Anexo III de eIDAS** (contenido del certificado de sello) y la **Ley 56/2007** (factura electrónica, art. 1). |
| B1-T2 Cortes, TC, Defensor | 15 | **~12 (80 %)** | 10 | 20 | Bien. Faltan **art. 71** (inviolabilidad, inmunidad, Sala de lo Penal del TS), **art. 77** (peticiones por escrito) y **art. 95** (tratados: revisión constitucional previa). |
| B1-T4.2 Transparencia | 12 | **~11 (92 %)** | 6 | 69 | El que más se basa en artículos. Falta el **IV Plan de Gobierno Abierto**, que no es ley. |
| B1-T9.2 Servicios comunes | 12 | **~7 (58 %)** | 0 | 16 | Catálogo amplio. Faltan **CIRCABC**, el **nodo eIDAS (SAML 2.0)**, los servicios concretos de la PID y la arquitectura SOA. No es un tema de ley. |
| B1-T1 Constitución | 11 | **~10 (91 %)** | 7 | 43 | Bien. Falta **art. 57** (orden de sucesión: «en la misma línea, el grado más próximo al más remoto»). La tabla de artículos usa títulos resumidos, no la letra. |
| B1-T3 Gobierno | 10 | **~7 (70 %)** | 8 | 44 | Faltan **art. 103.1** (eficacia, jerarquía, descentralización, desconcentración y coordinación), **art. 106** (los Tribunales controlan la potestad reglamentaria) y **art. 113** (moción de censura: una décima parte de los Diputados). |
| B1-T4.3 Agenda 2030 | 7 | 7 (100 %) | 0 | 3 | No es ley. Bien. |
| B1-T6.2 Agenda Digital | 4 | 2 (50 %) | 0 | 2 | No es ley. |
| B1-T4.1 TREBEP | 3 | **1 (33 %)** | 2 | 7 | Pocas preguntas en el examen, pero la nota cita solo 7 artículos de una ley que se pregunta por artículos. Falta **art. 78** (principios de provisión: igualdad, mérito, capacidad y publicidad) y **art. 18 Ley 53/1984** (Registros de Personal). **Art. 95 anticuado:** falta «o) el acoso laboral» y en la b) faltan identidad sexual, características sexuales, sexo y los acosos. |
| B1-T9.1 Instrumentos de acceso | 3 | **0 (0 %)** | 1 | 2 | **No hay nada del RD 203/2021** (Reglamento de actuación por medios electrónicos), que es el reglamento central de este tema y del T8: principios del art. 2 (personalización y proactividad), contenido mínimo de la sede (art. 11), etc. |
| **Total** | **156** | **~100 (64 %)** | **67 (43 %)** | | |

## Tus sospechas, una a una

- **«No está basado en la literalidad de la ley».** Depende del tema:
  - **Casi literal:** Constitución, Transparencia, faltas del TREBEP y la definición de dependencia.
  - **Material de academia técnico:** T8, T9.1 y T9.2 son ENS, firma, @firma o NEDAES, sin la ley de procedimiento debajo.
  - **Lista de nombres sin contenido:** LOPDGDD (derechos digitales) y LO 3/2007.
- **«No utiliza el reglamento».** Cierto para el **RD 203/2021**, que no aparece en ninguna nota salvo una mención en T6.1. El **RD 311/2022** (ENS) y el **RD 4/2010** (ENI) sí se usan.
- **«No baja al artículo en profundidad».** Cierto en la forma: casi no hay números de artículo en T4.1, T6.1, T7, T8 y T9.1. El INAP pide el artículo en 4 de cada 10 preguntas.
- **Lo que no es cierto:** que las notas estén mal. En las comprobaciones contra el BOE las cifras coincidieron (prescripciones y multas de la discapacidad, composición de la Comisión de Transparencia, faltas del TREBEP). El fallo es de **cobertura**, de **citas** y, en un caso, de **versión**.

## Plan de arreglo (decidido: letra dentro de cada apartado)

En cada apartado afectado:

- en el título o la primera línea se pone de qué artículo sale (`(art. 78 TREBEP)`);
- se añade un callout `> [!complemento] Letra de la ley · art. N <norma> (BOE consolidado)` con la frase literal de los datos que se preguntan: listas cerradas, plazos, mayorías y «podrá/deberá»;
- se añade una línea 🧩 al «🔑 Resumen ultra-rápido».

Así se respeta la regla de oro: lo añadido se marca como añadido y sale del BOE, que en el Bloque I ya es fuente primaria (ver CLAUDE.md, «Bloque I: desde la letra de la ley»).

Orden propuesto, según preguntas que se ganan por hora:

1. **B1-T8 + B1-T9.1**: Ley 39/2015 (arts. 11, 14, 30, 40–46), art. 156 LRJSP, RD 203/2021 (arts. 2, 11 y los de la sede y el registro), definiciones del ENS (art. 2 y anexo II), lista de NTI (DA 1ª RD 4/2010). Son unas 15 preguntas reales sin cubrir.
2. **B1-T7**: LOPDGDD arts. 3, 7, 34, 72–78 (infracciones y prescripción) y 79–97 (derechos digitales, con la letra de los más preguntados: 79, 96).
3. **B1-T5**: LO 3/2007 arts. 8, 9, 45–51 y DA 1ª (composición equilibrada); Ley 39/2006 arts. 26, 30; Ley 4/2023 arts. 45, 77–79.
4. **B1-T4.1**: actualizar el art. 95 y añadir los arts. 8–12, 55, 78 y la Ley 53/1984, art. 18.
5. **B1-T3, T2, T1**: los artículos sueltos de la CE (57, 71, 77, 95, 103, 106, 113).
6. **B1-T6.1, T9.2**: los pocos huecos que quedan.

## Progreso

| Fecha | Tema | Qué se hizo | Cobertura automática antes → después |
|---|---|---|---|
| 2026-12-02 | B1-T8 | Arts. 11, 14, 30, 31 y 40–44 Ley 39/2015; arts. 42–45 RD 203/2021; art. 156 Ley 40/2015; art. 13, anexo II (medidas por dimensión) y anexo IV (glosario) del RD 311/2022; art. 6 y DA 1ª (23 NTI) del RD 4/2010. Aviso: el correo y el móvil solo sirven para avisos, no para notificar (art. 41.1). | 33 % → 87 % |
| 2026-12-02 | B1-T9.1 | Arts. 2, 7, 10 y 11 RD 203/2021. Aviso: los apartados 1.1, 1.2, 1.4, 1.5 y la titularidad del PAG siguen el RD 1671/2009, ya derogado. Sigue faltando la Resolución de 14-12-2015 de Cl@ve, que no está en `leyes/`. | 0 % → 66 % |

| 2026-12-02 | B1-T7 | Arts. 1–3, 34, 72–74, 78, 79 y 96 LOPDGDD; títulos de los arts. 79–97; art. 32.1 RGPD (resiliencia). Aviso: la inscripción de ficheros y el responsable de seguridad por niveles son del régimen anterior. | 47 % → 94 % |
| 2026-12-02 | B1-T5 | LO 3/2007 arts. 6, 8, 9, 13, 45, 49, 51 y DA 1ª (60/40). Aviso: lo que la fuente pone bajo la Ley 15/2022 es de la LO 3/2007. Ley 39/2006 arts. 2.2, 2.3, 26 y 30. Aviso: la **Ley 4/2026, de 1 de octubre** cambió la definición de dependencia, ABVD → AVD y el Grado II. Ley 4/2023 arts. 79 y 81. **Corrección:** la carga de la prueba (art. 66) recae en la parte demandada, no en la interesada como decía la fuente. | 58 % → 63 % (automática; a mano ~16/19) |
| 2026-12-02 | B1-T4.1 | Arts. 8, 78 y 95.2 vigente (a, b, f, o) TREBEP; art. 18 Ley 53/1984. | 33 % → 100 % |
| 2026-12-02 | B1-T3 | Arts. 97, 98.1, 103, 106, 107 y 113 CE (y la diferencia con la cuestión de confianza, art. 112). Art. 107: el Consejo de Estado es consultivo del Gobierno, no depende del Congreso. | 70 % → 90 % |

| 2026-12-02 | B1-T2 | Arts. 71 (inviolabilidad, inmunidad, Sala de lo Penal del TS), 77 (peticiones por escrito) y 95 CE (tratados: previa revisión constitucional). | 53 % → 73 % (automática) |
| 2026-12-02 | B1-T1 | Art. 57 CE (orden de sucesión: línea → grado → sexo → edad). | 54 % → 63 % (automática; a mano ~11/11) |

| 2026-12-02 | B1-T4.1 (2ª vez) | Aviso del **RDL 42/2026, de 24 de noviembre**, que reforma los permisos (arts. 48 y 49): nacimiento de 20 semanas (34 en monoparentalidad, 6 + 11 + 3), fallecimiento de primer grado 10 días hábiles, permiso parental de 8 semanas. Pendiente de convalidación. | — |
| 2026-12-02 | B1-T6.1 | Arts. 4.2, 6 y 8 Ley 6/2020 (vigencia ≤ 5 años y pseudónimos); arts. 7, 8, 9 y 11 RD 255/2025 (certificados del DNIe de 2 años); art. 1 Ley 56/2007 (lenguas oficiales); Anexo III de eIDAS tal como lo cita el INAP. **La copia de la ley era la del RD 1553/2005, derogado el 2-4-2025**: se cambió por el RD 255/2025 en `leyes/` y en la web. | 82 % → 82 % (automática; a mano ~16/17) |
| 2026-12-02 | B1-T9.2 | Callouts de conocimiento general: nodo eIDAS (SAML 2.0), PID (SOA, servicios, «patrimonio» no está) y CIRCABC. | 25 % → 41 % (automática; a mano ~12/12) |

Todas estas notas se subieron a la web (`notas/`): B1-T8 y B1-T9.1 en la versión 2, B1-T7, B1-T5 y B1-T4.1 en la 2, B1-T3 en la 3, y B1-T1 y B1-T2 en la 3. Después se hicieron T6.1 y T9.2: **la auditoría del Bloque 1 está completa**. Los cursos de B1-T1, T2, T4.1 y T8 se rehicieron con lo añadido.

Al volver a descargar las leyes el 02-12-2026 (`descargar_leyes.py`) solo había cambiado el TREBEP (arts. 48 y 49, RDL 42/2026). Además, el RD del DNI ya era el derogado. Las dos cosas están subidas a la colección `leyes`. El curso de B1-T8 ya existía y **no** se actualiza solo: habría que rehacerlo.

Notas para seguir:
- Los anexos de los reales decretos no están en `leyes/*.json`. Se pueden sacar de la API del BOE: `https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/<BOE-A-…>/texto`, en los bloques `ai`, `ai-2`…
- Sin Node en este equipo, `opos_notas.mjs` se sustituyó por su equivalente en Python: quitar el frontmatter y guardar `{tema, titulo, texto, bytes, ts}`.

## Datos y scripts de la auditoría

- Scripts usados (temporales): `aud.py` (puntuación automática) y `win.py` (trozo de nota más parecido), en la carpeta de trabajo de la sesión. Si se quiere repetir la auditoría tras los arreglos, se pueden guardar en `examenes/_banco/clasificacion/`.

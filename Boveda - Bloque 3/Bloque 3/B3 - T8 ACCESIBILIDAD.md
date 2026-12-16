---
tags:
  - bloque3
  - tema8
  - accesibilidad
  - wcag
  - wai-aria
  - usabilidad
  - rd-1112-2018
  - seguridad-desarrollo
bloque: 3
tema: "8"
titulo: "Accesibilidad (WAI, WCAG 2.2, RD 1112/2018), usabilidad y seguridad en el desarrollo"
estado: por-repasar
importancia: 2
preguntas_examen: 2.31
---

# 🔥🔥 Tema 8 · Bloque 3 — Accesibilidad

> [!abstract] De qué va este tema
> La accesibilidad web se regula técnicamente con las normas WAI del W3C (UAAG, ATAG, ACT, EARL, ARIA, WCAG), de las que la WCAG 2.2 (4 principios, 13 pautas, 86 criterios, 3 niveles A/AA/AAA) es la central. En España, el Real Decreto 1112/2018 obliga al sector público a cumplir el nivel AA, con declaración de accesibilidad, mecanismos de quejas y seguimiento periódico ante la UE. El tema se completa con usabilidad (UX), herramientas de cifrado en puestos de usuario y conceptos de seguridad en el desarrollo.

> [!important] Actualización 20/05/2026
> El listado de actualizaciones de Velilla recoge **cuatro cambios** que afectan a este tema, aplicados en las secciones correspondientes: (1) WCAG 2.2 tiene **86 criterios** frente a los **78 de la 2.1**; (2) el RD 1112/2018 **no aplica a empresas con más de 100 empleados o que facturen más de 6 millones de euros**; (3) en Normativa → Contenidos → Documentos son **ofimáticos, no informáticos**; (4) **`article` no es un landmark**. Además, el 24/08/2024 se actualizaron las versiones: **ARIA 1.2** y **WCAG 2.2** (con su gráfico).

---

## 1. Normas WAI (Web Accessibility Initiative) del W3C

| Norma | Nombre | Qué regula |
|---|---|---|
| **UAAG 2.0** | User Agent Accessibility Guidelines | Normas que deben cumplir los **user agents**: cualquier agente que accede al contenido web (navegadores, extensiones del navegador, asistentes, etc.). **5 principios**: Perceptible, Operable, Comprensible, Acceso Programático, Especificaciones (admite otras especificaciones como la WCAG) |
| **ATAG 2.0** | Authoring Tool Accessibility Guidelines | Normas que deben seguir las **herramientas de autor**. Debe ser accesible tanto **la herramienta como el contenido generado**. Herramienta de autor: un editor HTML (WYSIWYG) de una web de gestión de foros, un CMS, blogs, wiki, foros, incluso un procesador de texto con opción "Guardar como HTML" o EPUB. **Dos partes, cada una con 4 principios** |
| **ACT** | Accessibility Conformance Testing | Especifica cómo deben ser las **reglas** a evaluar, el formato de las reglas de los sistemas de evaluación que realizan los test de conformidad. **Formato de entrada** |
| **EARL** | Evaluation And Report Language | Especifica el formato de los **resultados** de una evaluación (basado en **RDF**). **Formato de salida** |
| **ARIA 1.2** | Accessible Rich Internet Applications | Accesibilidad para páginas con una **interfaz compleja**, con muchos elementos gráficos de datos como árboles, elementos colapsables, widgets, AJAX, etc. |
| **WCAG 2.2** | Web Content Accessibility Guidelines | Accesibilidad referida al **contenido web en sí mismo** |

> [!tip] Entrada / salida
> **ACT** = reglas de **entrada** al evaluador; **EARL** = formato de **salida** (resultados, RDF).

> [!example] Esquema W3C ⊃ WAI (gráfico del PDF)
> **W3C** contiene a **WAI** (Guidelines and Techniques: WCAG 2.0, ATAG 2.0 (draft), UAAG 2.0 (draft), ARIA; y UAWG, *Working Groups*), que se relaciona con las **Technical Specs**: HTML, XML, CSS, SVG, SMIL, etc.

---

## 2. WAI-ARIA

Recursos mediante **roles** y **estados/propiedades**.

| Función | Mecanismo | Detalle |
|---|---|---|
| Estructuración semántica del documento | Atributo `role` | Define zonas funcionales llamadas **LandMarks** (main, banner, navigation, search, etc.). Los roles son valores predefinidos para cada tipo y tienen correspondencia con los componentes de un framework como Bootstrap |
| Navegación mediante teclado | Atributo `tabindex` | — |
| Áreas que se actualizan dinámicamente | Atributo `aria-live` | Una región *live* o activa es aquella donde cambia el contenido sin que el usuario intervenga, como un anuncio |
| Informar sobre los widgets | `role` + `aria-*` de estado | Indica qué son y el estado que tienen |

```html
<div id="…" role="navigation"> … </div>
<div id="…" role="tabpanel" aria-expanded="false"> … </div>
```

> [!important] Actualización 20/05/2026 (entrada del 02/11/2025)
> Corrección: **`article` NO es un landmark.** Los landmarks son zonas funcionales como main, banner, navigation, search...

---

## 3. WCAG

**4 principios, 13 pautas, 86 criterios y más de 580 técnicas.** Los principios tienen pautas y éstas criterios de conformidad.

> [!important] Actualización 20/05/2026
> **WCAG 2.2: 86 criterios de conformidad**, frente a los **78 de la versión 2.1**.

- **Principios**: fundamentos de la accesibilidad web: **perceptible, operable, comprensible y robusto**.
- **Pautas**: objetivos básicos que los autores deben lograr para crear un contenido más accesible para los usuarios con discapacidad.

### 3.1 Principios y pautas

| Principio | Idea | Pauta (nº) | Qué exige |
|---|---|---|---|
| **Perceptible** | La información y los componentes deben mostrarse a los usuarios en formas que ellos puedan entender | **1.1** Texto alternativo (alternativas textuales) | Para el contenido que no sea textual, para poder ser transformado en otros formatos necesarios (braille, voz, símbolos, etc.) |
| | | **1.2** Contenido multimedia dependiente del tiempo (medios basados en el tiempo) | Alternativas sincronizadas para contenidos multimedia dependientes del tiempo |
| | | **1.3** Adaptable | Contenido que pueda presentarse de diferentes formas sin perder información ni estructura |
| | | **1.4** Distinguible | Facilitar a los usuarios ver y escuchar el contenido, incluyendo la distinción entre lo más y menos importante |
| **Operable** | Los componentes de la interfaz de usuario y la navegación deben ser manejables, permitiendo la interacción | **2.1** Teclado accesible | Poder controlar todas las funciones desde el teclado |
| | | **2.2** Tiempo suficiente | Tiempo suficiente para leer y utilizar el contenido |
| | | **2.3** Ataques epilépticos (convulsiones y reacciones físicas) | No diseñar contenido que pueda causar ataques epilépticos |
| | | **2.4** Navegación (navegable) | Formas de ayudar a navegar, a buscar contenido y a determinar dónde están |
| | | **2.5** Modalidades de entrada | Operar la funcionalidad a través de varios métodos de entrada además del teclado |
| **Comprensible** | La información y las operaciones de usuario deben ser comprensibles, entendibles | **3.1** Legible | Hacer el contenido de texto legible y comprensible |
| | | **3.2** Previsible | Hacer la apariencia y la forma de utilizar las páginas web previsibles |
| | | **3.3** Asistencia a la entrada de datos (ayuda para la entrada) | Los asistentes evitarán y corregirán errores |
| **Robusto** | El contenido debe ser robusto para que pueda ser bien interpretado por una gran variedad de user agents, incluyendo asistentes | **4.1** Compatible | Maximiza la compatibilidad con los user agents actuales y futuros, incluyendo tecnologías de asistencia |

> [!tip] Recuento de pautas
> 4 principios → 13 pautas: 4 (1.1–1.4) + 5 (2.1–2.5) + 3 (3.1–3.3) + 1 (4.1).

> [!note] Ampliación (conocimiento general, no viene del PDF)
> En inglés los cuatro principios forman el acrónimo POUR: Perceivable, Operable, Understandable, Robust.

### 3.2 Mapa de WCAG 2.2: criterios por pauta y nivel

El PDF incluye el "Mapa de WCAG 2.2" (Intopia, traducido por Carlos Muncharaz Rodríguez). **Clave**: ✱ = novedad en WCAG 2.2.

### Principio 1 — Perceptible

| Pauta | Nivel A | Nivel AA | Nivel AAA |
|---|---|---|---|
| **1.1 Alternativas textuales** | 1.1.1 Contenido no textual | — | — |
| **1.2 Medios basados en el tiempo** | 1.2.1 Audio solo o vídeo solo (grabado) · 1.2.2 Subtítulos (grabado) · 1.2.3 Audiodescripción o medios alternativos (grabado) | 1.2.4 Subtítulos (en directo) · 1.2.5 Audiodescripción (grabado) | 1.2.6 Lengua de signos (grabado) · 1.2.7 Audiodescripción extendida (grabado) · 1.2.8 Medios alternativos (grabado) · 1.2.9 Audio solo (en directo) |
| **1.3 Adaptable** | 1.3.1 Información y relaciones · 1.3.2 Secuencia significativa · 1.3.3 Características sensoriales | 1.3.4 Orientación · 1.3.5 Identificación del propósito de entrada | 1.3.6 Identificación del propósito |
| **1.4 Distinguible** | 1.4.1 Uso del color · 1.4.2 Control del audio | 1.4.3 Contraste (mínimo) · 1.4.4 Cambio de tamaño del texto · 1.4.5 Imágenes de texto · 1.4.10 Reajuste · 1.4.11 Contraste no textual · 1.4.12 Espaciado del texto · 1.4.13 Contenido en puntero o en foco | 1.4.6 Contraste (aumentado) · 1.4.7 Audio de fondo bajo o inexistente · 1.4.8 Presentación visual · 1.4.9 Imágenes de texto (sin excepción) |

### Principio 2 — Operable

| Pauta | Nivel A | Nivel AA | Nivel AAA |
|---|---|---|---|
| **2.1 Teclado accesible** | 2.1.1 Teclado · 2.1.2 Sin atrapamiento del teclado · 2.1.4 Teclas de atajo | — | 2.1.3 Teclado (sin excepción) |
| **2.2 Tiempo suficiente** | 2.2.1 Tiempo ajustable · 2.2.2 Pausar, detener, ocultar | — | 2.2.3 Sin límite de tiempo · 2.2.4 Interrupciones · 2.2.5 Reautentificación · 2.2.6 Expiración de tiempo |
| **2.3 Convulsiones y reacciones físicas** | 2.3.1 Umbral de tres destellos o menos | — | 2.3.2 Tres destellos · 2.3.3 Animaciones tras interacción |
| **2.4 Navegable** | 2.4.1 Salto de bloques · 2.4.2 Página titulada · 2.4.3 Orden del foco · 2.4.4 Propósito del enlace (en contexto) | 2.4.5 Múltiples vías · 2.4.6 Encabezados y etiquetas · 2.4.7 Foco visible · 2.4.11 Foco no oculto (mínimo) ✱ | 2.4.8 Localización · 2.4.9 Propósito del enlace (enlace solo) · 2.4.10 Encabezados de sección · 2.4.12 Foco no oculto (aumentado) ✱ · 2.4.13 Apariencia del foco ✱ |
| **2.5 Modalidades de entrada** | 2.5.1 Gestos del puntero · 2.5.2 Cancelación del puntero · 2.5.3 Etiqueta en el nombre · 2.5.4 Actuación del movimiento | 2.5.7 Movimientos de arrastre ✱ · 2.5.8 Tamaño del objetivo (mínimo) ✱ | 2.5.5 Tamaño del objetivo (aumentado) · 2.5.6 Mecanismos de entrada concurrentes |

### Principio 3 — Comprensible

| Pauta | Nivel A | Nivel AA | Nivel AAA |
|---|---|---|---|
| **3.1 Legible** | 3.1.1 Idioma de la página | 3.1.2 Idiomas de las partes | 3.1.3 Palabras inusuales · 3.1.4 Abreviaturas · 3.1.5 Nivel de lectura · 3.1.6 Pronunciación |
| **3.2 Predecible** | 3.2.1 En foco · 3.2.2 En entrada · 3.2.6 Ayuda consistente ✱ | 3.2.3 Navegación consistente · 3.2.4 Identificación consistente | 3.2.5 Cambio a petición |
| **3.3 Ayuda para la entrada** | 3.3.1 Identificación del error · 3.3.2 Etiquetas o instrucciones · 3.3.7 Entrada redundante ✱ | 3.3.3 Sugerencia para el error · 3.3.4 Prevención del error (legal, financiero, datos) · 3.3.8 Autentificación accesible (mínimo) ✱ | 3.3.5 Ayuda · 3.3.6 Prevención del error (todos) · 3.3.9 Autentificación accesible (aumentado) ✱ |

### Principio 4 — Robusto

| Pauta | Nivel A | Nivel AA | Nivel AAA |
|---|---|---|---|
| **4.1 Compatible** | 4.1.1 Validación (**eliminado en 2.2**) · 4.1.2 Nombre, rol, valor | 4.1.3 Mensajes de estado | — |

> [!important] Novedades de WCAG 2.2 (marcadas ✱ en el mapa)
> 2.4.11 Foco no oculto (mínimo) · 2.4.12 Foco no oculto (aumentado) · 2.4.13 Apariencia del foco · 2.5.7 Movimientos de arrastre · 2.5.8 Tamaño del objetivo (mínimo) · 3.2.6 Ayuda consistente · 3.3.7 Entrada redundante · 3.3.8 Autentificación accesible (mínimo) · 3.3.9 Autentificación accesible (aumentado). El criterio **4.1.1 Validación** se elimina en la 2.2.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Las siglas en inglés de los tres niveles son A (el más básico), AA y AAA (el más exigente). El nivel AA es el que exige la normativa española para el sector público (ver sección 5).

### 3.3 Requisitos / criterios de conformidad

- Alcanzar **uno de los 3 niveles** de conformidad (A, AA, AAA). Son **acumulativos**: para ser AA, debes cumplir A y AA.
- Aplicar a **páginas completas**.
- Aplicar a **procesos completos**, ya que un proceso puede implicar varias páginas.
- **No tener interferencias**: determinados contenidos no deben impedir el acceso al resto de la página.
- Usar **tecnologías compatibles con accesibilidad**, como PDF.

| Nivel | Debe satisfacer |
|---|---|
| **A** | Los criterios del Nivel A, o proporcionar una versión alternativa conforme A |
| **AA** | Los criterios de los Niveles A y AA, o proporcionar versión alternativa conforme AA |
| **AAA** | Los criterios de los Niveles A, AA y AAA, o versión alternativa AAA |

### 3.4 Declaración de conformidad y WCAG-EM

- **Declaración de conformidad**: usada para la **certificación**; contiene fecha, URI, título, tecnologías usadas, nivel de cumplimiento y versión.
- **WCAG-EM**: metodología para la **evaluación** de la accesibilidad, en 5 pasos: **1.** Definir el alcance · **2.** Explorar el sitio · **3.** Seleccionar muestra · **4.** Auditar la muestra · **5.** Elaborar el informe.
- **Servicio de diagnóstico en línea de la OAW**: la Oficina de Accesibilidad Web permite al personal de las AAPP solicitar una **revisión automática** de accesibilidad de sus sitios web conforme a la **Metodología para el Seguimiento Simplificado UNE-EN 301549:2022**, así como una revisión automática de la **Declaración de accesibilidad**. Disponible para los miembros de la Comunidad Accesibilidad.

### 3.5 Herramientas

| Evaluación / Testing | Magnificadores | Lectores de pantalla |
|---|---|---|
| Koa11y | LunarPlus | JAWS |
| AChecker | ZoomText | NVDA |
| Cynthia says | Magic | Windows Eyes |
| taw | | Orca (GNOME) |
| WAVE | | Voice Over (Mac OS) |
| tingtun | | Talk Back (Android) |
| eXaminator | | |
| validator.w3.org | | |
| Servicio online OAW | | |

**VINUX**: distribución Linux con este tipo de software. Especialmente diseñada para **ciegos** y personas con deficiencia visual.

> [!complemento] Complemento · Conocimiento general (Claude), no viene de ninguna fuente del temario
> Añadido el 30-11-2026: en la pregunta 5 del Supuesto I de 2024 la respuesta correcta era **QualWeb**, que no está en la tabla.
>
> | Herramienta automática | Quién / qué |
> |---|---|
> | **QualWeb** | Evaluador automático de la **Universidad de Lisboa** que aplica las **reglas ACT** y técnicas WCAG. Es el motor del validador portugués **AccessMonitor** |
> | **axe** (axe-core, axe DevTools) | De Deque; librería y extensión del navegador. Lo usan muchas otras herramientas |
> | **Lighthouse** | De Google; viene **integrado en Chrome DevTools**. Audita accesibilidad, rendimiento y SEO |
> | **WAVE** | De WebAIM; marca los errores sobre la propia página (ya estaba en la tabla) |
> | **TAW** | Español (Fundación CTIC). Fue la referencia histórica en España |
> | **Pa11y** | Línea de comandos, para integrarlo en CI |
>
> Los distractores de 2024 (*Equal Automatic Checker*, *AccSite*, *Shovel*) **no existen**.
>
> **Atributos ARIA que más se preguntan:**
>
> | Atributo | Para qué |
> |---|---|
> | `aria-label` / `aria-labelledby` | Nombre accesible (texto directo / id de otro elemento) |
> | `aria-describedby` | Descripción adicional (id de otro elemento) |
> | `aria-hidden="true"` | Oculta el elemento a los lectores de pantalla |
> | **`aria-expanded="true/false"`** | Si un menú, acordeón o desplegable está **abierto** (pregunta 18 de 2025) |
> | `aria-controls` / `aria-haspopup` | Qué elemento controla / que abre un menú o diálogo |
> | `aria-checked`, `aria-selected`, `aria-pressed`, `aria-disabled` | Estado de casillas, pestañas, botones conmutables |
> | `aria-required`, `aria-invalid` | Campo obligatorio / con error |
> | **`aria-live="polite"` / `"assertive"`** | **Región que se actualiza** y se anuncia sola (pregunta R2 de 2024) |
> | `aria-current="page"` | Elemento actual de una navegación |
> | `aria-valuenow` / `aria-valuemin` / `aria-valuemax` | Valor de un *slider* o barra de progreso |
>
> `tabindex="0"`: entra en el orden natural del tabulador. `tabindex="-1"`: solo recibe el foco por script. Los valores **positivos se desaconsejan** porque rompen el orden. **Primera regla de ARIA**: si existe un elemento HTML nativo (`<button>`, `<nav>`, `<main>`), se usa ese y no ARIA. Por eso en WCAG se recomiendan las etiquetas semánticas (pregunta 17 de 2025).

---

## 4. Seguimiento y presentación de informes (esquema del PDF)

Basado en la **Decisión de Ejecución (UE) 2018/1524** (ver sección 5.6). Circuito del gráfico:

| Quién | Qué elabora | Cuándo / detalle |
|---|---|---|
| **Organismos del sector público** | **Informe de revisión de la accesibilidad**: TODOS los requisitos exigidos; revisión automática + revisión manual; debe cumplir las condiciones exigidas para las **Revisiones en profundidad** de la UE | **Fase de diseño**; antes de la puesta en funcionamiento; revisiones periódicas, **mínimo cada 3 años** |
| **Unidad responsable de accesibilidad** | (1) Informe de seguimiento sobre el cumplimiento de los requisitos de accesibilidad (incluye los informes de revisión realizados en ese año); (2) informe de seguimiento sobre la promoción, concienciación y formación; (3) informe sobre la atención de quejas y reclamaciones | **1 vez al año, antes del 1 de octubre** de cada año, hacia el Ministerio |
| **Ministerio (MAETD, Ministerio de Asuntos Económicos y Transformación Digital)** | Resultados del seguimiento anual + informe sobre el resultado del seguimiento (con información de cada uno de los periodos y de ambos métodos) | **Cada 3 años (2024, 2027, 2030…)** hacia la Unión Europea. **Periodo anual: 1 enero – 22 diciembre** |

| Método de seguimiento (gráfico) | Alcance | Detalle |
|---|---|---|
| **Seguimiento Simplificado** | **1008 sitios web en 2022** y **1475 sitios web a partir de 2023** | Subconjunto de requisitos; pruebas automatizadas; realizado por el MAETD |
| **Seguimiento en Profundidad** | **84 sitios web y 53 apps** | TODOS los requisitos; se usarán los informes de revisión de accesibilidad facilitados por los organismos, que serán verificados y agregados por el MAETD |

---

## 5. Normativa referente a la accesibilidad

### 5.1 Qué es el RD 1112/2018

El **Real Decreto 1112/2018** es una transposición de la **Directiva Europea 2016/2102** (normativa técnica) y de la **Decisión de Ejecución 2018/1524** (metodología de seguimiento). La normativa técnica viene recogida en la **EN 301 549 (UNE-EN 301 549)**, donde se hace referencia a la **WCAG 2.1**.

Determina la accesibilidad de los **sitios web y aplicaciones para dispositivos móviles**, debiendo cumplir el **nivel de conformidad AA**.

| Ámbito | En vigor desde |
|---|---|
| Webs | **20/09/2018** |
| Intranets y extranets | **23/09/2019** |
| Apps (móviles) | **23/06/2021** |

> [!complemento] Letra del RD 1112/2018: contenido accesible y plazos de las quejas (texto consolidado del BOE, BOE-A-2018-12699, consultado el 02-12-2026; INAP 2024 y 2025)
> - **Art. 3.2:** «El contenido accesible de los sitios web y de las aplicaciones para dispositivos móviles incluye» la información textual y no textual, los documentos y formularios descargables, los contenidos multimedia pregrabados de base temporal, las formas de interacción bidireccional, «el tratamiento de formularios digitales y la cumplimentación de los procesos de identificación, autenticación, firma y pago», «con independencia de la plataforma tecnológica que se use para su puesta a disposición del público». Las definiciones están en el **art. 4** (el «contenido», en el 4.e).
>   - Trampas: **no** incluye el diseño de los dispositivos (pantallas, teclados). **Sí** incluye los descargables y los procesos de identificación, firma y pago, aunque los gestione un tercero.
> - **Art. 12 (solicitudes de información accesible y quejas):**
>   - Se presentan y registran conforme a la **Ley 39/2015**.
>   - «Recibidas las solicitudes de información accesible y quejas, la entidad obligada deberá responder a la persona interesada en el plazo de **veinte días hábiles**» (12.3).
>   - El plazo se puede **suspender** para pedir aclaraciones, con un plazo de **diez días hábiles** (12.4).
>   - Si no hay respuesta, se entiende que la solicitud **no ha sido aceptada** o que la queja no ha sido considerada (12.6).
> - **Art. 13 (reclamación):** se puede reclamar si han pasado **veinte días hábiles** sin respuesta, y la unidad responsable contesta en **dos meses** como máximo.
> - Matiz: la **STC 100/2019** declaró que varios apartados de los arts. 12 y 13 (entre ellos el 12.3) **no son legislación básica**, porque invaden competencias autonómicas. Siguen valiendo para la AGE, y el INAP los pregunta tal cual.

> [!important] Actualización 20/05/2026 (entrada del 03/04/2026)
> **El RD 1112/2018 no aplica a empresas con más de 100 empleados o que facturen más de 6 millones de euros.** (Se transcribe literalmente el enunciado del listado de actualizaciones; el sentido exacto del umbral conviene contrastarlo con la norma antes del examen.)

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Una Directiva europea no se aplica directamente a los ciudadanos: obliga a los Estados a "transponerla" a su derecho interno, que aquí se hace mediante un Real Decreto. Ver [[Instrumentos jurídicos de la Unión Europea (Reglamento, Directiva, Decisión, Recomendación)]].

### 5.2 ¿A qué contenidos aplica?

| Tipo de contenido | Detalle |
|---|---|
| Textuales y no textuales | Imágenes, etc. |
| **Documentos** y formularios descargables | **Ofimáticos**, PDF, etc. |
| Contenidos multimedia pregrabados | De **base temporal**, independiente de la plataforma de difusión (YouTube, Twitter, etc.), con **excepción del servicio público de radiodifusión** |
| Formas de interacción (persona-sitio) | Formularios digitales, procesos de firma, procesos de pago, etc. |

> [!important] Actualización 20/05/2026 (entrada del 04/11/2025)
> Corrección en Normativa → Contenidos → Documentos: son **ofimáticos, no informáticos**.

### 5.3 Excepción por carga desproporcionada

Aquella que impone a la entidad obligada una **carga financiera y organizativa excesiva**, o que compromete su capacidad para cumplir su cometido o para publicar la información necesaria y pertinente para sus tareas y servicios, teniendo en cuenta al mismo tiempo el posible beneficio o perjuicio para los ciudadanos, en particular para las personas con discapacidad y personas mayores.

- **Debe motivarse.**
- Debe ser **excepcional** y **limitada a contenidos concretos**.
- **No se consideran motivos** que permitan apreciarla: la **falta de prioridad, de tiempo o de conocimientos**.

### 5.4 ¿A quién obliga?

- AGE / CCAA / EELL / Sector público institucional.
- Asociaciones constituidas por la Administración, entes y organismos que forman el sector público.
- Congreso / Senado / Consejo de Estado / CGPJ / TC / Defensor del Pueblo / Banco de España / Asambleas Legislativas de las CCAA.
- Administración de Justicia.
- **Entidades si reciben financiación pública.**
- Sitios web vinculados a la prestación de servicios públicos.
- Centros privados educativos sostenidos total o parcialmente con fondos públicos.

### 5.5 Comunicaciones, quejas y sugerencias; declaración; unidad responsable; certificación

**Mecanismos sobre comunicaciones, quejas y sugerencias sobre accesibilidad**: email habilitado o formulario · teléfono y oficina física de atención · Oficina de Atención a la Discapacidad · Defensor del Pueblo.

### Declaración de accesibilidad

- Acceso disponible **en todas las páginas** mediante el enlace "Accesibilidad" o equivalente en su idioma.
- Será revisada y actualizada **como mínimo anualmente**.
- Contenido mínimo:
  - Explicación sobre las partes del contenido que no sean accesibles, razones y alternativas.
  - Enlace y descripción del mecanismo de comunicación.
  - Enlace al procedimiento de reclamación en caso de respuesta insatisfactoria.

**Revisión de accesibilidad** mediante orden del MPTFP, determinando el modelo y las condiciones.

**Certificación de accesibilidad**: es **opcional** y la hace una entidad reconocida por la **[[ENAC]]**.

**Unidad responsable de accesibilidad** (hay que designarla). Funciones: coordinación de revisiones periódicas · atención de quejas, consultas, etc. · promoción y concienciación · informes.

### 5.6 Seguimiento y presentación de informes

- **Decisión de Ejecución 2018/1524 de la UE.**
- Reporte periódico **anual** de las unidades al Ministerio.
- Reporte periódico **cada 3 años** del Ministerio a Europa.
- Metodologías:

| Metodología | Aplica a |
|---|---|
| **Método Simplificado** | **Solo a sitios web** |
| **Metodología en Profundidad** | **Sitios web y apps.** Hay una para webs y otra para aplicaciones móviles |

Para el marco de la discapacidad y accesibilidad universal en el empleo y la igualdad, ver [[B1 - T5 IGUALDAD, DISCAPACIDAD, DEPENDENCIA Y LGTBI]] y [[Discapacidad]]; para el ENS, la certificación y la ENAC, [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI]].

---

## 6. Usabilidad web (UX)

- **10 principios heurísticos de Jakob Nielsen.**
- Métodos de evaluación de la usabilidad: **Sirius, WUEP (Web Usability Evaluation Process), User focus, HHS**.
- Una web es usable si es:

| Criterio | Significado |
|---|---|
| **Rápido** | Se encuentra lo buscado en menos de 4 segundos |
| **Simple** | Navegación sencilla |
| **Investigable** | Por los buscadores |
| **Compatible** | Para la mayoría |
| **Actualizada** | — |

- **Fundación SIDAR**: promueve el **Diseño Centrado en el Usuario (DCU)**: el usuario debe estar involucrado **desde el inicio** del proceso de diseño.
- **Grado de usabilidad**: pruebas empíricas; pruebas relativas (comparación con otros sistemas).

> [!complemento] Complemento · Conocimiento general (Claude): usabilidad frente a accesibilidad, UI y UX, y las otras normas (test Daypo «preparacion tai bloque 3 numero 2»)
> - **Usabilidad** (ISO 9241-11): grado en que un usuario concreto logra un objetivo concreto con **eficacia, eficiencia y satisfacción**. **Accesibilidad**: que lo pueda usar **cualquier persona, sean cuales sean sus capacidades** (la normativa nombra en particular a las personas mayores y con discapacidad).
> - Los 10 heurísticos de **Jakob Nielsen** (1994): visibilidad del estado del sistema · relación con el mundo real · control y libertad · consistencia y estándares · prevención de errores · reconocer antes que recordar · flexibilidad y eficiencia · diseño estético y minimalista · ayudar a recuperarse de los errores · ayuda y documentación.
> - **UI** = *User Interface*: el aspecto y la interacción. **UX** = *User eXperience*: la sensación y la lógica de que todo funciona bien. Buena UI → buena UX → adecuada usabilidad.
> - Fechas: **Directiva (UE) 2016/2102**, de **26 de octubre de 2016** (webs y apps del sector público) · **RD 1112/2018**, de **7 de septiembre** · **RD 1494/2007**, de **12 de noviembre**: Reglamento de las condiciones básicas de acceso de las personas con discapacidad a las tecnologías, productos y servicios de la sociedad de la información y medios de comunicación social (anterior y más general).
> - Normas técnicas: **EN 301 549** = **europea** (EN = *European Norm*; ETSI, CEN y CENELEC), productos y servicios TIC. **UNE 139803** = **española** (UNE = «Una Norma Española»): requisitos de accesibilidad para contenidos web (2004 y 2012, equivalente a WCAG 2.0), hoy **sustituida** por la UNE-EN 301 549.

---

## 7. Confidencialidad en puestos de usuario

Herramientas para cifrar documentos y/o discos:

| Herramienta | Detalle |
|---|---|
| **BitLocker** (Windows) | Cifra discos. Por defecto usa **AES-CBC de 128 bits** de clave. También funciona con USB. Ver [[B2 - T4.2 WINDOWS Y SISTEMAS OPERATIVOS MOVILES]] |
| **EFS** | Trabaja sobre **NTFS** y permite cifrado de **archivos** |
| **TrueCrypt / VeraCrypt** | Cifran discos / particiones |
| **FileVault 2** | Cifra discos en **Mac** |
| **Cipher Shed**, **DiskCryptor**, **LUKS**, **GNU-PG** | Otras herramientas de cifrado |

---

## 8. Seguridad en el desarrollo de aplicaciones

Concepto: **la seguridad desde el inicio de la aplicación**. Herramienta de ayuda: **JFrog Xray**.

- **Proyecto OWASP**: principios **Security by Design**.
- **Ciclos de vida con la seguridad incluida (SSDLC)**: **MS SDL, NIST 800-64, OWASP CLASP**.

> [!complemento] Complemento · Conocimiento general (Claude), no viene de ninguna fuente del temario
> Añadido el 30-11-2026. El epígrafe III.8 del programa incluye «Conceptos de seguridad en el desarrollo de los sistemas», y los supuestos preguntan por XSS (2025), CSRF y SameSite (2022), HttpOnly (PI 2022), CORS (2024), SQL injection (2019) y día cero (2018). Ver `Especificaciones/Supuestos prácticos - análisis.md`. Para XSS, CSP y los tipos de ataque, ver también [[B4 - T5 SEGURIDAD SI Y CPD]]; para las cabeceras HTTP, [[B4 - T8 HTTP SSL TLS]].

### 8.1 OWASP Top 10

> [!complemento] Complemento · Conocimiento general (Claude)
> **OWASP** (*Open Worldwide Application Security Project*, antes *Open Web…*) es una fundación sin ánimo de lucro. Publica el **Top 10** (los 10 riesgos web más críticos), la **ASVS** (estándar de verificación), las *Cheat Sheets* y la herramienta **ZAP**.
>
> | Edición 2021 | Riesgo |
> |---|---|
> | A01 | **Broken Access Control**: pérdida de control de acceso (ver datos de otro cambiando un id en la URL, IDOR) |
> | A02 | **Cryptographic Failures**: fallos criptográficos (datos sin cifrar, algoritmos débiles) |
> | A03 | **Injection**: inyección. Incluye **SQL injection** y, desde 2021, también **XSS** |
> | A04 | **Insecure Design**: diseño inseguro |
> | A05 | **Security Misconfiguration**: configuración de seguridad incorrecta |
> | A06 | **Vulnerable and Outdated Components**: componentes vulnerables y desactualizados |
> | A07 | **Identification and Authentication Failures**: fallos de identificación y autenticación |
> | A08 | **Software and Data Integrity Failures**: fallos de integridad del software y de los datos |
> | A09 | **Security Logging and Monitoring Failures**: fallos de registro y monitorización |
> | A10 | **SSRF** (*Server-Side Request Forgery*) |
>
> La **edición 2025** sigue empezando por Broken Access Control y añade los fallos en la **cadena de suministro de software** y el **manejo incorrecto de condiciones excepcionales**. Conviene contrastar el orden exacto antes del examen.

### 8.2 Ataques web clásicos y su defensa

> [!complemento] Complemento · Conocimiento general (Claude)
> | Ataque | Qué es | Defensa principal |
> |---|---|---|
> | **XSS** (*Cross-Site Scripting*) | Se inyecta **JavaScript** que se ejecuta en el navegador de **otra víctima**. Tipos: **reflejado** (va en la URL), **almacenado** (guardado en la BD) y **basado en DOM** | **Validar la entrada y escapar o codificar la salida** según el contexto (HTML, atributo, JS, URL); `textContent` en vez de `innerHTML`; cabecera **CSP**; cookies `HttpOnly` |
> | **CSRF** (*Cross-Site Request Forgery*) | Una web maliciosa hace que el navegador de un usuario **ya autenticado** envíe una petición no deseada a otra web, aprovechando que el navegador **añade sus cookies solo** | **Token anti-CSRF** en cada formulario; cookies **`SameSite`**; comprobar la cabecera `Origin`/`Referer`; pedir de nuevo la autenticación en las operaciones críticas |
> | **SQL injection** | Se inyecta SQL en un parámetro (`100 OR 1=1`, `' OR '1'='1`) | **Consultas parametrizadas** (`PreparedStatement`, `@param`), ORM, mínimo privilegio en la BD, validar la entrada |
> | **SSRF** | Se obliga al **servidor** a hacer peticiones a destinos internos | Listas blancas de destinos, segmentar la red |
> | ***Clickjacking*** | La web se carga en un `<iframe>` invisible para engañar al usuario y que pulse | `X-Frame-Options: DENY` o la directiva CSP `frame-ancestors` |
> | ***Path traversal*** | `../../etc/passwd` en una ruta de fichero | Normalizar la ruta y usar listas blancas |
> | **Día cero** (*zero-day*) | Vulnerabilidad **desconocida** para el fabricante y los antivirus, sin parche todavía | Defensa en profundidad, detección de comportamiento (EDR) |
>
> Pista de nombres: **XSS** = *Cross-Site **Scripting*** (se usa X para no confundirlo con CSS). **CSRF** = *Cross-Site **Request Forgery*** (pregunta 19 de 2022; los distractores *Repeat*, *Reduction* y *Send* no existen).

### 8.3 Cookies y cabeceras de seguridad

> [!complemento] Complemento · Conocimiento general (Claude)
> `Set-Cookie: sesion=abc123; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600`
>
> | Atributo de la cookie | Efecto |
> |---|---|
> | **`Secure`** | Solo se envía por **HTTPS** |
> | **`HttpOnly`** | **JavaScript no puede leerla** (`document.cookie`): mitiga el robo de sesión por XSS (pregunta 11 de PI 2022) |
> | **`SameSite=Strict`** | Solo se envía si la petición se origina **en el mismo sitio**: frena CSRF (pregunta R2 de 2022) |
> | `SameSite=Lax` | Se envía también al **navegar** hacia el sitio con un enlace (GET de nivel superior). Es el valor por defecto de los navegadores modernos |
> | `SameSite=None` | Se envía siempre; **exige `Secure`** |
> | `Domain` / `Path` | A qué dominio o subdominios y a qué rutas se envía |
> | `Expires` / `Max-Age` | Cuándo caduca. Si no lleva ninguno, es una **cookie de sesión** y se borra al cerrar el navegador |
>
> | Mecanismo | Quién lo aplica | Para qué |
> |---|---|---|
> | **CORS** (`Access-Control-Allow-Origin`, *preflight* con `OPTIONS`) | Lo configura el **servidor** (*backend*), y el navegador lo respeta | Permitir **peticiones de origen cruzado desde scripts** solo a los orígenes autorizados, por ejemplo el *frontend* (pregunta R4 de 2024). Relaja la **política del mismo origen** (SOP) |
> | **CSP** (`Content-Security-Policy`) | Cabecera del servidor | De qué orígenes se pueden cargar scripts, estilos, etc. → **anti-XSS** |
> | **HSTS** (`Strict-Transport-Security`) | Cabecera del servidor | Obliga al navegador a usar **siempre HTTPS** |
> | `X-Content-Type-Options: nosniff` | Cabecera del servidor | Impide que el navegador «adivine» el tipo MIME |

### 8.4 Herramientas de seguridad en el desarrollo

> [!complemento] Complemento · Conocimiento general (Claude)
> | Tipo | Qué analiza | Ejemplos |
> |---|---|---|
> | **SAST** (análisis estático) | El **código fuente** sin ejecutarlo | **SonarQube**, Checkmarx, Fortify, Semgrep |
> | **DAST** (análisis dinámico) | La aplicación **en ejecución**, desde fuera | **OWASP ZAP**, Burp Suite |
> | **SCA** (composición) | Las **dependencias** con vulnerabilidades conocidas (CVE) | OWASP Dependency-Check, Snyk, JFrog Xray |
> | **IAST** | Instrumentación de la aplicación mientras se prueba | Contrast |
>
> En el sector público español, el CCN-CERT publica guías CCN-STIC de desarrollo seguro. Ver [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI]] para el ENS.

---

## 🧩 Ampliación (10-12-2026)

> [!complemento] OWASP Top 10:2025 · conocimiento general de Claude
> La nota trae la lista de **2021**. La edición **2025** cambia el orden y añade dos categorías:
>
> | Nº | 2025 | Cambio |
> |---|---|---|
> | A01 | **Pérdida de control de acceso** | Sigue primera; ahora incluye **SSRF** |
> | A02 | **Configuración de seguridad incorrecta** | Sube desde la 5ª |
> | A03 | **Fallos en la cadena de suministro de software** | 🆕 Amplía «componentes vulnerables» |
> | A04 | **Fallos criptográficos** | Baja desde la 2ª |
> | A05 | **Inyección** (incluye XSS) | Baja desde la 3ª |
> | A06 | **Diseño inseguro** | Baja desde la 4ª |
> | A07 | **Fallos de autenticación** | Igual |
> | A08 | **Fallos de integridad de software o datos** | Igual |
> | A09 | **Fallos de registro y alerta** | Igual |
> | A10 | **Mala gestión de condiciones excepcionales** | 🆕 Sustituye a SSRF |

---

## 🔑 Resumen ultra-rápido

- 🧩 OWASP 2025: nº 1 control de acceso (con SSRF dentro); nuevas: cadena de suministro (A03) y condiciones excepcionales (A10).
- 🧩 RD 1112/2018: el contenido accesible incluye los descargables y los procesos de identificación, autenticación, firma y pago (art. 3.2). Quejas: respuesta en **20 días hábiles** (art. 12.3), aclaraciones en 10, el silencio es desestimación; reclamación tras 20 días hábiles, se resuelve en 2 meses.
- WAI (W3C): **UAAG 2.0** (user agents; 5 principios) · **ATAG 2.0** (herramientas de autor; 2 partes × 4 principios) · **ACT** (formato de **entrada**, reglas) · **EARL** (formato de **salida**, RDF) · **ARIA 1.2** (interfaces complejas, widgets, AJAX) · **WCAG 2.2** (contenido web).
- WAI-ARIA: `role` (landmarks: main, banner, navigation, search; **article NO**), `tabindex` (teclado), `aria-live` (regiones dinámicas), `aria-*` de estado para widgets.
- WCAG: **4 principios** (perceptible, operable, comprensible, robusto), **13 pautas**, **86 criterios** (la 2.1 tenía 78) y +580 técnicas.
- Pautas: 1.1 alternativas textuales, 1.2 medios temporales, 1.3 adaptable, 1.4 distinguible · 2.1 teclado, 2.2 tiempo, 2.3 convulsiones, 2.4 navegable, 2.5 modalidades de entrada · 3.1 legible, 3.2 previsible, 3.3 ayuda a la entrada · 4.1 compatible.
- Niveles **A, AA, AAA acumulativos**; conformidad sobre páginas completas, procesos completos, sin interferencias, tecnologías accesibles.
- Novedades 2.2: 2.4.11, 2.4.12, 2.4.13, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8, 3.3.9; eliminado 4.1.1.
- WCAG-EM en 5 pasos: alcance, explorar, muestra, auditar, informe. OAW: revisión automática (UNE-EN 301549:2022) + declaración de accesibilidad.
- Herramientas: evaluación (Koa11y, AChecker, Cynthia says, taw, WAVE, tingtun, eXaminator, validator.w3.org, OAW) · magnificadores (LunarPlus, ZoomText, Magic) · lectores (JAWS, NVDA, Windows Eyes, Orca, VoiceOver, TalkBack) · VINUX (Linux para ciegos).
- **RD 1112/2018** = transposición de Directiva **2016/2102** + Decisión de Ejecución **2018/1524**; técnica: **EN 301 549** (→ WCAG 2.1); nivel **AA**; vigencia **webs 20/09/2018, intranets/extranets 23/09/2019, apps 23/06/2021**. No aplica a empresas >100 empleados o >6 M€ facturación (actualización 03/04/2026).
- Contenidos: textuales/no textuales, documentos **ofimáticos**/PDF y formularios descargables, multimedia pregrabado (excepto radiodifusión pública), formas de interacción (formularios, firma, pago).
- Carga desproporcionada: debe motivarse, excepcional y limitada; **no** valen falta de prioridad, tiempo o conocimientos.
- Declaración de accesibilidad: enlace "Accesibilidad" en todas las páginas, revisión **anual**, contenido mínimo (partes no accesibles + mecanismo + reclamación). Certificación **opcional** (entidad reconocida por **ENAC**). Unidad responsable de accesibilidad.
- Informes: unidades → Ministerio **anual** (antes del **1 de octubre**); Ministerio → UE **cada 3 años** (2024, 2027, 2030…). Simplificado (solo webs; 1008 sitios en 2022, 1475 desde 2023) vs Profundidad (webs y apps; 84 webs y 53 apps). Periodo anual 1 enero – 22 diciembre.
- UX: **10 heurísticos de Nielsen**; métodos Sirius, WUEP, User focus, HHS; usable = rápido (<4 s), simple, investigable, compatible, actualizada; **SIDAR** → Diseño Centrado en el Usuario.
- 🧩 Usabilidad = eficacia, eficiencia y satisfacción (ISO 9241-11); accesibilidad = para todos. UI = *User Interface* (aspecto); UX = *User eXperience* (sensación). **Directiva 2016/2102** (26-10-2016) → **RD 1112/2018** (7-9); **RD 1494/2007** (12-11, discapacidad y sociedad de la información). **EN 301 549** europea; **UNE 139803** española (sustituida por UNE-EN 301 549).
- Cifrado en puesto de usuario: **BitLocker** (AES-CBC 128 por defecto, también USB), **EFS** (archivos sobre NTFS), TrueCrypt/VeraCrypt, **FileVault 2** (Mac), Cipher Shed, DiskCryptor, LUKS, GNU-PG.
- Seguridad en desarrollo: JFrog Xray; **OWASP** Security by Design; SSDLC: **MS SDL, NIST 800-64, OWASP CLASP**.
- 🧩 Herramientas automáticas: **QualWeb** (Univ. de Lisboa, reglas ACT, motor de AccessMonitor), axe (Deque), Lighthouse (Chrome), WAVE, TAW, Pa11y. ARIA: `aria-expanded` (abierto/cerrado), `aria-live` (región que se actualiza), `aria-label`, `aria-hidden`, `aria-invalid`; `tabindex` 0 / −1 (los positivos, no). Primera regla de ARIA: HTML semántico nativo antes que ARIA.
- 🧩 OWASP Top 10 2021: A01 Broken Access Control, A02 Cryptographic Failures, **A03 Injection (con XSS)**, A04 Insecure Design, A05 Misconfiguration, A06 Vulnerable Components, A07 Auth Failures, A08 Integrity Failures, A09 Logging Failures, A10 SSRF.
- 🧩 XSS (reflejado, almacenado, DOM) → validar y **escapar la salida**, CSP, HttpOnly. **CSRF = Cross-Site Request Forgery** → token anti-CSRF + SameSite. SQLi → consultas parametrizadas. Clickjacking → X-Frame-Options. Día cero = vulnerabilidad sin parche que nadie conoce.
- 🧩 Cookies: `Secure` (solo HTTPS), **`HttpOnly` (JS no la lee)**, **`SameSite` Strict/Lax/None (solo mismo sitio; None exige Secure)**, Domain, Path, Max-Age. CORS (lo configura el backend: qué orígenes pueden llamarle) ≠ CSP (de dónde se cargan los recursos) ≠ HSTS (siempre HTTPS). SAST (SonarQube) / DAST (ZAP, Burp) / SCA (Dependency-Check).

**Conexiones con otros conceptos TAI:**
- [[B1 - T5 IGUALDAD, DISCAPACIDAD, DEPENDENCIA Y LGTBI]] y [[Discapacidad]] — accesibilidad universal y diseño para todos como derecho de las personas con discapacidad.
- [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI]] y [[ENAC]] — certificación (ENAC) y marco de administración electrónica.
- [[Instrumentos jurídicos de la Unión Europea (Reglamento, Directiva, Decisión, Recomendación)]] — Directiva 2016/2102 y Decisión de Ejecución 2018/1524.
- [[B2 - T4.2 WINDOWS Y SISTEMAS OPERATIVOS MOVILES]] — BitLocker y EFS en Windows.

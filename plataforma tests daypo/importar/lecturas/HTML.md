<!-- Metadatos, etiquetas semánticas, listas y enlaces | B3-T7 -->
> [!abstract] Qué vas a leer
> Las **etiquetas de HTML** del test: los metadatos de la cabecera, lo que añadió HTML5, las listas, los enlaces y varias etiquetas raras que se preguntan por su nombre.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Qué es HTML

Un **lenguaje de marcado**, no de programación: describe la estructura de un documento con etiquetas. **HTML5** añadió:

- etiquetas semánticas: `header`, `nav`, `section`, `article`, `footer`;
- multimedia sin complementos: `audio`, `video`, `canvas`;
- almacenamiento local (*localStorage* y *sessionStorage*).

## 2. Los metadatos: `meta`

Van dentro de `head` y describen la página. Se leen como una pareja:

| Atributo | Papel | Ejemplo |
|---|---|---|
| `name` | El **qué**: tipo de información | `name="description"` |
| `content` | El **cómo**: su valor | `content="Temario TAI"` |

Valores habituales de `name`:

| Valor | Para qué |
|---|---|
| `description` | Resumen que muestran los buscadores |
| `keywords` | Palabras clave; hoy casi no cuentan |
| `author` | Autor de la página |
| `robots` | Órdenes al buscador (`noindex`, `nofollow`) |
| `viewport` | Ajusta el ancho en móviles: base del diseño **responsive** |
| `theme-color` | Color de la interfaz del navegador |

> [!important] `name` frente a `property`
> `name` es para navegadores y **buscadores**. `property` es para **redes sociales** (Open Graph: `og:title`, `og:image`). El test incluye ahí `twitter:card` y `twitter:description`.

> [!note] Matiz
> La documentación de Twitter/X usa `name="twitter:card"`, aunque también acepta `property`. Para el test, quédate con «twitter va con property».

## 3. Texto y secciones

| Etiqueta | Qué hace |
|---|---|
| `abbr` | Abreviatura o acrónimo; el significado va en `title`. Es un elemento **en línea** |
| `b` | Negrita **sin** darle importancia |
| `strong` | Texto **importante** (se ve en negrita) |
| `section` | Sección genérica con sentido propio |
| `progress` | Barra con el avance de una tarea |
| `bdi` | Aísla un texto que puede ir en otra dirección (árabe, hebreo) |
| `video` | Incrusta un vídeo |

> [!tip] `b` y `strong`
> Se ven igual. `strong` significa algo para un lector de pantalla; `b` es solo aspecto.

## 4. Listas

| Etiqueta | Significado |
|---|---|
| `ul` | *Unordered list*: viñetas |
| `ol` | *Ordered list*: números o letras |
| `li` | Elemento de `ul` o de `ol` |
| `dl` | *Definition list*: lista de descripciones |
| `dt` | El **término** |
| `dd` | Su **descripción** |

> [!tip] dt y dd
> d**t** = **t**érmino. d**d** = **d**escripción. Los dos viven dentro de `dl`.

## 5. Enlaces y formularios

- `a` crea un hiperenlace y `href` da el destino.
- `target="_blank"` lo abre en una pestaña nueva.
- Un `input` sin `type` es de tipo **text**.

> [!warning] `keygen` está obsoleta
> Generaba claves en un formulario. Su atributo `keytype` podía ser `rsa` (por defecto), `dsa` o `ec` (curva elíptica). Se retiró del estándar: si sale, es como etiqueta **obsoleta**.

## 🔑 Resumen ultra-rápido

- HTML es de **marcado**. HTML5: semánticas, audio, vídeo, canvas y almacenamiento local.
- `name` = qué; `content` = valor. `viewport` = responsive.
- `name` para buscadores; `property` para redes sociales.
- `ul` viñetas, `ol` números, `li` elemento; `dl` con `dt` (término) y `dd` (descripción).
- `input` por defecto: `text`. `_blank`: pestaña nueva.
- `b` sin importancia, `strong` con ella. `bdi` aísla la dirección. `keygen` obsoleta.

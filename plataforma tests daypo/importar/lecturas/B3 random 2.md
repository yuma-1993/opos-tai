<!-- Recursividad, XML Schema, dependencias, Git y JavaScript | B3-T1 a B3-T9 -->
> [!abstract] Qué vas a leer
> Otro aleatorio grande del **Bloque 3**: recursividad, operadores, XML, SOA, dependencias, Git y JavaScript. Varias claves del original estaban mal y van avisadas.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Recursividad

Una función que **se llama a sí misma** hasta el **caso base**. Sin él, **desbordamiento de pila**. Todo lo recursivo puede hacerse **iterativo**; se elige por **claridad**, no por velocidad.

## 2. `++` según el lenguaje

| Lenguaje | Qué pasa |
|---|---|
| C, Java, JavaScript, C# | `b=a++` usa y luego suma; `b=--a` resta y luego usa |
| **Python** | **No existe**: `++a` es doble signo, no cambia nada |
| **PHP** | Además incrementa **letras**: `"a"` pasa a `"b"` |

## 3. XML

| | DOM | SAX |
|---|---|---|
| Cómo | Carga el **árbol entero** | Lee **por eventos** |
| Memoria | Mucha | Poca |
| ¿Modifica? | **Sí** | No |

| XML Schema | Significa |
|---|---|
| `simpleType` | Un **valor** |
| `complexType` | Contiene **otros elementos** |
| `sequence` | Hijos **en orden** |
| `minOccurs="0"` | Opcional |
| `maxOccurs="unbounded"` | Sin límite |
| Sin nada | **Exactamente una** vez |

XHTML: **todos** los atributos entre comillas, también los numéricos.

## 4. SOA

Servicio **sin estado**, reutilizable y en red. El **registro** es el directorio donde se localizan. REST **no** usa UDDI.

## 5. Dependencias

| Dependencia | Idea |
|---|---|
| **Funcional** | Determina **un** valor: DNI → nombre |
| **Multivaluada** | Determina un **conjunto** |
| **De reunión** | Se parte y se rehace con `JOIN` **sin pérdida** |
| **De inclusión** | Los valores **existen en otra tabla** (clave ajena) |

De lo particular a lo general: **funcional ⊂ multivaluada ⊂ reunión ⊂ TGD**.

## 6. Git

| Comando | Qué hace |
|---|---|
| `init` / `clone` | Crea / copia un repositorio |
| `add` | Pasa al área de preparación |
| `commit` | Guarda una versión |
| `fetch` | Descarga **sin integrar** |
| `pull` | `fetch` + `merge` |
| `branch -d` | Borra una rama |
| `diff` / `tag` | Diferencias / marca un *commit* |

> [!warning] Crear una rama
> El test da `git checkout new_branch` para **crearla**. Así solo te **cambias**. Para crear y cambiar: `git checkout -b nueva` o `git switch -c nueva`.

En el modelo **distribuido** (Git, Mercurial) cada uno tiene una copia completa y trabaja en **local**.

## 7. JavaScript

| | `var` | `let` | `const` |
|---|---|---|---|
| Ámbito | Función | **Bloque** | **Bloque** |
| Reasignar | Sí | Sí | **No** |

- Herencia por **prototipos**: `Object.create(animal)` hereda de `animal`.
- `JSON.parse()` texto → objeto; `JSON.stringify()` al revés.
- ES2016 añadió el operador `**`. `XMLHttpRequest` envía con `send()`.

> [!warning] Clases de ES6, clave corregida
> Son **azúcar sintáctico sobre los prototipos**. El test decía «solo útiles para programación funcional», y es falso.

## 8. Java y otros

- Tomcat: contenedor de *servlets*. EJB: **negocio**. JDBC: **persistencia**. JNDI: localizar recursos por nombre.
- **`HttpServlet` es una clase**, no una interfaz: se **hereda** (`extends`). La interfaz es `Servlet`.
- Valor: **copia**. Referencia: el **original**.
- **Abierto-cerrado**: abierto a extensión, cerrado a modificación.
- C#: `protected` = la clase y sus derivadas. Prolog **no** es imperativo.
- Preprocesadores CSS: Sass, Less, Stylus. PostCSS es más bien un **transformador**.
- **ATAG**: herramientas de autor. Lucene busca; Selenium prueba en navegador; JMeter, carga.

## 9. Web semántica y SQL

**RDF** (datos), **RDFS**, **OWL** (ontologías) y **SPARQL** (consultas). «SPARK» es la trampa.

MariaDB no tiene `FULL JOIN`: se imita con `LEFT JOIN` **`UNION`** `RIGHT JOIN`.

## 🔑 Resumen ultra-rápido

- Sin caso base, desbordamiento. Python no tiene `++`.
- DOM árbol; SAX eventos. `complexType` contiene.
- Inclusión = clave ajena. Reunión = sin pérdida.
- `fetch` no integra; `pull` sí; rama nueva con `-b`.
- `let` y `const`, bloque. ES6: prototipos con otra cara.

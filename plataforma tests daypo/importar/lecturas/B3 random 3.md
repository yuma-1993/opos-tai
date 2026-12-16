<!-- Vistas, procedimientos, XML y arrays | B3-T1.2, B3-T3 y B3-T5.1 -->
> [!abstract] Qué vas a leer
> Dieciséis preguntas cortas. Lo más útil: qué le pasa a una **vista** cuando borras su tabla en cada motor, y cómo se escriben los **parámetros** de un procedimiento.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Borrar la tabla de una vista

| Motor | Qué ocurre con `DROP TABLE` |
|---|---|
| **MySQL** | Se borra **sin avisar**; la vista queda **inválida** y falla al consultarla |
| **PostgreSQL** | Lo **impide** con un error |
| PostgreSQL con `CASCADE` | Borra la tabla **y** las vistas |

> [!tip] Carácter
> MySQL calla y te lo encuentras después. PostgreSQL protesta antes.

## 2. Parámetros de un procedimiento

| Motor | Ejemplo |
|---|---|
| **SQL Server** | `@Pais` |
| **MySQL** | `IN pais VARCHAR(30)` |
| **Oracle** | `p_pais IN VARCHAR2` |
| **PostgreSQL** | `p_pais VARCHAR` |

En MySQL la `@` existe, pero para **variables de sesión**.

## 3. Comodines de `LIKE`

| Comodín | Sustituye |
|---|---|
| `%` | **Cualquier** número de caracteres, también cero |
| `_` | **Uno** exacto |

`'A%'` empieza por A. `'_a%'` tiene una «a» en segunda posición.

## 4. Modelo E/R extendido

| Concepto | Qué hace |
|---|---|
| **Generalización** | Sube: Profesor y Estudiante → **Persona** |
| **Especialización** | Baja: Persona → sus subtipos |
| **Agregación** | Relaciona una **relación** con otra cosa |

Generalizar y especializar son lo **propio** del modelo extendido. **Normalizar** es organizar los datos en tablas relacionadas para evitar redundancias.

## 5. Java

| | Compara |
|---|---|
| `==` | En primitivos, el **valor**; en objetos, la **referencia** |
| `.equals()` | El **contenido** del objeto, si la clase lo define |

> [!example] Cadenas
> `new String("a") == new String("a")` es **false**: son dos objetos. Con `.equals()` es **true**.

> [!warning] Tabla del test
> Une «guarda dirección» con `.equals()`. Léelo como «las variables de **objeto** guardan una dirección, y por eso hay que compararlas con `.equals()`». El método en sí no compara direcciones.

**JDBC** son **interfaces y clases** para acceder a bases de datos desde cualquier aplicación Java. No es una base de datos.

## 6. JavaScript: arrays

| | Al **principio** | Al **final** |
|---|---|---|
| **Añade** | `unshift()` | `push()` |
| **Quita** y devuelve | `shift()` | `pop()` |

> [!tip] La larga añade
> `un`**shift** es más larga que `shift`: **añade**. Igual que `push` frente a `pop`.

## 7. Sueltas

- XML correcto: `<nombre>Juan</nombre>`. El valor va **entre** las etiquetas.
- Los vectores pueden ser **estáticos** (tamaño fijo) o **dinámicos**.
- En una clase UML solo es obligatorio el **nombre**.

## 🔑 Resumen ultra-rápido

- MySQL deja la vista rota; PostgreSQL impide borrar, salvo `CASCADE`.
- `@` en SQL Server; `IN` en MySQL; `p_x IN` en Oracle.
- `%` varios; `_` uno.
- `==` valor o referencia; `.equals()` contenido.
- `push`/`pop` final; `unshift`/`shift` principio.

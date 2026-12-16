<!-- JOIN y UNION, subconsultas, DNIe y clases static | B3-T3, B1-T6 y B3-T5 -->
> [!abstract] Qué vas a leer
> Pocas preguntas, pero de las que se fallan por **confundir dos conceptos parecidos**. La primera tenía además la clave cambiada.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. `JOIN` y `UNION`

| | `JOIN` | `UNION` |
|---|---|---|
| Junta | **Columnas** | **Filas** |
| Dirección | **Horizontal** | **Vertical** |
| Exige | Una condición | Mismo número y tipo de columnas |

> [!warning] Clave corregida
> El test los tenía **al revés**. Otra pregunta del test «B3 - Random» los trae bien. En la web ya están corregidos.

> [!tip] Con las manos
> `JOIN`: pones dos hojas **una al lado de la otra**. `UNION`: pones una **debajo** de la otra.

## 2. Subconsultas en Transact-SQL

Se pueden usar en **`SELECT`, `FROM`, `WHERE` y `HAVING`**.

| Dónde | Ejemplo de uso |
|---|---|
| `SELECT` | Un valor calculado por fila |
| `FROM` | Una **tabla derivada**, que necesita alias |
| `WHERE` | Comparar con el resultado de otra consulta |
| `HAVING` | Comparar un grupo con un total |

## 3. DNIe 3.0

Algoritmos: **RSA**, **SHA-256**, **Triple DES** y **AES**.

| Función | Algoritmo |
|---|---|
| Clave pública (firma) | RSA |
| Resumen | SHA-256 |
| Simétrico | Triple DES y AES |

Los intrusos: **MD5, RC5, Blowfish, ElGamal y PGP**.

## 4. REST en el móvil

Sus respuestas son **ligeras** (JSON) y reutilizan HTTP con su caché: **responde antes y gasta menos datos** que SOAP, que envuelve todo en XML.

## 5. `static`, `abstract` y `sealed` en C#

| Clase | ¿Se instancia? | ¿Se hereda? |
|---|---|---|
| **`static`** | **No** | **No**; todos sus miembros son estáticos |
| **`abstract`** | **No** | **Sí**: está para eso |
| **`sealed`** | **Sí** | **No** |

> [!example] Para qué
> `static` es una caja de herramientas (`Math`). `abstract` es un plano incompleto (`Figura`). `sealed` es un producto terminado que nadie puede ampliar.

En Java, el equivalente de `sealed` para «nadie hereda» es **`final`**.

## 6. Propiedades computadas en JavaScript

Permiten que el **nombre** de la propiedad salga de una **variable**:

`const campo = 'edad'; const p = { [campo]: 30 };`

El resultado es `{ edad: 30 }`. La clave son los **corchetes**.

## 🔑 Resumen ultra-rápido

- `JOIN` horizontal (columnas); `UNION` vertical (filas).
- Subconsultas: `SELECT`, `FROM`, `WHERE` y `HAVING`.
- DNIe 3.0: RSA, SHA-256, 3DES y AES.
- `static`: ni instancia ni hereda. `abstract`: se hereda. `sealed`: se instancia.
- `{ [variable]: valor }` = propiedad computada.

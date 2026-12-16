<!-- SQL, triggers, accesibilidad, REST, Java y diseño de datos | B3-T1 a B3-T8 -->
> [!abstract] Qué vas a leer
> El test aleatorio grande del **Bloque 3**. Lo agrupo en ocho temas, con las distinciones que deciden cada pregunta.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. SQL

| Combinación | Devuelve |
|---|---|
| `INNER JOIN` | Solo coincidencias |
| `LEFT` / `RIGHT` | Todo un lado, con `NULL` en lo que falte |
| `FULL OUTER` | **Todo** de ambas |
| `CROSS JOIN` | **Producto cartesiano**: 4 × 3 = **12** filas |

`JOIN` añade columnas; `UNION`, filas. Agregación: **`COUNT`, `MAX`, `MIN`, `AVG`, `SUM`**. `ORDER BY` es **ascendente** por defecto.

## 2. Disparadores

| Clasificación | Opciones |
|---|---|
| **Momento** | `BEFORE`, `AFTER`, `INSTEAD OF` |
| **Nivel** | Por **fila** o por **sentencia** |

> [!warning] Clave corregida
> El test los tenía cambiados. «Antes o después» es **tiempo**; «fila o sentencia» es **nivel**.

Los activan `INSERT`, `UPDATE` y `DELETE`. **No aceptan parámetros**. **`INSTEAD OF`** sustituye a la operación original.

## 3. Transacciones

- **Transaccional**: nunca deja datos en un estado intermedio.
- Al cancelar se vuelve a un **punto de integridad**.
- **Aislamiento**: cuánto ve una transacción de los cambios de otra.

## 4. Diseño de datos

| Esquema | Pregunta | Depende del SGBD |
|---|---|---|
| **Conceptual** | ¿Qué hay? | No |
| **Lógico** | ¿Cómo se organiza? | No del producto |
| **Físico** | ¿Cómo se guarda, accede y protege? | **Sí** |

- **Integridad de entidad**: la clave primaria no es nula.
- Métrica 3, relación: **nombre, cardinalidad y tipo de correspondencia**.
- **Generalizar**: de subtipos a supertipo. **Especializar**: al revés.

## 5. WCAG

**4** principios (**POCR**: perceptible, operable, comprensible, robusto) → **12** pautas en la 2.0 → criterios **A, AA y AAA**.

- Las **pautas** no se verifican; los **criterios**, sí.
- «Escalable» no es un principio.
- «Distinguible» es **perceptible**; manejar con teclado, **operable**.

## 6. REST y HTTP

| | REST | SOAP |
|---|---|---|
| Qué es | **Estilo** | **Protocolo** estándar |
| Formato | JSON, XML… | XML |
| Peso | **Ligero** | Pesado |
| Debilidad | Sin estándar estricto | Complejo |

| Método | Uso |
|---|---|
| `GET` | Leer; datos **en la URL** (nunca contraseñas) |
| `POST` | Crear; datos en el cuerpo |
| `PUT` / `PATCH` | Sustituir **entero** / cambiar **una parte** |
| `OPTIONS` | Qué métodos admite |
| `TRACE` | Devuelve el **mismo** mensaje |

`SEND` no existe. En WSDL, **`binding`** define protocolo y formato.

## 7. Java, C y otros

- `++x` suma y luego usa; `x++` usa y luego suma. `i = i++` deja `i` **igual**.
- Con `while` falso de inicio no se ejecuta **nada**.
- Java no tiene `include`, y `goto` está **reservada** sin uso.
- **`final`**: no se hereda. **`abstract`**: no se instancia. **`volatile`**: variable compartida entre hilos. **`synchronized`**: bloqueo.
- *Servlets*: `HttpServletRequest`, `HttpServletResponse`, **`HttpSession`**.
- Python: `[x*2 for x in lista]` crea una **lista**.
- **EJB** en la capa de negocio. **Angular** para aplicaciones de una página.
- **Bridge** separa abstracción e implementación.

> [!note] C++
> El test dice que C++ no tiene la **instrucción** `forEach()`. Sí tiene el algoritmo `std::for_each` y el bucle por rangos.

## 8. Seguridad

| Pilar | Ataque típico |
|---|---|
| **Confidencialidad** | Interceptar |
| **Integridad** | Modificar |
| **Disponibilidad** | Interrumpir (*ransomware*, DoS) |
| **No repudio** | Negar haberlo hecho |

## 🔑 Resumen ultra-rápido

- `CROSS JOIN` multiplica. Momento: antes o después. Nivel: fila o sentencia.
- Físico depende del SGBD.
- 4 principios, 12 pautas, A/AA/AAA.
- `PUT` entero; `PATCH` parte; `OPTIONS` métodos; `TRACE` eco.
- `final` no hereda; `abstract` no instancia.

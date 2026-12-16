<!-- DDL, DML, DQL, DCL y TCL | B3-T3 -->
> [!abstract] Qué vas a leer
> SQL se divide en **sublenguajes** según lo que haces: definir, manipular, consultar, dar permisos o cerrar transacciones. El test pide colocar cada sentencia en su sitio.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. El mapa

| Sublenguaje | Siglas | Qué toca | Sentencias |
|---|---|---|---|
| **DDL** | *Data Definition Language* | La **estructura** | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` |
| **DML** | *Data Manipulation Language* | Los **datos** | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` |
| **DQL** | *Data Query Language* | Solo **lectura** | `SELECT` |
| **DCL** | *Data Control Language* | Los **permisos** | `GRANT`, `REVOKE` |
| **TCL** | *Transaction Control Language* | Las **transacciones** | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

> [!tip] La casa
> **DDL** construye las paredes. **DML** mete y saca muebles. **DQL** mira por la ventana. **DCL** reparte las llaves. **TCL** firma o rompe el contrato.

## 2. Dónde está `SELECT`

Depende del autor: la clasificación clásica lo mete en **DML**, y otras lo separan en **DQL**. El test usa las dos:

- «consulta **y modificación**» → **DML**;
- «consulta, **solo lectura**» → **DQL**, con `FROM`, `WHERE`, `GROUP BY`, `ORDER BY` y `UNION`.

> [!warning] `COMMIT` y `ROLLBACK`
> El test los mete en **DCL**. La clasificación más extendida los pone en **TCL**. Si en el examen aparecen las dos opciones, elige TCL; si solo está DCL, es esa.

## 3. Las sentencias, una a una

| Sentencia | Qué hace |
|---|---|
| `CREATE` | Crea objetos: tablas, índices, vistas, bases de datos |
| `ALTER` | **Modifica la estructura** de un objeto |
| `DROP` | Elimina el objeto entero |
| `TRUNCATE` | Vacía la tabla, pero la deja |
| `MERGE` | Inserta, actualiza o borra **en una sola operación**, según una condición |
| `GRANT` | **Concede** permisos |
| `REVOKE` | Los **retira** |

> [!important] `UPDATE` no es `ALTER`
> `UPDATE` cambia **datos**: el salario de Ana. `ALTER` cambia **estructura**: añade la columna salario.

> [!important] `DELETE`, `TRUNCATE` y `DROP`
> `DELETE` borra filas, admite `WHERE` y se puede deshacer (DML). `TRUNCATE` vacía todo de golpe (DDL). `DROP` borra también la tabla (DDL).

## 4. `JOIN` frente a `UNION`

| | `JOIN` | `UNION` |
|---|---|---|
| Une | **Columnas** de varias tablas | **Filas** de varias consultas |
| Sentido | Horizontal: ensancha | Vertical: alarga |
| Necesita | Una **condición** de relación | Mismo número de columnas y tipos compatibles |

`UNION` **quita** duplicados; `UNION ALL` los **conserva**, y por eso es más rápida.

## 🔑 Resumen ultra-rápido

- DDL: estructura (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`).
- DML: datos (`INSERT`, `UPDATE`, `DELETE`, `MERGE`, y `SELECT` en la versión clásica).
- DQL: `SELECT`. DCL: `GRANT` y `REVOKE`. TCL: `COMMIT`, `ROLLBACK`, `SAVEPOINT`.
- `WHERE` filtra filas. `JOIN` une columnas; `UNION` apila filas; `UNION ALL` deja repetidos.

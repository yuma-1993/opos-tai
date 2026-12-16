<!-- SQL en orden, normalización, triggers y copias con mysqldump | B3-T1.2 y B3-T3 -->
> [!abstract] Qué vas a leer
> **SQL** de principio a fin: en qué orden se ejecuta una consulta, claves e integridad, **formas normales** con ejemplos, *triggers*, procedimientos y copias de MySQL.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. El orden de ejecución

| Se escribe | Se ejecuta |
|---|---|
| `SELECT` | 5 |
| `FROM` | **1** |
| `WHERE` | 2 |
| `GROUP BY` | 3 |
| `HAVING` | 4 |
| `ORDER BY` | 6 |

> [!important] `WHERE` y `HAVING`
> `WHERE` filtra **filas** antes de agrupar y **no** admite `COUNT` ni `AVG`. `HAVING` filtra **grupos** y sí los admite.

> [!example] Más de 3 empleados por departamento
> `SELECT id_depto, COUNT(*) FROM EMPLEADOS GROUP BY id_depto HAVING COUNT(*) > 3;`

## 2. Detalles que se fallan

- Nulos: **`IS NULL`**, nunca `= NULL`.
- `BETWEEN 1500 AND 2500` **incluye** los extremos. `IN (2,3)` equivale a dos `OR`.
- `UPDATE` sin `WHERE` cambia **todas** las filas.
- Falta un valor en una columna obligatoria: el `INSERT` **falla**.

> [!warning] `UPDATE` y `DELETE`, clave corregida
> La correcta es «`UPDATE` sin `WHERE` actualiza a **todos**». El test daba por buena que `DELETE … WHERE id = 10` borra «la columna», y borra la **fila**.

> [!warning] `AND` va antes que `OR`, respuesta corregida
> `estado='pendiente' OR estado='enviado' AND ciudad='Madrid' AND importe>100` devuelve **todos los pendientes**, sean de donde sean, y los **enviados** de Madrid de más de 100. Para aplicarlo a ambos hacen falta **paréntesis**.

## 3. Claves e integridad

| | Primaria | Ajena |
|---|---|---|
| Única | Sí | No |
| Nula | **No** | **Sí**, si se permite |
| Compuesta | Puede | Puede |

| Al borrar el padre | Los hijos |
|---|---|
| Nada definido | El borrado se **rechaza** |
| `ON DELETE CASCADE` | Se **borran** |
| `ON DELETE SET NULL` | Su clave pasa a **nula** |

El modelo **E/R** es de **Peter Chen** y se usa en el diseño **conceptual**. Fila = **tupla**; columna = **atributo**.

## 4. Formas normales con un ejemplo

| Forma | Prohíbe | Ejemplo que la incumple |
|---|---|---|
| **1FN** | Grupos repetitivos | `habilidad1, habilidad2, habilidad3` |
| **2FN** | Depender de **parte** de la clave | PEDIDO(id_pedido, id_producto, **precio_producto**) |
| **3FN** | Depender de otro atributo **no clave** | empleado → departamento → **nombre_departamento** |
| **FNBC** | Determinantes que no son superclave | |
| **4FN / 5FN** | Multivaluadas / de reunión | |

> [!tip] El juramento
> Cada atributo depende de **la clave** (1FN), de **toda** la clave (2FN) y de **nada más** que la clave (3FN).

En PEDIDO, la **cantidad** sí cumple la 2FN: depende del pedido **y** del producto.

## 5. Objetos

| Objeto | Idea |
|---|---|
| **Índice** | Acelera **leer**; ralentiza **escribir** y ocupa |
| **Vista** | Tabla **virtual**: guarda la consulta, no los datos |
| **Procedimiento** | Bloque guardado; da seguridad y evita repetir |
| **Cursor** | Fila a fila: **lento**. Mejor un `UPDATE` de conjunto |

SQL Server: `EXEC proc 1, 2` o `EXEC proc @b=2, @a=1`. No se pasa un valor por **posición después** de otro por nombre. Oracle: `IN`, `OUT` e `IN OUT`.

## 6. *Triggers*

| Tipo | La operación original |
|---|---|
| `BEFORE` | Ocurrirá después |
| `AFTER` | Ya ha ocurrido |
| **`INSTEAD OF`** | **Se sustituye**: si está vacío, no pasa nada |

De **DDL**: reaccionan a `CREATE` o `DROP`; mejor soporte en SQL Server que en MySQL.

## 7. Varias tablas y aislamiento

- ***Self-join***: una tabla consigo misma y **dos alias**. Con `INNER`, quien no tiene jefe **no sale**.
- `READ UNCOMMITTED`: lecturas sucias. El predeterminado en la mayoría es **`READ COMMITTED`**; en MySQL (InnoDB), `REPEATABLE READ`.
- MySQL: `BLOB` 64 KB, `MEDIUMBLOB` 16 MB, `LONGBLOB` 4 GB.

## 8. Copias con `mysqldump`

Genera un archivo de **texto con SQL**.

| Copia | Restaurar |
|---|---|
| **Una** base | Crearla vacía y `mysql -u root -p tienda < backup.sql` |
| **Todas** (`--all-databases`) | `mysql -u root -p < todo.sql`: ya trae `CREATE DATABASE` y `USE` |

## 🔑 Resumen ultra-rápido

- `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`.
- `WHERE` filas; `HAVING` grupos. `AND` antes que `OR`. `IS NULL`.
- Clave, toda la clave y nada más que la clave.
- `CASCADE` borra hijos; `SET NULL` los deja sin padre.
- `INSTEAD OF` sustituye. `mysqldump` es texto SQL.

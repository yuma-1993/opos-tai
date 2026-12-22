---
tags:
  - bloque3
  - tema3
  - sql
  - ddl
  - dml
  - dcl
  - tcl
  - transacciones
  - joins
  - triggers
  - procedimientos-almacenados
  - bases-de-datos
bloque: 3
tema: 3
titulo: "SQL: sublenguajes DDL/DML/DCL/TCL, transacciones, JOINs, triggers y procedimientos almacenados"
estado: por-repasar
importancia: 3
preguntas_examen: 2.79
---

# 🔥🔥🔥 Tema 3 · Bloque 3 — SQL

> [!abstract] De qué va este tema
> SQL es el lenguaje declarativo (con extensión procedural) para trabajar con bases de datos relacionales: se divide en cuatro sublenguajes (DDL, DML, DCL, TCL) según qué tipo de operación realizan. El tema cubre esos sublenguajes, el control de transacciones y niveles de aislamiento, las consultas (SELECT, subconsultas, JOINs, operadores de conjuntos), y los objetos programables del SGBD (triggers, procedimientos almacenados, cursores).

---

## Parte I — Qué es SQL y su ecosistema

### 1. Definición

**SQL**: lenguaje de 4ª generación (4GL) declarativo, con una extensión procedural para escribir lógica de negocio (procedimientos almacenados). Esa extensión se llama **[[SQL-PSM, PL-SQL y Transact-SQL|SQL/PSM]]** (SQL / Persistent Stored Modules), y cada fabricante la implementa con su propio dialecto: **PL/SQL** (Oracle) y **Transact-SQL** (SQL Server).

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Un lenguaje **declarativo** describe *qué* resultado se quiere, no *cómo* obtenerlo paso a paso (a diferencia de un lenguaje imperativo/procedural como C o Java, donde se detalla cada paso). SQL es declarativo en su núcleo de consulta, pero como hay lógica que no se puede expresar en una sola sentencia declarativa (bucles, condicionales, variables), se añadió una capa procedural (PL/SQL, T-SQL) para cubrir ese hueco.

### 2. [[Estándares SQL (ANSI, ISO 9075)|Estándares]]

| Estándar | Novedad principal |
|---|---|
| ANSI:86 | Primer estándar |
| ANSI-92 | Revisión grande. Es la más conocida |
| ISO 9075 SQL:1999 | SQL 3. Introduce triggers |
| ISO 9075 SQL:2003 | Introduce el objeto SEQUENCE |
| ISO 9075 SQL:2006 | XML nativo |
| ISO 9075 SQL:2008 | Sentencia TRUNCATE |
| ISO 9075 SQL:2016 | Compatibilidad JSON |

### 3. Productos (SGBD)

Oracle, Microsoft SQL Server, MySQL/MariaDB, Informix, IBM Db2, PostgreSQL, MaxDB.

### 4. [[SQLite]]: un caso especial (RDBMS no cliente/servidor)

- No es un gestor de BD, sino un **formato de fichero**.
- Es **local**, no se usa por red.
- Muy usado en Android.
- Es una **librería** (compatible ACID): permite realizar transacciones.

### 5. [[ACID (transacciones)|ACID]] y transacción

> [!important] ACID
> **A**tomicidad · **C**onsistencia · **A**islamiento · **D**urabilidad.

**Transacción**: conjunto de sentencias SQL que se tienen que hacer todas o ninguna. Procesos atómicos.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Qué falla si se pierde cada propiedad: sin **Atomicidad**, una transacción puede quedar a medias (ej. se descuenta saldo de una cuenta pero no se abona en la otra). Sin **Aislamiento**, dos transacciones concurrentes pueden ver datos intermedios inconsistentes entre sí — de ahí las lecturas sucias/no repetibles/fantasma que se explican más abajo, en los niveles de aislamiento (Parte III).

---

## Parte II — Los [[Sublenguajes SQL (DDL, DML, DCL, TCL)|sublenguajes]] de SQL

### 1. Vista general

| Sublenguaje | Nombre completo | Para qué |
|---|---|---|
| DDL | Lenguaje de Definición de Datos | Creación / borrado / modificación de **objetos** |
| DML | Lenguaje de Manipulación de Datos | Consulta / borrado / modificación / inserción de **datos** |
| DCL | Lenguaje de Control de Datos | Control del **acceso** a los datos |
| TCL | Lenguaje de Control de Transacciones | Control de transacciones (es una parte del DCL) |

La [[Reglas de Codd|Regla 5 de Codd]] ("Sublenguaje de datos completo") exige justamente que exista un lenguaje único que cubra definición, manipulación y consulta — SQL es el ejemplo que la propia regla cita.

> [!important]
> El PDF clasifica explícitamente **TCL como una parte del DCL**, no como un sublenguaje totalmente independiente — es una distinción que varía según la fuente y puede ser objeto de pregunta trampa.

> [!complemento] Complemento · Temario complementario (DESARROLLO/Temario completo B3)
> - **DQL** (*Data Query Language*, lenguaje de consulta o de interrogación): la parte de SQL dedicada **solo a recuperar** datos.
>   - Su sentencia es **`SELECT`**, con las cláusulas FROM, WHERE, ORDER BY, GROUP BY y JOIN.
>   - En la práctica **se suele considerar parte del DML**; se distingue de él porque es de **solo lectura**.
> - **DML:** SELECT, INSERT, UPDATE, DELETE y MERGE. Antes de SQL hubo otros DML: los de **IMS/DL1** y **CODASYL**.
> - **DDL:** CREATE, ALTER, DROP, TRUNCATE y, en algunos sistemas, **RENAME** (cambiar el nombre de un objeto).
> - **DCL:** `GRANT SELECT, INSERT ON Clientes TO UsuarioAnalista;` y `REVOKE DELETE ON Clientes FROM UsuarioTemporal;`. COMMIT, ROLLBACK y SAVEPOINT se incluyen a veces en el DCL y a veces en el TCL, igual que en el PDF (ver arriba).

> [!complemento] Complemento · Conocimiento general (Claude), no viene de ninguna fuente del temario
> - **`DENY`** (Transact-SQL, SQL Server) es **DCL**: **prohíbe** expresamente un permiso.
>   - Tiene **prioridad sobre GRANT**: si el usuario recibe el permiso por un rol y a la vez tiene un DENY, se le deniega.
>   - `REVOKE` solo retira un GRANT o un DENY anterior.
> - **INAP 2025:** «¿A qué tipo de comandos pertenece DENY en Transact-SQL?» → **DCL** (no DQL, DML ni TCL).

### 2. DDL — Lenguaje de Definición de Datos

| Verbo | Objetos (ejemplos del PDF) |
|---|---|
| CREATE | TABLE / INDEX / VIEW / PROCEDURE |
| DROP | SEQUENCE / FUNCTION / TYPE / TRIGGER |
| ALTER | DOMAIN / SCHEMA / ROLE |

> [!note]
> En la práctica los tres verbos (CREATE/DROP/ALTER) se pueden aplicar a cualquier tipo de objeto; el PDF simplemente reparte los ejemplos entre los tres para no repetir.

Descripción de los objetos:

| Objeto | Descripción |
|---|---|
| Table | Los objetos (tablas) en sí |
| Index | Estructura de datos que sirve para agilizar búsquedas mediante el uso de **[[Árbol B, B+ y B-estrella\|árboles B]]** |
| Domain | [[Dominio]] de valores |
| Procedure y Function | SQL/PSM |
| Triggers | Procedimientos que se ejecutan a partir de un evento |
| Schema | Forma de agrupar tablas |
| Role | Para dar de alta permisos y funcionalidades a usuarios |

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Un índice tipo **árbol B (B-tree)** organiza las claves en un árbol balanceado con varios hijos por nodo, lo que permite localizar un registro en muy pocos saltos (orden logarítmico) incluso con millones de filas, en vez de recorrerlas todas una a una (full scan).

**CONSTRAINTS** (restricciones):

| Constraint | Qué hace |
|---|---|
| PRIMARY KEY | Identifica de forma única cada fila (es una [[Claves (superclave, candidata, primaria, alternativa)\|clave candidata]] elegida como principal) |
| FOREIGN KEY | Referencia la PK de otra tabla (aplica la [[Restricciones de integridad (relacional)\|integridad referencial]]) |
| CHECK | Restringe valores según una condición (ej: `campo > 0`) |
| UNIQUE | Garantiza valores únicos; a diferencia de PK, **admite un único NULL** |

> [!example] CREATE TABLE completo
> ```sql
> CREATE TABLE distribuidores (
>   dist_id CHAR(4) NOT NULL,
>   dist_nombre VARCHAR(40),
>   sales_rep INT,
>   zip CHAR(5),
>   CONSTRAINT pk_dist_id PRIMARY KEY (dist_id),
>   CONSTRAINT fk_emp_id
>     FOREIGN KEY (sales_rep)              -- campos
>     REFERENCES empleados (empid),        -- tabla y campos
>   CONSTRAINT uniq_zip UNIQUE (zip),      -- clave candidata
>   CONSTRAINT chk_zip CHECK (zip LIKE '[0-9][0-9][0-9][0-9][0-9]')
> );
> ```

**ALTER TABLE**:

```sql
ALTER TABLE nom_tabla ADD COLUMN nom_col <tipo> <atributos>
ALTER TABLE nom_tabla ALTER COLUMN nom_col SET DEFAULT valor
ALTER TABLE nom_tabla ALTER COLUMN nom_col SET NOT NULL
ALTER TABLE nom_tabla ALTER COLUMN nom_col SET DATA TYPE <tipo>
ALTER TABLE nom_tabla DROP COLUMN nom_col
ALTER TABLE nom_tabla ADD <restriccion>
```

> [!complemento] Complemento · Conocimiento general (Claude): qué pasa con los hijos al borrar o cambiar el padre (18-12-2026)
> La `FOREIGN KEY` puede decir qué hacer con las filas **hijas** cuando se borra (`ON DELETE`) o se cambia la clave (`ON UPDATE`) de la fila **padre**. La FK va siempre en la tabla **hija** (la del lado «muchos»).
>
> | Acción | Qué hace con las filas hijas |
> |---|---|
> | `CASCADE` | Las **borra** (o les cambia la clave) junto con el padre |
> | `SET NULL` | Pone su FK a **NULL** (la columna tiene que admitir NULL) |
> | `SET DEFAULT` | Pone su FK al valor por defecto de la columna |
> | `RESTRICT` | **Rechaza** el borrado del padre si tiene hijos, en el momento |
> | `NO ACTION` | También lo rechaza (comprueba al final de la sentencia). **Es lo que se aplica si no se pone nada** |
>
> ```sql
> CREATE TABLE MOVIMIENTO (
>   id_mov    VARCHAR(8) PRIMARY KEY,
>   id_cuenta VARCHAR(5) NOT NULL,
>   CONSTRAINT fk_mov_cuenta FOREIGN KEY (id_cuenta)
>     REFERENCES CUENTA (id_cuenta)
>     ON DELETE CASCADE        -- borrar la cuenta borra sus movimientos
>     ON UPDATE CASCADE
> );
> -- añadirla o quitarla después:
> ALTER TABLE MOVIMIENTO ADD CONSTRAINT fk_mov_cuenta
>   FOREIGN KEY (id_cuenta) REFERENCES CUENTA (id_cuenta) ON DELETE SET NULL;
> ALTER TABLE MOVIMIENTO DROP CONSTRAINT fk_mov_cuenta;
> ```
>
> - Se escribe `ON DELETE CASCADE`, nunca «ON CASCADE DELETE».
> - Si se omite la columna tras `REFERENCES CUENTA`, se toma la clave primaria de CUENTA.
> - **Dialectos:** Oracle solo admite `ON DELETE CASCADE` y `ON DELETE SET NULL` (no tiene `ON UPDATE`). SQL Server admite `NO ACTION`, `CASCADE`, `SET NULL` y `SET DEFAULT`, pero no la palabra `RESTRICT`. En MySQL (InnoDB), `RESTRICT` y `NO ACTION` hacen lo mismo.
>
> **Índices** (amplía el `CREATE INDEX` de la Parte VIII):
>
> | Sentencia | Para qué |
> |---|---|
> | `CREATE INDEX idx_mov_cuenta ON MOVIMIENTO (id_cuenta);` | Agilizar búsquedas; **admite duplicados** |
> | `CREATE UNIQUE INDEX idx_iban ON CUENTA (iban);` | Agilizar y además **impedir duplicados** |
> | `DROP INDEX idx_mov_cuenta;` | Borrarlo en Oracle y PostgreSQL. En SQL Server y MySQL: `DROP INDEX idx_mov_cuenta ON MOVIMIENTO;` |
>
> El orden es `CREATE INDEX nombre ON tabla (columnas)`: el nombre del índice va antes de `ON`. La PK y `UNIQUE` ya crean su propio índice.

### 3. DML — Lenguaje de Manipulación de Datos

Sentencias: **SELECT · UPDATE · INSERT · DELETE · MERGE** (mezcla registros de una tabla sobre otra).

> [!note]
> El propio PDF apunta que **TRUNCATE podría considerarse DML** según el fabricante (aunque formalmente esté definida en DDL — ver Parte V).

### 4. DCL — Lenguaje de Control de Datos

- **GRANT**: da permisos.
- **REVOKE**: quita permisos.

> [!note]
> El PDF señala que **`CALL procedure`** algunos fabricantes lo consideran DML, no DCL — clasificación ambigua entre fuentes.

```sql
GRANT <privilegios> ON <objeto> TO <grantee> [WITH GRANT OPTION]
```
- `<privilegios>`: SELECT, UPDATE, INSERT, DELETE, ALL, USAGE (ej: para secuencias) + lista de columnas; EXECUTE (para procedimientos).
- `<objeto>`: tabla u otro objeto de BD.
- `<grantee>`: usuarios o roles.
- `WITH GRANT OPTION`: permite que el grantee delegue ese permiso a otros.

```sql
REVOKE <privilegios> ON <objeto> FROM <grantee>
```

### 5. TCL — Lenguaje de Control de Transacciones

| Sentencia | Qué hace |
|---|---|
| COMMIT | Confirma los cambios de la transacción |
| ROLLBACK | Deshace los cambios de la transacción. Previenen inconsistencias |
| SAVEPOINT | Crea un punto de salvaguarda; un ROLLBACK puede deshacer solo hasta ese punto |
| RELEASE SAVEPOINT | Quita el savepoint |
| SET TRANSACTION | Configura la transacción |
| START TRANSACTION | Empieza la transacción |
| END TRANSACTION | Finaliza la transacción |

---

## Parte III — Transacciones en profundidad

### 1. Locales vs distribuidas

Las transacciones pueden ser **locales** (1 solo SGBD) o **distribuidas** ([[Transacciones distribuidas (Two-Phase Commit, Monitor Transaccional)|two-phase commit]], entre varios sistemas).

- **Monitor Transaccional**: CICS y Tuxedo.
- En **JEE** el monitor transaccional está dentro del servidor de aplicaciones (JBoss, WebLogic, WebSphere). La API de Java para hablar con el monitor transaccional es **JTA**.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> El **two-phase commit** (commit en dos fases) es el protocolo típico para coordinar una transacción distribuida: en la fase de *preparación* el coordinador pregunta a todos los participantes si pueden confirmar su parte; solo si todos responden que sí, el coordinador ordena el *commit* definitivo a todos (si alguno falla, se ordena rollback a todos). Así se garantiza atomicidad aunque la transacción abarque varios sistemas.

### 2. [[Niveles de aislamiento y lecturas anómalas (SQL)|Niveles de aislamiento]] y bloqueos (SET TRANSACTION)

| Isolation Level | Lectura sucia | Lectura no repetible | Lectura fantasma |
|---|---|---|---|
| READ UNCOMMITTED | SI | SI | SI |
| READ COMMITTED | NO | SI | SI |
| REPEATABLE READ | NO | NO | SI |
| SERIALIZABLE | NO | NO | NO |

- **READ UNCOMMITTED**: leo datos no consolidados (no confirmados).
- **READ COMMITTED**: es el método usado por defecto.
- **REPEATABLE READ**: si tx1 consulta y tx2 cambia y hace commit, tx1 no tendrá los nuevos datos de tx2 hasta que termine su propia transacción — desde que tx1 inicia, trabaja siempre con los mismos datos.
- **SERIALIZABLE**: pone las transacciones en fila. 0% problemas de concurrencia. ↓ Rendimiento, ↑ Seguridad.

Definiciones:
- **Lectura sucia**: leer datos aún no confirmados (de otra transacción que podría hacer rollback).
- **Lectura no repetible**: si tx1 es muy larga, tx2 puede alterar los datos que usaba tx1; si tx1 vuelve a leer, los datos habrán cambiado.
- **Lectura fantasma**: no se bloquean rangos/grupos de datos, solo filas concretas. Tx1 puede recuperar un rango 1-5 y tx2 insertar un registro con valor 3 — tx1 no vería ese valor 3 al releer.

> [!important]
> Se pueden bloquear filas o columnas. **El bloqueo de tabla completa solo se consigue con SERIALIZABLE.**

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Muchos SGBD modernos (PostgreSQL, MySQL/InnoDB) no implementan estos niveles solo con bloqueos, sino con **MVCC** (Multi-Version Concurrency Control): cada transacción ve una "foto" consistente de los datos en un instante dado, sin necesidad de bloquear tanto. Esto no quita que, a mayor nivel de aislamiento, más mecanismos de control hacen falta y menor es el rendimiento en concurrencia — el trade-off rendimiento/seguridad se mantiene igual.

---

## Parte IV — Consultas SQL (DML en detalle)

### 1. SELECT

```sql
SELECT [ALL | DISTINCT] item1 AS alias, ...
FROM tabla | vista AS alias, ...
[<tipo_join> JOIN <tabla> ON <condicion_join>]
WHERE <condicion_busqueda> [AND | OR | NOT <condicion_busqueda>] ...
GROUP BY <campo(s)>
HAVING <condicion_sobre_los_grupos>
ORDER BY campo1 [ASC | DESC], ...
```

- `item1` puede ser: columna, cálculo, subconsulta, o función de agregado/escalar (SUM, MAX/MIN, AVG...).

> [!important] COUNT(*) vs COUNT(columna)
> **COUNT(\*)**: sí cuenta los nulos. **COUNT(columna)**: no cuenta los nulos de esa columna.

> [!tip]
> `GROUP BY` y `HAVING` siempre van de la mano: `HAVING` filtra sobre los grupos que ya ha formado `GROUP BY` (a diferencia de `WHERE`, que filtra filas antes de agrupar).

### 2. INSERT / UPDATE / DELETE

```sql
INSERT INTO <tabla> (col1, col2, ...) VALUES ('...', '...', ...)
INSERT INTO <tabla> (col1, col2, ...) SELECT ...

UPDATE <tabla> SET col1 = val1, col2 = val2 WHERE <condicion>
-- val puede ser: DEFAULT / NULL / resultado de una Query

DELETE FROM <tabla> WHERE <condicion>
```

> [!complemento] Complemento · Conocimiento general (Claude): predicados del WHERE, clonar tablas, fechas y FULL JOIN en MySQL
> - **Borrar o vaciar**: `DELETE FROM t;` vacía la tabla fila a fila (DML, sin `TABLE`: `DELETE FROM TABLE t` es incorrecto). `TRUNCATE TABLE t;` la vacía de golpe (DDL; MySQL, MariaDB y PostgreSQL admiten también `TRUNCATE t;`). `DROP TABLE t;` borra la tabla entera (`DROP t;` es incorrecto). `DROP DATABASE bd;` borra la base de datos entera.
> - **`IN` frente a `OR`**: `WHERE c IN (1, 300)` equivale a `WHERE c = 1 OR c = 300`. `IN` es más cómodo con muchos valores sobre la misma columna; `OR` permite mezclar columnas distintas. Ojo: «que sea 1 **y** 300» (`AND`) sobre la misma columna no devuelve nunca nada.
> - **`BETWEEN a AND b`**: rango **inclusivo** (incluye los dos extremos). Sirve para números y fechas: `WHERE fecha BETWEEN '2020-01-01' AND '2020-01-31'`. Las fechas se escriben `'AAAA-MM-DD'` y se pueden comparar con `=`, `<` o `>`.
> - **Tipos de fecha**: `DATE` (solo fecha), `DATETIME`/`TIMESTAMP` (fecha y hora), `TIME` (solo hora). Si una columna `DATETIME` tiene hora, `BETWEEN '2020-01-01' AND '2020-01-31'` deja fuera lo del día 31 después de las 00:00.
> - **Alias**: `SELECT id AS "codigo"` (la palabra `AS` es opcional; `ALIAS` no existe).
> - **Clonar una tabla (MySQL/MariaDB)**: `CREATE TABLE nueva LIKE original;` copia la **estructura completa** (índices, clave primaria, autoincremento) pero **vacía**. `CREATE TABLE nueva AS SELECT * FROM original;` copia **los datos** y las columnas, pero **no** las claves ni los índices.
> - **FULL OUTER JOIN**: **MySQL y MariaDB no lo tienen**. Se simula con `LEFT JOIN … UNION … RIGHT JOIN` (`UNION` quita los duplicados de las filas que coinciden).

### 3. [[Subconsultas SQL (correlacionada, IN, ANY-SOME-ALL)|Subconsultas]] (dentro del WHERE)

```sql
SELECT ... FROM tabla1 WHERE EXISTS (subquery)
```
→ Subconsulta **correlacionada**: hace referencia a columnas de la consulta externa/principal. Devuelve `true` si la subquery devuelve alguna fila.

```sql
WHERE col1 [NOT] IN (SELECT col2 FROM ...)
```
→ `IN` es el operador de conjuntos.

```sql
WHERE col1 <operador> ANY / SOME (SELECT col2 FROM ...)
WHERE col1 <operador> ALL (SELECT col2 FROM ...)
```
→ `<operador>`: `=`, `>=`, `<`... y también funciones de agregado.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Ejemplo de subconsulta correlacionada usando las tablas del apartado de JOINs (más abajo): `SELECT nombre FROM Autor a WHERE EXISTS (SELECT 1 FROM Libro l WHERE l.id_autor = a.id)` → devuelve los autores que tienen al menos un libro. Es "correlacionada" porque la subconsulta interna (`l.id_autor = a.id`) depende de la fila actual de la consulta externa (`a`), así que se re-evalúa por cada fila.

### 4. [[Tipos de JOIN (CROSS, INNER, LEFT, RIGHT, FULL, NATURAL)|JOINs]]

```
... <tipo_join> JOIN <tabla> ON <condiciones>
```

Ejemplo usado como referencia (Autor 1:N Libro):

**Autor**

| id | nombre |
|---|---|
| 1 | dani |
| 2 | pepe |
| 3 | luis |

**Libro**

| id | titulo | id_autor |
|---|---|---|
| 10 | xx | 1 |
| 20 | yy | 2 |

| Tipo de JOIN | Qué devuelve | Filas en el ejemplo |
|---|---|---|
| CROSS JOIN | = `FROM tabla1, tabla2`. Producto cartesiano de las tablas | 6 |
| [INNER] JOIN | Solo las filas coincidentes según la condición | 2 |
| LEFT [OUTER] JOIN | Todas las filas de la tabla izquierda; los campos de la derecha valen NULL si no cumplen la condición. El nº de filas resultante es el nº de filas de la tabla izquierda | 3 |
| RIGHT [OUTER] JOIN | Igual que LEFT pero manda la tabla derecha | 2 |
| FULL [OUTER] JOIN | Manda las dos tablas y rellena con NULL donde una tabla no cumple la condición | 3 |
| NATURAL JOIN | Cuando los campos de ambas tablas tienen el mismo nombre, el propio gestor hace el match automáticamente | — |

> [!example] Fórmula del FULL JOIN
> `reg FULL = reg INNER + (reg LEFT − reg INNER) + (reg RIGHT − reg INNER)` → en el ejemplo: `2 + (3−2) + (2−2) = 2 + 1 + 0 = 3`.

> [!tip]
> σ/Π de las [[Operaciones básicas del álgebra relacional|operaciones básicas del álgebra relacional]] (Tema 1.2) tienen su equivalente aquí: el JOIN de SQL se traduce internamente a un producto cartesiano (×) filtrado (σ) — es literalmente la operación de "join" del [[Álgebra relacional vs Cálculo relacional|álgebra relacional]].

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Los JOIN son la razón de ser de un modelo normalizado: al separar los datos en varias tablas para evitar redundancia ([[Normalización]]), es necesario recomponerlos en tiempo de consulta uniendo tablas por sus claves foráneas — es el coste que se paga a cambio de eliminar la redundancia.

### 5. [[Operadores de conjuntos SQL (UNION, INTERSECT, EXCEPT)|Operadores de conjuntos]] (UNION / INTERSECT / EXCEPT)

```sql
<select lista_cols>
UNION [ALL]
<select lista_cols>
```

- Requisito: las queries deben ser **compatibles** — mismo nº de columnas y mismo tipo.
- `UNION ALL` **no elimina** filas duplicadas (a diferencia de `UNION` a secas).
- `EXCEPT` e `INTERSECT` son también operadores de conjuntos, con el mismo requisito de compatibilidad.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> `UNION ALL` suele ser más rápido que `UNION` precisamente porque no tiene que hacer el paso extra de comprobar y eliminar duplicados.

### 6. [[MERGE (UPSERT)|MERGE]]

Fusiona una tabla origen (**source**) sobre una tabla destino (**target**) en base a una condición de búsqueda:

- Si un registro existe en las dos tablas → se **actualiza** el destino.
- Si un registro existe solo en el origen → se **inserta** en el destino.

```sql
MERGE INTO <nom_tabla_target>
USING <nom_tab_source>
ON <condicion_busqueda>
WHEN MATCHED
  THEN UPDATE SET col1 = ...
WHEN NOT MATCHED
  THEN INSERT (col1, ...) VALUES (..., ...)
```

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Esta operación es conocida coloquialmente como **UPSERT** (UPDATE + INSERT) en muchos entornos, aunque MERGE es la sentencia estándar SQL para esa lógica.

---

## Parte V — [[TRUNCATE]] en profundidad

> [!important] TRUNCATE — puntos clave del PDF
> - No se borra la tabla para después crearla (según el último examen de GSI oficial referenciado en el PDF).
> - Hace un borrado rápido, marcando zonas de memoria de golpe (extents = data pages).
> - **Se salta los controles** que sí respeta la sentencia DELETE.
> - Deja intactos nombres de columnas, índices y estructuras — la estructura de la tabla persiste.
> - En **Oracle** hace COMMIT automáticamente, por lo que **no se puede deshacer**.
> - No se quedan registros en el fichero de log.
> - **No usa WHERE** (borra todas las filas siempre).
> - En **MySQL** necesitas tener privilegio de **DROP**, porque internamente sí borra la tabla y la vuelve a crear.

> [!note]
> El propio PDF presenta a la vez "no se borra la tabla para crearla de nuevo" (afirmación general) y "en MySQL sí borra y crea de nuevo" (comportamiento específico de ese SGBD) — se han transcrito ambas afirmaciones literalmente tal como aparecen en la fuente, sin resolver la aparente tensión entre ellas.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> En muchos SGBD (ej. MySQL, SQL Server), TRUNCATE también reinicia los contadores de las columnas autoincrementales/IDENTITY a su valor inicial, algo que DELETE no hace.

---

## Parte VI — [[Trigger (disparador) SQL|Triggers]] (disparadores)

**Triggers**: lógica de negocio con 1 o N sentencias que se ejecuta a partir de un evento sobre determinados objetos.

Pseudotablas / pseudorregistros según el momento del cambio:

| Momento | Oracle | MS SQL Server |
|---|---|---|
| Antes del cambio | Old | Deleted |
| Después del cambio | New | Inserted |

Restricciones:
- No aceptan parámetros.
- No pueden usar START TRANSACTION / COMMIT / ROLLBACK — no se puede meter una transacción dentro de un trigger.

Tipos: de fila o de sentencia. ¿Cuándo se disparan?

- **AFTER** o **BEFORE** + **INSTEAD OF** → combinados con **INSERT / UPDATE / DELETE**.

> [!example]
> ```sql
> CREATE TRIGGER auditar_phone_book
>   AFTER UPDATE ON phone_book FOR EACH ROW
> BEGIN
>   -- FOR EACH STATEMENT: se ejecutaría una vez por sentencia, no por registro
>   INSERT INTO phone_book_auditoria (col1, ...)
>   VALUES (auditoria_seq.nextval, 'UPDATE', OLD.col1, OLD.col2, NEW.col1, NEW.col2, SYSDATE);
> END;
> ```

> [!important]
> **INSTEAD OF** anula la sentencia disparadora y solo tiene efecto el cuerpo del trigger. Ejemplo de uso: seguridad, convertir un DELETE en un INSERT en una tabla de auditoría.

> [!complemento] Cabecera ANSI, errores en el trigger y eventos programados (conocimiento general de Claude: no viene del PDF; INAP 2019, 2024 y 2025)
> - **Cabecera ANSI:** `CREATE TRIGGER nombre {BEFORE | AFTER | INSTEAD OF} {INSERT | DELETE | UPDATE [OF columna]} ON tabla [REFERENCING OLD AS … NEW AS …] [FOR EACH ROW | FOR EACH STATEMENT] [WHEN (condición)]`.
>   - Bien: `CREATE TRIGGER Validar_salario BEFORE UPDATE OF Salario ON Empleados` y `CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento`.
>   - Mal: `ON TABLE`, `OF TABLE`, `IN Empleados`, `CREATE NEW TRIGGER`, o el momento (`BEFORE`) detrás de la tabla.
> - **Si un trigger da error, se cancela también la sentencia que lo disparó**, y sus cambios se deshacen. No hay que programar esa cancelación. Por eso «un error en el trigger no cancela automáticamente la operación» es la **INCORRECTA**.
> - **Eventos** (MySQL/MariaDB): tareas que el SGBD ejecuta solo en un **momento programado**. Es el «cron» de la base de datos, frente al trigger, que salta con un INSERT, UPDATE o DELETE.
>   ```sql
>   CREATE EVENT limpiar_logs
>     ON SCHEDULE EVERY 1 DAY STARTS '2027-01-01 03:00:00'   -- o: ON SCHEDULE AT <fecha y hora>
>     ON COMPLETION NOT PRESERVE                            -- valor por defecto
>     DO DELETE FROM logs WHERE fecha < NOW() - INTERVAL 30 DAY;
>   ```
>   - La temporalidad va en **`ON SCHEDULE`**: `AT` para una sola vez, `EVERY` para repetir.
>   - Con **`ON COMPLETION NOT PRESERVE`**, que es lo que se aplica si no se dice nada, **el evento se borra solo** cuando ya no le quedan ejecuciones. Con `PRESERVE` se conserva. «Hay que eliminarlo manualmente» es la **INCORRECTA** (INAP 2024 PI).
>   - Necesita el planificador activo: `SET GLOBAL event_scheduler = ON;`.
> - Sobre las anomalías de concurrencia: las reales son las **sucias, no repetibles y fantasma**. «Lecturas hundidas» no existe (INAP 2022).

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Usos típicos de los triggers, más allá de la auditoría del ejemplo: aplicar reglas de negocio complejas que un simple CHECK no puede expresar, mantener datos derivados/agregados sincronizados automáticamente, o replicar cambios hacia otra tabla/sistema.

---

## Parte VII — [[Procedimiento almacenado (Stored Procedure)|Procedimientos almacenados]] y [[Cursor (SQL)|cursores]]

**PROCEDURES**: son scripts de base de datos. Lógica de negocio que se ejecuta (`CALL`) en el ámbito del SGBD. Aceptan parámetros de entrada, salida y entrada/salida, pero **a diferencia de las funciones, los procedimientos no retornan valor**.

```sql
CREATE PROCEDURE <nom_proc> (IN | OUT | INOUT <nom_param> <tipo>, ...)
LANGUAGE ________
AS $$
BEGIN
  -- SELECT/CURSOR ... FOR UPDATE
  -- IF / CASE
  ...
  COMMIT;
END;
$$
```

> [!example] Cursores
> Un **cursor** es un objeto que permite recorrer el resultado de una sentencia. Un `DataReader` (.NET) y un `ResultSet` (JDBC), por debajo, son cursores.
> ```sql
> var_reg cursor_tabla%ROWTYPE; -- define la variable con la estructura del cursor cursor_tabla
> ...
> FETCH cursor_tabla INTO var_reg;
> ...
> ```

Si se llena el registro (log) de transacciones, la sentencia que se está ejecutando falla y se deshace la operación.

Cuando se hacen operaciones de inserción, actualización o borrado, se pueden hacer por bloques de X registros, con `LIMIT`, `ROWID`, etc.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Los cursores procesan fila a fila, lo contrario del enfoque "por conjuntos" (set-based) que es natural en SQL — por eso suelen ser más lentos que una sentencia SQL equivalente que opere sobre todo el conjunto de filas a la vez. Se usan cuando la lógica realmente necesita tratar cada fila de forma distinta (no siempre es posible expresarlo en una sola sentencia declarativa).

---

## Parte VIII — Otras sentencias útiles

```sql
EXPLAIN PLAN
```
→ [[EXPLAIN PLAN|Sentencia]] que muestra el **plan de ejecución** que va a seguir el SGBD, para sentencias SELECT, INSERT, UPDATE y DELETE. Es la secuencia de operaciones que realiza el SGBD.

```sql
CREATE INDEX <nom_indice> ON <nom_tabla> (<nom_campo1>, <nom_campo2>);

CREATE VIEW <nom_vista> AS <sentencia_select> [WITH CHECK OPTION]
-- WITH CHECK OPTION: no permite insertar ni actualizar registros si no cumplen la sentencia de la vista

CALL <nom_procedure> [(<lista_params>)]   -- separador de parámetros: ","
EXEC <nom_procedure> <lista_params>        -- separador de parámetros: ","
```

`CREATE INDEX` es lo que materializa físicamente el mecanismo de [[Tipos de acceso a ficheros (secuencial, directo, indexado, ISAM)|acceso indexado o ISAM]] descrito en Bloque 2, normalmente implementado con el árbol B/B+ mencionado en la Parte II.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> La sintaxis de `EXPLAIN PLAN` varía por SGBD: MySQL y PostgreSQL usan `EXPLAIN <sentencia>`; Oracle usa `EXPLAIN PLAN FOR <sentencia>` y luego consulta el resultado con `DBMS_XPLAN`.
>
> Ejemplo de [[Vista (VIEW) SQL|WITH CHECK OPTION]]: si `CREATE VIEW empleados_madrid AS SELECT * FROM empleados WHERE ciudad = 'Madrid' WITH CHECK OPTION`, un `INSERT` a través de esa vista con `ciudad = 'Barcelona'` sería rechazado, porque no cumpliría la condición `WHERE` que define la vista.

---

## Parte IX — SQL de supuesto práctico (complemento)

> [!complemento] Complemento · Conocimiento general (Claude), no viene de ninguna fuente del temario
> Añadido el 30-11-2026. En **todos** los supuestos I (2018–2025) hay de 2 a 4 preguntas de escribir SQL sobre el modelo del enunciado, con cuatro sentencias casi iguales. Aquí están los **patrones** que piden y los **errores** con los que construyen los distractores. Ver `Especificaciones/Supuestos prácticos - análisis.md`.

### 1. Patrones que se repiten

> [!complemento] Complemento · Conocimiento general (Claude)
> | Lo que piden | Sentencia correcta | Distractores típicos |
> |---|---|---|
> | Contar por grupo | `SELECT id_programa, COUNT(*) FROM MATRICULA GROUP BY id_programa;` | `GROUP id_programa` (sin `BY`); falta el `GROUP BY` con una columna no agregada; `SUM(*)` (no existe: `SUM` necesita columna) |
> | Filtrar por un agregado | `… GROUP BY IdOpositor HAVING COUNT(IdSolicitud) > 1` | `WHERE COUNT(…) > 1` (no se pueden poner agregados en `WHERE`); `HAVING` antes de `GROUP BY`; usar en `WHERE` el alias del `SELECT` |
> | Solo los que tienen relacionados | `SELECT … FROM ALUMNO INNER JOIN MATRICULA ON ALUMNO.id_alumno = MATRICULA.id_alumno` (o `WHERE id_alumno IN (SELECT id_alumno FROM MATRICULA)`) | `FROM A, B` sin condición (producto cartesiano); `IN MATRICULA` (sin subconsulta); referenciar una tabla que no está en el `FROM` |
> | Los que **no** tienen relacionados (antijoin) | `SELECT C.NIF FROM Ciudadano C LEFT JOIN Inscripcion I ON C.NIF = I.NIF WHERE I.NIF IS NULL` | `INNER JOIN … IS NULL` (nunca devuelve nada); `LEFT JOIN` sin el `WHERE … IS NULL` (devuelve todos) |
> | Lo mismo con subconsulta | `… WHERE NOT EXISTS (SELECT 1 FROM Inscripcion I WHERE I.NIF = C.NIF)` o `WHERE NIF NOT IN (SELECT NIF FROM Inscripcion)` | `NOT IN` falla si la subconsulta devuelve algún `NULL` (no devuelve filas) |
> | Todas las filas de un lado, con su recuento | `SELECT C.nombre, COUNT(T.id) FROM TramoCalle T RIGHT JOIN Calle C ON … GROUP BY C.id, C.nombre` | Confundir de qué lado se conservan las filas. `COUNT(T.id)` da 0 si no hay tramos (`COUNT(*)` daría 1) |
> | Traducir códigos a texto | `SELECT IdProceso, CASE IdFormaAcceso WHEN 'L' THEN 'Ingreso Libre' WHEN 'P' THEN 'Promoción Interna' END AS FormaAcceso FROM Proceso` | `IF … THEN … ENDIF` (no es SQL de consulta), `SWITCH` (Access), `IIF` (SQL Server/Access, y no en esa forma) |
> | Empieza por… | `WHERE DNI LIKE '3%'` | `= 3*`, `IN ('3.')` |
> | No termina en .pdf | `WHERE Denominacion NOT LIKE '%.pdf'` | `NOT LIKE 'pdf'` (sin comodín solo es igual a `'pdf'`) |
> | Subir un 10 % | `UPDATE Ejercicio SET Duracion = Duracion * 1.1;` | `UPDATE TABLE …`, `UPDATE … FROM`, `+ 10%`, `*=` |
> | Insertar | `INSERT INTO T (Codigo, Denominacion) VALUES ('TAI', 'Técnico…');` | `INSERT TO`; textos sin comillas; comilla sin cerrar (`'TAI,`) |
> | Crear tabla | `CREATE TABLE T (id BIGINT PRIMARY KEY, txt VARCHAR(2000));` | `CREATE T (…)`, `CREATE NEW TABLE`, `CREATE TABLE T AS (…)` (`AS` va seguido de un `SELECT`) |
> | Tabla con PK y FK | `…, PRIMARY KEY (idAula), FOREIGN KEY (idEdificio) REFERENCES Edificio (idEdificio))` | Olvidar la PK o la FK |
> | Sin duplicados + búsquedas rápidas | `ALTER TABLE ALUMNO ADD CONSTRAINT dni_unique UNIQUE (dni);` | `CREATE INDEX` sin `UNIQUE` (no impide duplicados); `MODIFY … PRIMARY KEY` (ya hay PK); una vista con `DISTINCT` |
> | Borrar tabla entera | `DROP TABLE PruebaOLD` | `TRUNCATE` (vacía, pero la tabla sigue), `DELETE TABLE`, `ERASE TABLE` |
>
> - **Comodines de `LIKE`**: `%` = cualquier secuencia (también vacía); `_` = **exactamente un** carácter. `ESCAPE '\'` para buscar un `%` literal. Los rangos `[0-9]` solo existen en SQL Server (el ejemplo de CHECK de la Parte II es T-SQL).
> - **Comillas**: simples `'…'` = **texto**; dobles `"…"` = **identificador** (nombre de tabla o columna) en el estándar y en Oracle.
> - **`UNIQUE` crea un índice único** automáticamente (Oracle, MySQL, SQL Server). Por eso es la respuesta a «sin duplicados **y** máximo rendimiento».
> - Las funciones `COALESCE(a, b)` (primer no nulo) y `CASE` son **ANSI**; `NVL` (Oracle), `ISNULL` (SQL Server) e `IFNULL` (MySQL) son de cada fabricante.

### 2. Diferencias entre dialectos (Oracle, SQL Server, MySQL)

> [!complemento] Complemento · Conocimiento general (Claude)
> | Necesidad | ANSI | **Oracle** (19c) | **SQL Server** (T-SQL) | **MySQL** |
> |---|---|---|---|---|
> | Autonumérico | `GENERATED … AS IDENTITY` | `CREATE SEQUENCE` + `seq.NEXTVAL`, o `GENERATED ALWAYS AS IDENTITY` (12c+) | `IDENTITY(1,1)` | `AUTO_INCREMENT` |
> | Primeras N filas | `FETCH FIRST 10 ROWS ONLY` | `FETCH FIRST …` (12c+) o `WHERE ROWNUM <= 10` | `SELECT TOP 10 …` | `LIMIT 10` |
> | Texto variable | `VARCHAR(n)` | **`VARCHAR2(n)`**; números `NUMBER(p,s)` | `VARCHAR`/`NVARCHAR` | `VARCHAR` |
> | Concatenar | `a \|\| b` | `\|\|` o `CONCAT(a,b)` | `+` o `CONCAT` | `CONCAT(a,b)` |
> | Fecha actual | `CURRENT_DATE` | `SYSDATE` | `GETDATE()` | `NOW()` |
> | Nulo → valor | `COALESCE` | `NVL`, `NVL2`, `DECODE` | `ISNULL` | `IFNULL` |
> | Tabla «vacía» para calcular | — | `SELECT … FROM DUAL` | `SELECT 1+1` sin `FROM` | sin `FROM` o `DUAL` |
> | Lenguaje procedimental | SQL/PSM | **PL/SQL** | **Transact-SQL** | SQL/PSM propio |
> | `UNIQUE` con nulos | — | Admite **varios** NULL | Admite **un solo** NULL | Admite varios NULL |

### 3. Oracle: secuencias, usuarios y permisos

> [!complemento] Complemento · Conocimiento general (Claude)
> ```sql
> CREATE SEQUENCE seq_matricula START WITH 1 INCREMENT BY 1 [NOCACHE] [NOCYCLE];
> INSERT INTO MATRICULA (id_matricula, …) VALUES (seq_matricula.NEXTVAL, …);
> SELECT seq_matricula.CURRVAL FROM DUAL;       -- último valor dado en la sesión
>
> CREATE USER EDUCA_USER IDENTIFIED BY "Clave_Segura1";
> GRANT CREATE SESSION TO EDUCA_USER;           -- sin esto no puede ni conectarse
> GRANT SELECT, INSERT ON ALUMNO TO EDUCA_USER;
> ALTER USER EDUCA_USER ACCOUNT UNLOCK;
> ```
> - Secuencias: la sintaxis es **`START WITH` / `INCREMENT BY`** (pregunta 3 de PI 2025). `START 1`, `BEGIN WITH`, `STEP` e `INIT/NEXT` no existen. Una secuencia **no garantiza ausencia de huecos** (caché, *rollbacks*), pero sí **unicidad** con concurrencia.
> - Usuarios: `CREATE USER … IDENTIFIED BY …` (pregunta R5 de 2025). `REGISTER USER`, `ADD USER` y `NEW USER` no existen. En **MySQL** la forma es `CREATE USER 'u'@'host' IDENTIFIED BY 'clave';`.
> - En Oracle, **la cadena vacía `''` es NULL**, y el DDL hace ***commit* implícito**.

### 4. SQL Server: procedimientos con parámetros

> [!complemento] Complemento · Conocimiento general (Claude)
> ```sql
> CREATE PROCEDURE calcularTarifa @idZona INT, @Minutos INT     -- también CREATE PROC
> AS
> BEGIN
>     SELECT … WHERE idZona = @idZona;
> END;
>
> EXECUTE calcularTarifa 1, 50;                          -- por posición
> EXECUTE calcularTarifa @idZona = 1, @Minutos = 50;     -- por nombre
> EXECUTE calcularTarifa @Minutos = 50, @idZona = 1;     -- por nombre, en cualquier orden
> EXECUTE calcularTarifa @Minutos = 50, 1;               -- ✗ INCORRECTA
> ```
> - Los parámetros llevan **`@`** y su **tipo**. `CREATE PROCED` no existe.
> - Regla: si un parámetro va **por nombre**, **todos los siguientes** también tienen que ir por nombre.
> - En Oracle (PL/SQL) se escribiría `CREATE OR REPLACE PROCEDURE calcularTarifa (p_idZona IN NUMBER, p_minutos IN NUMBER) IS BEGIN … END;` y se llamaría con `EXEC calcularTarifa(1, 50);` o `CALL`.

### 5. MySQL: carga masiva desde CSV

> [!complemento] Complemento · Conocimiento general (Claude)
> `LOAD DATA LOCAL INFILE 'inscripciones.csv' INTO TABLE Inscripcion FIELDS TERMINATED BY ';' LINES TERMINATED BY '\n' IGNORE 1 ROWS;`
> `LOCAL` = el fichero está en el **cliente**. `IGNORE 1 ROWS` se salta la cabecera. Salió en 2018. En SQL Server el equivalente es `BULK INSERT`; en PostgreSQL, `COPY`.

### 6. PL/SQL escrito (Oracle)

> [!complemento] Complemento · Conocimiento general (Claude), «segundo círculo»
> Añadido el 30-11-2026. **Todavía no ha salido** escrito en un supuesto, pero el stack de 2025 es **Oracle 19c**, y PL/SQL ya salió como concepto en 2022. La Parte VII trae la plantilla genérica de SQL/PSM; aquí está la sintaxis de Oracle.
>
> **Estructura de un bloque** (las secciones `DECLARE` y `EXCEPTION` son opcionales):
> ```sql
> DECLARE
>     v_nombre   ALUMNO.nombre%TYPE;          -- mismo tipo que la columna
>     r_alumno   ALUMNO%ROWTYPE;              -- registro con la estructura de la fila
>     v_total    NUMBER := 0;                 -- asignación con :=
> BEGIN
>     SELECT nombre INTO v_nombre FROM ALUMNO WHERE id_alumno = 7;   -- SELECT … INTO: exactamente 1 fila
>     DBMS_OUTPUT.PUT_LINE('Hola ' || v_nombre);                     -- imprimir (SET SERVEROUTPUT ON)
> EXCEPTION
>     WHEN NO_DATA_FOUND THEN  DBMS_OUTPUT.PUT_LINE('No existe');    -- SELECT INTO sin filas
>     WHEN TOO_MANY_ROWS THEN  DBMS_OUTPUT.PUT_LINE('Más de una');   -- SELECT INTO con varias
>     WHEN OTHERS THEN         RAISE;                                -- cualquier otra
> END;
> /
> ```
>
> | Elemento | Sintaxis de Oracle |
> |---|---|
> | Condicional | `IF c THEN … ELSIF c2 THEN … ELSE … END IF;` (ojo: **`ELSIF`**, no `ELSEIF`) · `CASE … WHEN … THEN … END CASE;` |
> | Bucles | `LOOP … EXIT WHEN c; END LOOP;` · `WHILE c LOOP … END LOOP;` · `FOR i IN 1..10 LOOP … END LOOP;` |
> | Cursor explícito | `CURSOR c IS SELECT …;` → `OPEN c; FETCH c INTO r; EXIT WHEN c%NOTFOUND; CLOSE c;` |
> | Cursor en un `FOR` (abre, recorre y cierra solo) | `FOR r IN (SELECT * FROM ALUMNO) LOOP … r.nombre … END LOOP;` |
> | Atributos de un cursor | `%FOUND`, `%NOTFOUND`, `%ROWCOUNT`, `%ISOPEN`. `SQL%ROWCOUNT` = filas afectadas por el último DML |
> | Error propio | `RAISE_APPLICATION_ERROR(-20001, 'Mensaje');` (códigos de **−20000 a −20999**) |
> | Excepción propia | `e_saldo EXCEPTION;` … `RAISE e_saldo;` … `WHEN e_saldo THEN …` |
>
> ```sql
> CREATE OR REPLACE PROCEDURE alta_matricula (p_alumno IN NUMBER, p_programa IN NUMBER, p_id OUT NUMBER) IS
> BEGIN
>     INSERT INTO MATRICULA (id_matricula, id_alumno, id_programa)
>     VALUES (seq_matricula.NEXTVAL, p_alumno, p_programa)
>     RETURNING id_matricula INTO p_id;
>     COMMIT;
> END alta_matricula;
>
> CREATE OR REPLACE FUNCTION num_matriculas (p_alumno IN NUMBER) RETURN NUMBER IS
>     v NUMBER;
> BEGIN
>     SELECT COUNT(*) INTO v FROM MATRICULA WHERE id_alumno = p_alumno;
>     RETURN v;                                   -- la función DEBE devolver un valor
> END;
> -- Uso: SELECT nombre, num_matriculas(id_alumno) FROM ALUMNO;
> -- Procedimiento: EXEC alta_matricula(7, 3, :id);   o   BEGIN alta_matricula(7, 3, v_id); END;
>
> CREATE OR REPLACE TRIGGER trg_alumno_bi
> BEFORE INSERT ON ALUMNO
> FOR EACH ROW
> BEGIN
>     :NEW.dni := UPPER(:NEW.dni);                -- :NEW / :OLD en triggers de fila
>     IF :NEW.fecha_alta IS NULL THEN :NEW.fecha_alta := SYSDATE; END IF;
> END;
> ```
> - **Procedimiento frente a función**: la función lleva `RETURN tipo` en la cabecera, **devuelve un valor** y se puede usar dentro de un `SELECT`. El procedimiento devuelve datos solo con parámetros `OUT`/`IN OUT` y se llama como sentencia.
> - En un trigger: `:NEW` (valores nuevos; en `INSERT` y `UPDATE`) y `:OLD` (valores anteriores; en `UPDATE` y `DELETE`). En un trigger `BEFORE` se puede **modificar `:NEW`**. Un trigger de fila (`FOR EACH ROW`) **no puede consultar la tabla que lo dispara** (error de «tabla mutante»).
> - **Paquete** (`PACKAGE`): agrupa procedimientos, funciones, tipos y variables. Tiene especificación (`CREATE PACKAGE`, la parte pública) y cuerpo (`CREATE PACKAGE BODY`). Se llaman con `paquete.proc(…)`.
> - **T-SQL (SQL Server) para comparar**: variables con `@` (`DECLARE @v INT; SET @v = 1;`), `PRINT`, `BEGIN TRY … END TRY BEGIN CATCH … END CATCH`, `RAISERROR`/`THROW`, sin `%TYPE`, y en los triggers las pseudotablas **`inserted` / `deleted`**.

---

## 🧩 Ampliación (10-12-2026)

> [!complemento] Funciones y órdenes sueltas de SQL · conocimiento general de Claude
> | Elemento | Qué hace |
> |---|---|
> | `NULLIF(a, b)` | Devuelve **NULL si son iguales**; si no, `a` |
> | `COALESCE(a, b, …)` | Devuelve el **primero que no es NULL** |
> | `ROW_NUMBER()` | Numera sin repetir: 1, 2, 3, 4 |
> | `RANK()` | Con empate repite y **salta**: 1, 2, 2, **4** |
> | `DENSE_RANK()` | Con empate repite y **no salta**: 1, 2, 2, **3** |
> | `WITH RECURSIVE` | CTE recursiva (jerarquías). En SQL Server y Oracle se escribe solo `WITH` |
> | `INFORMATION_SCHEMA` | Vistas **estándar** con los metadatos (`TABLES`, `COLUMNS`…). Oracle no lo tiene: usa `ALL_TABLES`… |
> | `DBCC CHECKIDENT` | SQL Server: ver o **reiniciar** el valor de una columna IDENTITY |
> | Disparador `LOGON` | SQL Server y Oracle: se dispara al **iniciar sesión** |
>
> > [!example] Evitar la división entre cero
> > `SELECT total / NULLIF(unidades, 0)` → si `unidades` es 0, el resultado es NULL en vez de un error.

---

## 🔑 Resumen ultra-rápido (para repaso)

- 🧩 RANK salta (1,2,2,4); DENSE_RANK no (1,2,2,3); ROW_NUMBER no repite.
- 🧩 NULLIF: iguales → NULL. COALESCE: primero no nulo. `DBCC CHECKIDENT` reinicia un IDENTITY.
- SQL: 4GL declarativo + extensión procedural (SQL/PSM = PL/SQL en Oracle, Transact-SQL en SQL Server).
- Hitos de estándares: ANSI-92 (el más conocido), SQL:1999 (triggers), SQL:2003 (SEQUENCE), SQL:2006 (XML), SQL:2008 (TRUNCATE), SQL:2016 (JSON).
- SQLite: no es un SGBD, es un formato de fichero/librería local, ACID, muy usado en Android.
- ACID = Atomicidad, Consistencia, Aislamiento, Durabilidad. Transacción = todo o nada.
- 4 sublenguajes: DDL (objetos), DML (datos), DCL (accesos), TCL (transacciones — parte del DCL según esta fuente).
- DDL: CREATE/DROP/ALTER sobre TABLE, INDEX (árbol B), DOMAIN, PROCEDURE/FUNCTION, TRIGGER, SCHEMA, ROLE. Constraints: PK, FK, CHECK, UNIQUE (admite un NULL).
- DML: SELECT, UPDATE, INSERT, DELETE, MERGE. TRUNCATE podría considerarse DML según fabricante.
- DCL: GRANT/REVOKE (privilegios, objeto, grantee, WITH GRANT OPTION = delegación).
- TCL: COMMIT/ROLLBACK, SAVEPOINT/RELEASE SAVEPOINT, SET/START/END TRANSACTION.
- 🧩 DQL = SELECT (solo lectura; suele contarse dentro del DML). RENAME = DDL. DML históricos: IMS/DL1 y CODASYL. **DENY (T-SQL) = DCL**, prohíbe y tiene prioridad sobre GRANT.
- Transacciones locales (1 SGBD) vs distribuidas (two-phase commit). Monitor transaccional: CICS, Tuxedo; en JEE, dentro del servidor de apps, API JTA.
- Niveles de aislamiento (de menos a más seguro): READ UNCOMMITTED (todo falla) → READ COMMITTED (por defecto) → REPEATABLE READ → SERIALIZABLE (0% concurrencia, único que bloquea tabla completa).
- Lectura sucia (no confirmado) / no repetible (cambia entre 2 lecturas) / fantasma (aparecen filas nuevas en un rango).
- SELECT: FROM/JOIN → WHERE → GROUP BY → HAVING → ORDER BY. COUNT(*) cuenta nulos, COUNT(columna) no.
- Subconsultas: EXISTS (correlacionada), IN (conjuntos), ANY/SOME/ALL + comparador.
- JOINs: CROSS (cartesiano) > LEFT/RIGHT (todas de un lado + NULL) > FULL (todas + NULL de ambos) > INNER (solo coincidencias). FULL = INNER + (LEFT−INNER) + (RIGHT−INNER). NATURAL: empareja por nombre de columna automáticamente.
- UNION requiere queries compatibles (mismo nº columnas y tipo); UNION ALL no elimina duplicados. INTERSECT/EXCEPT también son operadores de conjuntos.
- MERGE: fusiona source sobre target — MATCHED → UPDATE, NOT MATCHED → INSERT.
- TRUNCATE: rápido, sin WHERE, se salta controles, mantiene estructura, sin log, autocommit en Oracle (irreversible); en MySQL necesita privilegio DROP.
- Triggers: BEFORE/AFTER/INSTEAD OF + INSERT/UPDATE/DELETE, FOR EACH ROW/STATEMENT. No aceptan parámetros ni pueden gestionar transacciones. INSTEAD OF anula la sentencia original.
- Procedimientos: no retornan valor (a diferencia de funciones), parámetros IN/OUT/INOUT, se invocan con CALL. Cursores recorren resultados fila a fila (DataReader/ResultSet por debajo).
- EXPLAIN PLAN: plan de ejecución del SGBD. CREATE VIEW ... WITH CHECK OPTION: bloquea inserts/updates que no cumplan el filtro de la vista.
- 🧩 Supuesto: agregado en `HAVING`, nunca en `WHERE`; `GROUP BY` con todas las columnas no agregadas; `SUM(*)` no existe. Antijoin = `LEFT JOIN … WHERE B.k IS NULL` ≈ `NOT EXISTS` (`NOT IN` falla con NULL). `CASE … WHEN … THEN … END` (ANSI; `IIF`/`SWITCH` no lo son). `LIKE`: `%` = cualquier secuencia, `_` = un carácter. Comillas simples = texto, dobles = identificador.
- *(Complemento)* `DELETE FROM t` (DML, sin TABLE) · `TRUNCATE [TABLE] t` (DDL) · `DROP TABLE t` · `DROP DATABASE bd`. `IN (a,b)` = `= a OR = b`. `BETWEEN` incluye los extremos. `DATE` vs `DATETIME`. `CREATE TABLE n LIKE o` = estructura vacía; `AS SELECT` = datos sin claves ni índices. MySQL/MariaDB no tienen FULL JOIN: LEFT UNION RIGHT.
- 🧩 `UNIQUE` = sin duplicados + índice único. `DROP` borra la tabla; `TRUNCATE` la vacía. `CREATE TABLE … AS` va seguido de un `SELECT`.
- 🧩 Dialectos: autonumérico SEQUENCE/IDENTITY (Oracle), IDENTITY(1,1) (SQL Server), AUTO_INCREMENT (MySQL); límite FETCH FIRST/ROWNUM, TOP, LIMIT; VARCHAR2, NVL, DUAL, SYSDATE (Oracle).
- 🧩 Oracle: `CREATE SEQUENCE s START WITH 1 INCREMENT BY 1`, `s.NEXTVAL`; `CREATE USER u IDENTIFIED BY p` + `GRANT CREATE SESSION`. SQL Server: `CREATE PROCEDURE p @a INT, @b INT`; `EXEC p 1, 50` o por nombre; tras uno por nombre, todos por nombre. MySQL: `LOAD DATA LOCAL INFILE … FIELDS TERMINATED BY ';' IGNORE 1 ROWS`.
- 🧩 PL/SQL: `DECLARE … BEGIN … EXCEPTION … END; /`; `%TYPE`, `%ROWTYPE`, `:=`; `SELECT … INTO` (sin filas → `NO_DATA_FOUND`; varias → `TOO_MANY_ROWS`); `IF … ELSIF … END IF`; `FOR r IN (SELECT…) LOOP`; cursor `OPEN/FETCH/%NOTFOUND/CLOSE`; `RAISE_APPLICATION_ERROR(-20000…-20999)`; `DBMS_OUTPUT.PUT_LINE`. Una función tiene `RETURN` y va dentro de un SELECT; un procedimiento usa `OUT`. Trigger: `:NEW`/`:OLD` (T-SQL: `inserted`/`deleted`). `PACKAGE` + `PACKAGE BODY`.

**Conexiones con otros conceptos TAI:**
- [[B2 - T5 NOSQL Y BIG DATA]] — el modelo relacional (SQL, ACID) frente al que se definen por contraste las bases de datos NoSQL (BASE, teorema CAP).
</content>

> [!abstract] Qué vas a leer
> Lo que pregunta el test, ordenado como trabajarías de verdad con una base de datos MySQL/MariaDB: primero el **entorno** (XAMPP, LAMP, WAMP, las licencias de MySQL y MariaDB y los lenguajes de *scripting*); después la **teoría** que hay debajo de cada consulta (selección y proyección); luego el **SQL del día a día**: consultar, filtrar, modificar, crear y clonar tablas, y borrar con `DELETE`, `TRUNCATE` o `DROP`; y al final las **copias de seguridad** con `mysqldump`.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**: no viene del temario. Casi todo está ya en tus notas: **B3-T7.5 Scripting back** (XAMPP, LAMP…), **B3-T1.2 Diseño de BBDD** (σ y Π), **B3-T3 SQL** y **B4-T2.1 Administración de BBDD** (licencias y `mysqldump`). Lo que faltaba se ha añadido como complemento naranja en **B3-T3 SQL** (§ Parte IV.2) y **B4-T2.1** (§4.4).

## 1. El entorno: XAMPP, LAMP, WAMP

Para que una web con PHP funcione hacen falta tres piezas que colaboran: un **servidor web** que recibe las peticiones, un **lenguaje** que genera las páginas y una **base de datos** que guarda la información. Instalarlas una a una y conectarlas es pesado, así que existen paquetes que lo traen todo montado. Su nombre es una sigla que siempre va en el mismo orden: **sistema operativo – servidor web – base de datos – lenguaje**.

| Paquete | Sistema operativo | Servidor web | Base de datos | Lenguaje |
|---|---|---|---|---|
| **LAMP** | **L**inux | **A**pache | **M**ySQL/MariaDB | **P**HP (o Perl, Python) |
| **WAMP** | **W**indows | **A**pache | **M**ySQL | **P**HP (o Perl, Python) |
| **MAMP** | **M**acOS | **A**pache | **M**ySQL | **P**HP |
| **XAMPP** | **X** = multiplataforma | **A**pache | **M**ariaDB/MySQL | **P**HP y **P**erl |
| **LEMP** | Linux | Nginx (se pronuncia «engine-x») | MySQL | PHP |
| **WIMP** | Windows | **I**IS | MySQL | PHP |

> [!important] La trampa del test
> En XAMPP las dos P son **PHP y Perl**, no Java. En LAMP la M es **MySQL/MariaDB**, no Oracle. En WAMP el lenguaje típico es **PHP**, no JavaScript.

### MySQL y MariaDB

**MariaDB** nació en 2009 como un ***fork*** de MySQL: una copia del código que siguió su propio camino. Lo creó Michael Widenius, el creador original de MySQL, cuando Oracle compró Sun, que era la dueña de MySQL. Es casi totalmente compatible: los mismos comandos, los mismos clientes, incluso el comando `mysql`. Por eso XAMPP cambió MySQL por MariaDB (desde la versión 5.6.15, según el test) sin que los usuarios notaran gran cosa.

| | MySQL | MariaDB |
|---|---|---|
| Dueño | Oracle | MariaDB Foundation (comunidad) |
| Licencia | **Doble licencia**: **GPL** (libre) o **comercial** (si quieres usarlo en un producto cerrado sin publicar tu código) | **GPL** (y algunas bibliotecas cliente con **LGPL**) |

> [!tip] Por qué la doble licencia
> La GPL obliga a quien distribuye un programa que incluye MySQL a publicar su código también. Una empresa que no quiera hacerlo le paga a Oracle una licencia comercial. Es el modelo de negocio «libre o pagas».

### Lenguaje de scripting frente a lenguaje de propósito general

| | Lenguaje de *scripting* | Lenguaje de propósito general |
|---|---|---|
| Ejecución | **Interpretado**: se ejecuta directamente, sin compilar antes | **Compilado y/o interpretado**, a veces en una máquina virtual (Java → *bytecode* → JVM) |
| Tipos | **Dinámico**: una variable puede guardar un texto y luego un número | Más **estricto y rígido**, pensado para robustez y escalabilidad |
| Para qué | Automatizar, manipular archivos, tareas rápidas | Aplicaciones completas y complejas, software empresarial |
| Ejemplos | Bash, PowerShell, JavaScript, PHP, Perl, Python | Java, C, C++, C# |

**Python** está a caballo: es de propósito general, pero se usa muchísimo como lenguaje de *scripting* por lo simple que es. **Java**, en cambio, es claramente de propósito general.

> [!note] Una frontera borrosa
> Esta clasificación es orientativa, no una norma. Python o JavaScript también sirven para aplicaciones enormes, y desde Java 11 se puede lanzar un único fichero `.java` como si fuera un script. Para el test: Python = scripting y propósito general; Java = propósito general.

## 2. La teoría debajo de cada SELECT: selección y proyección

Cada consulta hace dos «recortes» a una tabla, y el álgebra relacional les da nombre y letra griega:

| Operación | Letra | Qué recorta | Dónde está en SQL |
|---|---|---|---|
| **Selección** | **σ** (sigma) | **Filas** (tuplas) que cumplen una condición | El **WHERE** |
| **Proyección** | **π** (pi) | **Columnas** (atributos) que se muestran | La lista detrás de **SELECT** |

```sql
SELECT id, hint        -- zona de proyección (π): qué columnas
FROM demo
WHERE hint = 300;      -- zona de selección (σ): qué filas
```

> [!tip] Cómo no confundirlas
> **S**igma = **S**elección = **S**olo algunas filas. **P**i = **P**royección = las columnas que se **P**royectan en pantalla. El nombre engaña: el `SELECT` de SQL hace la **proyección**, y la **selección** está en el `WHERE`.

- Si quieres **todas las filas**, no pones `WHERE`.
- Si quieres **todas las columnas**, pones `*`.

## 3. Filtrar filas: el WHERE por dentro

### OR frente a IN

```sql
SELECT id, hint FROM demo WHERE hint = 1 OR hint = 300;
SELECT id, hint FROM demo WHERE hint IN (1, 300);
```

Hacen exactamente lo mismo: dan las filas cuyo `hint` es 1 **o** 300.

- **`IN`** es más cómodo y legible cuando comparas **muchos valores sobre la misma columna**.
- **`OR`** te deja combinar **columnas distintas**: `WHERE ciudad = 'Madrid' OR edad > 60`.

> [!important] «Que sea 1 y 300»
> Con `AND` sobre la misma columna (`hint = 1 AND hint = 300`) no sale **nunca** nada: un valor no puede ser 1 y 300 a la vez. Por eso, en el test, las consultas con «1 y 300» son todas incorrectas.

### LIKE y sus comodines

| Patrón | Significa | Ejemplo con `dni LIKE …` |
|---|---|---|
| `'%34%'` | 34 en **cualquier sitio** | 12**34**5, **34**111, 111**34** |
| `'34%'` | **Empieza** por 34 | **34**111 |
| `'%34'` | **Termina** en 34 | 111**34** |
| `'34'` | **Exactamente** 34 (sin comodines, igual que `=`) | 34 |
| `'3_'` | 3 seguido de **un solo** carácter | 30, 3A |

`%` = cualquier cantidad de caracteres (también ninguno). `_` = exactamente uno.

### BETWEEN: rangos

```sql
SELECT * FROM productos WHERE precio BETWEEN 10 AND 20;
SELECT * FROM eventos   WHERE fecha_evento BETWEEN '2020-01-01' AND '2020-01-31';
```

`BETWEEN` **incluye los dos extremos**: el 10 y el 20 entran. (`INTO` no tiene nada que ver: se usa en `INSERT INTO` o en `SELECT … INTO`.)

### Fechas

- Se escriben como texto con el formato **`'AAAA-MM-DD'`** y se pueden comparar directamente con `=`, `<`, `>` o `BETWEEN`.
- **`DATE`** guarda solo la fecha; **`DATETIME`** (o `TIMESTAMP`) guarda fecha y hora.

> [!note] La trampa de DATETIME
> Si `fecha_evento` es `DATETIME`, `'2020-01-31'` significa «31 de enero a las **00:00:00**». Un `BETWEEN '2020-01-01' AND '2020-01-31'` deja fuera todo lo del día 31 después de medianoche. Lo seguro: `fecha >= '2020-01-01' AND fecha < '2020-02-01'`.

### Alias

```sql
SELECT id AS "codigo", hint AS "pista" FROM demo;
```

La palabra es **`AS`** (y en casi todos los SGBD es opcional: `SELECT id "codigo"`). `ALIAS` no existe en SQL.

## 4. Modificar datos y estructura

| Quiero… | Sentencia | Tipo |
|---|---|---|
| Cambiar valores | `UPDATE clientes SET nombre = 'Felix' WHERE telefono = '644334543';` | DML |
| Añadir una columna | `ALTER TABLE clientes ADD COLUMN direccion VARCHAR(100);` | DDL |
| Añadir una fecha | `ALTER TABLE eventos ADD COLUMN fecha_creacion DATE;` (o `DATETIME`) | DDL |

> [!important] La forma de UPDATE
> **`UPDATE tabla SET columna = valor WHERE condición`**: un solo `SET` (si cambias varias columnas, van separadas por comas) y la condición en el `WHERE`. Sin `WHERE` cambias **todas** las filas. `MODIFY TABLE`, `AGGREGATE COLUMN` o `CALENDAR` no existen.

### Clonar una tabla (MySQL/MariaDB)

| Sentencia | Estructura | Claves e índices | Datos |
|---|---|---|---|
| `CREATE TABLE nueva LIKE original;` | Completa | **Sí** | **No** (vacía) |
| `CREATE TABLE nueva AS SELECT * FROM original;` | Solo columnas y tipos | **No** | **Sí** |

> [!tip] Para copiarlo todo
> Primero `CREATE TABLE nueva LIKE original;` y después `INSERT INTO nueva SELECT * FROM original;`. Así tienes la estructura completa **y** los datos.

## 5. Borrar: DELETE, TRUNCATE y DROP

Tres niveles de «destrucción»:

| Sentencia | Qué hace | Tipo | ¿Queda la tabla? |
|---|---|---|---|
| `DELETE FROM clientes2;` | Borra las filas **una a una** (todas, si no hay `WHERE`) | **DML** | Sí, vacía |
| `TRUNCATE TABLE clientes2;` | Vacía la tabla **de golpe** | **DDL** | Sí, vacía |
| `DROP TABLE clientes2;` | Borra la tabla entera: datos **y** estructura | DDL | **No** |
| `DROP DATABASE asaltooposicion;` | Borra la base de datos entera, con todas sus tablas | DDL | No queda nada |

### Sintaxis: dónde va «TABLE»

- **`DELETE FROM t`**: **sin** `TABLE`. `DELETE FROM TABLE t` es un error.
- **`DROP TABLE t`**: **con** `TABLE`. `DROP t` es un error, porque hay que decir qué tipo de objeto borras.
- **`TRUNCATE TABLE t`** es la forma estándar y vale en todos los SGBD. MySQL, MariaDB, PostgreSQL, Redshift o Snowflake aceptan también `TRUNCATE t`. SQL Server y Oracle exigen `TABLE`.

### Por qué TRUNCATE es más rápido

En MySQL y MariaDB, `TRUNCATE` hace, en la práctica, un **`DROP TABLE` + `CREATE TABLE`**: tira la tabla y la vuelve a crear vacía. Por eso:

- es mucho más rápido que `DELETE` con tablas grandes;
- **no admite `WHERE`** (o todo o nada);
- **no dispara los triggers** de `DELETE`;
- **reinicia el `AUTO_INCREMENT`** (con `DELETE`, el siguiente id sigue donde estaba);
- en MySQL exige el **privilegio DROP**;
- es DDL, así que hace un *commit* implícito y no se puede deshacer con `ROLLBACK`.

`DELETE`, en cambio, va fila a fila, puede llevar `WHERE`, dispara los triggers, deja rastro en el log de transacciones y sí se puede deshacer con `ROLLBACK`.

## 6. FULL JOIN en MySQL y MariaDB

El **FULL OUTER JOIN** (todas las filas de las dos tablas, con `NULL` donde no hay pareja) es SQL estándar, pero **MySQL y MariaDB no lo tienen**. Se simula uniendo un LEFT y un RIGHT:

```sql
SELECT * FROM a LEFT  JOIN b ON a.id = b.id
UNION
SELECT * FROM a RIGHT JOIN b ON a.id = b.id;
```

`UNION` (sin `ALL`) elimina las filas repetidas, que son las que coinciden en ambos lados y salen en los dos JOIN.

## 7. Copias de seguridad con mysqldump

> [!important] Primero, dónde se escriben
> `mysqldump` y `mysql` son **programas de la terminal** (símbolo del sistema, PowerShell, Bash), **no** sentencias SQL. No se escriben dentro del cliente de MySQL (el prompt `mysql>`), sino antes de entrar en él.

| Tarea | Comando |
|---|---|
| Copia de **una** base de datos | `mysqldump -u usuario -p asaltooposicion > /ruta/copia.sql` |
| Copia de **todas** | `mysqldump -u root -p --all-databases > /ruta/todas.sql` |
| Restaurar **una** | `mysql -u usuario -p asaltooposicion < /ruta/copia.sql` |
| Restaurar **todas** | `mysql -u root -p < /ruta/todas.sql` |

- `-u` = usuario (puede ser `root`). `-p` = pide la contraseña.
- **`>`** saca la copia hacia un fichero; **`<`** mete el fichero en MySQL. Hay que dar siempre **ruta y nombre** del fichero.
- El fichero es un **script SQL de texto** (con `CREATE TABLE` e `INSERT`). Se le pone `.sql` por costumbre, pero **la extensión no es obligatoria**.

### Qué pasa al restaurar

| Situación | Qué ocurre |
|---|---|
| Copia de **una** BD y la BD **ya no existe** | Error `ERROR 1049 (42000): Unknown database`. La copia sin `--databases` no trae `CREATE DATABASE`: hay que crearla vacía antes (`CREATE DATABASE asaltooposicion;`) |
| Copia de **todas** (`--all-databases`) | **No se indica ninguna BD**: el fichero ya trae los `CREATE DATABASE` y los `USE` de cada una |
| La BD **ya existe** con tablas | Las tablas que no están en la copia **no se tocan**. Las que se llaman igual **se sustituyen** por las de la copia, porque el volcado trae un `DROP TABLE IF EXISTS` antes de cada `CREATE TABLE`. No se crean copias numeradas |

> [!tip] Para no tener que crear la BD a mano
> Si haces la copia con `mysqldump --databases asaltooposicion > copia.sql`, el fichero incluye el `CREATE DATABASE` y el `USE`. Entonces se restaura como la de todas: `mysql -u root -p < copia.sql`.

## 🔑 Resumen ultra-rápido

- Siglas en orden SO–web–BD–lenguaje: LAMP (Linux), WAMP (Windows), MAMP (Mac), XAMPP (X = multiplataforma, PHP **y Perl**), LEMP (Nginx), WIMP (IIS).
- MariaDB = *fork* de MySQL; XAMPP la usa desde la 5.6.15 (según el test). Licencias: MySQL = **GPL o comercial**; MariaDB = **GPL** (algunas bibliotecas, LGPL).
- Scripting = interpretado, dinámico, tareas rápidas (Python, PHP, JS). Propósito general = compilado o en VM, tipado estricto, aplicaciones grandes (Java).
- σ selección = filas = WHERE. π proyección = columnas = lista del SELECT. Todas las filas → sin WHERE; todas las columnas → `*`.
- `IN (a, b)` = `= a OR = b`. «1 **y** 300» sobre la misma columna = nada. `BETWEEN` incluye los extremos. LIKE: `%` muchos, `_` uno.
- Fechas `'AAAA-MM-DD'`, se comparan con `=`. `DATE` = fecha; `DATETIME` = fecha y hora. Alias con `AS`.
- `UPDATE t SET c = v WHERE …`. `ALTER TABLE t ADD COLUMN c tipo`.
- `CREATE TABLE n LIKE o` = estructura completa vacía. `CREATE TABLE n AS SELECT * FROM o` = datos, sin claves ni índices.
- `DELETE FROM t` (DML, sin TABLE, fila a fila). `TRUNCATE [TABLE] t` (DDL, DROP + CREATE en MySQL, reinicia AUTO_INCREMENT). `DROP TABLE t`. `DROP DATABASE bd`.
- MySQL/MariaDB no tienen FULL JOIN: LEFT JOIN UNION RIGHT JOIN.
- mysqldump/mysql van en la **terminal**. `>` copia, `<` restaura. Una BD: tiene que existir antes (ERROR 1049). `--all-databases`: se restaura sin nombre. Las tablas con el mismo nombre se sustituyen. La extensión `.sql` no es obligatoria.

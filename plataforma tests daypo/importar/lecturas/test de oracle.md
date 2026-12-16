<!-- Oracle: tablespaces, datafiles y la estructura de almacenamiento | B4-T2.1 y B4-T2.2 Administración de BBDD -->
> [!abstract] Qué vas a leer
> Cómo guarda Oracle los datos: la parte **lógica** (tablespace, segmento, extensión, bloque) y la parte **física** (datafiles). El test tiene cuatro preguntas y todas giran en torno a la pareja **tablespace – datafile**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes Oracle en **B4-T2.1**, apartado 3, y en **B4-T2.2**, apartado 1.

## 1. Lógico y físico

| | **Tablespace** | **Datafile** |
|---|---|---|
| Qué es | Unidad **lógica** de almacenamiento | **Archivo físico** del sistema operativo |
| Quién lo ve | La base de datos | El sistema de ficheros (`.dbf`) |
| Relación | Tiene **uno o más** datafiles | Pertenece a **un solo** tablespace |

> [!important] La relación, que es lo que se pregunta
> **1 tablespace → 1 o más datafiles.** **1 datafile → exactamente 1 tablespace.** El tablespace es el **puente** entre la base de datos y el sistema de ficheros.

> [!tip] Como un armario
> El **tablespace** es «la sección de abrigos»: una idea de organización. Los **datafiles** son los muebles de verdad. La sección puede ocupar varios muebles, pero cada mueble es de una sola sección.

Al crear una tabla eliges el **tablespace**, no el archivo. Por eso se puede ampliar el espacio sin tocar las tablas.

## 2. La jerarquía completa

**Base de datos → tablespace → segmento → extensión → bloque**

| Nivel | Qué es |
|---|---|
| **Tablespace** | Agrupa segmentos |
| **Segmento** | El espacio de **un objeto**: una tabla, un índice |
| **Extensión** (*extent*) | Conjunto de bloques **contiguos**. Se asigna entera cuando el segmento crece |
| **Bloque** | La unidad **mínima** de lectura y escritura. Normalmente **8 KB** |

Un segmento puede repartirse entre varios datafiles **del mismo tablespace**; una extensión está siempre dentro de **un solo** datafile.

## 3. Los tablespaces habituales

| Tablespace | Para qué |
|---|---|
| **SYSTEM** | Diccionario de datos. Imprescindible |
| **SYSAUX** | Auxiliar de SYSTEM |
| **UNDO** | Valores anteriores: para deshacer y para la lectura consistente |
| **TEMP** | Ordenaciones y operaciones temporales (usa *tempfiles*) |
| **USERS** | Datos de los usuarios |

```sql
CREATE TABLESPACE ventas
  DATAFILE '/u01/oradata/ventas01.dbf' SIZE 500M;

-- Ampliar: se añade otro archivo al mismo tablespace
ALTER TABLESPACE ventas
  ADD DATAFILE '/u01/oradata/ventas02.dbf' SIZE 500M;
```

## 4. Los demás archivos físicos

| Archivo | Contenido |
|---|---|
| **Control files** | Estructura de la base de datos: nombre, rutas, último punto de control |
| **Redo log** | Los **cambios** hechos, para recuperarse tras un fallo |
| **Archive log** | Copias de los redo log llenos |
| **spfile / pfile** | Parámetros de arranque |

**Base de datos** e **instancia** no son lo mismo: la base de datos son los **archivos**; la instancia, la **memoria (SGA) y los procesos** que la manejan.

## 🔑 Resumen ultra-rápido

- **Tablespace** = lógico. **Datafile** = físico.
- Un tablespace tiene **al menos un** datafile; un datafile es de **un único** tablespace.
- Base de datos → tablespace → **segmento** → **extensión** → **bloque** (mínimo, 8 KB).
- SYSTEM, SYSAUX, UNDO, TEMP, USERS.
- Otros archivos: control files, redo log, archive log, spfile.
- Instancia = SGA + procesos; base de datos = archivos.

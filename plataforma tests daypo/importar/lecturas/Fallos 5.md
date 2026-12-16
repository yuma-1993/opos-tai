<!-- Wi-Fi 6, modos de red, comandos de Windows y vaciar tablas | B4-T10, B2-T4.2 y B3-T3 -->
> [!abstract] Qué vas a leer
> Cuatro bloques prácticos: bandas de **Wi-Fi 6**, modos de **conexión** inalámbrica, comandos de **Windows** (`wmic`, `net`, `netsh`) y cómo **vaciar o clonar** tablas en SQL.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Wi-Fi 6 y 6E

| Nombre | Norma | Bandas |
|---|---|---|
| Wi-Fi 6 | 802.11**ax** | **2,4 y 5 GHz** |
| Wi-Fi 6**E** | 802.11ax | Añade **6 GHz** |
| Wi-Fi 7 | 802.11be | 2,4, 5 y 6 GHz |

> [!tip] La E
> **E** de **extendida**: hasta los 6 GHz.

## 2. Modos de una red inalámbrica

| Modo | Cómo se conecta |
|---|---|
| **Ad hoc** | Equipos **entre sí**, sin punto de acceso |
| **Infraestructura** | Todos a través de un **punto de acceso** |

## 3. Windows: inventario con `wmic`

| Comando antiguo | Muestra | En PowerShell |
|---|---|---|
| `wmic product get name` | Programas instalados por **MSI** (lento) | `Get-WmiObject Win32_Product` |
| `wmic csproduct get name` | Modelo del **equipo** | `Get-WmiObject Win32_ComputerSystemProduct` |

> [!note] Hoy
> `wmic` está obsoleto. `Get-WmiObject` también ha quedado atrás: el recomendado es **`Get-CimInstance`**, con los mismos nombres de clase.

## 4. Windows: red

| Comando | Para qué |
|---|---|
| `net use` | Conectar y desconectar **unidades de red** (por ejemplo, `Z:`) |
| `net view` | Ver equipos y recursos compartidos |
| `net share` | Compartir carpetas del **propio** equipo |

Cortafuegos:

| Comando | Para qué |
|---|---|
| `netsh firewall set opmode enable` | Activarlo (sintaxis **antigua**) |
| `netsh firewall set opmode disable` | Desactivarlo (antigua) |
| `netsh advfirewall show currentprofile` | Ver si está activo |
| `netsh advfirewall set allprofiles state on` | Activarlo (sintaxis **actual**) |

## 5. Vaciar una tabla

Las dos dejan la tabla, sin datos:

| | `TRUNCATE` | `DELETE` sin `WHERE` |
|---|---|---|
| Tipo | **DDL** | **DML** |
| Velocidad | Rápida | Fila a fila |
| `AUTO_INCREMENT` | Lo **reinicia** | Lo conserva |
| `ROLLBACK` | No en MySQL ni Oracle | **Sí** |
| Dispara *triggers* de borrado | No | Sí |

`DROP TABLE` es otra cosa: elimina también la **tabla**.

## 6. Clonar una tabla (MySQL)

| Sentencia | Copia |
|---|---|
| `CREATE TABLE nueva LIKE original;` | Solo la **estructura**, con índices |
| `CREATE TABLE nueva AS SELECT * FROM original;` | Estructura y **datos**, pero **sin** índices ni claves |

> [!tip] LIKE y AS
> **LIKE**: se **parece**, pero está vacía. **AS SELECT**: lleva el resultado de una consulta, o sea, datos.

## 🔑 Resumen ultra-rápido

- Wi-Fi 6: 2,4 y 5 GHz. 6E y 7 añaden 6 GHz.
- Ad hoc sin punto de acceso; infraestructura con él.
- `net use` monta unidades; `netsh advfirewall` es el cortafuegos.
- `TRUNCATE`: DDL, rápido, reinicia contador. `DELETE`: DML, se deshace.
- `LIKE` estructura; `AS SELECT` datos.

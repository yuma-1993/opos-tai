<!-- RAM, ROM, cintas y bibliotecas virtuales de cintas (VTL) | B2-T1 y B2-T2 Periféricos y almacenamiento -->
> [!abstract] Qué vas a leer
> La diferencia entre memoria **primaria** y **secundaria**, los tipos de **ROM**, por qué las **cintas** siguen vivas en las copias de seguridad y qué es una **VTL**, la biblioteca de cintas que en realidad no tiene cintas.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes la memoria en **B2-T1** y el almacenamiento en **B2-T2**.

## 1. Primaria y secundaria

| | **Primaria o principal** | **Secundaria** |
|---|---|---|
| Ejemplos | **RAM, ROM** | **HDD, SSD**, pendrive, tarjeta SD, **cinta**, disquete |
| Acceso de la CPU | Directo | A través de entrada/salida |
| Contenido | Lo que se está **ejecutando** (procesos) | Programas y datos **guardados** |
| Sin corriente | Se pierde (**salvo la ROM**) | Se conserva |
| Precio por GB | Alto | Bajo |

> [!tip] Programa y proceso
> En el disco hay un **programa**, quieto. Cuando se carga en RAM y se ejecuta, pasa a ser un **proceso**.

- **RAM**: memoria de **trabajo**. Volátil.
- **ROM**: guarda las instrucciones de **arranque** (el *firmware*, BIOS o UEFI). No volátil.

## 2. Aleatorio no significa «al azar»

**Acceso aleatorio** quiere decir que se llega a **cualquier posición en el mismo tiempo**, sin pasar por las anteriores. Por eso la **ROM también es de acceso aleatorio**, aunque no se llame así. La cinta es de **acceso secuencial**: hay que rebobinar hasta el sitio.

| | Acceso | ¿Volátil? | Lectura | Escritura | Velocidad | Precio por GB |
|---|---|---|---|---|---|---|
| **RAM** | Aleatorio | **Sí** | Sencilla | Sencilla | Alta | Alto |
| **ROM** | Aleatorio | No | Sencilla | **Especial o imposible** | Alta | Alto |
| **Cinta** | **Secuencial** | No | Sencilla, tras **posicionarse** | Sencilla | Lenta al buscar | **El más bajo** |

> [!note] Matiz
> La cinta es lenta para **encontrar** un dato suelto, pero muy rápida **leyendo seguido**: una LTO-9 pasa de 400 MB/s. Por eso es buena para copias completas y mala para recuperar un archivo.

## 3. La familia ROM

| Sigla | Significado | Cómo se escribe | Cómo se borra |
|---|---|---|---|
| **ROM** | *Read-Only Memory* | En fábrica | No se borra |
| **PROM** | *Programmable ROM* | Una sola vez, por el usuario | No se borra |
| **EPROM** | *Erasable PROM* | Eléctricamente | **Luz ultravioleta**, entera |
| **EEPROM** | *Electrically Erasable PROM* | Eléctricamente | **Electricidad**, byte a byte |
| **Flash** | Derivada de la EEPROM | Eléctricamente | Electricidad, **por bloques** (SSD, pendrive) |

> [!tip] Cada letra añade algo
> **P** = se puede programar. **E** = se puede borrar. La segunda **E** = con **E**lectricidad.

## 4. VTL: la biblioteca de cintas sin cintas

Una **VTL** (*Virtual Tape Library*, **biblioteca virtual de cintas**) es un almacenamiento en **disco** que **se hace pasar** por una biblioteca de cintas.

- El programa de copias cree que habla con cintas: **no hay que cambiar** ni el software ni los procedimientos.
- Por debajo escribe en HDD o SSD: **copia y recupera más rápido**, porque no hay que buscar ni cargar cartuchos.
- **No siempre** guarda en cintas reales. A veces, después, sí se pasan a cinta física para archivo.

> [!important] Qué pierde frente a la cinta de verdad
> Una cinta guardada en un armario está **desconectada**: un *ransomware* no la alcanza (***air gap***). Una VTL está en línea. Por eso sigue valiendo la regla **3-2-1**: **3** copias, en **2** soportes distintos, **1** fuera del edificio.

**IBM** = *International Business Machines Corporation*, pionera en cintas y discos.

## 🔑 Resumen ultra-rápido

- Primaria: **RAM** (volátil, trabajo) y **ROM** (no volátil, arranque). Secundaria: HDD, SSD, pendrive, SD, cinta, disquete.
- Aleatorio = mismo tiempo a cualquier posición: **RAM y ROM**. Secuencial: **cinta**.
- **EPROM** se borra con **ultravioleta**; **EEPROM**, con **electricidad**. Flash, por bloques.
- Cinta: la más barata por GB, lenta al buscar, rápida leyendo seguido.
- **VTL** = disco que **emula** cintas; para *backup*, sin cambiar el software y más rápida.
- Regla de copias **3-2-1**.

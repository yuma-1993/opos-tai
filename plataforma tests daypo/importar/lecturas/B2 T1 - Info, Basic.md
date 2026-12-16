<!-- RAM, direccionamiento, registros, caché y numeración | B2-T1 | B2 T1 - Info, Basic. -->
> [!abstract] Qué vas a leer
> La informática básica del test: **latencias** de la RAM, modos de **direccionamiento**, **registros** y ciclo de instrucción, **caché** y conversiones de **numeración**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. La memoria

**De más rápida a más lenta**: registros → caché → memoria principal → el resto.

| RAM | Rasgo |
|---|---|
| **SRAM** | Estática, rápida y cara: **caché** |
| **DRAM** | Dinámica: necesita **refrescos**. Memoria principal |
| **DDR SDRAM** | Transfiere en la **subida y en la bajada** del reloj |

| Latencia | Tiempo que tarda en… |
|---|---|
| **RAS** | Colocarse en una **fila** |
| **CAS** | Colocarse en una **columna** |
| **ACTIVE** | Activar un tablero |
| **PRECHARGE** | **Desactivar** un tablero |

El tiempo hasta dar el dato, según el test, es **RAS + CAS + ACTIVE**.

## 2. Modos de direccionamiento

| Modo | Dónde está el operando |
|---|---|
| **Implícito** | No se dice: se sobreentiende (la cima de la pila) |
| **Inmediato** | **Dentro** de la propia instrucción |
| **Directo** o absoluto | En la dirección que da la instrucción |
| **Indirecto** | En esa dirección está **otra dirección**, donde está el dato |

> [!example] El regalo
> Inmediato: te doy el regalo. Directo: «está en el cajón 5». Indirecto: «en el cajón 5 hay un papel que dice en qué cajón está».

## 3. Registros y ciclo

| Registro | Guarda |
|---|---|
| **PC** | Dirección de la **siguiente** instrucción |
| **IR** | La instrucción que se está **ejecutando** |
| **MAR** | La **dirección** a la que se accede |
| **MDR** | El **dato** leído o por escribir |
| **AC** | Resultados intermedios |

Ciclo: ***fetch*, *decode*, *execute*, *store***. El **pipeline** solapa las fases de varias instrucciones, como una cadena de montaje.

## 4. Caché y placa

- **L1** está dentro de cada núcleo; **L3** suele ser **compartida**.
- ***Write through***: escribe en caché y en memoria **a la vez**. ***Write back***: escribe en memoria más tarde.
- **Northbridge**: lo rápido (RAM, gráfica). **Southbridge**: lo lento (discos, USB).
- Intel cambió el **FSB** por **QPI** (*QuickPath Interconnect*).
- **BIOS** con **MBR**; **UEFI** con **GPT**.

## 5. Numeración y unidades

| Cuestión | Resultado |
|---|---|
| Negativo en **complemento a 2** | Complemento a 1 **más 1** |
| 1 **KB** (Sistema Internacional) | **1.000** bytes |
| 1 **KiB** (ISO/IEC 80000-13) | **1.024** bytes |
| Binario → **octal** | Grupos de **3** bits |
| Binario → hexadecimal | Grupos de 4 bits |
| **Base64** | **6** bits por carácter |

> [!example] Octal 231 a decimal
> 2·64 + 3·8 + 1 = 128 + 24 + 1 = **153**.

> [!example] «Ma» en Base64
> M = 01001101 y a = 01100001. En grupos de 6: 010011 · 010110 · 0001**00** → T, W, E. Falta un byte para completar tres, así que se añade un `=`: **TWE=**.

> [!example] Página de 16 KB con 32 bits
> 16 KB = 2^14, luego el **desplazamiento** ocupa **14** bits. Quedan 32 − 14 = **18** para el número de página.

## 6. Operaciones OLAP

| Operación | Qué hace |
|---|---|
| ***Drill down*** | **Más** detalle (de año a mes) |
| ***Roll up*** | **Menos** detalle |
| ***Slice*** | Fija **una** dimensión: una loncha |
| ***Dice*** | Filtra por **varias**: un dado |
| ***Pivot*** | Gira los ejes |

## 🔑 Resumen ultra-rápido

- Registros, caché, RAM, disco. DRAM se refresca; DDR usa los dos flancos.
- PC siguiente, IR actual, MAR dirección, MDR dato.
- Inmediato en la instrucción; indirecto, dirección de una dirección.
- *Write through* a la vez. L3 compartida.
- KB 1.000; KiB 1.024. Octal 3 bits, hexadecimal 4, Base64 6.
- *Slice* una dimensión; *dice* varias.

<!-- Jerarquía de memoria, SRAM y DRAM, HDD y SSD | B2-T1 (arquitectura) y B2-T2 (almacenamiento) -->
> [!abstract] Qué vas a leer
> La **jerarquía de memoria** y la regla que la explica, dos memorias históricas, **SRAM frente a DRAM**, los tres tiempos de una RAM y la comparación completa entre **HDD y SSD**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes la memoria en **B2-T1**, Parte III, y los discos en **B2-T2**, Parte II.

## 1. La jerarquía

| Nivel | Memoria | Capacidad | Velocidad | Precio por bit |
|---|---|---|---|---|
| 1 | **Registros** | Bytes | La máxima | El máximo |
| 2 | **Caché** (L1, L2, L3) | KB – MB | ↓ | ↓ |
| 3 | **RAM** | GB | ↓ | ↓ |
| 4 | **SSD** | TB | ↓ | ↓ |
| 5 | **HDD** | TB | ↓ | ↓ |
| 6 | **Cintas** y copias | La máxima | La mínima | El mínimo |

> [!important] La regla
> Al bajar: **más capacidad, menos velocidad, menos precio por bit**. El coste se mide **por bit**. Más rápida = más cara.

Funciona gracias a la **localidad**: los programas repiten los mismos datos (**temporal**) y los vecinos (**espacial**), y por eso una caché pequeña acierta casi siempre.

## 2. Memorias con historia

| | **Línea de retardo de mercurio** | **Núcleos de ferrita** |
|---|---|---|
| Época | Primera generación (años 40-50) | Hasta principios de los 70 |
| Cómo guarda | **Ondas sonoras** que dan vueltas en un tubo de mercurio | **Anillos magnéticos** |
| ¿Volátil? | **Sí** | **No** |
| Acceso | Secuencial | Aleatorio |

## 3. SRAM y DRAM

| | **SRAM** (estática) | **DRAM** (dinámica) |
|---|---|---|
| Guarda el bit en | Un **biestable** (6 transistores) | Un **condensador** y un transistor |
| **Refresco** | **No** lo necesita | Sí, continuo |
| Velocidad | **Más rápida** | Más lenta |
| Precio | Más cara | **Más barata** |
| Densidad | Ocupa más | **Ocupa menos** |
| Consumo | Menor (en reposo) | Mayor, por el refresco |
| Uso | **Caché** | **Memoria principal** (DDR) |

> [!warning] Cuidado con una frase del test
> Dice que la SRAM «no necesita recargar su condensador interno». Es que **no tiene**: usa biestables. Las dos son **volátiles**.

La unidad más pequeña es el **punto de memoria**: **un bit**.

## 4. Los tiempos de una RAM

| Tiempo | Desde… hasta… |
|---|---|
| **Latencia** | La petición → **empieza** a responder |
| **De acceso** | Presento la dirección → el dato **está listo** |
| **De ciclo** | Una orden → se puede dar **la siguiente** |

> [!tip] El ciclo es el mayor
> **Ciclo = acceso + preparación** para la próxima operación. Como en una ventanilla: además de atenderte, hay que recoger los papeles.

## 5. HDD y SSD

| | **HDD** | **SSD** |
|---|---|---|
| Tecnología | Platos **magnéticos** | Memoria **flash** |
| Partes móviles | Sí: **ruido**, desgaste, golpes | **No** |
| Velocidad | Menor | **Mayor** |
| Consumo | Mayor | Menor |
| Precio por GB | **Menor** | Mayor |
| Le afecta un imán | Sí | No |
| **Fragmentación** | Le **perjudica** | Existe, pero no le frena |
| Límite de escrituras | No | **Sí** |

### Por qué un SSD no se desfragmenta

- Tarda **lo mismo** en llegar a cualquier celda.
- No hay cabeza que mover.
- Su controladora reparte los datos (***wear leveling***) sin importar el orden.
- Desfragmentar solo **gasta escrituras**. Lo que se usa es **TRIM**: avisa de qué bloques están libres.

> [!note] Dos matices
> - Lo que limita la vida de un SSD son las **escrituras** (borrar y programar), no las lecturas.
> - «Los HDD se averían menos» es lo que se decía de los primeros SSD. Con los actuales no está claro, y los HDD sufren averías mecánicas. En el test, contesta «históricamente más fiables».

***Drive*** = **unidad** física. ***Driver*** = **controlador**: el software que la maneja.

## 🔑 Resumen ultra-rápido

- Registros → caché → RAM → SSD → HDD → cinta: baja velocidad y precio, sube capacidad.
- **SRAM**: biestables, sin refresco, rápida, cara → **caché**. **DRAM**: condensador, refresco, barata → **RAM**.
- Mercurio: sonido, volátil, secuencial. Ferrita: magnética, **no volátil**, hasta los 70.
- Tiempo de **ciclo > acceso**.
- SSD: sin partes móviles, rápido, sin fragmentación, **escrituras limitadas**. HDD: barato por GB, mecánico, sensible a imanes.
- *Drive* = unidad; *driver* = controlador.

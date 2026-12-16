<!-- El disco duro por dentro, sus tiempos, MBR y GPT, y el tipado de datos | B2-T2 (almacenamiento), B2-T4.1 y B3-T2 -->
> [!abstract] Qué vas a leer
> Casi todo el test es **el disco duro por dentro**: sus piezas, cómo se localiza un dato y cuánto se tarda. Al final, **clúster**, **MBR y GPT**, los **modificadores de Java** y el **tipado** fuerte y débil.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes los discos en **B2-T2**, Parte II, y los tipos de datos en **B3-T2**.

## 1. Las piezas

| Pieza | Qué es |
|---|---|
| **Plato** | Cada disco. Tiene **2 caras** |
| **Cabeza** | Lee y escribe. Hace falta **una por cara** |
| **Brazo** (aguja) | Lleva las cabezas |
| **Cabezal** | El conjunto de brazos: se mueven **todos a la vez** |
| **Pista** | Circunferencia en una cara. La **0** es la **exterior** |
| **Cilindro** | Las pistas **alineadas en vertical**, una por cara |
| **Sector** | Trozo de una pista. Es la unidad física **mínima**: antes 512 bytes, hoy **4.096** |

> [!tip] Sector geométrico o físico
> El **geométrico** es la «porción de pizza» entera. El **físico** es solo el trozo de esa porción que cae en una pista.

**ZBR** (*Zone Bit Recording*): las pistas exteriores son más largas, así que se les ponen **más sectores**.

### Cómo se localiza un dato

- **CHS** (*Cylinder-Head-Sector*): el antiguo, con tres coordenadas.
- **LBA** (*Logical Block Addressing*): el actual, un **número correlativo** por bloque.

> [!example] Capacidad con CHS
> 16.383 cilindros × 16 cabezas × 63 sectores × 512 bytes ≈ **8,4 GB**. Fue un límite histórico, y una de las razones para pasar a LBA.

## 2. Los tiempos

| Tiempo | Inglés | Qué mide | De qué depende |
|---|---|---|---|
| **Búsqueda** | ***Seek time*** | Llegar a la **pista** | Del brazo |
| **Latencia** | ***Rotational latency*** | Que el **sector** llegue a la cabeza: **media vuelta** | De las **rpm** |
| **Transferencia** | | Leer o escribir | De la velocidad |

**Acceso = búsqueda + latencia** (+ transferencia, según el autor).

> [!example] Latencia media
> **30.000 ÷ rpm = milisegundos.**
> - 5.400 rpm → 5,6 ms
> - 7.200 rpm → **4,17 ms**
> - 15.000 rpm → **2 ms**

> [!important] Más rpm, menos latencia
> Las rpm **no** cambian el tiempo de **búsqueda**, que depende del brazo. El test juega con eso.

En una **RAM** no hay búsqueda. Tiene **tiempo de acceso** (hasta que el dato está listo) y **de ciclo** (hasta poder pedir otro), y el de ciclo es **algo mayor**.

## 3. ¿Acceso aleatorio?

Un disco duro llega directamente a cualquier pista, pero el tiempo **depende de dónde** esté la cabeza. Por eso no es aleatorio puro: es un modelo **mixto** (acceso **directo**).

> [!note] Matiz
> El test mete también las memorias **flash** en ese modelo mixto. Es discutible: se suelen describir como de acceso aleatorio, aunque borran por bloques.

## 4. Clúster

El sistema de ficheros no trabaja con sectores sueltos, sino con **clústeres** (**unidad de asignación**): grupos de sectores contiguos. Es lo mínimo que puede ocupar un archivo.

> [!example] Desperdicio
> Con clústeres de 4 KB, un archivo de 1 KB ocupa **4 KB**. Es la **fragmentación interna**.

La misma palabra tiene otro significado: **grupo de ordenadores** que se comporta como uno solo. La redundancia de equipos da **alta disponibilidad**, **rendimiento** y **resiliencia**.

## 5. MBR y GPT

| | **MBR** (1983) | **GPT** |
|---|---|---|
| Tamaño máximo | **2 TB** | 9,4 **ZB** |
| Particiones | **4 primarias** (o 3 + una extendida) | **128** en Windows |
| Copia de la tabla | **No** | **Sí**, al final del disco |
| Firmware | BIOS | **UEFI** |

El test dice que GPT crea «múltiples copias por todo el disco». Son **dos**: la principal al **inicio** y la de respaldo al **final**.

## 6. Tipado

| | **Fuerte** | **Débil** |
|---|---|---|
| Mezclar tipos | No, sin **conversión explícita** | Los convierte solo |
| Ejemplos | **Java, C#, Python, Ruby** | **JavaScript, PHP** |
| Ventaja | Menos errores, código más claro | Se escribe menos |
| Riesgo | Más verboso | `"20" > "100"` es **verdadero**: compara texto |

> [!warning] No lo confundas con estático y dinámico
> **Estático**: el tipo se fija al **compilar** (Java, C). **Dinámico**: al **ejecutar** (Python, PHP). **Python es fuerte y dinámico**: `"2" + 3` da error. Y **C**, que el test pone entre los fuertes, suele considerarse **débil**, porque permite muchas conversiones sin avisar.

***Casting*** = **conversión de tipos**: `int n = (int) 3.9;` da 3.

**Modificadores de Java**: `private` (la clase) < sin modificador (el paquete) < `protected` (paquete + hijos) < `public` (todos).

## 🔑 Resumen ultra-rápido

- 2 caras por plato, **una cabeza por cara**. Pista 0 = exterior. Cilindro = pistas en vertical. Sector = mínimo físico (4.096 bytes).
- CHS antiguo; **LBA** actual. ZBR: más sectores fuera.
- **Búsqueda** = pista (*seek*). **Latencia** = media vuelta = **30.000 ÷ rpm** ms.
- **Clúster** = mínimo del sistema de ficheros.
- **MBR**: 2 TB, 4 primarias. **GPT**: 128, con copia, UEFI.
- Fuerte: Java, C#, Python. Débil: JavaScript, PHP. *Casting* = convertir tipos.

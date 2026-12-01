> [!abstract] Qué vas a leer
> «Tecnología 1» va de **dónde se guardan los datos** en un ordenador. Primero, la diferencia entre memoria **primaria** y **secundaria** (y dónde cae la ROM). Luego **Intel Optane**, que intentó estar entre las dos. Después, las **interfaces de los discos** (IDE/PATA, SCSI, SATA, SAS), con la comparativa SAS frente a SATA. Y al final, lo que más cálculo tiene: **NVMe, M.2 y las generaciones de PCIe**, con las cuentas de ancho de banda que pregunta el test.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. Las interfaces de disco, NVMe, M.2, PCIe y U.2 ya están en **B2-T2 Periféricos y almacenamiento**; la ROM y sus tipos, en **B2-T1**. Lo que faltaba (Optane, la tabla de PCIe en GB/s con el cálculo, las claves de M.2, primaria frente a secundaria y el conector SAS) se ha añadido en **B2-T2** como complemento naranja.
>
> Muchas preguntas de este test llevaban una **foto** del conector que no viene en Daypo; aquí se describen con palabras.

## 1. Memoria primaria y secundaria

**Memoria** y **almacenamiento** son sinónimos: los dos son sitios donde se guardan bits. Lo que cambia es **para qué** sirve cada uno.

| | **Primaria** (principal) | **Secundaria** |
|---|---|---|
| **Función principal** | **Alimentar al procesador** con las instrucciones y los datos que se están ejecutando **ahora mismo** | **Guardar** programas y datos mientras no se usan (películas, programas que algún día serán procesos en la RAM) |
| ¿Se pierde al apagar? | **Casi siempre sí** (volátil), salvo la **ROM** | **No** (no volátil) |
| ¿La CPU la lee directamente? | **Sí** | **No**: primero hay que pasar los datos a la RAM |
| Ejemplos | **Registros**, **caché**, **RAM**, **ROM** | **HDD**, **SSD**, pendrive, CD, DVD, Blu-ray |

> [!important] Lo que define la primaria no es ser volátil
> Lo que más se repite es que la memoria principal **se borra al apagar**. Pero su característica de verdad es que **alimenta al procesador**. Por eso la **ROM** es **primaria** aunque **no** sea volátil: la CPU lee directamente de ella el *firmware* (BIOS/UEFI) al arrancar.

Los **sinónimos** cuentan en el test: «memoria secundaria» = «almacenamiento secundario»; «memoria primaria» = «almacenamiento primario» = «**memoria principal**».

> [!tip] La pregunta para clasificar
> ¿El procesador **ejecuta** directamente desde ahí? → **primaria**. ¿Hay que **cargar** primero lo que guarda en la RAM? → **secundaria**. Un SSD, por rápido que sea, es **secundario**.

### ROM: «solo lectura», pero se puede reescribir

**ROM** = ***Read Only Memory*** (memoria de solo lectura). El nombre engaña: **casi todas las ROM actuales se pueden volver a escribir**, aunque **no es trivial**. Escribir en una RAM lleva un instante; reescribir una ROM exige un método especial.

| Tipo | Cómo se escribe |
|---|---|
| ROM de máscara | Se graba en fábrica. **No** se puede cambiar |
| **PROM** | Se graba **una sola vez** |
| **EPROM** | Se borra con **luz ultravioleta** y se vuelve a grabar |
| **EEPROM** | Se borra **eléctricamente**, byte a byte |
| **Flash** | Se borra eléctricamente **por bloques**. Es la que guarda hoy la BIOS/UEFI |

## 2. Intel Optane: entre la RAM y el SSD

**Intel Optane** es una tecnología de memoria y almacenamiento de Intel basada en la memoria **3D XPoint** (se pronuncia ***cross-point***), que desarrolló junto con **Micron**. Salió en **2017**.

| Memoria | Velocidad | ¿Volátil? | Precio por GB |
|---|---|---|---|
| **DRAM** (la RAM) | Muy alta | **Sí** | Alto |
| **3D XPoint** (Optane) | **Intermedia**: mucho más rápida que un SSD normal, cerca de la RAM | **No** | Intermedio |
| **NAND** (los SSD) | Menor | **No** | Bajo |

Ofrecía una combinación que **ni la NAND ni la DRAM** tenían: **velocidad, densidad y no volatilidad** a la vez. Estaba pensada para **llenar el hueco** entre la memoria primaria y la secundaria. Se vendió como SSD muy rápido, como caché para discos y como **módulo de memoria persistente** que se pinchaba en las ranuras de la RAM.

> [!important] Optane es no volátil
> Los distractores cambian «no volatilidad» por «volatilidad» o dicen que «no está diseñada para llenar el hueco». Optane **no es volátil** y **sí** se diseñó para estar **entre** la RAM y el SSD. Ojo también con el nombre: es **Optane**, no «Octane»; y **3D** XPoint, no «2D».

### Por qué se abandonó

Intel anunció su cierre en **2022**:

1. **Solo la fabricaba Intel**: no podía abastecer al mercado al ritmo necesario y **no le salía rentable**.
2. **Micron**, el socio de 3D XPoint, **abandonó** la tecnología en 2021 y vendió su fábrica.
3. Al estar **entre la RAM y la flash**, aprovecharla del todo exigía **plataformas y placas base específicas**, algo nada práctico.

## 3. Las interfaces de los discos

| Interfaz | Significa | Tipo | Dónde |
|---|---|---|---|
| **IDE** | ***Integrated Drive Electronics*** (la controladora va **integrada en el disco**) | **Paralelo**: cable plano ancho de 40/80 hilos, 2 discos por cable (*master/slave*) | PC antiguos. Obsoleta |
| **PATA** | ***Parallel ATA*** | El **mismo estándar que IDE**: el nombre PATA se le puso después, al llegar SATA | Igual |
| **SCSI** | ***Small Computer System Interface*** | Paralelo, bus de 7 a 15 dispositivos con su ID | Servidores antiguos |
| **SATA** | ***Serial ATA*** | **Serie**, un disco por cable, **half-duplex** | **Doméstico** |
| **SAS** | ***Serial Attached SCSI*** | **Serie**, **full-duplex** | **Profesional** (servidores, cabinas) |

> [!note] IDE y PATA: sinónimos, pero no significan lo mismo
> Las dos siglas nombran el **mismo estándar**, aunque cada una dice una cosa distinta: IDE habla de la electrónica integrada y PATA, del bus paralelo. **ATA** es *AT Attachment*: **AT** viene del IBM PC/AT, de *Advanced Technology*. El test acepta «*Parallel/Serial Advanced Technologies Attachment*», pero el nombre oficial es **AT Attachment**. Y ojo: **IDE** también significa *Integrated Development Environment* (un entorno de programación); en discos no.

> [!tip] La genealogía
> **IDE/PATA → SATA** (doméstico) y **SCSI → SAS** (profesional). SATA es PATA hecho serie; SAS es SCSI hecho serie.

### SAS frente a SATA

| | **SAS** | **SATA** |
|---|---|---|
| **Entorno** | **Profesional**, empresas, servidores | **Doméstico**, sobremesa y portátiles |
| **Velocidad de giro** (HDD) | **10.000-15.000 rpm** | **5.400-7.200 rpm** |
| **Dúplex** | **Full-duplex**: lee y escribe a la vez | **Half-duplex**: una operación cada vez |
| **Fiabilidad** | Para **uso continuo 24/7**, **MTBF** más alto (*Mean Time Between Failures*, tiempo medio entre fallos) | Fiable para casa, no para uso continuo en servidores |
| **Errores** | Gestión de errores y recuperación **avanzada**, para entornos críticos | Más básica |
| **Conectividad** | **Expansores SAS**: muchos discos y topologías complejas. **Admite discos SAS y SATA** | Menos discos por controladora |
| **Precio** | **Más caro** | **Más barato** |

> [!important] La compatibilidad va en un solo sentido
> Una controladora **SAS** acepta discos **SAS y SATA**. Una controladora **SATA** **no** acepta discos SAS.

### Cómo se distinguen los conectores

- **SATA**: dos conectores en forma de **L**, uno de **datos** (7 contactos, el pequeño) y otro de **alimentación** (15 contactos, el grande), con un **hueco** entre los dos. Hay variantes con datos y alimentación **unidos en una sola pieza** (portátiles, discos *slim*): siguen siendo SATA.
- **SAS**: el conector es **continuo**; el hueco está **cerrado** por un puente central. Ese puente impide meter un disco SAS en un cable SATA (es la **polarización** de la que habla el test) y sujeta el conector.

> [!note] Aviso sobre una pregunta del test
> El test llama a ese puente «**offset central**» y dice que **no lleva electricidad**. «Offset central» no es un nombre estándar. Además, en los discos SAS de **doble puerto**, la cara de atrás del puente lleva los contactos del **segundo puerto**. Para el test, la respuesta marcada es la de «no lleva electricidad, estabiliza y polariza»; es mejor no fiarse de ese dato fuera de Daypo.

## 4. NVMe, M.2 y PCIe

### SATA → NVMe

Los **primeros SSD** usaban **SATA**, el mismo protocolo que los discos duros, pensado para piezas mecánicas lentas: se quedaba corto (unos **600 MB/s**). Los SSD actuales (**M.2** y **U.2**) usan **NVMe** (***Non-Volatile Memory Express***), un protocolo hecho para flash que va directo por el bus **PCIe**. No es *Non-Volatile **Mainframe** Express*.

> [!important] M.2 es una forma, no un protocolo
> **M.2** es el **formato físico** de la tarjeta (por ejemplo, 2280 = 22 mm × 80 mm). Por dentro puede ir **SATA** (lento) o **PCIe con NVMe** (rápido). **U.2** es lo mismo para servidores, con conector parecido a SAS y **cambio en caliente**.

### Las generaciones de PCIe

PCIe es un bus **serie** por **carriles** (*lanes*): x1, x2, x4, x8 y x16. Cada carril es **full-duplex**: transmite **en las dos direcciones a la vez**. Las cifras de la tabla son **por carril y por dirección**.

| Generación | Año | Por carril | Por carril y dirección (aprox.) |
|---|---|---|---|
| PCIe 1.0 | 2003 | **2,5 GT/s** | **250 MB/s** |
| PCIe 2.0 | 2007 | **5 GT/s** | **500 MB/s** |
| PCIe 3.0 | 2010 | **8 GT/s** | **1 GB/s** |
| PCIe 4.0 | 2017 | **16 GT/s** | **2 GB/s** |
| PCIe 5.0 | 2019 | **32 GT/s** | **4 GB/s** |
| PCIe 6.0 | 2022 | **64 GT/s** | **8 GB/s** |
| PCIe 7.0 | 2025 | **128 GT/s** | **16 GB/s** |

**GT/s** = gigatransferencias por segundo (miles de millones de transferencias por segundo). No es lo mismo que Gb/s: en cada transferencia van también **bits de control**, así que la velocidad útil es menor.

> [!tip] Cómo recordar la tabla
> Desde la 3.0, **cada generación duplica**. La 3.0 da **1 GB/s** por carril; a partir de ahí, 2, 4, 8, 16. Y los GT/s son esos GB/s **por 8**: 8, 16, 32, 64, 128. Solo las dos primeras se salen del patrón: 2,5 GT/s → 250 MB/s y 5 GT/s → 500 MB/s.

> [!note] Sobre «ancho de banda bruto»
> El test llama a estas cifras «ancho de banda bruto, sin overhead». En rigor ya tienen **descontada la codificación**: 2,5 GT/s en bruto serían 312,5 MB/s, y con la codificación 8b/10b de PCIe 1.0 y 2.0 quedan 250. Para el test, las cifras de la tabla son las buenas.

### Cómo se calcula el ancho de banda (las preguntas del test)

> [!example] Fórmula
> **Una dirección** = GB/s por carril × **nº de carriles**.
> **Las dos direcciones** (total full-duplex) = lo anterior × **2**.
> **En gigabits** (Gb/s) = lo anterior × **8**.

| M.2 x4 | Una dirección | Las dos direcciones |
|---|---|---|
| PCIe **3.0** (1 GB/s) | 1 × 4 = **4 GB/s** = 32 Gb/s | **8 GB/s** |
| PCIe **4.0** (2 GB/s) | 2 × 4 = **8 GB/s** = 64 Gb/s | **16 GB/s** |
| PCIe **5.0** (4 GB/s) | 4 × 4 = **16 GB/s** = 128 Gb/s | **32 GB/s** |
| PCIe **6.0** (8 GB/s) | 8 × 4 = **32 GB/s** = **256 Gb/s** | **64 GB/s** = **512 Gb/s** |

> [!important] La trampa: GB/s o Gb/s
> Las opciones mezclan **GB/s** (gigabytes, B mayúscula) y **Gb/s** (gigabits, b minúscula). **1 byte = 8 bits**. Si la pregunta es «PCIe 3.0 x4, una dirección» y entre las opciones no está «4 GB/s», la buena es **32 Gb/s**.

### Las claves de M.2

La **clave** (*key*) es la **muesca** del conector: dice qué puede ir en esa ranura.

| Clave | Carriles PCIe máximos | Para qué |
|---|---|---|
| **M** | **x4** | **SSD NVMe de alta velocidad** (la principal). También SATA |
| **B** | **x2** | SSD SATA y otras interfaces (USB); también módems de datos móviles |
| **A** | **x2** | Tarjetas **inalámbricas**: Wi-Fi, Bluetooth (y, según el test, datos móviles con SIM) |
| **E** | x2 | También Wi-Fi y Bluetooth (en la práctica, la más habitual para Wi-Fi) |

> [!tip] Para el test
> **M = x4 = SSD rápido.** **B** y **A** = **x2**. Ninguna clave de M.2 llega a x8 o x16.

> [!note] Matiz sobre la clave A
> El test pone los **datos móviles con SIM** en la clave **A**. En la práctica, los módems con SIM suelen usar la **B**, y el Wi-Fi y el Bluetooth la **A** o la **E**. Para el examen, quédate con lo seguro: **M = SSD x4** y **A/E = inalámbricas**.

### Las tarjetas de las fotos

Las preguntas con foto (ocultas por defecto en la web) muestran cuatro cosas que conviene distinguir de palabra:

| Lo que se ve | Qué es |
|---|---|
| Tarjeta que se pincha en un **PCIe** de la placa y trae **4 ranuras M.2** | Tarjeta de expansión para poner **4 SSD M.2** |
| Tarjeta M.2 con **5 conectores SATA** | Tarjeta de expansión que da **5 puertos SATA** más. **Solo datos**: la alimentación de los discos va aparte |
| Caja con una ranura **M.2** y salida **USB** | **Caja externa** para conectar un SSD M.2 por USB |
| Tarjeta M.2 pequeña con cables de **antena** | **Tarjeta inalámbrica** (clave A/E): Wi-Fi y Bluetooth, con las antenas sacadas fuera de la caja |

## 🔑 Resumen ultra-rápido

- **Primaria** (principal) = alimenta al procesador: registros, caché, RAM, **ROM** (no volátil, pero primaria). **Secundaria** = guarda sin corriente: HDD, SSD, pendrive, CD/DVD. Un SSD es secundario.
- ROM = *Read Only Memory*: casi todas se reescriben, pero no es trivial. PROM (una vez), EPROM (ultravioleta), EEPROM (eléctrica, por byte), flash (por bloques).
- **Optane** (Intel, **3D XPoint** con Micron, 2017-2022): **no volátil**, entre la DRAM y la NAND. Se abandonó porque solo la fabricaba Intel y no era rentable, Micron la dejó y exigía plataformas específicas.
- IDE (*Integrated Drive Electronics*) = PATA (*Parallel ATA*), el mismo estándar. SCSI = *Small Computer System Interface*. SATA = *Serial ATA*. SAS = *Serial Attached SCSI*. IDE/PATA → SATA; SCSI → SAS.
- **SAS**: profesional, 10.000-15.000 rpm, **full-duplex**, MTBF alto, gestión de errores avanzada, expansores, **acepta discos SATA**, más caro. **SATA**: doméstico, 5.400-7.200 rpm, **half-duplex**, más barato.
- Conector SATA: dos L con un hueco entre datos y alimentación. SAS: continuo, con el hueco cerrado (polariza).
- Primeros SSD = SATA; actuales (M.2, U.2) = **NVMe** (*Non-Volatile Memory Express*) sobre PCIe. M.2 es un formato, no un protocolo.
- PCIe por carril y dirección: 1.0 = 2,5 GT/s = 250 MB/s; 2.0 = 5 → 500 MB/s; 3.0 = 8 → **1 GB/s**; 4.0 = 16 → 2; 5.0 = 32 → 4; 6.0 = 64 → 8; 7.0 = 128 → 16.
- Ancho de banda = GB/s por carril × carriles (una dirección) × 2 (las dos) × 8 (para pasar a Gb/s). PCIe 4.0 x4 = 8 GB/s una dirección, 16 las dos. PCIe 6.0 x4 = 32 GB/s = 256 Gb/s una dirección, 512 Gb/s las dos.
- M.2: clave **M = x4** (SSD NVMe), **B = x2** (SATA, USB), **A = x2** (inalámbricas), E = Wi-Fi y Bluetooth.

> [!abstract] Qué vas a leer
> El test mezcla tres cosas, y aquí van en orden, de lo más básico a lo más técnico: **cómo se llaman las líneas de un programa** (sentencias o instrucciones); **qué hay dentro de un equipo informático** (hardware, firmware y software, y la diferencia entre **programa** y **proceso**, más HDD y SSD); y **qué pasa al encender el ordenador** (BIOS, UEFI y Secure Boot). Al final, una pieza de administración de sistemas: **WSUS**.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**: no viene del temario. Lo que puede caer en el examen está también en tus notas, como complemento naranja: **B2-T1 Informática básica** (firmware, BIOS/UEFI y Secure Boot, junto a la tabla BIOS/UEFI), **B2-T4.1 Sistemas operativos** (software de base y programa frente a proceso, §1) y **B4-T1.1 Administración de SSOO** (WSUS, §1.1). Al final van las preguntas del test que conviene matizar.

## 1. Las líneas de un programa: sentencias

Un programa es una lista de órdenes que el ordenador ejecuta una tras otra. Cada orden completa, por ejemplo:

```java
System.out.println("hola");
miVehiculo.cambiarUnaRueda();
```

se llama **sentencia**. En la práctica se usan varios nombres para lo mismo:

| Término | Comentario |
|---|---|
| **Sentencia** | El más habitual en español al hablar de lenguajes de programación |
| **Instrucción** | Igual de correcto. En bajo nivel (ensamblador, código máquina) es *el* término: «el conjunto de instrucciones de la CPU» |
| **Orden** | Coloquial, la traducción de *command* |
| **Statement** | El término en inglés (Java, C, SQL: «*SQL statement*») |
| **Comando** | Se usa más para lo que escribes en una **terminal** (`ls`, `dir`) que para las líneas de un programa |

> [!important] «Declaración» no es exactamente un sinónimo
> Una **declaración** (`int edad;`) es un **tipo** de sentencia: la que presenta una variable, una función o una clase. Otras sentencias son la **asignación** (`edad = 30;`), las de **control** (`if`, `for`, `while`) o las **llamadas** a métodos. Toda declaración es una sentencia, pero no al revés. El test la cuenta como sinónimo; si sale en el examen, piensa en «tipo de sentencia».

«Factorizar» (reorganizar el código o una expresión sacando factores comunes) y «renderizar» (dibujar en pantalla una imagen o una página) no tienen nada que ver con esto: son los distractores.

## 2. El equipo informático: hardware, firmware y software

Un **equipo informático** (o, simplemente, **equipo**) es la unión de **hardware** (las piezas físicas) y el **software** que hace que esas piezas sirvan para algo, es decir, que ejecuten programas. Lo son un PC, un portátil, un móvil, una tableta, un servidor e incluso una **impresora**, que tiene procesador, memoria y su propio firmware.

Entre el hardware y los programas que usas hay capas. De abajo arriba:

| Capa | Qué es | Ejemplo |
|---|---|---|
| **Hardware** | Las piezas físicas | Placa base, CPU, RAM, disco |
| **Firmware** | Software grabado en el propio hardware | BIOS/UEFI, firmware del router o del disco |
| **Software de base** (o de sistema) | El que hace funcionar el equipo y sirve de base a los demás | El **sistema operativo**, los controladores, las utilidades |
| **Software de aplicación** | El que usa el usuario para sus tareas | Navegador, ofimática, un videojuego |

> [!tip] «Software de base» = sistema operativo (y algo más)
> El test da «software de base» como sinónimo de **sistema operativo**. Es correcto en el sentido de que el SO es su pieza principal. En sentido estricto, el software de base también incluye los controladores (*drivers*) y las utilidades del sistema.

### Firmware frente a software «normal»

El **firmware** es software, pero de un tipo especial: vive **grabado en una memoria no volátil** del propio dispositivo (ROM, EEPROM, Flash), así que **no se pierde al apagar**. Tiene «vocación de permanencia». Trabaja **pegado al hardware** (arranque, comunicación con periféricos, sensores) y hace de **puente** entre el hardware y el software de más alto nivel.

| | Firmware | Software «normal» (el que instalas tú) |
|---|---|---|
| Dónde se guarda | Memoria **no volátil** del dispositivo | En el disco (HDD/SSD) |
| Al apagar | Sigue ahí | Lo que estaba en ejecución en RAM se pierde (el programa sigue en el disco) |
| Nivel | Muy cerca del hardware | Alto nivel, normalmente sobre un sistema operativo |
| Cambios | Se **actualiza** de vez en cuando («flashear»), con cuidado | Se instala, actualiza y desinstala fácilmente |
| Ejemplos | BIOS/UEFI, firmware de un router, microcódigo de un disco | Un videojuego, un navegador |

> [!note] Un matiz para no liarte
> El test dice que el firmware «no se almacena en RAM porque se iría al apagar». Es verdad para su **almacenamiento permanente**. Pero, para **ejecutarse** más rápido, partes del firmware se pueden copiar a RAM mientras el equipo está encendido (en la BIOS clásica se llamaba *shadowing*). La copia buena siempre está en la memoria no volátil.

### Programa frente a proceso

Es la misma cosa en dos momentos distintos:

| | Programa | Proceso |
|---|---|---|
| Dónde está | En **memoria secundaria** (HDD, SSD), esperando | En **memoria principal (RAM)**, ejecutándose |
| Qué es | Un fichero con código: algo **estático** | Un programa **en ejecución**, con su PCB (PID, estado, registros…) y sus recursos: algo **dinámico** |
| ¿Cuántos? | Uno | Puede haber **varios procesos del mismo programa** a la vez (dos ventanas del mismo editor) |

> [!tip] Una analogía
> El **programa** es la **receta** guardada en el libro; el **proceso** es **cocinar** esa receta ahora mismo, con los ingredientes en la encimera. Puedes cocinar la misma receta dos veces a la vez en dos fogones.

### HDD y SSD

| Sigla | Significado | Cómo guarda los datos |
|---|---|---|
| **HDD** | ***Hard Disk Drive*** (unidad de disco duro) | Platos magnéticos que giran y un cabezal que se mueve: más lento y con partes mecánicas |
| **SSD** | ***Solid State Drive*** (unidad de estado sólido) | Memoria Flash, sin piezas móviles: mucho más rápido y resistente a golpes |

> [!note] «Solid State Disk» también existe
> El test da como distractor «Solid State Disk», pero esa forma también se usa (sobre todo en textos antiguos), aunque no es la oficial. Si sale en el examen, la forma estándar es **Solid State Drive**: «*drive*» porque, en rigor, no es un disco (no hay nada que gire).

## 3. Al encender el ordenador: BIOS y UEFI

Cuando pulsas el botón de encendido, **todavía no hay sistema operativo**: está en el disco y alguien tiene que cargarlo. Ese «alguien» es el firmware de la placa base: la **BIOS** (la clásica) o la **UEFI** (la moderna).

| | BIOS | UEFI |
|---|---|---|
| Siglas | ***Basic Input/Output System*** | ***Unified Extensible Firmware Interface*** |
| Época | Desde los años 80 | Sustituye a la BIOS desde finales de los 2000 |
| Interfaz | Texto, solo teclado | Gráfica, con ratón |
| Discos | MBR: hasta 4 particiones primarias y unos 2 TiB | GPT: muchas más particiones y discos enormes |
| Seguridad | Ninguna especial | **Secure Boot** |

### Qué hacen, en orden

1. **Inicializan y comprueban el hardware** (el **POST**, *Power-On Self-Test*: si algo falla, oyes los famosos pitidos).
2. Activan funciones básicas, como la **gestión de energía y de temperatura** (ventiladores).
3. Buscan el dispositivo de arranque y le ceden el control al **gestor de arranque**, que **carga el sistema operativo**.

> [!important] Dos ideas que pregunta el test
> - Cuando estás en la BIOS/UEFI, **el sistema operativo todavía no está cargado**: es lo primero que se ejecuta.
> - **Es configurable**: pulsando una tecla al arrancar (Supr, F2…) entras en su menú (*setup*) y cambias parámetros como el orden de arranque, la fecha y hora, la virtualización o Secure Boot. Esos ajustes se guardan en la NVRAM/CMOS de la placa, que mantiene una pila.

### Secure Boot, el arranque seguro

Es una función de **UEFI**. Antes de ejecutar el gestor de arranque, UEFI comprueba que esté **firmado digitalmente** con una clave en la que confía. Si la firma no es válida, **no arranca**. Así se impide que un malware se cuele antes que el sistema operativo (los llamados *bootkits*), que es justo cuando nada puede vigilarlo.

> [!note] Por qué fue polémico
> Se generalizó con **Windows 8 (2012)**: Microsoft exigía que los PC con su certificado vinieran con Secure Boot activado, y las claves de confianza de fábrica eran las suyas. Las distribuciones de Linux temían quedarse fuera. Se resolvió con un pequeño cargador firmado por Microsoft (*shim*) y con la opción de desactivar Secure Boot o añadir claves propias desde el menú de UEFI. **Windows 11** ya exige un equipo compatible con Secure Boot.

## 4. WSUS: las actualizaciones de Windows en una red

En una organización con cientos de equipos Windows no conviene que cada uno descargue e instale lo que quiera cuando quiera. Para eso está **WSUS**, ***Windows Server Update Services***.

- Es un **rol de Windows Server** (se activa en el servidor, como DNS o DHCP).
- El servidor **descarga una vez** las actualizaciones de Microsoft Update (Windows, Office, otros productos de Microsoft).
- El administrador las **aprueba** y decide **qué** se instala, en **qué grupos** de equipos y **cuándo**. Por ejemplo, primero en un grupo de prueba y después en todos.
- Los equipos cliente se apuntan a WSUS mediante una **directiva de grupo (GPO)** y descargan de él, no de Internet. Así se ahorra ancho de banda y se controla la seguridad.

> [!tip] Cómo encaja con tu temario
> En **B4-T1.1** WSUS aparece en la tabla de herramientas de gestión de la configuración como **Push**: es el servidor el que manda las actualizaciones a los equipos. Su «hermano mayor» es **SCCM** (hoy *Microsoft Configuration Manager*), que además despliega aplicaciones e inventaría los equipos.

No hay que confundirlo con un **SGBD** (sistema gestor de bases de datos), que es lo que describe el distractor del test.

## 5. Preguntas del test que conviene matizar

| Pregunta del test | Matiz |
|---|---|
| «Reciben cinco nombres» y cuenta **declaración** como uno | Una declaración es un **tipo** de sentencia, no un sinónimo exacto |
| El firmware «no se almacena en RAM» | Se **guarda** en memoria no volátil, pero puede **ejecutarse** desde una copia en RAM |
| «Solid State Disk» como respuesta falsa | Es una forma menos correcta pero usada; la oficial es *Solid State Drive* |
| «Software de base» = sistema operativo | Correcto en lo esencial; en sentido amplio incluye también drivers y utilidades |

## 🔑 Resumen ultra-rápido

- Sentencia = instrucción = orden = *statement*: cada orden completa de un programa. «Comando» se usa más en la terminal. La declaración es un tipo de sentencia.
- Equipo informático = hardware + software para ejecutar programas: PC, móvil, tableta, impresora…
- Capas: hardware → firmware → software de base (SO, drivers) → software de aplicación.
- Firmware = software grabado en memoria **no volátil** (ROM/EEPROM/Flash), pegado al HW y permanente; se actualiza, no se instala. Ejemplos: BIOS/UEFI, router, disco.
- Programa = en disco (estático). Proceso = cargado en RAM y en ejecución (dinámico, con PCB).
- HDD = *Hard Disk Drive* (magnético). SSD = *Solid State Drive* (Flash).
- BIOS = *Basic Input/Output System*. UEFI = *Unified Extensible Firmware Interface*. Se ejecutan **antes del SO**: POST, energía y temperatura, y lanzan el SO. **Son configurables**.
- Secure Boot (UEFI, desde Windows 8): solo arranca un gestor de arranque **firmado**.
- WSUS = *Windows Server Update Services*: rol de Windows Server para aprobar y distribuir las actualizaciones de Microsoft de forma centralizada (modelo Push).

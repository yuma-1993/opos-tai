> [!abstract] Qué vas a leer
> TAI 0 es un test **misceláneo**: 321 preguntas que saltan de DHCP a la Constitución y de ahí al kernel de Linux. Esta lectura las ordena por los **bloques del temario**: primero el Bloque I (lo poco de derecho que pregunta), después el Bloque II (historia, hardware, codificación, sistemas operativos), el Bloque III (bases de datos, programación, web) y por último el Bloque IV, que es **más de la mitad del test**: redes, TCP/IP, DNS, wifi y seguridad. Cada apartado va directo a lo que pregunta el test, con tablas para repasar.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**: no viene del temario. Muchas cosas ya estaban en tus notas. Lo que faltaba se ha añadido como complemento naranja en: **B2-T1** (historia y generaciones), **B2-T2** (tiempos de disco y memoria, USB-C), **B2-T4.2** (consolas de Windows, shim, WHQL, journaling, GPT), **B3-T4.1** (niveles de cohesión), **B4-T6.2** (Bluetooth, WPS, dividendo digital, jitter), **B4-T7.1** (NAPT, CG-NAT, MTU, MAC multicast), **B4-T7.2** (DNS, BIND y puertos), **B4-T8** (qué clave se usa, número de claves, PGP) y **B4-T9** (cortafuegos y CAS). Al final van las **preguntas del test que tienen errores o están desfasadas**.

## 1. Bloque I: lo poco de derecho que pregunta

### Ley orgánica frente a ley ordinaria

**No hay jerarquía entre ellas**: una ley orgánica **no es superior** a una ordinaria. La diferencia es de **materia y de procedimiento**:

- la orgánica regula lo que reserva el **art. 81 CE**: derechos fundamentales, Estatutos de Autonomía, régimen electoral general y otras materias previstas en la Constitución;
- y necesita **mayoría absoluta del Congreso** en una votación final sobre el conjunto del proyecto.

Por eso, si una ley ordinaria invade una materia reservada a ley orgánica, es inconstitucional por **invadir esa materia**, no por estar «por debajo». Es el **principio de competencia**, no el de jerarquía.

### Presidente de la Comunidad Autónoma frente a Delegado del Gobierno

| Cargo | Qué le corresponde (CE) |
|---|---|
| **Presidente de la Comunidad Autónoma** | La **suprema representación** de la Comunidad y la **representación ordinaria del Estado** en ella (art. 152.1) |
| **Delegado del Gobierno** | **Dirige la Administración del Estado** en el territorio de la Comunidad y la coordina, cuando proceda, con la autonómica (art. 154) |

> [!tip] Para no confundirlos
> El Presidente **representa** al Estado de forma ordinaria. El Delegado **dirige la Administración** del Estado en la Comunidad.

### El DNI

| Edad del titular | Validez del DNI |
|---|---|
| Menos de 5 años | **2 años** |
| De 5 a 29 años | **5 años** |
| De 30 a 69 años | **10 años** |
| 70 años o más | El test dice «permanente»; con el **RD 255/2025** la validez es de más de 10 años y se consigna una fecha (mira tu nota B1-T6.1) |

La tarjeta sigue la norma **ISO/IEC 7816** (tarjetas con chip y contactos). Ver B1-T6.1.

### Normas técnicas que salen sueltas

| Norma | De qué es |
|---|---|
| **ISO 19005** | **PDF/A**, el PDF para archivo a largo plazo |
| **ISO 9075** | **SQL** |
| **ANSI/TIA-942** | Diseño de **CPD** (centros de datos) |
| **ISO 27000** | **SGSI** (gestión de la seguridad de la información) |

## 2. Bloque II: historia, hardware y codificación

### Los pioneros

| Año | Quién | Qué |
|---|---|---|
| 1936 | **Alan Turing** | La **máquina de Turing**: con ella demostró que **hay problemas que ninguna máquina puede resolver** |
| 1938 | **Claude Shannon** | El **álgebra de Boole** se puede hacer con **circuitos de conmutación**. También es el padre de la teoría de la información (entropía) |
| 1939–1944 | **Howard Aiken** (Harvard, con IBM) | El **Mark I**, computador **electromecánico** |
| 1942 | **Hedy Lamarr y George Antheil** | El **espectro ensanchado** por salto de frecuencia, base de Bluetooth y del wifi |
| 1989 | **Tim Berners-Lee** (CERN) | La **WWW**. En 1994 fundó el **W3C**, que estandariza la web |
| 1991 | **Phil Zimmermann** | **PGP** |
| — | **Guido van Rossum** / **Michael Widenius** | Python / MySQL y MariaDB |

En los años 50 aparecen los **lenguajes simbólicos**: primero el **ensamblador** (mnemónicos como `MOV` o `ADD`, distinto para cada máquina) y después los de **alto nivel** (FORTRAN, COBOL), que valen para cualquier máquina. Por debajo de todos está el **lenguaje máquina** (ceros y unos).

### Las cuatro generaciones

| Generación | Tecnología | Memoria | Software | Reloj |
|---|---|---|---|---|
| **1ª** | **Válvulas de vacío** | Líneas de retardo de **mercurio** | **Sin sistema operativo**; aritmética de punto fijo | Milisegundos |
| **2ª** | **Transistores** | **Núcleos de ferrita** | **Monitores por lotes** (*batch*); coma flotante, registros índice, procesadores de E/S | Microsegundos |
| **3ª** | **Circuitos integrados** (SSI, MSI) | Memorias de circuitos integrados (SRAM) | **Microprogramación** (CPU de varios chips), primeras cachés y memoria virtual | — |
| **4ª** | **Microprocesador** (LSI, VLSI): la CPU entera en **un chip** | — | **Microordenadores** | — |

> [!important] Microprogramación no es microprocesador
> **Microprogramación** (3ª): la unidad de control ejecuta pequeñas microinstrucciones; la CPU puede ocupar varios chips. **Microprocesador** (4ª): la CPU entera cabe en **un solo chip**.

### Arquitectura

- **CISC** (*Complex Instruction Set Computer*): muchas instrucciones complejas; una sola hace varias cosas (Intel x86). **RISC** (*Reduced…*): pocas instrucciones simples y rápidas, ideales para el *pipeline*. **ARM** es RISC (*Acorn RISC Machine*, hoy *Advanced RISC Machine*): está en casi todos los móviles y en los Mac con chips M.
- **Taxonomía de Flynn**: **SISD** (una instrucción, un dato: el computador clásico de Von Neumann), **SIMD** (vectoriales y matriciales, GPU), **MISD** (varias instrucciones sobre el mismo dato: redundancia, por ejemplo en aviónica), **MIMD** (multinúcleo y clústeres). El test llama MIMD a los superescalares, aunque un superescalar es una sola CPU: dentro de esta clasificación se cuentan como SISD.
- **Puertas universales**: **NAND** y **NOR**. Con cualquiera de las dos se puede construir cualquier otra puerta.
- **Caché**: L1 y L2 dentro del procesador, y la **L1 es la más pequeña y rápida**. La L1 suele estar dividida en **instrucciones y datos**, como en la arquitectura Harvard.
- **Appliance**: un aparato con hardware específico que hace una sola cosa (un cortafuegos, el chip del DNIe), frente a un computador de propósito general.

### Tiempos de disco y de memoria

| Tiempo | Qué mide |
|---|---|
| **Búsqueda media** | Llegar a la **pista**: la mitad del recorrido de la cabeza de punta a punta |
| **Latencia media** | Llegar al **sector**, ya en la pista: **media vuelta** del disco |
| **Acceso medio** (disco) | **Búsqueda + latencia** |
| **Acceso** (RAM) | De presentar la dirección a tener el dato |
| **Ciclo** (RAM) | Del inicio de una operación al inicio de la siguiente (≥ acceso) |

- **SATA** = *Serial ATA* (ATA = IDE), doméstico. **SAS** = *Serial Attached SCSI*, de 10.000 a 15.000 rpm, empresarial.
- **HDD** = *Hard Disk Drive*; **SSD** = *Solid State Drive*.
- **USB tipo C**: **24 pines**, reversible. **USB-PD**: 1.0 → 20 V × 5 A = **100 W**; 3.1 → 48 V × 5 A = **240 W**.

### Unidades

| Decimal (SI) | Binario (IEC) |
|---|---|
| kilobyte = 10³ | **kibi**byte = 2¹⁰ = 1.024 |
| mega = 10⁶ | **mebi** = 2²⁰ |
| giga = 10⁹ | **gibi** = 2³⁰ |
| tera = 10¹² | **tebi** = 2⁴⁰ |
| peta 10¹⁵ · exa 10¹⁸ · zetta 10²¹ · yotta 10²⁴ · ronna 10²⁷ · quetta 10³⁰ | pebi 2⁵⁰ · exbi 2⁶⁰ · zebi 2⁷⁰ · yobi 2⁸⁰ |

### Codificación de caracteres

- **ASCII** (*American Standard Code for Information Interchange*): **128 caracteres** (7 bits), solo el inglés básico.
- **Unicode**: da a cada carácter de cualquier alfabeto (y a cada emoji) un número único, su **punto de código**. Es el sucesor de ASCII y lo contiene.
- **UTF-8**: la forma más usada de guardar Unicode. Usa de **1 a 4 bytes** por punto de código (máximo **4 bytes = 32 bits**) y es compatible con ASCII: los 128 primeros ocupan 1 byte.
- **MIME** (*Multipurpose Internet Mail Extensions*): permite mandar por correo, y en HTTP, texto en otros juegos de caracteres y ficheros de cualquier tipo. Lo identifica con un **tipo MIME** (`text/html`, `image/png`).
- Detección de errores, de menos a más fiable: **paridad** < **checksum** < **CRC** (*Cyclic Redundancy Check*).

### Sistemas operativos

El **kernel** (núcleo) es la parte del SO que corre con **máximos privilegios** y hace de intermediario entre el hardware y los programas: gestiona procesos e hilos, memoria, dispositivos (drivers), sistemas de ficheros, red y llamadas al sistema. El **shell** (CMD, Bash) es el intérprete de comandos que habla con el kernel en **modo texto**, y se puede sustituir por otro con facilidad.

| Tipo de kernel | Ejemplo |
|---|---|
| **Monolítico** (todo dentro, un bloque) | UNIX tradicional. Se divide en una parte **dependiente de la máquina** (interrupciones, drivers de bajo nivel) y otra **independiente** (llamadas al sistema, procesos, ficheros) |
| **Monolítico modular** (núcleo + módulos que se cargan en caliente) | **GNU/Linux** |
| **Microkernel** (lo mínimo en el núcleo; el resto, fuera) | **QNX** (tiempo real, coches, equipos médicos), MINIX |
| **Híbrido** | Windows NT, macOS |

En Windows:
- **UAC** (*User Account Control*): la ventana que pide confirmación antes de un cambio importante.
- **Shim**: «cuña» de compatibilidad para que un programa antiguo funcione en una versión nueva.
- **WHQL**: certificación de drivers.
- Consolas: `services.msc` (servicios), `lusrmgr.msc` (usuarios y grupos **l**ocales), `mmc` (consola de complementos), `mstsc` (escritorio remoto).
- Crear un fichero vacío: `type nul > f.txt` (en Linux, `touch f.txt`).

En Linux, `uname -n` da el **nombre del equipo**, no la versión del sistema (la dan `lsb_release -a`, `cat /etc/issue` y `cat /etc/*release`).

Sistemas de ficheros:
- **Journaling**: se apunta en un diario lo que se va a hacer, para recuperarse de un corte de luz sin corromper el disco (NTFS, ext4).
- **exFAT** (*Extended File Allocation Table*): para USB y tarjetas SD, compatible con todos los sistemas, sin journaling y sin el límite de 4 GB por fichero de FAT32.
- **GPT** (*GUID Partition Table*): tabla de particiones moderna. **GUID** = identificador de **128 bits** que prácticamente no se repite. No confundir con **GPT** = *Generative Pre-trained Transformer*, el modelo de IA de OpenAI.

## 3. Bloque III: bases de datos y programación

### ACID y niveles de aislamiento

**ACID** = **A**tomicidad, **C**onsistencia, a**I**slamiento (*Isolation*), **D**urabilidad. El aislamiento decide **cuándo ven** las demás transacciones los cambios de una transacción que todavía no ha terminado.

| Anomalía | Qué pasa |
|---|---|
| **Lectura sucia** | Lees un cambio que la otra transacción **aún no ha confirmado** (y que puede deshacer) |
| **Lectura no repetible** | Lees **la misma fila** dos veces y su valor ha cambiado |
| **Lectura fantasma** | Repites **la misma consulta** y aparecen o desaparecen **filas** |

| Nivel (de menos a más aislamiento) | Sucia | No repetible | Fantasma |
|---|---|---|---|
| **Read uncommitted** | Sí | Sí | Sí |
| **Read committed** | No | Sí | Sí |
| **Repeatable read** | No | No | Sí |
| **Serializable** | No | No | No |

> [!tip] Cómo recordarlo
> Cada nivel quita una anomalía más, en el orden **sucia → no repetible → fantasma**. La lectura fantasma es un caso particular de la no repetible, pero aplicado a filas enteras. **MVCC** (*Multi-Version Concurrency Control*) consigue este aislamiento guardando varias versiones de cada fila en vez de bloquear.

### Álgebra relacional y modelo E/R

- **Operaciones básicas** (las demás se deducen de ellas): **selección σ, proyección π, producto cartesiano ×, unión ∪ y diferencia −**. Las **derivadas** son la intersección, el join (reunión) y la división.
- Unarias: selección y proyección. Binarias: producto, unión, diferencia…
- **Join theta y natural**: producto cartesiano, después selección y después proyección.
- **Grado de una relación**: en el modelo **relacional** (una tabla), el **número de atributos o columnas**; en el **E/R**, el **número de entidades** que participan en la relación (binaria, ternaria…). El número de filas de una tabla es su **cardinalidad**.
- **Participación total**: **todas** las entidades participan en la relación (cardinalidad mínima 1; todo ciudadano tiene DNI). **Parcial**: solo algunas.
- **Cardinalidad** en E/R: el **mínimo y el máximo** de ocurrencias de una entidad en la relación, por ejemplo (0,n). **Tipo de correspondencia**: el **máximo** de cada lado (1:1, 1:N, N:M).

### Organización de ficheros

**Secuencial**, **directa** (o aleatoria), **secuencial indexada**, en **árbol** (B, B+), por **listas enlazadas**, en **clusters o bloques**, en **páginas o segmentos**, **clave-valor** y **multiversión**. Las opciones absurdas del test (sandía, oso panda…) son relleno.

### Programación

- **Paradigmas**: **imperativo** (dices **cómo**, paso a paso; la POO es imperativa) frente a **declarativo** (dices **qué** quieres: SQL, HTML, programación funcional y lógica).
- **Pilares de la POO**: **abstracción, encapsulación, herencia y polimorfismo**. **Polimorfismo**: el mismo mensaje enviado a objetos de tipos distintos produce respuestas distintas.
- **DSL** (*Domain Specific Language*: SQL, HTML) frente a **GPL** (*General Purpose Language*: Java, Python).
- **Modificadores de acceso en Java**:

| Modificador | Misma clase | Mismo paquete | Subclase de otro paquete | Cualquiera |
|---|---|---|---|---|
| `private` | Sí | No | No | No |
| *(sin modificador)* | Sí | Sí | No | No |
| `protected` | Sí | Sí | Sí | No |
| `public` | Sí | Sí | Sí | Sí |

- **`static`**: el miembro es **de la clase**, no de cada objeto. Lo comparten todos los objetos y se usa con `Clase.miembro`.
- **Pre y post incremento**: `++a` suma y **después** usa el valor; `a++` usa el valor y **después** suma. En el ejercicio del test (a=10, b=5): `a=++a` → a=11; `b=a++` → b=11, a=12; `a=b--` → a=11, b=10; `a+=5` → a=16; `b=--b` → b=9. Resultado: **a=16, b=9**.
- **Cohesión** (alta es mejor), de peor a mejor: **coincidental, lógica, temporal, procedimental, comunicacional, secuencial, funcional**. Buena programación modular = **alta cohesión y bajo acoplamiento**.
- **UML**: dos familias de diagramas, **de estructura** (clases, componentes…) y **de comportamiento** (**casos de uso**, actividad, secuencia…).

### Web y XML

- Declaración de **HTML5**: `<!DOCTYPE html>`. El mínimo válido es `<!DOCTYPE html><html lang="es"><head><title>…</title></head></html>` (el `<body>` se puede omitir).
- El autocierre `<br/>` es obligatorio en **XML**. En HTML5 se tolera la barra, pero no tiene efecto.
- Comentarios: `<!-- -->` en HTML; `/* */` en CSS; `//` y `/* */` en JavaScript.
- **XML bien formado** = cumple la sintaxis. **Válido** = además cumple una estructura impuesta desde fuera (**DTD** o **XSD**). Para ser válido, primero tiene que estar bien formado. `standalone="yes"` indica que el documento no depende de una DTD externa.
- **WSDL** describe un servicio web (operaciones, mensajes, dirección) y **usa XSD** para describir los mensajes. No es un tipo de XSD.
- **JSON**, **YAML** (*YAML Ain't Markup Language*: legible, por sangrado, muy usado para configuración) y **XML** son formatos de serialización.
- **JavaScript** hoy está en el **cliente y en el servidor** (Node.js, cuyo gestor de paquetes es **npm**). **TypeScript** = JavaScript **con tipos**, que se compila a JavaScript. Para el *frontend*: **Angular** (framework completo, TypeScript), **React** (biblioteca de interfaces) y **Vue**. **Laravel** es el framework MVC de **PHP**, y **Django** el de Python. **PHP** = antes *Personal Home Page*, hoy *PHP: Hypertext Preprocessor*.
- **HTTP**: de los 9 métodos, los únicos obligatorios en todo servidor son **GET y HEAD**. Códigos: 1xx informativos, 2xx éxito, 3xx redirección, 4xx error del **cliente**, 5xx error del **servidor**. SMTP y FTP usan la misma idea de tres cifras: 2xx bien, 3xx «sigue, falta información», 4xx error temporal, 5xx error permanente.

### Herramientas del ecosistema

| Para qué | Herramientas |
|---|---|
| Calidad y seguridad del código | SonarQube, SonarLint |
| Pruebas unitarias / de carga / BDD | JUnit / JMeter / Cucumber |
| Repositorio de artefactos | Nexus, Artifactory |
| Servidores de aplicaciones Java | TomEE, GlassFish, WebSphere, WebLogic (Tomcat es solo un contenedor de servlets) |
| Gestión de proyectos e incidencias | Jira (Atlassian) |
| Logs: **ELK** o **BELK** | **B**eats (recoge), **E**lasticsearch (guarda y busca; usa **Apache Lucene**), **L**ogstash (procesa), **K**ibana (muestra) |
| Big data | **Cloudera** (Hadoop, Spark, Kafka; la fundaron desarrolladores de Hadoop) |
| Copias de Oracle | **RMAN** (*Recovery Manager*). No confundir con **RMON**, la monitorización remota de red |

## 4. Bloque IV: redes (la mitad del test)

### DHCP

**DORA**:
1. **D**iscover: el cliente, sin IP, pregunta por **difusión** si hay algún servidor DHCP.
2. **O**ffer: el servidor ofrece una IP.
3. **R**equest: el cliente la pide.
4. **A**ck: el servidor la confirma.

Puertos: **67** el servidor, **68** el cliente (UDP).

| Tipo de asignación | ¿Caduca? | ¿Se libera? |
|---|---|---|
| **Manual** (estática, reservada por MAC) | No | No |
| **Automática** (permanente) | No | No |
| **Dinámica** (préstamo o *lease*) | **Sí** | **Sí** |

Si no hay servidor DHCP, Windows se pone una IP **APIPA**: **169.254.0.0/16**.

### Direcciones IPv4

| Clase | Primeros bits | Rango | Máscara | Redes | Hosts por red |
|---|---|---|---|---|---|
| **A** | `0` | 0–127 | 255.0.0.0 | 2⁷ − 2 = **126** | 2²⁴ − 2 = 16.777.214 |
| **B** | `10` | 128–191 | 255.255.0.0 | 2¹⁴ = 16.384 | 2¹⁶ − 2 = **65.534** |
| **C** | `110` | 192–223 | 255.255.255.0 | 2²¹ = 2.097.152 | 2⁸ − 2 = **254** |
| **D** | `1110` | 224–239 | Multicast | — | — |
| **E** | `1111` | 240–255 | Experimental | — | — |

Los hosts se restan 2 (la dirección de red y la de broadcast). El test resta también 2 a las redes de B y C (16.382 y 2.097.150), pero lo habitual es restarlas solo en la clase A (la 0 y la 127, de *loopback*).

**Privadas (RFC 1918)**: `10.0.0.0/8` (clase A), `172.16.0.0/12` (de 172.16 a 172.31, clase B) y `192.168.0.0/16` (clase C). El test las llama «privadas o estáticas», pero **privada no es lo mismo que estática**: una IP privada puede asignarse por DHCP.

### NAT

- **NAPT o PAT**: muchos equipos con IP privada salen por **una sola IP pública** y el router los distingue por el **puerto**. A la ida cambia la **IP y el puerto de origen** y no toca el destino. Es lo que hace cualquier router doméstico. El NAT «puro» (una IP pública por cada privada) apenas se usa.
- **CG-NAT** (*Carrier-Grade NAT*): el operador hace **otro NAT más**, y muchos clientes comparten IP pública. Rango: **100.64.0.0/10**.

### IPv4 frente a IPv6

| | IPv4 | IPv6 |
|---|---|---|
| Dirección | **32 bits** | **128 bits** |
| Cabecera | **20 a 60 bytes** (opciones variables) | **40 bytes fijos** + cabeceras de extensión |
| MTU mínimo | **576 bytes** | **1.280 bytes** |
| Fragmentación | Routers y origen | **Solo el origen** (con PMTUD) |
| Ruta por defecto | `0.0.0.0/0` | `::/0` |
| RFC | 791 | 2460, hoy **8200** |

- Lo que **cambió** IPv6: muchas más direcciones; **autoconfiguración sin estado (SLAAC)**; cabecera simplificada, con las opciones como **cabeceras de extensión**; sin *broadcast* (se usa **multicast**: `FF02::1` son todos los nodos y `FF02::2`, todos los routers); **jumbogramas** (más de 64 KiB, hasta 4 GiB).
- **No son compatibles**: un nodo que solo tiene IPv6 necesita un intermediario (NAT64, túneles) para hablar con uno IPv4.
- Comprimir: `::` sustituye a **un único** bloque de grupos de ceros, **una sola vez**. `FFFF::FFFF::FAAA` **no es válida**. `FFFF::FFFF:FAAA` se expande a `FFFF:0000:0000:0000:0000:0000:FFFF:FAAA`: hay que completar los 8 grupos.
- Direcciones especiales: `::/128` = ninguna dirección (no especificada); `::1/128` = *loopback*.
- Otros RFC: 768 UDP, 792 ICMP, 793 TCP, 2616 HTTP/1.1, 1918 direcciones privadas.

### Direcciones MAC

**48 bits**. El bit I/G, el **de menor peso del primer byte**, decide el tipo: **0 = unicast**, **1 = multicast**. Ese bit es el primero que se transmite por el cable, por eso el test dice que es «el más significativo».

- Multicast IPv4 → `01:00:5E:xx:xx:xx`.
- Multicast IPv6 → `33:33:xx:xx:xx:xx`.
- Broadcast → `FF:FF:FF:FF:FF:FF`.

### Dispositivos y capas

| Capa | Dispositivo | Dominio de colisión | Dominio de difusión |
|---|---|---|---|
| 1 Física | **Repetidor, hub** (concentrador) | Lo **amplía** (todo es una colisión) | Lo amplía |
| 2 Enlace | **Switch** (conmutador), puente | **Lo divide** (uno por puerto) | Lo amplía |
| 3 Red | **Router** | Lo divide | **Lo divide** |

- **STP** (*Spanning Tree Protocol*, 802.1D) evita **bucles en capa 2** bloqueando enlaces redundantes. **SPB** (*Shortest Path Bridging*, 802.1aq) es su sucesor y aprovecha todos los enlaces.
- **Ventana deslizante**: control de flujo para **no inundar al receptor**. El emisor puede mandar varias tramas o segmentos sin esperar confirmación, hasta llenar la ventana. Se usa en las capas que **hacen fiable a la de abajo**: la de **enlace** a la física y la de **transporte** (TCP) a la de red.
- **Primitivas de servicio OSI**: **request** (el cliente pide), **indication** (le llega al servidor), **response** (el servidor contesta) y **confirm** (le llega al cliente). En un servicio orientado a conexión se usan las cuatro.
- **TCP** = orientado a conexión y fiable (*handshake*, retransmisión). **UDP** = sin conexión y no fiable, pero **ideal para tiempo real**: retransmitir un trozo de voz que llega tarde no sirve de nada.
- Enrutamiento: **vector-distancia** (RIP) usa **Bellman-Ford**; **estado de enlace** (OSPF) usa **Dijkstra**. **Prim** y **Kruskal** dan el **árbol recubridor mínimo** (unir todos los nodos con el menor coste).
- Un ejemplo de malla completa: **n·(n−1)/2** cables para n nodos (10 nodos → 45).

### IEEE 802

| Norma | Qué es |
|---|---|
| 802.1D / 802.1Q / 802.1p / 802.1X / 802.1aq | STP / **VLAN** / prioridad de tráfico / **autenticación de puerto** (NAC) / SPB |
| 802.2 | LLC (control lógico del enlace) |
| **802.3** | **Ethernet** (CSMA/CD); 802.3ae = 10 Gbit/s |
| 802.4 / 802.5 | Token bus / **Token ring** |
| **802.11** | **Wi-Fi** (WLAN) |
| **802.15** | **WPAN** (Bluetooth 802.15.1) |
| **802.16** | **WiMAX** (redes metropolitanas sin hilos) |
| 802.17 / 802.18 / 802.19 | Resilient Packet Ring / asesoría de normativa de radio / coexistencia inalámbrica |

Wi-Fi: **802.11n = Wi-Fi 4**, **ac = 5**, **ax = 6**, **be = 7**, **bn = 8**. **802.11ad/ay = WiGig**, en 60 GHz y de muy corto alcance.

### Inalámbricas

- **Bluetooth**: **2.402–2.480 MHz** (banda de 2,4 GHz), salto de frecuencia. **WLAN** (Wi-Fi) = red local sin cables; **WPAN** (Bluetooth) = sustituto de los cables.
- **WPS** (*Wi-Fi Protected Setup*): conectar con un botón o un PIN. Tiene **vulnerabilidades conocidas** (el PIN se rompe por fuerza bruta), así que es mejor desactivarlo.
- Lo que estropea la señal: **reflexión, refracción, difracción y dispersión**.
- **Latencia** (si es exagerada, *lag*) = el paquete **tarda**, pero llega con fluidez. **Jitter** = la **variación** del retardo: llega **a trompicones**. Para el tiempo real **el jitter es lo peor**.
- **Dividendo digital** (se liberaron canales de TDT para el móvil): **1º = 790–862 MHz** (canales UHF **61–69**, 4G); **2º = 694–790 MHz** (banda de 700 MHz, canales **49–60**, 5G).
- **GPON** (*Gigabit Passive Optical Network*): la fibra hasta casa (FTTH), con divisores **pasivos**, sin electrónica en medio.

### DNS y BIND

**DNS** = *Domain Name **System***: una base de datos **global, jerárquica, distribuida y replicada** (resiliente). Puerto **53 en UDP y TCP**.

| Consulta | Qué hace |
|---|---|
| **Recursiva** | El servidor pregunta por ti a quien haga falta y te da la respuesta final |
| **Iterativa** | El servidor te da la mejor pista que tiene (otro servidor) y **eres tú** quien vuelve a preguntar |
| **Inversa** | De IP a nombre (registro PTR) |

| Registro | Para qué |
|---|---|
| **A** / **AAAA** | Nombre → IPv4 (32 bits) / IPv6 (128 bits) |
| **CNAME** | **Alias** → nombre **canónico** |
| **MX** | Servidores de correo; **gana el número más bajo** (10 antes que 20) |
| **NS** | Servidor **autoritativo** del dominio |
| **PTR** (*Pointer*) | Resolución **inversa** |
| **SOA** | Datos de la zona; su **Serial** es la versión |

- **TTL**: en **segundos**, cuánto puede guardarse en caché.
- **AXFR** = transferencia de la zona **completa**; **IXFR** = solo los **cambios**.
- **DNSSEC** = **autenticidad del origen e integridad**, con firmas. **No cifra**.
- **BIND** = *Berkeley Internet Name **Domain*** (antes *Daemon*), el servidor DNS de referencia en Unix:

| Pieza | Qué es |
|---|---|
| `named`, `named.conf` | El demonio y su configuración |
| `named-checkconf` / `named-checkzone` | Comprueban la configuración / una zona |
| `rndc reload` / `rndc flush` | Recargar / vaciar la caché |
| `allow-transfer` | Quién puede recibir transferencias de zona |
| `recursion no;` | No resolver recursivamente para los clientes |
| `view` | Responder distinto según quién pregunte |

- Comandos: `dig` (*Domain Information Groper*), `nslookup`, `ipconfig /flushdns` (Windows) y `resolvectl flush-caches` (Linux).
- **RDAP** es el sucesor de **Whois** (puerto 43): consulta quién tiene registrado un dominio, una IP o un AS, por HTTPS y en JSON.

### Puertos

| Puerto | Servicio | Puerto | Servicio |
|---|---|---|---|
| 20 / 21 | FTP datos / control | 194 | IRC |
| 22 | SSH (y SFTP y SCP) | 220 | IMAP3 |
| 23 | Telnet | 389 / 636 | LDAP / LDAPS |
| 25 / 465 / 587 | SMTP / SMTPS / envío con STARTTLS | 443 | HTTPS |
| 43 | Whois | 445 | SMB/CIFS |
| 53 | DNS | 520 | RIP |
| 67 / 68 | DHCP servidor / cliente | 631 | IPP (impresión) |
| 70 | Gopher | 993 / 995 | IMAPS / POP3S |
| 79 | Finger | 1521 | Oracle |
| 80 | HTTP | 3306 | MySQL y MariaDB |
| 88 | Kerberos | 27017 | MongoDB |
| 110 | POP3 | 179 | BGP |
| 115 | *Simple* FTP (antiguo, no se usa) | 119 | NNTP |

Rangos: **0–1023** bien conocidos, **1024–49151** registrados, **49152–65535** dinámicos. Con Telnet el puerto va **separado por un espacio**: `telnet midominio.net 23`.

Variantes de FTP que **se usan**: **SFTP** (sobre SSH), **FTPS** (FTP sobre TLS) y **TFTP** (trivial, sin autenticación, por UDP 69). El SFTP «*Simple*» y el FTP sin cifrar son los que no conviene usar.

### ICMP

| Tipo | Mensaje |
|---|---|
| **8** / **0** | **Echo request** / **echo reply**: el `ping` |
| **3** | Destino inalcanzable |
| **5** | Redirección |
| **11** | Tiempo excedido (TTL a 0): lo que usa **traceroute** |

## 5. Bloque IV: seguridad

### Dimensiones de la seguridad

**D**isponibilidad, **I**ntegridad, **C**onfidencialidad, **A**utenticidad y **T**razabilidad (DICAT; el ENS añade el no repudio).

- Una **firma digital** da **integridad, autenticidad y no repudio**.
- **Cifrar** da **confidencialidad**.

| Quiero… | Clave |
|---|---|
| **Firmar** | **Privada del emisor** (el receptor verifica con la pública del emisor) |
| **Cifrar** para el receptor | **Pública del receptor** (él descifra con su privada) |

**Número de claves** para que n personas hablen dos a dos: simétricas **n·(n−1)/2** (10 → **45**); asimétricas **2n** (10 → **20**).

- **PGP** (Zimmermann, 1991) y su versión libre **GPG**: cifrado y firma de correo y ficheros.
- **Esteganografía**: ocultar que **existe** un mensaje. La criptografía lo hace **ilegible**, pero no lo oculta.
- **SSL** = *Secure Sockets Layer*; **TLS** = *Transport Layer Security*, su sucesor.
- **DRM** (*Digital Rights Management*): técnicas para limitar copias y usos del contenido digital.

### Ataques web y su defensa

- **XSS** (*Cross-Site Scripting*): se cuela **JavaScript malicioso** en una web legítima, que se ejecuta en el navegador de la víctima.
- **CSRF** (*Cross-Site Request Forgery*): se hace que el navegador de la víctima, **con su sesión abierta**, envíe una petición que ella no quería.
- Son ataques a la **aplicación web**: HTTPS **no** los evita, porque el tráfico va cifrado igual. Los frena un **WAF** (*Web Application Firewall*).

### Cortafuegos

- Al rechazar, el cortafuegos puede **avisar** (devuelve un error y revela que existe) o **callar** (descarta en silencio: **modo stealth**). En iptables, **REJECT avisa y DROP calla**.
- **UTM** (*Unified Threat Management*): todo en uno (cortafuegos, antivirus, IPS, VPN). **NGFW**: cortafuegos de nueva generación, que entiende las **aplicaciones**.

### CAS, el inicio de sesión único

**CAS** = *Central Authentication Service*: un protocolo de **SSO** web (te identificas una vez y entras en todas las aplicaciones). Tiene **3 actores**: el **navegador**, la **aplicación** y el **servidor CAS**.

1. La aplicación redirige al usuario al CAS.
2. El CAS lo autentica y lo devuelve a la aplicación con un **ticket de servicio**.
3. La aplicación **valida el ticket con el CAS** por un canal seguro.

La aplicación **nunca ve la contraseña**.

### Otros

- **Hora oficial** en España: la da el **Real Instituto y Observatorio de la Armada** (San Fernando, Cádiz), que tiene servidores NTP públicos.
- **Suite** o *bundle*: un paquete de aplicaciones (Office). **Splash screen**: la ventanita que aparece mientras carga un programa.
- **CPD**: refrigeración con **free cooling** (aprovechar el aire exterior cuando está frío) y diseño según **TIA-942**.

## 6. Preguntas del test con errores o desfasadas

| Pregunta | Qué dice el test | Lo correcto |
|---|---|---|
| Cortafuegos: *Deny* o *Drop* | «No es silencioso» | En **iptables**, **DROP es silencioso** y REJECT avisa. La idea que hay que saber es avisar frente a callar |
| DNI con 70 años o más | «Permanente» | Con el **RD 255/2025**, validez de más de 10 años con una fecha (tu nota B1-T6.1) |
| ICMP «traceroute = 30» | Tipo 30 | El tipo 30 existió y está **obsoleto**. traceroute usa el **11** (tiempo excedido) y el echo o UDP |
| Redes de las clases B y C | 16.382 y 2.097.150 | Lo habitual es **16.384** y **2.097.152**: solo se restan redes en la clase A |
| Taxonomía de Flynn | Superescalar = MIMD | Un superescalar es **una CPU** con paralelismo interno (se cuenta como SISD). MIMD son los multiprocesadores |
| «Direcciones privadas o estáticas» | Las trata como sinónimos | Privada ≠ estática: una IP privada puede darse por DHCP |
| WPS «pertenece a WPA2» | Correcta | WPS es un mecanismo de la Wi-Fi Alliance que se usa **con** WPA/WPA2, no una parte de WPA2 |

## 🔑 Resumen ultra-rápido

- Ley orgánica y ordinaria: **misma jerarquía**, distinta materia (competencia). Presidente de la CA = representación ordinaria del Estado; Delegado del Gobierno = dirige la Administración del Estado.
- Turing 1936 (problemas indecidibles), Shannon 1938 (Boole con circuitos), Aiken Mark I (Harvard + IBM). Generaciones: válvulas → transistores → circuitos integrados → microprocesador.
- Puertas universales NAND y NOR. ARM = RISC. Flynn: SISD, SIMD, MISD, MIMD.
- Disco: búsqueda (pista) + latencia (media vuelta, sector) = acceso. RAM: ciclo ≥ acceso. USB-C 24 pines; PD 3.1 = 240 W.
- kilo = 10³, kibi = 2¹⁰. ASCII 128; UTF-8 de 1 a 4 bytes. Paridad < checksum < CRC.
- Kernel: UNIX monolítico, Linux monolítico modular, QNX microkernel. UAC, shim, WHQL, `lusrmgr.msc`. Journaling; exFAT; GPT = GUID Partition Table.
- Aislamiento: RU < RC < RR < Serializable; quitan sucia → no repetible → fantasma.
- Álgebra básica: σ, π, ×, ∪, −. Grado: columnas (relacional) / entidades (E/R).
- POO: abstracción, encapsulación, herencia, polimorfismo. Cohesión: coincidental … funcional. `++a` antes, `a++` después.
- XML bien formado (sintaxis) → válido (DTD/XSD). WSDL usa XSD. GET y HEAD obligatorios.
- DHCP DORA; manual, automática y dinámica (solo la dinámica caduca). APIPA 169.254/16. CG-NAT 100.64/10. NAPT cambia IP y puerto de origen.
- Clases A/B/C: bits 0/10/110; 126 redes A; 254 hosts C. Privadas 10/8, 172.16/12, 192.168/16.
- IPv6: 128 bits, cabecera de 40 bytes, MTU 1.280, `::` una sola vez, `::/0` ruta por defecto, sin broadcast, jumbogramas.
- MAC 48 bits; bit I/G a 1 = multicast; 01:00:5E (IPv4) / 33:33 (IPv6).
- Hub = capa 1; switch = 2 (divide colisiones); router = 3 (divide broadcast). STP 802.1D; VLAN 802.1Q; Ethernet 802.3; Wi-Fi 802.11 (n = 4, ac = 5, ax = 6, be = 7).
- Bluetooth 2.402–2.480 MHz. WPS inseguro. Jitter = variación del retardo. Dividendo digital: 790–862 y 694–790 MHz.
- DNS: recursiva, iterativa, inversa; A, AAAA, CNAME, MX (el número menor gana), NS, PTR, SOA; TTL en segundos; AXFR/IXFR; DNSSEC no cifra. BIND: named, rndc.
- Puertos: Whois 43, Gopher 70, Kerberos 88, IRC 194, IMAP3 220, MongoDB 27017. ICMP 8/0 ping, 3 inalcanzable, 11 tiempo excedido.
- Firmar = privada del emisor; cifrar = pública del receptor. Claves n(n−1)/2 frente a 2n. Firma digital = integridad + autenticidad + no repudio.
- XSS y CSRF → WAF. REJECT avisa, DROP calla. UTM todo en uno. CAS = SSO con ticket de servicio.

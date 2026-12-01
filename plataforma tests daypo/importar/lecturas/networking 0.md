> [!abstract] Qué vas a leer
> «Networking 0» es el test **de arranque** de redes: qué es una red, qué piezas tiene, cómo se llaman las redes según su tamaño, cómo es la red de una casa (SOHO, router doméstico, ONT), cómo se escriben las direcciones (MAC, IPv4, IPv6) y Bluetooth frente a Wi-Fi. Al final mete un poco de vocabulario de software (DSL/GPL, scripts, macros de VBA) y del CPD (SAI, ransomware).

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. Casi todo ya está repartido por tu bóveda: tipos de red en **B4-T10 Redes LAN**, ONT y GPON en **B4-T6.1**, SAN y NAS en **B4-T4**, Bluetooth en **B4-T6.2**, SAI en **B4-T5**, *nibble* en **B2-T1**, MAC/IPv4/IPv6 en **B4-T7.1**. Lo que faltaba (CAN, GAN, SOHO, el router doméstico, host frente a electrónica de red, las clases de Bluetooth) se ha añadido en **B4-T10** como complemento naranja.

## 1. Qué es una red

Una **red de computadores** (red informática, *networking*) es un conjunto de **equipos interconectados** por dispositivos de red y software para **compartir recursos e información**. Puede ser tan pequeña como la red de una casa o tan grande como Internet.

### Las piezas de una red

| Componente | Qué es | Ejemplos |
|---|---|---|
| **Hosts** (anfitriones) | Equipos que hacen **trabajo útil para el usuario** | PC, servidores, teléfonos IP, móviles, tabletas, impresoras de red, **NAS**, dispositivos **IoT**, relojes inteligentes, consolas |
| **Electrónica de red** (hardware de red, equipos de comunicaciones) | No hacen trabajo útil por sí mismos, pero **dan la conectividad** | Switch, router, hub, repetidor, puente, punto de acceso, cortafuegos |
| **Software** | Está **en los dos**: en los hosts y en la electrónica de red (el *firmware* de un switch también es software) | Sistemas operativos, pilas TCP/IP |
| **Datos** | Lo que circula | — |
| **Personas** | Quien usa y administra la red | — |

> [!tip] La pregunta clave para clasificar un aparato
> ¿Hace algo **para el usuario** (imprimir, guardar ficheros, ejecutar programas)? Es un **host**. ¿Solo **mueve tráfico** de un sitio a otro? Es **electrónica de red**. Por eso un NAS o una nevera conectada son hosts, y un router o un punto de acceso no.

La pieza que conecta un host a la red es la **NIC** (*Network Interface Card*, tarjeta de interfaz de red): **con cable** (*wired*, Ethernet) o **inalámbrica** (*wireless*, Wi-Fi). Las ondas de radio **también viajan por el vacío**: no necesitan aire ni ningún medio material.

### La regla básica: cada equipo, una dirección propia

Una red solo funciona si **cada dispositivo se distingue de los demás**: tiene una **MAC** y una **IP** que no comparte con nadie (en su red). Eso es ser **direccionable individualmente**.

Por eso el nombre **IoT** (*Internet of Things*, Internet de las cosas) se considera algo engañoso: las «cosas» (cámaras, cerraduras, electrodomésticos, ropa con sensores) tienen sensores, un procesador y software, y **se comunican con otros sistemas**; pero no necesitan Internet, basta con que estén en una red (aunque sea una LAN) con su propia dirección.

## 2. Las redes según su tamaño

| Red | Siglas | Qué abarca | Ejemplo |
|---|---|---|---|
| **PAN** | *Personal Area Network* | Los dispositivos de **una persona**, a pocos metros | Móvil + auriculares + reloj por **Bluetooth** |
| **LAN** | *Local Area Network* | Una casa, una oficina, un edificio | La red Ethernet de la oficina |
| **CAN** | *Campus Area Network* | **Varios edificios** de un campus | Una universidad, una base militar |
| **MAN** | *Metropolitan Area Network* | Un barrio o **una ciudad entera**: une varias LAN | La red municipal |
| **WAN** | *Wide Area Network* | Países, continentes | La red de un operador |
| **GAN** | *Global Area Network* | **Todo el mundo** | **Internet**, una red de WAN |

Y dos versiones sin cables: **WLAN** (*Wireless LAN*: el **Wi-Fi**) y **WPAN** (*Wireless PAN*: **Bluetooth**).

Otras siglas que no son de tamaño, sino de **función**:

| Siglas | Qué es |
|---|---|
| **SAN** (*Storage Area Network*) | **Una red** (o subred) **dedicada al almacenamiento**: cabinas de discos HDD/SSD para los servidores. Profesional y cara |
| **NAS** (*Network Attached Storage*) | **Un aparato** con discos que se conecta a la red y comparte ficheros. Puede estar en una casa |
| **VPN** (*Virtual Private Network*) | Una **conexión cifrada** a través de una red insegura (Internet), que hace que el equipo se comporte como si estuviera dentro de la red privada |

> [!important] SAN frente a NAS
> Las letras están dadas la vuelta y es fácil liarse. **SAN = una red entera** de almacenamiento (los servidores ven discos, a nivel de **bloque**). **NAS = un aparato** en la red (los usuarios ven carpetas compartidas, a nivel de **fichero**).

## 3. La red de casa: SOHO

**SOHO** (*Small Office, Home Office*) es el entorno de una **LAN pequeña**: una casa o un pequeño negocio con el **router doméstico** que instala el operador (**ISP**, *Internet Service Provider*).

Ese «router» es en realidad **cuatro aparatos en uno**:

| Pieza | Qué hace |
|---|---|
| **Router** | Conecta tu red con la del operador. Su **puerto WAN** va al módem; en fibra, al **ONT** |
| **Switch** pequeño | Los **puertos Ethernet** (normalmente 4) para conectar equipos por cable |
| **Punto de acceso Wi-Fi** | Las antenas: crea la WLAN |
| **Cortafuegos** | No se ve, pero va dentro. (Los sistemas operativos también traen el suyo) |

**ONT** (*Optical Network Terminal*): el **final de la red de fibra** del operador, antes del router. Hace **conversión de medios**: pasa los bits de **luz** a bits **eléctricos** (Ethernet). En la central del operador está su pareja, el **OLT**, y entre los dos solo hay divisores pasivos (red **GPON**, ver B4-T6.1).

## 4. Bits y direcciones

| Unidad | Tamaño | Significado del nombre |
|---|---|---|
| **bit** | 1 bit | «Pedacito» |
| **nibble** | **4 bits** (un dígito hexadecimal) | «Mordisquito» |
| **byte** | **8 bits** | «Mordisco» |

| Dirección | Tamaño | Formato | Separador |
|---|---|---|---|
| **MAC** | **48 bits** | **6 grupos** de 2 dígitos hexadecimales | **Dos puntos** o **guion**: `00:1A:2B:3C:4D:5E` o `00-1A-2B-3C-4D-5E` (Windows usa guiones) |
| **IPv4** | **32 bits** | **4 grupos** de 1 byte, en decimal | **Punto**: `192.168.1.10` |
| **IPv6** | **128 bits** | **8 grupos** de 4 dígitos hexadecimales | **Dos puntos**: `2001:0db8:0000:…` |

> [!tip] Para no fallar los separadores
> El **punto** es solo de **IPv4**. Los **dos puntos** valen para **IPv6 y MAC**. El **guion**, solo para **MAC**.

## 5. Bluetooth frente a Wi-Fi

| | **Bluetooth** (PAN) | **Wi-Fi** (WLAN) |
|---|---|---|
| Para qué | **Sustituir cables** de los dispositivos | Una **LAN rápida sin cables** |
| Alcance | **Menor** | **Mayor** |
| Consumo | **Menor** | **Mayor** |
| Ancho de banda | **Menor** | **Mayor** |
| Frecuencias | **2,402 a 2,480 GHz** | 2,4, 5 y 6 GHz |

Los dos usan la **banda ISM** de 2,4 GHz (*Industrial, Scientific and Medical*): una banda reservada para usos industriales, científicos y médicos que se puede usar **sin licencia**. Por eso está tan llena (microondas, mandos, Bluetooth, Wi-Fi).

**Clases de Bluetooth** según su potencia:

| Clase | Potencia | Alcance aproximado |
|---|---|---|
| **1** | **100 mW** | **100 m** |
| **2** | **2,5 mW** | **10 m** (algunas fuentes, 20 m). Es la de móviles y auriculares |
| **3** | **1 mW** | **1 m** |
| 4 | 0,5 mW | 0,5 m |

Las clases son de potencia; las **versiones** son otra cosa (las últimas: 5.0 a 5.4).

> [!tip] Cómo recordarlas
> Clase 1 = 100 mW y 100 m; clase 2 = 10 m; clase 3 = 1 m. **Cuanto más alto el número, menos llega.**

**Tecnología ponible** (*wearable technology*): dispositivos electrónicos en la ropa o en el cuerpo (relojes, pulseras, ropa inteligente). Son hosts típicos de una PAN.

## 6. Aparatos y el CPD

| Aparato | Qué es |
|---|---|
| **Appliance** | Hardware con su firmware **dedicado a una sola cosa** (un cortafuegos físico) |
| **Computador de propósito general** | Hardware y software para cualquier tarea, con prestaciones normales |
| **Servidor** | De propósito general, pero con **alta capacidad y alto rendimiento** |

El lugar donde están los servidores es el **CPD** (centro de proceso de datos) o *data center*.

- **SAI** (Sistema de Alimentación Ininterrumpida) = **UPS** (*Uninterruptible Power Supply*): baterías que mantienen los equipos encendidos si se va la luz, el tiempo justo para un apagado ordenado o para que arranque el grupo electrógeno.
- El ataque más grave contra un CPD, según el test, es el que va contra la **disponibilidad** de los datos: el **ransomware**, que los cifra y pide un rescate.

## 7. Un poco de software

| Concepto | Qué es |
|---|---|
| **Software de base** | El sistema operativo. Lo demás es **software de aplicación** |
| **GPL** (*General-Purpose Language*) | Lenguaje de **propósito general**: Java, Python, C |
| **DSL** (*Domain Specific Language*) | Lenguaje para **un ámbito concreto**: SQL (consultas), HTML (documentos) |
| **Script** | Programa que **no se compila antes**: lo ejecuta un intérprete o *runtime* (Python, JavaScript, Bash, VBA). Sirve para **automatizar** lo que haría un usuario a mano |
| **VBA** (*Visual Basic for Applications*) | El lenguaje de programación **integrado en Excel** y el resto de Office. Excel en sí no es un lenguaje |
| **Macro** | Un pequeño programa en VBA que automatiza tareas. El nombre viene de **macroinstrucción**: una sola orden que se expande en muchas |
| **Bundle** | Un paquete de varios programas en un solo instalador. No tiene que ver con los scripts |

## 8. Preguntas del test que conviene matizar

| Pregunta | Qué dice el test | Matiz |
|---|---|---|
| «En castellano, ONT es PTO» | Los da por equivalentes | No son lo mismo: el **PTO** (Punto de Terminación Óptica) es la **roseta** de la pared donde acaba la fibra; el **ONT** es el **aparato** que se conecta a ella (a menudo va dentro del router) |
| Internet es una GAN, no una WAN | Solo GAN | Muchos libros llaman a Internet «la mayor WAN» o «red de redes». GAN también vale, pero no tomes WAN como un error en un test oficial |
| Alcance de una PAN | «Un metro como máximo» | Lo habitual es hablar de **unos 10 metros** (clase 2 de Bluetooth). Tu nota B4-T10 da 10–100 m |
| Bluetooth clase 4 | 0,5 mW y 0,5 m | Existe, pero casi no se usa; las clases que se preguntan son **1, 2 y 3** |

## 🔑 Resumen ultra-rápido

- Red = equipos interconectados para compartir recursos. Piezas: **hosts** (trabajo útil), **electrónica de red** (conectividad), software, datos y personas.
- NAS, IoT, impresora y consola = **hosts**; router, switch, AP, hub, repetidor, puente y firewall = **electrónica de red**. NIC con cable o inalámbrica.
- Cada equipo, **direccionable individualmente** (MAC + IP propias). IoT no necesita Internet, solo una red.
- Por tamaño: **PAN** < **LAN** < **CAN** (campus) < **MAN** (ciudad) < **WAN** < **GAN** (Internet). WLAN = Wi-Fi; WPAN = Bluetooth.
- **SAN** = red de almacenamiento (profesional); **NAS** = aparato con discos en la red. VPN = túnel cifrado.
- **SOHO** = LAN pequeña con router doméstico (router + switch + AP + firewall). Puerto WAN → **ONT** (luz → Ethernet).
- bit 1, **nibble 4**, byte 8. **MAC 48 bits** (6 grupos hex, `:` o `-`); **IPv4 32** (4 bytes, `.`); **IPv6 128** (8 grupos hex, `:`).
- Bluetooth: 2,402–2,480 GHz, banda **ISM**; menos alcance, consumo y ancho de banda que Wi-Fi. Clases: 1 = 100 mW y 100 m; 2 = 2,5 mW y 10 m; 3 = 1 mW y 1 m.
- **SAI = UPS** (*Uninterruptible Power Supply*). Ransomware = ataque a la **disponibilidad**. Appliance = aparato de una sola función.
- GPL (Java) frente a **DSL** (SQL). Script = sin compilar, para automatizar. **VBA** en Excel → **macros** (de *macroinstrucción*).

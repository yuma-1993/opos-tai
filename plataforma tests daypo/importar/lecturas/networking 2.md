> [!abstract] Qué vas a leer
> «Networking 2» es, sobre todo, un test de **siglas**: más de la mitad de sus preguntas piden escribir o elegir **qué significa** cada protocolo (LDAP, SSL, TLS, UDP, TCP, IP, IPsec, FTP, TFTP, HTTP, HTTPS, S-HTTP, SMTP, POP, IMAP, SNMP, DNS, ICMP, ARP, RARP, TELNET, SSH, DHCP, RIP, OSPF, IGMP, IS-IS, BGP). Alrededor de eso: **LDAP y X.500**, las **versiones de SNMP**, **ARP frente a RARP** (y en qué capa va ARP), los dos sentidos de **«puerto»** y **CVE**.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. Casi todo está ya en tu bóveda: la tabla de protocolos con siglas y puertos en **B4-T7.2**; SNMP y LDAP en **B4-T4 Administración de redes**; ARP en **B4-T7.1**; CVE en **B4-T5** y **B4-T9**. Lo que faltaba (S-HTTP, el nombre de Telnet, SNMPv2p y v2u, los protocolos de X.500 y el nombre exacto de CVE) se ha añadido en esas notas como complemento naranja.

## 1. Cómo se aprenden tantas siglas

En el test hay dos formatos:

- **Elegir** entre la buena y una casi igual: *Domain Name **System*** frente a *Domain Name **Server***. El distractor cambia **una palabra**.
- **Escribir** la sigla entera de memoria. La web no tiene en cuenta mayúsculas, tildes ni espacios, pero **sí las palabras**.

> [!tip] El truco
> Casi todas acaban en ***Protocol***. Aprende las que **no**: **SSL** (*Layer*), **TLS** (*Security*), **DNS** (*System*), **OSPF** (*First*), **IS-IS**, **SSH** (*Shell*), **TELNET** (*Network*) e **IPsec** (*security*). Y fíjate en la **palabra del medio**, que es donde está la trampa.

## 2. Las siglas, por capas

### Capas 3 y 4: red y transporte

| Sigla | Significa | Distractor del test | Para qué sirve |
|---|---|---|---|
| **IP** | ***Internet** Protocol* | *Intranet* Protocol | Direcciona y encamina los paquetes |
| **IPsec** | ***Internet Protocol security*** | *Internet Prompt Security* | Cifra y autentica los paquetes IP (VPN) |
| **ICMP** | *Internet **Control Message** Protocol* | *Casting* Message | Mensajes de control y error de IP (*ping*) |
| **IGMP** | *Internet **Group Management** Protocol* | Group *Mainframe* | Gestiona los grupos **multicast** |
| **ARP** | ***Address Resolution** Protocol* | *Appointment* / *Accurate* Resolution | IP → MAC |
| **RARP** | ***Reverse** Address Resolution Protocol* | *Rimbombant* | MAC → IP (obsoleto: lo sustituyeron BOOTP y DHCP) |
| **RIP** | ***Routing Information** Protocol* | Routing *Internet* | Enrutamiento por vector distancia (máx. 15 saltos) |
| **OSPF** | ***Open Shortest Path First*** | Open *Standby* Path | Enrutamiento por estado de enlace (Dijkstra) |
| **IS-IS** | ***Intermediate System to Intermediate System*** | *Information* System | Enrutamiento por estado de enlace, de origen OSI |
| **BGP** | ***Border Gateway** Protocol* | *Band* Gateway | Enrutamiento **entre** sistemas autónomos (el de Internet). *Gateway* = pasarela |
| **TCP** | ***Transmission Control** Protocol* | — | Transporte **fiable**, orientado a conexión |
| **UDP** | ***User Datagram** Protocol* | — | Transporte **sin conexión**, sin garantías |

> [!tip] OSPF
> ***Shortest Path First*** = «el camino más corto primero»: es justo lo que calcula el **algoritmo de Dijkstra**. Si lo entiendes, no te cuelan *Standby*.

### Seguridad del canal

| Sigla | Significa | Distractor del test |
|---|---|---|
| **SSL** | ***Secure Sockets Layer*** (también se acepta *Socket*) | Secure *String* Layer |
| **TLS** | ***Transport Layer Security*** | Transport *Link* Security |

**SSL ya no se debería usar**: todas sus versiones están prohibidas. Y aunque TLS se llame «de la capa de **transporte**», en realidad abarca **varias capas**: transporte, sesión, presentación y aplicación (ver la lectura de «networking 1»).

### Capa de aplicación

| Sigla | Significa | Distractor del test | Puerto |
|---|---|---|---|
| **HTTP** | ***Hypertext Transfer Protocol*** | — | **80** |
| **HTTPS** | ***HTTP over TLS*** (antes, *over SSL*); también *HTTP Secure* | — | **443** |
| **S-HTTP** (SHTTP) | ***Secure Hypertext Transfer Protocol*** | *Stream* Hypertext | — |
| **FTP** | ***File Transfer** Protocol* | File *Transmission* | 20/21 |
| **TFTP** | ***Trivial** File Transfer Protocol* | *Trunk* File | 69 (UDP) |
| **SMTP** | ***Simple Mail Transfer** Protocol* | Simple *Main* | 25 |
| **POP** | ***Post Office** Protocol* | Post *Online* | 110 (POP3) |
| **IMAP** | ***Internet Message Access** Protocol* | Message *Account* | 143 |
| **SNMP** | ***Simple Network Management** Protocol* | Network *Massive* | 161/162 (UDP) |
| **DNS** | ***Domain Name System*** | Domain Name *Server* | 53 |
| **DHCP** | ***Dynamic Host Configuration** Protocol* | Dynamic *Hardness* | 67/68 (UDP) |
| **TELNET** | ***TELetype NETwork*** (también se lee *TELecommunications NETwork*) | TELecommunications *NET* | 23 |
| **SSH** | ***Secure SHell*** | Secure *SHadow* | 22 |
| **LDAP** | ***Lightweight Directory Access** Protocol* | Lightweight *Data* Access | 389 (636 LDAPS) |

> [!important] DNS es *System*, no *Server*
> **DNS** es el **sistema** de nombres de dominio entero (la jerarquía, las zonas, los registros). Un **servidor DNS** es una pieza de ese sistema. El distractor *Domain Name Server* cae mucho.

> [!important] HTTPS frente a S-HTTP
> Son **dos cosas distintas**. **HTTPS** cifra el **canal** entero: HTTP va dentro de una conexión **TLS** (por eso su nombre oficial es *HTTP over TLS*, RFC 2818). **S-HTTP** (RFC 2660, 1999) cifraba **cada mensaje** HTTP por separado. S-HTTP perdió y hoy no se usa; HTTPS es el que ha quedado.

## 3. Puerto: dos significados

| Puerto | Qué es | Ejemplo |
|---|---|---|
| **Software** (lógico) | Un **número** (0-65535) que dice a qué **servicio** o protocolo va el tráfico dentro de un equipo | **80 = HTTP**, **443 = HTTPS**, 22 = SSH |
| **Hardware** (físico) | Una **boca** donde se enchufa un **conector** | USB, RJ-45, HDMI |

El test mezcla las definiciones para ver si las cambias: el puerto **software** es el número y el **hardware** es la boca, no al revés.

## 4. ARP y RARP

Un **switch** trabaja con **tramas** (capa 2) y solo entiende de **direcciones MAC**: no sabe qué es una IP. Así que, antes de mandar nada a otro equipo de la red local, el PC necesita saber **la MAC que corresponde a esa IP**. Para eso está ARP.

| Protocolo | Le das… | Te devuelve… | Cómo |
|---|---|---|---|
| **ARP** | Una **IP** | La **MAC** de su tarjeta de red | Pregunta por **broadcast** (`FF:FF:FF:FF:FF:FF`): «¿quién tiene esta IP?». Responde solo el dueño, y la respuesta se guarda en la **caché ARP** |
| **RARP** | Una **MAC** | Su **IP** | Lo usaban equipos sin disco para saber su IP al arrancar. Obsoleto: lo sustituyeron **BOOTP** y **DHCP** |

> [!tip] Para no liarse
> **ARP** va **de lo lógico a lo físico** (IP → MAC). **R**ARP es el ***Reverse***: de lo físico a lo lógico (MAC → IP).

### ¿En qué capa va ARP?

Es una de esas preguntas sin una única respuesta, y el test lo sabe:

| Fuente | Capa de ARP | Por qué |
|---|---|---|
| **Wikipedia** | **2** (enlace de datos) | Sus mensajes viajan **directamente en tramas Ethernet**, no dentro de IP |
| **INAP** (según el test) | **3** (red) | Trabaja con **direcciones IP**, que son de capa 3 |
| **Algunos autores** | **Entre la 2 y la 3** | Es el **puente** entre las dos: traduce direcciones de una a la otra |

Tu nota de B4-T7.2 lo pone así: «capa interfaz de red / red (OSI 2 y 3)». En el examen, si las opciones solo dan una capa, lo más seguro es la **3**, que es la que el test atribuye al INAP.

## 5. LDAP y X.500

**LDAP** (*Lightweight Directory Access Protocol*) es el protocolo para acceder a un **servicio de directorio**: la base de datos jerárquica donde se guardan las características, nombres y propiedades de los **equipos, usuarios, grupos e impresoras** de la red. Es un servicio de **directorio**, no de «formateo» (el distractor del test).

### De dónde viene: X.500

**X.500** es la serie de normas de directorio de **OSI** (ITU-T). Era pesada, así que LDAP nació como una **versión ligera** (*lightweight*) de uno de sus protocolos, el **DAP**, y **acabó sustituyéndolo**. Por eso LDAP hereda conceptos de X.500, como el árbol del directorio y los nombres DN.

| Protocolo de X.500 | Siglas | Para qué |
|---|---|---|
| Protocolo de **acceso** al directorio | **DAP** (*Directory Access Protocol*) | Cliente → directorio. **LDAP es su versión ligera** |
| Protocolo de **sistema** de directorio | **DSP** (*Directory System Protocol*) | Entre servidores de directorio |
| Protocolo de ***shadowing*** (réplica) de información de directorio | **DISP** (*Directory Information Shadowing Protocol*) | **Replicar** el directorio entre servidores |
| Protocolo de gestión de enlaces operativos de directorio | **DOP** (*Directory Operational Binding Management Protocol*) | Gestionar los acuerdos entre servidores |

> [!note] «Ocultación» es una mala traducción
> El test habla del «protocolo de **ocultación** de información de directorio». El original es *shadowing*, que aquí significa **copia en sombra**: **réplica**, no ocultar nada.

### Los dos directorios LDAP más famosos

| Directorio | Fabricante | Licencia |
|---|---|---|
| **Active Directory** (Directorio Activo) | **Microsoft** | **Propietario** |
| **OpenLDAP** | Proyecto OpenLDAP | **Libre** |

Los distractores invierten las licencias o se inventan un «Directorio Reactivo».

## 6. Las versiones de SNMP

**SNMP** (*Simple Network Management Protocol*) sirve para **vigilar y gestionar** los equipos de la red (routers, switches, impresoras): un **gestor** pregunta a los **agentes** que corren en cada equipo. Va sobre **UDP** (161 y 162).

| Versión | Año | Seguridad | Hoy |
|---|---|---|---|
| **SNMPv1** | 1988 | **Comunidad** (una especie de contraseña) que viaja **en claro** | Antigua |
| **SNMPv2p** (*party-based*) | 1993 | Un modelo de seguridad «por partes» demasiado complejo | **Abandonada** |
| **SNMPv2c** (*community-based*) | 1996 | Vuelve a la **comunidad en claro** de la v1, con las mejoras de la v2 (GetBulk, Inform) | **La más usada** por su sencillez, aunque es insegura |
| **SNMPv2u** (*user-based*) | 1996 | Seguridad por usuario | **No cuajó**; sirvió de base para la v3 |
| **SNMPv3** | 2002 | **Autenticación y cifrado** propios (USM, *User-based Security Model*) y control de acceso (VACM) | **La más segura**, pero se ha adoptado **despacio** porque se configura y gestiona con más dificultad |

> [!important] Las dos preguntas del test
> «La versión **más segura**, con autenticación y cifrado, pero más compleja de configurar» → **SNMPv3**. «Variante de la v2, mejora de la v1 anterior a la v3, **ampliamente utilizada**» → **SNMPv2c**. La «c» es de ***community***: la comunidad viaja en claro, por eso es insegura.

## 7. CVE

**CVE** = ***Common Vulnerabilities and Exposures*** (vulnerabilidades y exposiciones comunes), **las dos palabras en plural**. Es el **catálogo público** de vulnerabilidades de software y hardware que mantiene **MITRE** con apoyo del gobierno de EE. UU. Cada vulnerabilidad recibe un identificador con el formato **`CVE-AAAA-NNNN`** (año y número). Por ejemplo, Heartbleed es la **CVE-2014-0160**.

- **CVE** = una vulnerabilidad de un **producto concreto**.
- **CWE** (*Common Weakness Enumeration*) = un **tipo** de debilidad, sin producto (por ejemplo, «desbordamiento de búfer»).

> [!note] Ojo con tu nota de B4-T5
> Allí pone «Common Vulnerability Exposure» (en singular). El nombre oficial va en **plural**: *Common Vulnerabilit**ies** and Exposur**es***. En B4-T9 ya está bien.

## 🔑 Resumen ultra-rápido

- Casi todo acaba en *Protocol*, salvo: SSL (*Layer*), TLS (*Security*), DNS (*System*), OSPF (*First*), IS-IS, SSH (*Shell*), TELNET (*Network*), IPsec (*security*).
- Las trampas: DNS = *System* (no *Server*); IMAP = *Access* (no *Account*); SMTP = *Mail* (no *Main*); FTP = *Transfer* (no *Transmission*); TFTP = *Trivial*; OSPF = *Shortest* (no *Standby*); IS-IS = *Intermediate* (no *Information*); BGP = *Border*; SSL = *Sockets* (no *String*); TLS = *Layer* (no *Link*).
- HTTPS = *HTTP over TLS*, cifra el canal, puerto 443. S-HTTP = *Secure HTTP*, cifraba cada mensaje y no se usa. HTTP = 80.
- Puerto software = número del servicio; puerto hardware = boca del conector.
- ARP: IP → MAC (broadcast + caché); RARP: MAC → IP (obsoleto: BOOTP/DHCP). Capa de ARP: 2 según Wikipedia, 3 según el INAP, entre 2 y 3 según otros.
- LDAP = versión ligera del **DAP** de **X.500** (OSI), y lo sustituyó. X.500: DAP, DSP, DISP (réplica, *shadowing*) y DOP. Active Directory (Microsoft, propietario) y OpenLDAP (libre).
- SNMP: v1 (comunidad en claro), v2p (abandonada), **v2c** (la más usada, insegura), v2u (no cuajó), **v3** (autenticación y cifrado, la más segura, más compleja).
- CVE = *Common Vulnerabilities and Exposures* (MITRE, `CVE-AAAA-NNNN`); CWE = tipo de debilidad.

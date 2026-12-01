> [!abstract] Qué vas a leer
> «Networking 1» es corto (9 preguntas), pero toca tres cosas que caen mucho: **cuánto mide cada dirección** (MAC, IPv4, IPv6) y las **máscaras de las clases A, B y C**; **SSL frente a TLS** (qué versiones son seguras hoy y qué fue Heartbleed); y **en qué capa OSI va cada protocolo**, que es la parte larga del test. Entre medias, LDAP y la diferencia entre *biblioteca* y *librería*.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. La base ya está en tu bóveda: modelo OSI, equivalencia con TCP/IP y clases de direcciones en **B4-T7.1 TCP/IP**; puertos y protocolos de aplicación en **B4-T7.2**; SSL/TLS en **B4-T8**. Lo que faltaba (máscaras por defecto, versiones de SSL/TLS, qué hace cada ataque, Heartbleed) se ha añadido en **B4-T7.1** y **B4-T8** como complemento naranja.

## 1. Cuánto mide cada dirección

| Dirección | Bits | Bytes | Cómo se escribe | Ejemplo |
|---|---|---|---|---|
| **MAC** | **48** | 6 | 12 cifras hexadecimales en 6 parejas | `00:1A:2B:3C:4D:5E` |
| **IPv4** | **32** | 4 | 4 números decimales (0-255) separados por puntos | `192.168.1.10` |
| **IPv6** | **128** | 16 | 8 grupos de 4 cifras hexadecimales (16 bits cada uno) separados por `:` | `2001:db8::1` |

- La **MAC** es la dirección **física** (capa 2): viene grabada en la tarjeta de red. Sus primeros **24 bits** son el **OUI** (identifican al fabricante) y los otros 24 los pone el fabricante a cada tarjeta.
- La **IP** es la dirección **lógica** (capa 3): la asigna el administrador o el DHCP y cambia si el equipo cambia de red.

> [!tip] Para no liarse
> Cada versión **multiplica por 4**: 32 → **128**. Y la MAC está en medio: **48** (6 bytes, «6 parejas»).

## 2. Las máscaras de las clases A, B y C

En el direccionamiento **por clases** (*classful*), el primer octeto decide la clase, y la clase decide la **máscara por defecto**: cuántos octetos son de **red** y cuántos de **host**.

| Clase | Primer octeto | Máscara por defecto | Prefijo | Octetos de red / de host |
|---|---|---|---|---|
| **A** | 0-127 | **255.0.0.0** | **/8** | 1 de red, 3 de host |
| **B** | 128-191 | **255.255.0.0** | **/16** | 2 de red, 2 de host |
| **C** | 192-223 | **255.255.255.0** | **/24** | 3 de red, 1 de host |
| D | 224-239 | — (multicast) | — | No identifica redes |
| E | 240-255 | — (experimental) | — | No identifica redes |

> [!tip] La regla
> Clase A = **un** 255; clase B = **dos**; clase C = **tres**. El prefijo es el número de 255 por 8.

Hoy se usa **CIDR** (*classless*): la máscara ya no depende de la clase y puede ser cualquier `/n` (por ejemplo, `/26`). Las clases siguen cayendo en el examen como teoría y para los rangos privados (10/8, 172.16/12, 192.168/16).

## 3. SSL frente a TLS

**TLS** (*Transport Layer Security*) es el **sucesor de SSL** (*Secure Sockets Layer*). Es el protocolo que cifra HTTPS, FTPS, SMTPS, IMAPS, LDAPS, etc. Aunque se siga diciendo «certificado SSL» o «SSL/TLS», hoy **lo que se usa es TLS**.

### Qué versiones son seguras hoy

| Versión | Año | Estado hoy |
|---|---|---|
| SSL 1.0 | — | **Nunca se publicó** |
| SSL 2.0 | 1995 | **Prohibido** (RFC 6176, 2011) |
| SSL 3.0 | 1996 | **Prohibido** (RFC 7568, 2015), después de POODLE |
| TLS 1.0 | 1999 | **Obsoleto** (RFC 8996, 2021) |
| TLS 1.1 | 2006 | **Obsoleto** (RFC 8996, 2021) |
| **TLS 1.2** | 2008 | **Seguro** si se configura bien (sin compresión, con *cipher suites* fuertes) |
| **TLS 1.3** | 2018 | **Seguro**: el recomendado. Quita los algoritmos débiles, CBC y RSA para el intercambio de claves, y el *handshake* es más rápido (1 ida y vuelta) |

> [!important] La respuesta del test
> **SSL** (todas sus versiones) = **vulnerable**. **TLS** = razonablemente seguro **a partir de TLS 1.2**. «TLS 1.10» **no existe**: es un distractor.

### Los ataques, uno a uno

Tu nota de B4-T8 solo trae los nombres. Esto es lo que hace cada uno:

| Ataque | Año | Contra qué | Idea |
|---|---|---|---|
| **Renegociación** | 2009 | SSL 3.0 y TLS hasta 1.2 | Mete datos del atacante al principio de una sesión legítima aprovechando la renegociación |
| **Reversión de versiones** (*downgrade*) | — | Todas las que aceptan versiones viejas | Obliga a cliente y servidor a bajar a una versión débil (así se aprovechaba POODLE) |
| **BEAST** | 2011 | SSL 3.0 y **TLS 1.0** | El vector de inicialización de CBC era predecible |
| **CRIME** | 2012 | **Compresión de TLS** | El tamaño del mensaje comprimido revela trozos del secreto (cookies) |
| **BREACH** | 2013 | **Compresión de HTTP** | La misma idea que CRIME, pero con la compresión de HTTP (gzip) |
| **Lucky 13** | 2013 | CBC en TLS 1.0-1.2 | Ataque de **temporización** al comprobar el relleno |
| **POODLE** | 2014 | **SSL 3.0** | Fallo del **relleno** (*padding*) de CBC en SSL 3.0. Lo remató |
| **Heartbleed** | 2014 | **OpenSSL** (la biblioteca) | Ver abajo |
| **FREAK** | 2015 | Claves **RSA «de exportación»** | Fuerza claves RSA de 512 bits, que se rompen |
| **Logjam** | 2015 | **Diffie-Hellman «de exportación»** | Lo mismo con DH de 512 bits |
| **Sweet32** | 2016 | Cifrados de **bloque de 64 bits** (3DES, Blowfish) | Con mucho tráfico se repiten bloques y se recupera información |
| **Truncamiento** | — | Cierre de la conexión | El atacante corta la sesión antes de tiempo y la víctima no lo nota |

> [!tip] Las parejas que se confunden
> **CRIME** = compresión de **TLS**; **BREACH** = compresión de **HTTP**. **FREAK** = **RSA** de exportación; **Logjam** = **DH** de exportación. **POODLE** = **SSL 3.0**; **BEAST** = **TLS 1.0**.

### Heartbleed: un fallo de la biblioteca, no del protocolo

**Heartbleed** (2014, CVE-2014-0160) fue un fallo de **programación** en **OpenSSL** (versiones 1.0.1 a 1.0.1f), la biblioteca de código abierto con la que la mayoría de los servidores Linux implementaban SSL/TLS. Estaba en la extensión **Heartbeat** (el «latido» que mantiene viva la conexión): el cliente decía «te mando 1 byte, devuélveme 64 KB» y el servidor no lo comprobaba, así que **devolvía hasta 64 KB de su memoria**. Ahí podía haber **claves privadas**, contraseñas o cookies de otros usuarios, y el ataque no dejaba rastro.

> [!important] Por eso la pregunta es «verdadero»
> El gran problema de HTTPS con Heartbleed fue **de la implementación (OpenSSL)**, no del diseño del protocolo: un servidor con otra biblioteca no era vulnerable. **Matiz**: otros ataques, como **POODLE**, sí eran fallos **del propio protocolo** SSL 3.0, y por eso SSL 3.0 se prohibió entero.

## 4. Biblioteca, no librería

Un conjunto de **funciones ya hechas** que un programa puede usar (por ejemplo, OpenSSL, la biblioteca estándar de C o `java.util`) se llama **biblioteca**: viene del inglés *library*. **Librería** es un **falso amigo**: en inglés, una librería (tienda de libros) es *bookstore*. En el habla de los informáticos se oye mucho «librería», pero en un examen la forma correcta es **biblioteca**.

| Concepto | Qué es |
|---|---|
| **Biblioteca** (*library*) | Código que **tu programa llama** cuando quiere (estática `.lib`/`.a`, o dinámica `.dll`/`.so`) |
| **Framework** | Al revés: el framework **llama a tu código** (inversión de control) |
| **API** | La **interfaz** (qué funciones hay y cómo se llaman), no el código en sí |

## 5. Cada protocolo en su capa OSI

Es lo más largo del test. El test coloca protocolos de la pila **TCP/IP** en las capas del modelo **OSI**, según **para qué sirven**.

| Capa OSI | Protocolos del test | Puertos que conviene saber |
|---|---|---|
| **7 · Aplicación** | **FTP**, **TFTP**, **DNS**, **HTTP/HTTPS**, **SMTP**, **POP**, **IMAP**, **TELNET**, **SSH**, **LDAP** | FTP 20/21, TFTP 69 (UDP), DNS 53, HTTP 80, HTTPS 443, SMTP 25, POP3 110, IMAP 143, Telnet 23, SSH 22, LDAP 389 |
| **6 · Presentación** | SSL/TLS (cifrado y compresión) | — |
| **5 · Sesión** | SSL/TLS (establece y mantiene la sesión segura) | — |
| **4 · Transporte** | **TCP** y **UDP**; SSL/TLS | — |
| **3 · Red** | **IPv4**, **IPv6**, **IPsec**, **ICMP**, **IGMP**, **RIP**, **OSPF**, **IS-IS** | RIP usa UDP 520; OSPF va directo sobre IP (protocolo 89) |
| **2 · Enlace de datos** | **Ethernet (802.3)**, **PPP**, **Wi-Fi (802.11)** | — |
| **1 · Física** | **Ethernet físico**: cables de par trenzado, fibra, conectores, señales | — |

### Los casos con trampa

- **DNS** es de **aplicación** aunque el usuario no lo use directamente: lo usa la aplicación (el navegador) para traducir nombres a IP.
- **SSL/TLS** está en **4 capas a la vez**: transporte (4), sesión (5), presentación (6) y aplicación (7). Va **entre** TCP y el protocolo de aplicación (HTTP → HTTPS): hace el *handshake* y mantiene la sesión (5), cifra y comprime (6) y protege a la aplicación (7). Tu nota de B4-T7.1 ya avisa de que «las capas 5 y 6 no son fáciles de distinguir; ejemplo: SSL».
- **RIP, OSPF e IS-IS** son de **red** porque su **función** es el **encaminamiento** (rellenar las tablas de rutas). Pero ojo con cómo viajan: **RIP** va dentro de **UDP** (puerto 520), así que hay libros que lo ponen en aplicación; **OSPF** va directo sobre **IP**; **IS-IS** ni siquiera usa IP (va directo sobre la capa 2). En el examen se ponen en la **capa 3**, como en tu nota.
- **ICMP** e **IGMP** viajan dentro de IP, pero son **de capa 3**: son mensajes de control de IP (ping, errores) y de gestión de grupos multicast.
- **IPsec** es de **red**: cifra el paquete IP entero (lo usan las VPN). No confundir con TLS, que cifra **por encima** de TCP.
- **Ethernet** y **Wi-Fi** abarcan en realidad **las dos capas de abajo**: el estándar 802.3 define la trama y la MAC (**capa 2**) y también los cables y las señales (**capa 1**). El test los separa: «Ethernet/802.3» en la 2 y «Ethernet físico» en la 1.

> [!tip] Cómo colocar un protocolo
> ¿Lo usa una **aplicación** para un servicio concreto (web, correo, ficheros, nombres, directorio)? → **7**. ¿Es **TCP o UDP**? → **4**. ¿Tiene que ver con **direcciones IP o rutas**? → **3**. ¿Mueve **tramas** entre equipos **vecinos** (MAC)? → **2**. ¿Habla de **cables, conectores o señales**? → **1**.

## 6. LDAP

**LDAP** = ***Lightweight Directory Access Protocol*** (protocolo **ligero** de acceso a **directorios**). Es el protocolo para **consultar y modificar un servicio de directorio**: la base de datos de la red con los **usuarios, grupos, equipos, permisos y privilegios**.

- Es **«ligero»** porque es una versión simplificada del **DAP** de **X.500**, el directorio de OSI (tu nota de B4-T7.1 ya lo pone: X.500 ≈ LDAP).
- Puertos: **389** (LDAP) y **636** (**LDAPS**, LDAP sobre TLS).
- Ejemplos de directorios que se consultan con LDAP: **Active Directory** de Microsoft y **OpenLDAP**.

> [!note] Un matiz del enunciado
> El test dice que LDAP «almacena» los permisos. En rigor, **quien almacena es el directorio** (Active Directory, OpenLDAP); LDAP es el **protocolo para acceder** a él. Los distractores cambian una palabra: *LAN*, *Dark*, *Activation*. La buena es *Lightweight Directory **Access** Protocol*.

## 🔑 Resumen ultra-rápido

- **MAC = 48 bits** (6 bytes, OUI de 24), **IPv4 = 32**, **IPv6 = 128**.
- Máscaras por defecto: **A = 255.0.0.0 (/8)**, **B = 255.255.0.0 (/16)**, **C = 255.255.255.0 (/24)**. D y E no tienen.
- **SSL = inseguro** (2.0 y 3.0 prohibidos). **TLS 1.0 y 1.1 obsoletos** (2021). **TLS 1.2 y 1.3 = seguros**; 1.3 el recomendado. «TLS 1.10» no existe.
- **Heartbleed** (2014) = fallo de **OpenSSL** (extensión Heartbeat, devolvía hasta 64 KB de memoria) → problema **de implementación**, no del protocolo. **POODLE** = fallo **del protocolo** SSL 3.0.
- CRIME = compresión TLS; BREACH = compresión HTTP; BEAST = TLS 1.0; FREAK = RSA de exportación; Logjam = DH de exportación; Sweet32 = bloques de 64 bits.
- *Library* = **biblioteca** (librería es *bookstore*).
- Capa 7: FTP, TFTP, DNS, HTTP(S), SMTP, POP, IMAP, Telnet, SSH, LDAP. Capa 4: TCP, UDP. Capa 3: IP, IPsec, ICMP, IGMP, RIP, OSPF, IS-IS. Capa 2: Ethernet, PPP, 802.11. Capa 1: cables y conectores.
- **TLS** abarca las capas **4, 5, 6 y 7**.
- **LDAP** = *Lightweight Directory Access Protocol*, puerto 389 (LDAPS 636), versión ligera del DAP de X.500.

<!-- Direcciones IPv4: clases, privadas, APIPA y subredes | B4-T7.1 TCP/IP (apartado 5) -->
> [!abstract] Qué vas a leer
> El test pregunta tres cosas: cómo se reconoce la **clase** de una dirección IPv4 (A, B, C, D, E), cuáles son los **rangos privados** y **APIPA**, y qué son **CIDR** y **VLSM**. Todo sale de una sola idea: los primeros bits del primer octeto deciden la clase.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. La base está en tu nota **B4-T7.1 TCP/IP**, apartado de direccionamiento IPv4.

## 1. La clase se lee en los primeros bits

Una dirección IPv4 tiene **32 bits**, en 4 octetos. En el sistema antiguo (*classful*), el primer octeto dice a qué clase pertenece:

| Clase | Primeros bits | Primer octeto | Intervalo | Bits de red libres | Bits de host | Uso |
|---|---|---|---|---|---|---|
| **A** | **0** | 0-127 | 0.0.0.0 – 127.255.255.255 | **7** | 24 | Redes enormes |
| **B** | **10** | 128-191 | 128.0.0.0 – 191.255.255.255 | **14** | 16 | Redes medianas |
| **C** | **110** | 192-223 | 192.0.0.0 – 223.255.255.255 | **21** | 8 | Redes pequeñas |
| **D** | **1110** | 224-239 | 224.0.0.0 – 239.255.255.255 | — | — | **Multicast** |
| **E** | **1111** | 240-255 | 240.0.0.0 – 255.255.255.254 | — | — | **Experimental** |

255.255.255.255 queda aparte: es la **difusión limitada**, por eso la clase E acaba en .254.

> [!tip] Cómo reconstruir la tabla sin memorizarla
> - Los prefijos van añadiendo un 1: **0, 10, 110, 1110, 1111**.
> - Cada intervalo empieza sumando la mitad de lo que queda: **128**, +64 = **192**, +32 = **224**, +16 = **240**.
> - Bits de red libres = bits de red − bits fijos: A = 8 − 1 = **7**; B = 16 − 2 = **14**; C = 24 − 3 = **21**.

### Cuántas redes y cuántos hosts

| Clase | Redes | Hosts útiles por red |
|---|---|---|
| A | 2⁷ = 128 (126 utilizables: se quitan la 0 y la 127) | 2²⁴ − 2 = **16.777.214** |
| B | 2¹⁴ = **16.384** | 2¹⁶ − 2 = **65.534** |
| C | 2²¹ = **2.097.152** | 2⁸ − 2 = **254** |

> [!important] Por qué se restan 2
> En cada red hay dos direcciones que no se pueden dar a un equipo: la de **todos los bits de host a 0** (identifica la red) y la de **todos a 1** (difusión o *broadcast*).

## 2. Las direcciones privadas

Las reserva el **RFC 1918**. Se usan dentro de la red de casa o de la empresa y **no se enrutan por Internet**: para salir hace falta **NAT**.

| Rango | CIDR | Equivale a | Hosts |
|---|---|---|---|
| **10.0.0.0 – 10.255.255.255** | **10.0.0.0/8** | **1** red de clase A | 16.777.214 (24 bits) |
| **172.16.0.0 – 172.31.255.255** | **172.16.0.0/12** | **16** redes de clase B | 65.534 en cada una (16 bits) |
| **192.168.0.0 – 192.168.255.255** | **192.168.0.0/16** | **256** redes de clase C | 254 en cada una (8 bits) |

> [!tip] Para recordarlo
> Prefijos **8, 12, 16**; redes **1, 16, 256**. La que se falla es la segunda: va de 172.**16** a 172.**31**, no hasta 172.255.

> [!warning] Una pregunta del test está mal escrita
> Una opción dada por buena dice «16 redes de 1.048.574 hosts (20 bits)». Mezcla dos formas de mirarlo. O bien es **un solo bloque /12** con 20 bits de host (1.048.574 direcciones útiles), o bien son **16 redes /16** con 65.534 hosts cada una. En otra pregunta, el mismo test lo pone bien.

## 3. APIPA: cuando no contesta el DHCP

Si un equipo está configurado para pedir su IP por DHCP y **nadie responde**, se asigna él solo una dirección **169.254.x.x** con máscara **/16**. Eso es **APIPA** (*Automatic Private Internet Protocol Addressing*), el nombre de Microsoft; el estándar lo llama **enlace local** (*link-local*, RFC 3927).

- Rango: **169.254.0.0/16**. Una sola red de 65.534 hosts.
- El equipo solo puede hablar con otros de **su mismo segmento** que también tengan 169.254. **No sale a Internet**: no hay puerta de enlace.
- El número cae en el intervalo de la clase B (128-191), pero **no es una dirección privada del RFC 1918**.

> [!example] Pista de diagnóstico
> Si `ipconfig` muestra 169.254.18.7, el problema no es esa IP: es que **el servidor DHCP no ha contestado** (apagado, cable suelto o rango agotado).

## 4. CIDR y VLSM

Las clases desperdiciaban direcciones: con 300 equipos, una C se queda corta (254) y una B derrocha 65.000. La solución tuvo dos partes:

| Sigla | Significado | Qué permite |
|---|---|---|
| **CIDR** | *Classless Inter-Domain Routing* | Olvidar las clases: el prefijo **/n** puede ser cualquiera, y varias rutas se pueden resumir en una (*supernetting*) |
| **VLSM** | *Variable Length Subnet Masking* | Usar máscaras **de distinto tamaño dentro de la misma red** |

> [!example] VLSM en acción
> Con 192.168.1.0/24 necesitas una oficina de 100 equipos, otra de 50 y un enlace entre dos routers:
> - 100 equipos → 7 bits de host → **/25**: 192.168.1.0/25 (126 útiles)
> - 50 equipos → 6 bits → **/26**: 192.168.1.128/26 (62 útiles)
> - enlace → 2 bits → **/30**: 192.168.1.192/30 (2 útiles)
>
> Se empieza siempre por la subred **más grande**.

## 🔑 Resumen ultra-rápido

- Primeros bits: A **0**, B **10**, C **110**, D **1110**, E **1111**. Primer octeto: 0-127, 128-191, 192-223, 224-239, 240-255.
- Bits de red libres: A **7**, B **14**, C **21**. Hosts útiles: 2ⁿ − 2 → 16.777.214, 65.534 y 254.
- D = multicast; E = experimental.
- Privadas: **10/8**, **172.16/12** (hasta 172.31), **192.168/16** → 1, 16 y 256 redes.
- **APIPA** = 169.254.0.0/16, cuando no responde el DHCP. Sin salida a Internet.
- **CIDR** = sin clases, prefijo /n. **VLSM** = máscaras distintas en la misma red; se empieza por la subred mayor.

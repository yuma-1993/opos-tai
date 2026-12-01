> [!abstract] Qué vas a leer
> «Prefijos IP-6» repasa las **direcciones especiales de IPv6** (ruta por defecto, no especificada, loopback, link-local, ULA, multicast, globales…), cómo se **abrevia** una dirección con `::` y sus trampas, el **multicast** que sustituye al broadcast, **6to4** y **NAT64**, y un poco de base: qué es una **PDU** en cada capa y cuántas direcciones tiene una red IPv4. En el test, «IP-4» e «IP-6» son simplemente IPv4 e IPv6.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. Casi todo está ya en **B4-T7.1 TCP/IP** (apartado 6: datagrama IPv6, compresión, tipos de direcciones, NAT64 y 6to4). Lo poco que faltaba (que IPv4 e IPv6 no son interoperables, las excepciones FTP y NTP, la ambigüedad del doble `::` con ejemplo y las direcciones de loopback de IPv4) se ha añadido ahí como complemento naranja.

## 1. IPv4 e IPv6 no se entienden entre sí

**IPv4 e IPv6 no son interoperables**: un equipo solo IPv6 no puede hablar directamente con uno solo IPv4. Para que convivan hacen falta mecanismos de transición: **doble pila** (*dual stack*: el equipo tiene las dos), **túneles** (6to4) o **traducción** (NAT64).

Por encima de IP, casi nada cambia: la mayoría de los protocolos de **transporte y aplicación** funcionan sobre IPv6 **sin tocarlos o con pocos cambios**. La **excepción** son los protocolos de aplicación que **llevan direcciones IP dentro de sus mensajes**:

| Protocolo | Por qué |
|---|---|
| **FTP** | El comando `PORT` le dice al servidor a qué IP y puerto conectar. Para IPv6 hubo que crear `EPRT` y `EPSV` |
| **NTP** | Sus mensajes incluyen identificadores con direcciones IPv4 |

**HTTPS** no es una excepción: no mete direcciones en sus mensajes.

## 2. Repaso: PDU y direcciones de una red IPv4

**PDU** = ***Protocol Data Unit*** (unidad de datos del protocolo): el nombre del «paquete» en cada capa.

| Capa OSI | PDU |
|---|---|
| 1 · Física | **Bit** |
| 2 · Enlace de datos | **Trama** (*frame*) |
| 3 · Red | **Paquete** (en TCP/IP, en la capa Internet, se suele llamar **datagrama**) |
| 4 · Transporte | **Segmento** (TCP); con UDP se habla de **datagrama** |

> [!note] Un matiz del test
> El test dice «datagrama (por lo menos para TCP)» como PDU de la capa Internet. El datagrama es el de **IP**; lo de TCP es el **segmento**.

### Cuántas direcciones tiene una red

Con la red **210.3.2.0** (clase C, /24):

- **Direcciones en total**: de 210.3.2.0 a 210.3.2.255 = **256**.
- **Asignables a equipos**: de 210.3.2.1 a 210.3.2.254 = **254**. Se quitan la de **red** (.0) y la de **broadcast** (.255).

### El loopback en IPv4 y en IPv6

| | Direcciones de loopback |
|---|---|
| **IPv4** | **Toda la red 127.0.0.0/8**, no solo 127.0.0.1. Sin la de red y la de broadcast: 2^24 − 2 = **16.777.214** |
| **IPv6** | **Una sola**: **::1** (127 ceros y un 1) |

Para hacer ping a tu propio equipo: `ping 127.0.0.1` (IPv4); `ping ::1` o `ping localhost` (IPv6). `localhost` vale para los dos, pero los sistemas actuales lo resuelven **primero a ::1**; por eso el test lo pone en IPv6.

## 3. Cómo se abrevia una dirección IPv6

Una IPv6 son **8 grupos de 4 cifras hexadecimales**. Se puede acortar con dos reglas:

1. **Quitar los ceros a la izquierda** de cada grupo: `:00DA:` → **`:DA:`**. Es correcto, porque al leerlo se vuelven a poner por la izquierda.
2. Cambiar **una serie de grupos seguidos a cero** por **`::`**, **una sola vez**.

> [!example] Expandir una dirección
> `F000::F000` tiene 2 grupos escritos, así que el `::` vale por **6 grupos de ceros**: **`F000:0000:0000:0000:0000:0000:0000:F000`** (8 grupos). La opción del test con 7 grupos está mal: le falta uno.

> [!important] Por qué `::` solo se puede usar una vez
> `FF00::BCAA:AAFB:CCAD::FF00` tiene 5 grupos escritos, así que faltan 3 de ceros. Pero no hay forma de saber cómo se reparten entre los dos `::`:
> - `FF00:0000:0000:BCAA:AAFB:CCAD:0000:FF00` (2 + 1)
> - `FF00:0000:BCAA:AAFB:CCAD:0000:0000:FF00` (1 + 2)
>
> Es **ambigua**, así que **no es válida**.

## 4. Las direcciones especiales de IPv6

| Prefijo | Nombre | Qué es | Equivalente en IPv4 |
|---|---|---|---|
| **`::/0`** | **Ruta por defecto** | Cualquier destino: lo que no case con una ruta más concreta va por aquí. Son 128 ceros, pero con /0 **no se mira ninguno** | 0.0.0.0/0 |
| **`::/128`** | **No especificada** (*unspecified*) | **Todavía no tengo dirección**. 128 ceros y **se miran los 128** | 0.0.0.0 |
| **`::1/128`** | **Loopback** | El propio equipo: 127 ceros y un 1 | 127.0.0.1 |
| `::1.2.3.4/96` | IPv4 **compatible** | **En desuso** | — |
| **`::FFFF:1.2.3.4/96`** | IPv4 **mapeada** | Representa una IPv4 dentro de IPv6 (doble pila). Se usa | — |
| **`FE80::/10`** | **Link-local** (enlace local) | Solo vale **en el propio segmento** (o VLAN): los routers no la reenvían. Todo interfaz IPv6 tiene una | **169.254.x.x** (APIPA) |
| `FEC0::/10` | **Site-local** | Privadas de organización. **Obsoletas** (*deprecated*) | — |
| **`FC00::/7`** | **ULA** (*Unique Local Address*) | Privadas de organización: **sustituyen a las site-local** y **sí se usan**. En la práctica, `FD00::/8` | **10/8, 172.16/12, 192.168/16** |
| **`FF00::/8`** | **Multicast** | Un paquete para un **grupo** de interfaces | 224.0.0.0/4 |
| **`2000::/3`** | **Unicast global** | Las públicas, enrutables en Internet: de `2000::` a `3FFF:…` | Las públicas |

Las **unicast** son, por tanto, las globales (2000::/3), las ULA (FC00::/7), las link-local (FE80::/10) y las antiguas site-local (FEC0::/10).

> [!important] Dos matices del test
> - El test compara las **link-local** con las privadas tipo 192.168. Se parecen en que no salen a Internet, pero su equivalente exacto es **APIPA (169.254.x.x)**: se crean solas y **no pasan ni un router**. Las que equivalen a **192.168** son las **ULA**, que sí se enrutan dentro de la organización.
> - Dice que las ULA «garantizan su unicidad a nivel global». En realidad la hacen **muy probable**, no segura: llevan **40 bits aleatorios**. Tu nota lo dice bien: «únicas con alta probabilidad».

> [!tip] Cómo distinguirlas por las primeras letras
> **FE8** = link-local. **FEC** = site-local (obsoleta). **FC/FD** = ULA. **FF** = multicast. **2 o 3** = global. **::1** = loopback.

## 5. Sin broadcast: multicast

**IPv6 no tiene broadcast.** El mismo efecto se consigue con el grupo multicast **«todos los nodos»** (*all-nodes*) **FF02::1**. Pero **no se recomienda** usarlo: molesta a todos los equipos, gasta CPU y energía y va contra la idea de IPv6, que es que **solo los interesados** procesen cada paquete. Por eso la mayoría de los protocolos IPv6 usan **un grupo multicast propio**.

| Dirección | Grupo | Alcance |
|---|---|---|
| **FF01::1** | Todos los nodos | **Interfaz**: no sale del propio equipo (va a todas sus tarjetas de red) |
| **FF02::1** | **Todos los nodos** (*all nodes*) | **Enlace**: todos los equipos del segmento; los routers no lo reenvían |
| **FF02::2** | **Todos los routers** (*all routers*) | Enlace: sirve para la autoconfiguración y para descubrir routers |
| **FF02::FB** | **mDNS** (DNS multicast) | Enlace |

> [!note] FF02::FB no es «todos los servidores DNS»
> El test lo llama «all DNS servers». Es el grupo de **mDNS** (DNS multicast, el de Bonjour y Avahi), que resuelve nombres en la red local **sin** servidor DNS. Tu nota de B4-T7.1 ya lo corrige.

El segundo dígito tras **FF0** es el **ámbito** (*scope*): **1 = interfaz**, **2 = enlace**.

## 6. 6to4 y NAT64

| Mecanismo | Para qué | Formato |
|---|---|---|
| **6to4** | **Túnel** de IPv6 **sobre IPv4** | **`2002:WWXX:YYZZ::/48`** |
| **NAT64** | **Traducir** para que un equipo solo IPv6 hable con un servidor solo IPv4 | **`64:FF9B::WWXX:YYZZ/96`** |

**WW, XX, YY y ZZ** son los **4 bytes de la IPv4** en **hexadecimal**. Por ejemplo, 192.168.1.1 → C0.A8.01.01 → 6to4 `2002:C0A8:0101::/48`.

> [!tip] Para no confundirlos
> **6to4 empieza por 2002** y es **/48**. **NAT64 empieza por 64:FF9B** (el «64» del nombre) y es **/96**: 96 + 32 bits de la IPv4 = 128. Los distractores cambian el prefijo (/36, /104), el número (2003) o una letra (FFCB). Y `2001:DB8::/32` es el rango **de documentación** (para ejemplos de libros).

## 🔑 Resumen ultra-rápido

- IPv4 e IPv6 **no son interoperables** (doble pila, túneles, NAT64). Los protocolos de arriba casi no cambian, salvo los que llevan IPs dentro: **FTP y NTP**.
- PDU: bit (1), trama (2), paquete o datagrama (3), segmento (4). Red /24: 256 direcciones, **254** para equipos.
- Loopback: IPv4 = toda la **127.0.0.0/8** (16.777.214); IPv6 = solo **::1**. `ping ::1` / `ping localhost` → IPv6.
- Abreviar: quitar ceros a la izquierda (`:00DA:` → `:DA:`) y **`::` una sola vez** (dos `::` son ambiguos). `F000::F000` = F000 + 6 grupos de ceros + F000.
- **::/0** ruta por defecto (no mira ningún bit); **::/128** no especificada (mira los 128); **::1/128** loopback; **::1.2.3.4/96** compatible (en desuso); **::FFFF:1.2.3.4/96** mapeada; **FE80::/10** link-local (≈ APIPA); **FEC0::/10** site-local (obsoleta); **FC00::/7** ULA (≈ privadas, se usan); **FF00::/8** multicast; **2000::/3** globales.
- Sin broadcast: **FF01::1** todos los nodos de la interfaz; **FF02::1** todos los nodos del enlace (mejor no abusar); **FF02::2** todos los routers; **FF02::FB** mDNS.
- **6to4** = `2002:WWXX:YYZZ::/48` (túnel). **NAT64** = `64:FF9B::WWXX:YYZZ/96` (traducción). `2001:DB8::/32` = documentación.

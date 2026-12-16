<!-- ARP, RARP y cómo trabaja un switch | B4-T7.2 (ARP), B4-T10 (dispositivos de interconexión) -->
> [!abstract] Qué vas a leer
> Qué ocurre **dentro de una LAN** cuando un equipo habla con otro: cómo **ARP** averigua la MAC a partir de la IP, cómo **aprende y decide un switch**, y qué hacen los parientes de ARP (**RARP, InARP, ARP Proxy**). Casi todas las preguntas se resuelven con un solo caso bien entendido.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes ARP en **B4-T7.2** y los dispositivos de interconexión en **B4-T10**.

## 1. El problema que resuelve ARP

Las aplicaciones trabajan con **direcciones IP**. La tarjeta de red solo entiende **direcciones MAC**. Alguien tiene que traducir: **ARP** (*Address Resolution Protocol*) da la **MAC que corresponde a una IP** dentro de la red local.

| | IP | MAC |
|---|---|---|
| Tamaño | 32 bits (IPv4) | **48 bits = 6 bytes** |
| Escritura | `192.168.1.20` | `02:1A:2B:3C:4D:5E` |
| Capa | 3 | 2 |

### Pregunta a todos, respuesta a uno

1. El equipo mira su **caché ARP**. Si ya tiene la MAC, no pregunta.
2. Si no, envía una **petición** (*ARP request*) en **difusión** a `FF:FF:FF:FF:FF:FF`: «¿quién tiene la IP 192.168.10.80?».
3. Solo contesta el dueño, por **unicast**: «yo, y mi MAC es esta».
4. El que preguntó lo guarda en su caché.

> [!tip] Frase para memorizarlo
> **Pregunta a gritos, respuesta al oído**: petición *broadcast*, respuesta *unicast*.

### La caché ARP

- Evita preguntar en cada paquete. Se ve con `arp -a`.
- Una entrada **incompleta** = se ha preguntado y aún no han contestado.
- Las entradas caducan. Si un equipo **cambia de tarjeta** y conserva la IP, la entrada vieja hace que las tramas vayan a la **MAC anterior** hasta que se renueve.

## 2. La pregunta clásica: ¿por qué IP se pregunta?

> [!example] PC 192.168.10.20/24 con puerta de enlace 192.168.10.1
> - Quiere hablar con **192.168.10.80**: misma red. Pregunta por **192.168.10.80**.
> - Quiere hablar con **192.168.20.80**: **otra** red. Pregunta por **192.168.10.1**, la puerta de enlace.

> [!important] Por qué
> El *broadcast* **no atraviesa los routers**, así que la MAC de un equipo remoto no se puede averiguar. La trama se entrega al router. La **IP de destino** del paquete sigue siendo la del equipo final; lo que cambia en cada salto es la **MAC**.

## 3. Cómo trabaja un switch

Un switch de capa 2 es un **puente (*bridge*) con muchos puertos**: su función se llama ***bridging***.

| Situación | Qué hace |
|---|---|
| Llega una trama | **Aprende**: apunta la **MAC de origen** y el puerto por el que entró |
| Conoce la MAC de **destino** | La envía **solo por ese puerto** |
| **No** la conoce | **Inunda** (*flooding*): la copia por todos los demás puertos de la VLAN |
| La misma MAC aparece por otro puerto | **Actualiza** la asociación |
| Pasa tiempo sin ver esa MAC | Borra la entrada |

> [!tip] La regla
> **Aprende del origen, decide por el destino.**

> [!note] Matiz
> El test dice que, al inundar, el switch «pregunta» dónde está la MAC. En realidad no pregunta nada: **copia la trama** por todos los puertos, y aprenderá la posición del destino cuando este responda.

La tabla se guarda en una memoria **CAM** (*Content Addressable Memory*), que busca **por contenido** y no por posición.

### Dos tablas que se confunden

| Tabla | Dónde | Relaciona |
|---|---|---|
| **Caché ARP** | Equipos y routers | **IP ↔ MAC** |
| **Tabla MAC (CAM)** | Switch | **MAC ↔ puerto** (y VLAN) |

### De menos a más

**Bridge** (une dos segmentos, capa 2) → **switch** (muchos puertos, capa 2) → **router** (une **redes** distintas, capa 3).

## 4. Los parientes de ARP

| Protocolo | De… | a… | Dónde |
|---|---|---|---|
| **ARP** | IP | MAC | LAN |
| **RARP** (*Reverse ARP*) | **MAC** (la propia) | **IP** | LAN. Para equipos sin disco que arrancaban sin saber su IP. Necesita un **servidor RARP**. Lo sustituyeron **BOOTP y DHCP** |
| **InARP** (*Inverse ARP*) | **DLCI** | IP | WAN **Frame Relay** |
| **ARP Proxy** | — | — | Un router **contesta en nombre** de un equipo que está en otra red |

**DLCI** (*Data Link Connection Identifier*) identifica un circuito virtual de Frame Relay. Con **ARP Proxy**, los equipos creen que el otro está en su misma LAN y no necesitan puerta de enlace.

> [!warning] ¿En qué capa está ARP?
> Depende de a quién preguntes. Por funcionamiento va en la **capa 2** (viaja directamente en tramas Ethernet, sin IP) o **entre la 2 y la 3**. El INAP lo ha colocado en la **capa de red** en alguna ocasión. En el examen, mira primero las opciones: si solo una encaja con «2» o con «3», esa es.

## 5. Otras definiciones del test

- **Unicast**: a un destino. **Broadcast**: a **todo el dominio de difusión**.
- **LAN** (local) < **CAN** (campus: varias LAN de edificios próximos) < **MAN** (ciudad) < WAN.
- **NIC** (*Network Interface Card*): tarjeta de red.
- ***Scraping***: extraer información de webs de forma automática.

## 🔑 Resumen ultra-rápido

- **ARP**: IP → MAC. Petición en **broadcast**, respuesta en **unicast**, resultado en la **caché**.
- Destino en mi red → ARP por **su IP**. Destino en otra red → ARP por la **puerta de enlace**.
- Switch: **aprende** con la MAC de **origen**, **decide** con la de **destino**; si no la conoce, **inunda**.
- Caché ARP = IP↔MAC (equipos). Tabla CAM = MAC↔puerto (switch).
- **RARP**: MAC → IP (sustituido por DHCP). **InARP**: DLCI → IP, Frame Relay. **Proxy ARP**: el router contesta por otro.
- MAC = 48 bits. El *broadcast* no cruza routers.
- Capa de ARP: 2, o entre 2 y 3; el INAP ha dicho 3.

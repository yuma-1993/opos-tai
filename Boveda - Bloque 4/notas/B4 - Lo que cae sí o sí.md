---
tags:
  - bloque4
  - b4-esencial
bloque: 4
titulo: Lo que cae sí o sí del Bloque IV
---

# B4 · Lo que cae sí o sí

> [!abstract] Qué es esta nota
> El Bloque IV a mínimo esfuerzo: los conceptos que el INAP pregunta una y otra vez, sacados de las 237 preguntas del B4 en la 1ª parte de los 11 exámenes reales (2018–2026, LI y PI). Cada ficha copia literalmente el trozo de tu nota que lo explica.
> Nivel 1 = 156 de 237 preguntas (66%); hasta el nivel 2 = 90%; hasta el 3 = 100%.
> Generada por `examenes/_banco/b4/construir.py` desde `fichas.txt`: **no la edites a mano**, cambia `fichas.txt` y vuelve a ejecutar el script.

| Examen (LI, 1ª parte) | Preguntas del B4 | Con el nivel 1 | Hasta el 2 | Hasta el 3 |
|---|---|---|---|---|
| 2018 | 32 | 20 | 26 | 32 |
| 2019 | 22 | 15 | 19 | 22 |
| 2022 | 18 | 12 | 17 | 18 |
| 2024 | 25 | 15 | 22 | 25 |
| 2025 | 22 | 14 | 19 | 22 |
| 2026 | 21 | 12 | 18 | 21 |


## 🔴 Nivel 1 · Sale siempre

### 1. HTTP: códigos de respuesta y versiones

*B4-T8 · salió en 2018 · 2019 · 2024 · 2025 · 2026 · 8 preguntas en la 1ª parte · 8 en el Supuesto II*

> [!tip] Ya lo estudias en otro bloque
> - [[B3 - T6 SERVICIOS WEB|B3-T6]]: los códigos HTTP de los servicios REST
> - [[B3 - T8 ACCESIBILIDAD|B3-T8]]: cookies seguras: Secure, HttpOnly y SameSite (lo estudias en el B3)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2019 LI: el código de «servicio no disponible» es el 503.
> - 2018 LI: HTTP/2 es un protocolo binario, a diferencia de HTTP/1.1.
> - 2018 PI: el puerto por defecto de HTTPS es el 443.
> - 🔒 2024 LI y PI, y 2025 LI y PI: qué significa un código concreto y qué indica cada familia (3xx, 4xx); 2026: para qué sirve un atributo de la cabecera Set-Cookie.

**De tu nota · [[B4 - T8 HTTP SSL TLS#3. Códigos de respuesta|B4-T8 › 3. Códigos de respuesta]]**

| Familia | Significado | Códigos del PDF |
|---|---|---|
| 100 | Informativos | — |
| 200 | Éxito | **200** OK típico. **201** Created: se ha creado un nuevo recurso (ejemplo PUT). **202** Accepted: recibido pero no procesado (ejemplo procesos batch) |
| 300 | Redirecciones | **301** movido permanentemente. **302** movido temporalmente. **304** no se ha modificado desde la última request |
| 400 | Problemas con la solicitud del cliente | **400** Bad Request. **401** No autorizado: requiere autenticación al cliente y muestra pop-up de usuario y contraseña; el servidor no sabe quién eres y debes identificarte. **403** Prohibido: el usuario no tiene permiso y no puede entrar. **404** Not Found. **405** Método no permitido (por ejemplo, solo puedes hacer GET y estás haciendo POST). **413** Request/Body muy grande (ejemplo: fichero demasiado grande para que lo procese el servidor) |
| 500 | Error o problema al procesar la solicitud en el servidor. Fallo interno del servidor | **500** Internal Error (genérico). **502** Bad Gateway. **503** Servicio no disponible |

> [!tip] 401 vs 403
> 401 = "no sé quién eres, identifícate" (pop-up de usuario y contraseña). 403 = "sé quién eres, pero no tienes permiso".

**De tu nota · [[B4 - T8 HTTP SSL TLS#4.2 HTTP/3|B4-T8 › 4.2 HTTP/3]]**

| Versión | Transporte | Formato | Rasgos clave |
|---|---|---|---|
| HTTP/1.1 | TCP | Carácter | Sin estado, petición-respuesta, sin PUSH |
| HTTP/2 | TCP (única conexión) | Binario | Derivado de SPDY, multiplexación, compresión de headers, TLS integrado (no requerido), Server PUSH |
| HTTP/3 | QUIC sobre UDP | — | Misma semántica; control de flujo, priorización, PUSH |

> [!example]- Preguntas reales (7; las 4 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 93** · ¿Cuál de las siguientes afirmaciones sobre HTTP/2 es correcta? → **Es un protocolo binario, a diferencia de HTTP 1.1**
> - **2018 PI nº 48** · ¿Qué puerto utiliza por defecto HTTPS? → **443**
> - **2019 LI nº 74** · En el protocolo HTTP, el código de error que indic a que el servicio no está disponible es el: → **503**

### 2. CPD: norma TIA-942 (Tier I a IV), zonas y eficiencia (PUE)

*B4-T5, B4-T6.1 · salió en 2018 · 2019 · 2024 · 2025 · 2026 · 6 preguntas en la 1ª parte · 8 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 PI (reserva): un CPD con disponibilidad del 99,741 % es TIER 2.
> - 2019 LI (reserva): la TIA-942 define cuatro niveles; TIER I es el de menor disponibilidad y TIER IV el de mayor.
> - 🔒 2024 PI: para qué sirve el PUE; 2025 LI y PI: cómo se llama la zona donde van los servidores; 2026: qué es un término de la TIA-942-B.

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#3.2 Norma TIA 942 (Tier I a Tier IV)|B4-T5 › 3.2 Norma TIA 942 (Tier I a Tier IV)]]**

La diferencia entre Tiers está en la **redundancia de componentes**. Hay **áreas funcionales (zonas)** y **4 subsistemas** para un datacenter: telecomunicaciones, arquitectura, sistema eléctrico y sistema mecánico.

| | Tier I | Tier II | Tier III | Tier IV |
|---|---|---|---|---|
| **Disponibilidad** | 99,671 % | 99,741 % | 99,982 % | 99,995 % |
| **Tº inactividad anual** | 28,8 h | 22 h | 1,6 h | 0,4 h |
| **Paradas por mantenimiento** | 2 al año de 12 h | 3 cada 2 años de 12 h | Ninguna | Ninguna |
| **Distribución de energía** | Única | Única | 1 activa y 1 pasiva (backup) | 2 activas |
| **Componentes redundantes** | Ninguno | N+1 | N+1 | 2 (N+1): todo está duplicado |

> [!tip] Resumen mnemotécnico de los Tiers
> I = sin redundancia; II = redundancia de componentes (N+1) pero energía única; III = N+1, energía con 1 activa + 1 pasiva y sin paradas por mantenimiento; IV = todo duplicado (2 (N+1)) con 2 distribuciones de energía activas.

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#6. Conexiones con otros temas|B4-T5 › 6. Conexiones con otros temas]]**

> [!complemento] CPD, ITIL, dispositivos móviles e ingeniería social (conocimiento general de Claude: no viene del PDF; INAP 2019, 2024 y 2025)
> - **Zonas de un CPD según ANSI/TIA-942-B:**
>
>   | Zona | Qué hay |
>   |---|---|
>   | **Entrance Room** (sala de entrada) | Donde entran los operadores de telecomunicaciones |
>   | **MDA** (*Main Distribution Area*) | Distribución principal: *routers* y *switches* del núcleo |
>   | **IDA** (*Intermediate Distribution Area*) | Distribución intermedia (opcional, en CPD grandes) |
>   | **HDA** (*Horizontal Distribution Area*) | Distribución horizontal hacia los racks |
>   | **ZDA** (*Zone Distribution Area*) | Punto de consolidación opcional |
>   | **EDA** (*Equipment Distribution Area*) | **Los equipos finales: servidores, mainframes, almacenamiento** (respuesta de INAP 2025) |

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#3.3 Eficiencia y energía|B4-T5 › 3.3 Eficiencia y energía]]**

| Sigla | Significado |
|---|---|
| **EPO** | Emergency Power Off. Para activar la interrupción del sistema de energía de emergencia |
| **PUE** | Power Usage Effectiveness. `PUE = 1/DCiE`. Valores de **1 a 2**; **1 es lo mejor** |
| **DCiE** | Eficiencia del CPD. `DCiE = Consumo de la parte informática / Potencia` |
| **CUE** | Carbon Usage Effectiveness. Debe tender a **0** |
| **WUE** | Water Usage Effectiveness |
| **ERE** | Energy Reuse Effectiveness |
| **OCE** | Overall Consumption Effectiveness. Eficiencia de los consumos |
| **Green Computing** | Concepto asociado a la eficiencia |

> [!note] Ampliación (conocimiento general, no viene del PDF)
> En la práctica, PUE se define como (energía total que consume el CPD) / (energía consumida por los equipos informáticos), por eso su valor mínimo teórico es 1: toda la energía llegaría a los equipos TI sin pérdidas de refrigeración ni distribución. Es consistente con lo que dice el PDF (`PUE = 1/DCiE`, con DCiE como fracción útil).

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#3.1 Elementos de un CPD|B4-T5 › 3.1 Elementos de un CPD]]**

| Elemento | Descripción |
|---|---|
| **Racks / bastidores** | Servidores, switches, etc. organizados en racks. Anchura normalizada de **19 pulgadas**. Medida de altura (**u**) de **1,75 pulgadas** |
| **Pasillos fríos y calientes** | Alternancia para circulación de aire (**TIA 942**). Técnica de refrigeración. Armarios enfrentados. Suelo técnico perforado |
| **Climatización** | Temperatura y humedad constantes. **HVAC**. (**21 ºC con 50 % HR**) |
| **Iluminación** | Luz artificial, no natural |
| **Detección y control de incendios** | **NFPA 75** |
| **Energía eléctrica** | **SAI**s (apagado controlado) y **grupos electrógenos**. Cuadros eléctricos separados por salas/zonas |
| **Cableado estructurado** | Técnica para el cableado de un CPD. Suelos y techos falsos/técnicos (**TIA 568**) |
| **Control de acceso y videovigilancia** | |
| **Ubicación física** | Plantas intermedias, sin interferencias, sin canales de agua cerca |
| **CPD de respaldo** | Implica **réplica de datos**. **Sala blanca**: igual que el CPD principal. **Sala de backup**: similar pero ofrece menos servicio |

> [!important] Normas citadas
> TIA 942 (pasillos fríos/calientes y Tiers), TIA 568 (cableado estructurado), NFPA 75 (incendios; también citada en seguridad física).

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#🧩 Ampliación (10-12-2026)|B4-T6.1 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] Cableado, fibra y módulos · conocimiento general de Claude
> | Elemento | Qué recordar |
> |---|---|
> | **LSZH** / **Plenum** | Poco humo y sin halógenos / apto para conductos de ventilación |

> [!example]- Preguntas reales (5; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 PI reserva nº 5** · Según estándar ANSI/TIA 942, ¿a qué TIER debe corresponderse un CPD para cumplir con un grado de disponibilidad del 99,741%? → **TIER 2**
> - **2019 LI reserva nº 4** · Para valorar el nivel de disponibilidad y segurida d de un CPD, el estándar ANSI EIA/TIA 942 estableció: → **Cuatro niveles, siendo TIER I el de menor disponibilid ad y TIER IV el de mayor.**

### 3. Modelo OSI y TCP/IP, y transporte (TCP y UDP)

*B4-T7.1 · salió en 2018 · 2019 · 2022 · 2024 · 2025 · 13 preguntas en la 1ª parte · 1 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2019 PI: orden ascendente: Física, Enlace, Red, Transporte, Sesión, Presentación y Aplicación.
> - 2018 LI: la capa de presentación se encarga del formato de los datos que intercambian las aplicaciones.
> - 2018 PI: RPC se encuadra en la capa de sesión.
> - 2022 LI: un servicio confirmado usa las 4 primitivas (Request, Indication, Response, Confirm).
> - 2022 PI: FTP no es de nivel de red (BGP, ARP y RIP eran las otras opciones).
> - 2019 LI: lo falso es que «UDP obliga al nivel de red a verificar que el envío es correcto» (TCP es fiable y trabaja con un flujo de bytes; UDP es sin conexión). 2019 PI: UDP es de nivel de transporte.
> - 🔒 2024 LI y PI: la norma ISO del modelo OSI y la correspondencia OSI ↔ TCP/IP; 2025 LI y PI: qué capa negocia la sintaxis, cifra y comprime; 2025 PI: los flags del saludo de tres vías.

**De tu nota · [[B4 - T7.1 TCP IP#1. Modelo OSI|B4-T7.1 › 1. Modelo OSI]]**

El modelo OSI (ISO/IEC 7498-1 o ITU-T X.200) es un patrón de arquitectura planteado para el software, para que 2 equipos de la red se conecten y comuniquen con reglas estandarizadas. Es un modelo pila/stack de protocolos. El 90% se corresponde con software; hay una pequeña parte hardware dentro del nivel físico. No en todos los equipos intervienen todos los niveles: mi PC tiene los 7 niveles, pero el router de casa solo los niveles 1, 2 y 3. Mi PC se comunica con el router a nivel 2.

**De tu nota · [[B4 - T7.1 TCP IP#1.1 Capas y unidades de datos|B4-T7.1 › 1.1 Capas y unidades de datos]]**

| Nivel | Capa | Unidad de datos | Qué hace / protocolos que cita el PDF |
|---|---|---|---|
| 7 | Aplicación | Dato | Servicios de red a aplicaciones. CMIS/CMIP (~SNMP), FTAM (~FTP), X.500 (~LDAP), X.400 (~SMTP) |
| 6 | Presentación | Dato | Representación de los datos: compresión, cifrado, codificación (audio, vídeo, caracteres: UTF-8) |
| 5 | Sesión | Dato | Gestión de conexiones (comunicación entre dispositivos) |
| 4 | Transporte | Segmento | Transporte host-to-host (conexión de extremo a extremo y control de flujo de datos). TP0, TP1, TP2, TP3, TP4 |
| 3 | Red | Paquete | Encaminamiento entre no adyacentes (determinación de ruta y direccionamiento lógico, IP). Grafos, caminos. CLNS (CLNP ≈ IP, IS-IS ≈ OSPF), CONS |
| 2 | Enlace | Trama | Flujo entre entidades adyacentes, acceso al medio y gestión del enlace (direccionamiento físico, MAC y LLC). Es la primera capa que gobierna el flujo de información entre máquinas. HDLC, LAPB |
| 1 | Físico | Bit | Señal y transmisión binaria |

> [!important] Capas 5 y 6
> Protocolos de las capas 5 y 6: no es fácil su diferencia. Ejemplo: SSL.

**De tu nota · [[B4 - T7.1 TCP IP#1.3 Equivalencia con el modelo TCP/IP|B4-T7.1 › 1.3 Equivalencia con el modelo TCP/IP]]**

| Pila OSI | Pila TCP/IP |
|---|---|
| Aplicación, Presentación, Sesión (5, 6 y 7) | Aplicación |
| Transporte (4) | Transporte |
| Red (3) | Internet |
| Enlace (2) y Físico (1) | Acceso a red |

> [!tip] Regla rápida
> TCP/IP tiene 4 capas: Acceso a red (1 y 2), Internet (3), Transporte (4) y Aplicación (5, 6 y 7).

**De tu nota · [[B4 - T7.1 TCP IP#12. Conexiones con otros temas|B4-T7.1 › 12. Conexiones con otros temas]]**

> [!complemento] Primitivas OSI, organismos de Internet y direcciones asignables (conocimiento general de Claude: no viene del PDF; INAP 2018, 2019, 2022 y 2024)
> - **Servicios y primitivas OSI:**
>   - Las entidades del nivel **N** ofrecen servicios al nivel **N+1** (no al revés).
>   - Hay 4 primitivas: **Request, Indication, Response y Confirm**.
>   - Un **servicio confirmado** usa las **4**. Uno **no confirmado** usa **2**: Request e Indication.
> - **UDP no verifica la entrega** ni obliga a que lo haga el nivel de red (IP tampoco lo hace). Si hace falta fiabilidad, la pone la aplicación. TCP sí es fiable, orientado a conexión y trabaja con un flujo de bytes.

**De tu nota · [[B4 - T7.1 TCP IP#10.1 TCP vs UDP|B4-T7.1 › 10.1 TCP vs UDP]]**

| | TCP | UDP |
|---|---|---|
| Direcciones | Puertos | Puertos |
| Fiabilidad | Garantista (ACK, secuencia, SACK) | No garantiza; lo garantiza la aplicación |
| Conexión | Handshake previo | Sin handshake |
| Cabecera | 20 a 60 bytes | 8 bytes |
| Control de flujo | Ventana deslizante de recepción | No |
| Velocidad | Más overhead | Más rápido |
| Unidad de datos | Segmento | Datagrama |

**De tu nota · [[B4 - T7.1 TCP IP#9.3 Handshake de 3 vías (diagrama del PDF)|B4-T7.1 › 9.3 Handshake de 3 vías (diagrama del PDF)]]**

| Paso | Origen | Segmento | Estado tras el paso |
|---|---|---|---|
| Inicial | | Cliente CLOSED, servidor LISTEN | |
| 1 | Cliente | [SYN], Seq=111, Ack=0 | Cliente SYN-SENT |
| 2 | Servidor | [SYN,ACK], Seq=444, Ack=112 | Servidor SYN-RECEIVED |
| 3 | Cliente | [ACK], Seq=112, Ack=445 | Ambos ESTABLISHED |

El diagrama marca los números de secuencia iniciales (ISN, Initial Sequence Number) elegidos por cada extremo.

> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)
> - 2018 PI: según la plantilla, RPC está en la capa de sesión (en la tabla de tu nota aparece entre los protocolos de la fila de aplicación).

> [!example]- Preguntas reales (12; las 5 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 90** · En cuanto al modelo de interconexión de sistemas abiertos OSI, escoja la opción correcta: → **La capa de presentación se encarga del formato de los datos que se van a intercambiar entre las aplicaciones.**
> - **2018 PI nº 46** · Según el modelo OSI, ¿en qué capa quedaría encuadrado el protocolo RPC? → **Capa sesión.**
> - **2019 LI nº 80** · En relación a TCP y UDP indique cuál de las siguie ntes características NO es correcta: → **UDP obliga al nivel de red a verificar que el envío es correcto.**
> - **2019 PI nº 46** · ¿Cuál de los siguientes es un protocolo de nivel d e transporte de TCP/IP? → **UDP**
> - **2019 PI nº 47** · El orden ascendente que siguen las capas del model o OSI es: → **Física, Enlace, Red, Transporte, Sesión, Presentación y Aplicación.**
> - **2022 LI nº 74** · Seleccione la respuesta correcta sobre los niveles y servicios del modelo OSI: → **Un servicio confirmado utiliza las 4 primitivas de comunicación entre capas: Request, Indication, Response, Confirm.**
> - **2022 PI nº 45** · ¿Cuál de los siguientes NO es un protocolo de nivel de Red (OSI nivel 3)? → **FTP**

### 4. Ethernet: CSMA/CD, subcapas LLC y MAC, tramas y transceptores

*B4-T10, B4-T6.1 · salió en 2018 · 2022 · 2024 · 2025 · 2026 · 5 preguntas en la 1ª parte · 2 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2022 LI: CSMA/CD = acceso múltiple con detección de portadora y detección de colisiones.
> - 2018 LI: la Ethernet a 1000 Mbps solo sobre fibra multimodo es la 1000BASE-SX.
> - 🔒 2024: la carga útil de una trama jumbo; 2025 PI: qué subcapa del enlace hace una función concreta; 2026: la velocidad del transceptor QSFP+.

**De tu nota · [[B4 - T10 REDES LAN#2.2 Acceso aleatorio|B4-T10 › 2.2 Acceso aleatorio]]**

| Técnica | Descripción (PDF) |
|---|---|
| Aloha | La estación que quiere transmitir lo hace y escucha si hay colisión. Si hay colisión, espera un tiempo aleatorio para volver a transmitir |
| Aloha ranurado | Las estaciones transmiten sin escuchar. El tiempo se divide en ranuras. Se transmite al comienzo de la ranura |
| CSMA (*Carrier Sense Multiple Access*) | Las estaciones conocen el estado del canal. Si está libre, transmiten. Si no, esperan |
| CSMA/CD (*Collision Detection*) | Usado en Ethernet 802.3 cuando era half-duplex. Escucha antes de transmitir. Si durante la transmisión detecta una colisión, interrumpe la transmisión y espera |
| CSMA/CA (*Collision Avoid*) | Usado en Wi-Fi |

**De tu nota · [[B4 - T10 REDES LAN#3.1 Subniveles LLC y MAC|B4-T10 › 3.1 Subniveles LLC y MAC]]**

La IEEE subdivide el **nivel de enlace** de OSI en 2 (diagrama del PDF: bajo el nivel de red, LLC y MAC; sobre LLC se apoyan 802.3 Ethernet, 802.4 Token Bus, 802.5 Token Ring, 802.6 DQDB y FDDI):

| Subnivel | Función |
|---|---|
| LLC (*Logical Link Control*) | Ensambla, desensambla y comprueba direcciones. Nivel lógico. 802.2 |
| MAC (*Medium Access Control*) | Control de acceso al medio físico de modo que múltiples estaciones puedan compartirlo |

Tipos de servicio LLC (no todos los servicios que van sobre LLC tienen las mismas necesidades):

1. No orientado a conexión y sin confirmación. Mejor rendimiento.
2. Orientado a conexión. Mayor garantía.
3. No orientado a conexión y con confirmación. Mezcla de los anteriores.

**De tu nota · [[B4 - T10 REDES LAN#4. Ethernet — IEEE 802.3|B4-T10 › 4. Ethernet — IEEE 802.3]]**

Ethernet fue el origen y luego se estandarizó como 802.3. Velocidades de 10 Mbps a 400 Gbps (802.3db).

| Aspecto | Dato (PDF) |
|---|---|
| Trama 802.3 | Tiene el campo **longitud**. No se puede definir qué protocolo lleva la trama |
| Trama Ethernet II (DIX Ethernet) | Tiene el campo **ethertype** (es lo que se usa) en sustitución del campo longitud |
| Trama más pequeña | **64 bytes**. Si fuese de menor tamaño, se llama *Runt Frame* |
| Jumbo frame | Payload de **9000 bytes** en lugar de 1500 bytes |
| Topología | Física en bus o estrella (con un switch). Lógica en bus |
| Codificación | Manchester: para no perder sincronismo al mandar muchos 0 o 1 |
| Alcances por medio | Par trenzado 100 m, coax-thin 200 m, coax-thick 500 m, fibra multimodo 2,5 km |
| Nivel de enlace | Subnivel LLC y MAC. Técnica de acceso al medio CSMA/CD |

Campos de la trama (diagrama del PDF): Source MAC, Destination MAC, Type/Length, Payload, FCS.

> [!note] Errata aplicada (Actualizaciones 20_05_2026)
> "Si la trama Ethernet mide **menos de 64 bytes**, se llama Runt Frame." El PDF ya lo expresa así.

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#🧩 Ampliación (10-12-2026)|B4-T6.1 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] Cableado, fibra y módulos · conocimiento general de Claude
> | Elemento | Qué recordar |
> |---|---|
> | **SFP / SFP+ / SFP28** | 1 / 10 / 25 Gbps |
> | **QSFP+ / QSFP28** | 40 / 100 Gbps |

> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)
> - 2018 LI: 1000BASE-SX es la Gigabit Ethernet (1000 Mbps) que va solo sobre fibra óptica multimodo. Tu nota solo trae «802.3z · 1000BASE-X · fibra óptica 1 Gbps».

> [!example]- Preguntas reales (5; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 89** · Seleccione cuál de las siguientes tecnologías Ethernet está basada exclusivamente en fibra óptica multimodo con una velocidad de transmisión de 1000 Mbps: → **1000BASE-SX.**
> - **2022 LI nº 79** · ¿Qué significa CSMA/CD? → **Acceso múltiple con detección de portadora y detección de colisiones.**

### 5. Criptografía: simétricos frente a asimétricos

*B4-T8 · salió en 2018 · 2019 · 2022 · 2025 · 2026 · 8 preguntas en la 1ª parte*

> [!tip] Ya lo estudias en otro bloque
> - [[B1 - T6.1 SOCIEDAD DE LA INFORMACION|B1-T6.1]]: algoritmos de firma de la Administración (RSA, ECDSA)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 PI: ElGamal es asimétrico; para garantizar la confidencialidad se usa el cifrado.
> - 2019 PI: RSA es de clave pública.
> - 2019 LI: GOST no es asimétrico.
> - 2022 LI: ECDSA es un algoritmo de firma.
> - 🔒 2025 LI y PI (reserva): la fortaleza mínima que admite el CCN-CERT en el intercambio de claves; 2026: qué tipo de criptosistema es RSA.

**De tu nota · [[B4 - T8 HTTP SSL TLS#6. Algoritmos criptográficos|B4-T8 › 6. Algoritmos criptográficos]]**

| Tipo | Características (PDF) | Algoritmos |
|---|---|---|
| Simétricos (C) | Una sola clave para cifrar y descifrar. Muy eficientes, rápidos computacionalmente. Usados para cifrar cosas grandes. Problema de distribución de la clave | 3DES, RC5, IDEA, AES |
| Asimétricos (C) | Usan 2 claves. Lo que se hace con una se deshace con la otra: si cifras con la clave pública, descifras con la privada y al revés. Son lentos: no podemos usarlos para cosas grandes ni para cifrar un canal de comunicaciones. No distribuye claves | RSA, DSA, DH (para intercambio de clave simétrica), EC (Curva Elíptica: modifica parte del algoritmo de RSA, DSA y DH) y ElGamal |
| MIC / HMAC | Generan un código pequeño de un documento o mensaje | SHA-1, SHA-2, SHA-3, MD5 |

> [!complemento] Complemento · Temario complementario (SISTEMAS/Sistemas(1)), revisado
> - **Simétricos:** DES, 3DES (TDES), AES (Rijndael), IDEA, RC5, **Blowfish**, **Twofish**, **Serpent**, Camellia, CAST, Kasumi.
> - **Asimétricos:** RSA, DSA, Diffie-Hellman, **ElGamal**, curva elíptica (ECC), Merkle-Hellman, Goldwasser-Micali, Paillier, Cramer-Shoup.
> - **ElGamal:** asimétrico, basado en el **logaritmo discreto**, con aleatoriedad en el cifrado: el mismo mensaje da textos cifrados distintos, y el cifrado ocupa unas dos veces el original. **DSA** se basa en ElGamal y solo sirve para **firmar**, no para cifrar.

> [!complemento] Complemento · Conocimiento general (Claude), no viene de ninguna fuente del temario
> **Trampa de examen:** Blowfish, Twofish, IDEA, AES y TDES son **simétricos**. Si piden el asimétrico o «de clave pública», la respuesta es **RSA, ElGamal, DSA, DH o ECC** (INAP 2018 PI: ElGamal; 2019 PI: RSA).

**De tu nota · [[B4 - T8 HTTP SSL TLS#6.2 Sistemas híbridos (SSL y PGP)|B4-T8 › 6.2 Sistemas híbridos (SSL y PGP)]]**

La clave simétrica se intercambia de forma asimétrica (por ejemplo con DH, ya que la clave es pequeña). Así se soluciona el problema de intercambio de clave. Luego se cifra el canal de forma simétrica (por ejemplo con AES, ya que el canal es grande).

> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)
> - 2019 LI: GOST no es asimétrico (la plantilla lo da como la respuesta correcta a «NO es asimétrico»).

> [!complemento]- 🔒 Lo preguntó el INAP en 2024–2026 y no está en tu nota (plegado: son exámenes que tienes reservados)
> - 2025 LI y PI (reserva): el CCN-CERT solo autoriza métodos de Key Exchange con una fortaleza de al menos 112 bits.

> [!example]- Preguntas reales (7; las 2 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 PI nº 34** · Indique cuál de las siguientes herramientas se utilizaría en caso de querer garantizar la confidencialidad de la información: → **Cifrado.**
> - **2018 PI nº 41** · ¿Cuál de los siguientes es un algoritmo de cifrado asimétrico? → **ElGamal**
> - **2019 LI nº 69** · Señale cuál de los siguientes NO es un algoritmo a simétrico: → **GOST**
> - **2019 PI nº 43** · ¿Cuál de los siguientes algoritmos de cifrado es d e clave pública? → **RSA**
> - **2022 LI nº 69** · ¿Qué es ECDSA? → **Un algoritmo de firma.**

### 6. IPv4: clases, direcciones asignables, subredes y NAT

*B4-T7.1 · salió en 2018 · 2024 · 2025 · 2026 · 8 preguntas en la 1ª parte · 20 en el Supuesto II*

Además, el cálculo de subredes sale en todos los Supuestos II.

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: lo falso es que IPv4 sea orientado a conexión.
> - 2018 LI: dos direcciones asignables en redes distintas: 213.45.128.8 y 213.45.126.74.
> - 2018 PI: dirección de clase B asignable: 183.45.33.12 (las otras opciones: 10.16.7.2, 192.168.25.34 y 172.16.256.22).
> - 🔒 2024 LI y PI: si dos IP están en la misma red con una máscara dada; 2025: la máscara mínima para un nº de subredes; 2026: qué es el CG-NAT y reconocer una dirección de clase A.

**De tu nota · [[B4 - T7.1 TCP IP#5.1 Classful|B4-T7.1 › 5.1 Classful]]**

| Clase | Rango 1.er octeto | Bits iniciales | Redes | Hosts por red | Notas del PDF |
|---|---|---|---|---|---|
| A | 0-127 | 0 | 2^7 (solo hay 126 posibles redes) | 2^24 - 2 | Especial: 0.0.0.0. Privadas: 10.0.0.0. Reservadas: 127.0.0.1/8 Loopback |
| B | 128-191 | 10 | 2^14 | 2^16 - 2 | Privadas: 172.16.0.0 – 172.31.255.255. Reservadas: 169.254.0.0 – 169.254.255.255. Direcciones automáticas (APIPA): 169.254.1.0 – 169.254.254.255 |
| C | 192-223 | 110 | 2^21 | 2^8 - 2 | Privadas: 192.168.0.0 – 192.168.255.255 |
| D | 224-239 | 1110 | Multicast. Grupos de difusión (dirección de grupo multicast de 28 bits) | | |
| E | 240-255 | 1111 | No es para identificar redes. Uso experimental (bits 5 a 32) | | |

| Parte de host | Significado |
|---|---|
| Todo a 0 | Dirección instrumental que identifica la red |
| Todo a 1 | Dirección instrumental que identifica todos los hosts (broadcast: de una máquina a todas) |

> [!complemento] Complemento · Conocimiento general (Claude): máscaras por defecto de cada clase
> | Clase | Máscara por defecto | Prefijo |
> |---|---|---|
> | A | **255.0.0.0** | **/8** (1 octeto de red, 3 de host) |
> | B | **255.255.0.0** | **/16** (2 y 2) |
> | C | **255.255.255.0** | **/24** (3 de red, 1 de host) |
>
> D y E no tienen máscara: no identifican redes. Regla: clase A = un 255, B = dos, C = tres. Tamaños que se preguntan junto a esto: **MAC = 48 bits**, **IPv4 = 32**, **IPv6 = 128**.

**De tu nota · [[B4 - T7.1 TCP IP#12. Conexiones con otros temas|B4-T7.1 › 12. Conexiones con otros temas]]**

> [!complemento] Primitivas OSI, organismos de Internet y direcciones asignables (conocimiento general de Claude: no viene del PDF; INAP 2018, 2019, 2022 y 2024)
> - **Comprobar si una dirección es asignable a un host:**
>   1. Ningún octeto pasa de **255**: `172.16.256.22` no es válida.
>   2. No puede ser la **dirección de red** (parte de host a 0) ni la de **broadcast** (parte de host a 1): `190.11.255.255` es broadcast de una clase B.
>   3. No puede ser de las **clases D/E** (224 y más): `246.x` es clase E.
>   4. Ojo a la clase para saber si dos direcciones están en la misma red: `19.24.48.35` y `19.132.250.35` son de la misma red de clase A (19.0.0.0); `213.45.128.8` y `213.45.126.74` son de redes C distintas.
>   5. `183.45.33.12` es una **clase B pública asignable**; `10.x` es clase A y `192.168.x` es clase C.

**De tu nota · [[B4 - T7.1 TCP IP#5.4 Subnetting|B4-T7.1 › 5.4 Subnetting]]**

- Consiste en dividir el espacio de host en subredes y hosts. Internet es un modelo de redes. Se roban bits de la parte host para hacer subredes (esquema: antes Network identifier + Host identifier; después Network identifier + Subnet identifier + Host identifier).
- FLSM: máscara de red fija. No admite subredes de distinto tamaño.
- Máscara de red/subred: parte red/subred a 1 y parte host a 0.
- Existe un tipo de máscara llamada wildcard que sirve para poder crear ACL's (permisos) en un router sobre una serie de hosts concretos. Parte de red a 0's y parte host a 1's.
- VLSM: máscara de red variable. Aprovecha mejor el espacio de direcciones. Solo aplicable con protocolos de enrutamiento classless. Es como un subnetting sobre clases.

| Concepto | Red | Host |
|---|---|---|
| Máscara de red/subred | 1 | 0 |
| Máscara wildcard | 0 | 1 |

**De tu nota · [[B4 - T7.1 TCP IP#5.2 Traducción de direcciones: NAT|B4-T7.1 › 5.2 Traducción de direcciones: NAT]]**

| Tipo | Qué hace |
|---|---|
| Source NAT | Se cambia la dirección IP de origen. Ejemplo: cuando usamos una IP privada en una red local y establecemos una conexión con un equipo de Internet. Un equipo de la red (normalmente el gateway) cambia la IP privada origen por la IP pública para que el equipo de Internet pueda contestar. También conocido como IP masquerading |
| SNAT estático (Static NAT) | La IP pública que sustituye a la IP origen es estática |
| SNAT dinámico o MASQUERADE | La IP pública que sustituye a la IP origen es dinámica (habitual en conexiones domésticas) |
| Destination NAT o port forwarding | Se utiliza cuando tenemos algún servidor en una máquina detrás del dispositivo de NAT. Un equipo externo inicia la conexión, solicita un determinado servicio y el dispositivo de NAT debe modificar la dirección IP destino. Ej: servidor web |
| PAT (Port Address Translation) | Modifica el puerto (origen o destino) en lugar de la IP. Ej: peticiones web al 80 -> 8080 |

> [!complemento] Complemento · Conocimiento general (Claude): NAPT, CG-NAT, MTU, jumbogramas y MAC multicast
> - **NAPT / PAT «con sobrecarga»** (*NAT overload*): lo que hace de verdad un router doméstico. Muchos equipos con IP privada salen por **una sola IP pública**, y el router los distingue por el **puerto**. A la ida cambia la **IP y el puerto de origen** y deja igual el destino. El NAT «puro» (una IP pública por cada IP privada) casi no se usa. Ojo: en la tabla de arriba la fuente llama PAT a cambiar el puerto, que es otro uso del término.
> - **CG-NAT** (*Carrier-Grade NAT*): el operador hace **un segundo NAT** y muchos clientes comparten una misma IP pública. Rango reservado: **100.64.0.0/10** (RFC 6598). Por eso, detrás de un CG-NAT no se pueden abrir puertos hacia casa.
> - **APIPA**: si no responde ningún servidor DHCP, Windows se pone una IP **169.254.0.0/16**.

> [!example]- Preguntas reales (7; las 4 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 91** · Señale la opción INCORRECTA con respecto al protocolo IPv4: → **Es orientado a conexión, por lo que los paquetes son tratados de forma conjunta.**
> - **2018 LI nº 92** · De entre las siguientes opciones de direcciones IPv4, ¿cuáles son dos direcciones asignables a dos host en distintas redes? → **213.45.128.8 y 213.45.126.74**
> - **2018 PI nº 47** · Indique cuál de las siguientes direcciones IPv4 es una dirección IP clase B asignable: → **183.45.33.12**

### 7. Linux: los comandos que caen

*B4-T1.1 · salió en 2018 · 2019 · 2024 · 2025 · 10 preguntas en la 1ª parte · 12 en el Supuesto II*

> [!tip] Ya lo estudias en otro bloque
> - [[B2 - T4.3 LINUX|B2-T4.3]]: crontab, lsb_release, getfacl, ifconfig, nmap, pwd y el resto de comandos (lo estudias en el B2)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: la versión de Debian se ve con «lsb_release -a».
> - 2018 PI: getfacl muestra por cada archivo su nombre, propietario y grupo, entre otra información.
> - 2019 LI y PI: para conocer los puertos abiertos de un servidor, nmap.
> - 2019 LI: «apt update» descarga la información de los paquetes de todas las fuentes configuradas.
> - 2019 PI: pwd muestra el directorio de trabajo actual.
> - 🔒 2024 PI: ver la configuración de una interfaz de red; 2025 LI y PI: seguir un log en tiempo real; 2025 LI: leer una línea de crontab.

**De tu nota · [[B4 - T1.1 ADMON SSOO#5.1 [[Gestores de paquetes (apt, yum, dpkg, rpm)|Gestores de paquetes]]: Debian vs Red Hat|B4-T1.1 › 5.1 [[Gestores de paquetes (apt, yum, dpkg, rpm)|Gestores de paquetes]]: Debian vs Red Hat]]**

| | Debian | Red Hat |
|---|---|---|
| Instalar | `apt install` | `yum install` |
| Actualizar índice de paquetes | `apt update` | `yum update` |
| Buscar | `apt-cache search` (con guion; el PDF original decía `apt cache search (ahora axi-cache search ...)`) | `yum search` |
| Listar | — | `yum list` |
| Actualizar el sistema | `apt upgrade` | — |
| Directorio de repositorios | `/etc/apt/sources.list` (urls de repositorios) | `/etc/yum.repos.d` (repositorios) |
| Catálogos descargados | `/var/lib/apt/lists` | — |
| Paquetes descargados | `/var/cache/apt/archives` | — |
| Instalación offline de un paquete individual | `dpkg` (`.deb`) | `rpm` (`.rpm`) |

> [!note] Detalle de los apuntes propios sobre `apt`
> - **Los tres comandos de uso constante**: `apt update` (actualiza el catálogo; **no instala nada**), `apt upgrade` (actualiza los programas ya instalados) y `apt install <paquete>` (instala uno nuevo). Flujo típico: primero `apt update`, luego `install` o `upgrade`.
> - **Flujo completo**: `/etc/apt/sources.list` (y `/etc/apt/sources.list.d/`; dónde buscar) → `apt update` (descarga el catálogo) → `/var/lib/apt/lists/` (catálogo local) → `apt install` (descarga el `.deb`) → `/var/cache/apt/archives/` (paquetes descargados, en caché) → instalado en el sistema.

> [!important] Idea clave
> `apt`/`yum` gestionan dependencias y repositorios remotos; `dpkg`/`rpm` instalan un paquete individual ya descargado, en modo offline, sin resolver dependencias por sí solos.

**De tu nota · [[B4 - T1.1 ADMON SSOO#5.2 Administración del sistema por área|B4-T1.1 › 5.2 Administración del sistema por área]]**

| Área | Comandos | Ficheros de configuración |
|---|---|---|
| Ficheros | `chown`, `chmod` (setuid y sticky), `setfacl`, `umask`, `stat`, `lsof`, `ldd` | — |
| Particiones | `fdisk`, `mkfs`, `df`, `du`, `mount`, `fsck` | `/etc/fstab`; `/etc/mtab` |
| Procesos | `ps`, `kill`, `top`, `nice`, `free`, `ulimit`, `[cgroups]`, `systemctl`, `at` | `/etc/crontab` (ps); `/etc/systemd/system` (top); `/etc/security/limits.conf` (ulimit) |
| Usuarios | `useradd`, `usermod`, `passwd`, `groupadd`, `id` | `/etc/passwd`; `/etc/shadow`; `/etc/group`; `.profile`; `.bashrc` |
| Red | `ip`, `nslookup`, `dig`, `iptables`, `netstat`, `traceroute`, `nmap`, `tcpdump`, `wget`, `ping`, `telnet`, `route`, [[B4 - T1.2 ADMON SSOO - SSH\|ssh]], [[B4 - T1.2 ADMON SSOO - SSH\|scp]] | `/etc/network/interfaces`; `/etc/resolv.conf`; `/etc/inetd.conf`; `/etc/host.conf`; `/etc/hosts`; `/etc/hostname` |

> [!complemento]- 🔒 Lo preguntó el INAP en 2024–2026 y no está en tu nota (plegado: son exámenes que tienes reservados)
> - 2025 LI y PI: para ver en tiempo real cómo crece un fichero de registro se usa «tail -f».

> [!example]- Preguntas reales (8; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 71** · En Debian GNU/Linux, ¿cómo se puede obtener la versión de Linux instalada? → **lsb_release -a**
> - **2018 PI nº 35** · En sistemas Linux, ¿qué comando muestra en pantalla por cada archivo el nombre de archivo, propietario y grupo, entre otra información? → **getfacl**
> - **2019 LI nº 58** · En Linux, ¿cuál de las siguientes opciones utiliza ría para conocer qué puertos tiene abiertos un servidor? → **nmap**
> - **2019 LI nº 59** · En sistemas Debian, ¿cuál de los siguientes comand os permitiría descargar la información de los paquetes desde todas las fuentes configuradas? → **apt update**
> - **2019 PI nº 34** · En los sistemas Linux, el comando pwd permite: → **Mostrar el nombre del directorio de trabajo actual.**

### 8. Windows: net user, net start, PowerShell, WSUS y sfc

*B4-T1.1 · salió en 2018 · 2019 · 2024 · 2025 · 9 preguntas en la 1ª parte · 15 en el Supuesto II*

> [!tip] Ya lo estudias en otro bloque
> - [[B2 - T4.2 WINDOWS Y SISTEMAS OPERATIVOS MOVILES|B2-T4.2]]: net user, net start, exFAT y el resto de comandos de Windows (lo estudias en el B2)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI y PI: para cambiar la contraseña de «pepe», «net user pepe *».
> - 2019 LI y PI: los servicios en ejecución se listan con «net start».
> - 2018 PI: WSUS distribuye las actualizaciones de Microsoft; el cmdlet que crea un alias es set-alias.
> - 2018 LI: PowerShell Core es open source y está disponible para Linux y macOS.
> - 🔒 2024: qué hace sfc /scannow; 2025: el formato de disco que usan de forma nativa Windows (más de 32 GB) y macOS.

**De tu nota · [[B4 - T1.1 ADMON SSOO#6. Administración de Windows — PowerShell|B4-T1.1 › 6. Administración de Windows — PowerShell]]**

- Basado en comandos organizados en **módulos**, llamados **[[cmdlet (PowerShell)|cmd-lets (cmdlets)]]**.

- Los comandos están escritos en **.NET** y **retornan objetos**. Tienen alias (ejemplo: `Get-Alias ls` muestra a qué cmdlet corresponde: `ls` → `Get-ChildItem`).

> [!important] Diferencia clave frente a Bash
> En Linux, la tubería (`|`) pasa **texto**. En PowerShell, la tubería pasa **objetos**, con sus propiedades y métodos — por eso `Get-ChildItem | Get-Member` tiene sentido: te enseña qué propiedades/métodos tiene el objeto que estás manejando.

> [!complemento] Reparar Windows desde la línea de comandos (conocimiento general de Claude: no viene del PDF; INAP 2024)
> | Comando | Qué hace |
> |---|---|
> | **`sfc /scannow`** | *System File Checker*: **examina todos los archivos de sistema protegidos y reemplaza los dañados con una copia en caché** (respuesta oficial) |
> | `DISM /Online /Cleanup-Image /RestoreHealth` | Repara la **imagen de Windows** (el almacén de componentes del que tira `sfc`). Si `sfc` no puede reparar, se ejecuta primero DISM y luego otra vez `sfc` |
> | `chkdsk /f` | Comprueba el **sistema de ficheros del disco** y corrige errores (`/r` busca sectores defectuosos) |
> | `bootrec /fixmbr`, `/fixboot`, `/rebuildbcd`, o `bcdboot` | **Reparan el arranque** (MBR, sector de arranque, BCD). Es el distractor «repara el entorno de arranque» |

**De tu nota · [[B4 - T1.1 ADMON SSOO#1.1 Herramientas y [[Modelo Push vs Pull (gestión de configuración)|modelo Push/Pull]]|B4-T1.1 › 1.1 Herramientas y [[Modelo Push vs Pull (gestión de configuración)|modelo Push/Pull]]]]**

> [!complemento] Complemento · Conocimiento general (Claude): qué es WSUS
> **WSUS** = **Windows Server Update Services**. Es un **rol de Windows Server** que permite al administrador **gestionar y distribuir de forma centralizada las actualizaciones** de productos Microsoft (Windows, Office…) en su red. El servidor las descarga una sola vez de Microsoft Update y el administrador **aprueba** cuáles se instalan, en qué grupos de equipos y cuándo. Así se ahorra ancho de banda y se controla la seguridad de los parches. Los clientes se apuntan a WSUS mediante una directiva de grupo (GPO). Su hermano mayor es **SCCM** (hoy *Configuration Manager*), que además despliega software e inventaría equipos.

> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)
> - 2018 PI: en PowerShell, el cmdlet que crea un alias de otro cmdlet es Set-Alias.
> - 2018 LI: PowerShell Core es un proyecto open source disponible también para Linux y macOS.

> [!example]- Preguntas reales (7; las 2 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 72** · En relación al framework PowerShell Core de administración y configuración de sistemas Windows, indique la afirmación correcta: → **Es un proyecto open source y se encuentra disponible para Linux y macOS.**
> - **2018 LI nº 80** · ¿Desde línea de comandos, en Windows 10, con los privilegios adecuados, cómo podemos cambiar la contraseña de un usuario llamado pepe? → **net user pepe ***
> - **2018 PI nº 33** · En el lenguaje de script Powershell, indique qué comando (cmdlet) utilizaría si quisiera crear un alias de otro cmdlet: → **set-alias**
> - **2018 PI nº 36** · Indique cuál de los siguientes términos se corresponde con un servicio que permite a los administradores de tecnologías de la información implementar las actualizaciones de productos de Microsoft más recientes: → **WSUS**
> - **2019 LI nº 64** · ¿Qué comando se debe ejecutar para mostrar un list ado de los servicios en ejecución en un ordenador c on sistema operativo Windows 10? → **Net start**

### 9. Backup: completa, incremental, diferencial, 3-2-1 y snapshots

*B4-T1.1, B4-T3.2.1 · salió en 2019 · 2022 · 2024 · 2025 · 7 preguntas en la 1ª parte · 15 en el Supuesto II*

La regla 3-2-1 y los snapshots salen también en el Supuesto II de 2025.

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2019 PI: «compartimental» no es un tipo de backup.
> - 2022 LI y PI: la diferencial copia todo lo modificado desde la última completa.
> - 🔒 2024 LI y PI: en qué consiste la regla 3-2-1; 2024 LI: backups frente a snapshots; 2025: la diferencia entre snapshot y copia de seguridad.

**De tu nota · [[B4 - T1.1 ADMON SSOO#4. Gestión de backup|B4-T1.1 › 4. Gestión de backup]]**

El bit de modificado se activa si se modifica el fichero.

| Estrategia | Qué copia | ¿Desactiva el bit? | Espacio | Tiempo de restauración | Qué hace falta para restaurar |
|---|---|---|---|---|---|
| **Completa** | Todos los archivos | Sí | ↑ mayor | ↓ menor | Solo la copia completa |
| **Incremental** | Ficheros modificados (y sí desactiva el bit) | Sí | ↓ menor | ↑ mayor | Última copia completa + **todos** los incrementales |
| **Diferencial** | Ficheros modificados (y NO desactiva el bit, va acumulando) | No | ⇅ intermedio | ⇅ intermedio | Última copia completa + **última** diferencial |

> [!note] Ampliación (conocimiento general, no viene del PDF)
> La razón de estos trade-offs: la incremental copia poco cada vez (rápida de hacer, ocupa poco) pero para restaurar hay que aplicar la completa y luego **cada** incremental en orden — si se pierde o corrompe uno de la cadena, se pierde la restauración desde ese punto. La diferencial siempre copia "todo lo cambiado desde la completa", así que cada copia es más grande que la anterior, pero para restaurar solo hacen falta 2 copias (completa + última diferencial), lo que la hace más robusta ante fallos de un solo archivo de backup.

- **[[Regla 3-2-1]]**: haces **3** copias de los datos, en **2** medios diferentes (cinta, nube, disco, etc.) y **1** la llevas fuera (por si hay catástrofe).

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#6.3 Modelos de despliegue: nubes privadas, públicas e híbridas|B4-T3.2.1 › 6.3 Modelos de despliegue: nubes privadas, públicas e híbridas]]**

> [!complemento] Snapshot frente a copia de seguridad (conocimiento general de Claude: no viene del PDF; INAP 2018 y 2025)
> | | **Snapshot (instantánea)** | **Copia de seguridad (backup)** |
> |---|---|---|
> | Qué es | **Captura del estado completo** de un sistema o conjunto de datos **en un momento concreto** | **Copia independiente** de los datos en otro soporte o sistema |
> | Dónde vive | En el **mismo almacenamiento**: guarda solo los cambios y depende del disco original (*copy-on-write*) | **Fuera**: otro disco, cinta, nube o CPD |
> | Para qué | Volver atrás rápido (antes de un parche), a **corto plazo** | Recuperar ante pérdida o desastre, a **largo plazo** |
> | Si se pierde el disco original | **Se pierde también** | Sobrevive |
>
> - **El snapshot NO sustituye al backup**, aunque haya redundancia (RAID). Los distractores le dan la vuelta: el snapshot no es permanente ni se replica en un sistema independiente.
> - **SQL Server, *database snapshot***: una **vista estática y de solo lectura** de una base de datos en un momento dado, en la misma instancia. Sirve para **sacar informes de ese momento** sin bloquear la base de datos viva y para revertir un error. Ventaja que preguntó el INAP en 2018.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#2.3 Virtualización del backup|B4-T3.2.1 › 2.3 Virtualización del backup]]**

Emula la interfaz de la **librería de cintas** con **discos** al otro lado (**VTL**, *Virtual Tape Library*). Sobre cintas ver [[LTO (Linear Tape-Open)]] y [[Estrategias de backup (Completa, Incremental, Diferencial)]].

> [!example]- Preguntas reales (5; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2019 PI nº 36** · ¿Cuál de los siguientes NO es un tipo de backup? → **Compartimental**
> - **2022 LI nº 64** · Una copia de seguridad (backup) diferencial: → **Partiendo de una copia de backup completa, realiza una copia de todos los datos modificados desde que se hizo ese backup completo.**

### 10. Seguridad: amenaza, riesgo, metodologías, ITIL, BYOD y vulnerabilidades

*B4-T5 · salió en 2018 · 2019 · 2025 · 2026 · 9 preguntas en la 1ª parte · 1 en el Supuesto II*

> [!tip] Ya lo estudias en otro bloque
> - [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI|B1-T8]]: MAGERIT y el mínimo privilegio en el ENS (lo estudias en el B1)
> - [[B2 - T4.2 WINDOWS Y SISTEMAS OPERATIVOS MOVILES|B2-T4.2]]: BYOD, COPE, CYOD y MDM (lo estudias en el B2)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: la causa potencial de un incidente es una amenaza.
> - 2019 LI: ITIL es una colección de mejores prácticas de gestión de servicios TI.
> - 2019 LI y PI: BYOD = Bring Your Own Device (usar tu propio dispositivo para trabajar).
> - 🔒 2025 LI: una base de datos de vulnerabilidades; 2025 LI y PI: una contraseña robusta según el CCN-CERT; 2025 PI: el mínimo privilegio; 2026: qué no es una metodología de riesgos.

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#1.3 Conceptos de riesgo|B4-T5 › 1.3 Conceptos de riesgo]]**

| Concepto | Definición |
|---|---|
| **Activo** | Recurso a proteger. Información y servicios |
| **Amenaza** | Evento que pueda darse aprovechando una vulnerabilidad |
| **Vulnerabilidad** | Probabilidad de ocurrencia/materialización de una amenaza. Debilidad del sistema. Riesgo según probabilidad e impacto |
| **Impacto** | Daño producido por la ocurrencia de una amenaza |
| **Impacto acumulado** | Impacto sobre el activo y sobre los dependientes |
| **Riesgo** | F (Probabilidad × Impacto). Lo probable que es una amenaza junto con el impacto que tendría |
| **Salvaguarda** | Medida prevista para evitar/reducir el riesgo |
| **Riesgo potencial** | Riesgo **antes** de aplicar salvaguardas |
| **Riesgo residual** | Riesgo que queda **después** de haber aplicado salvaguardas |

- Realizar una **evaluación del impacto**: **RGPD Art. 35**, Evaluación de Impacto en Protección de Datos (ver [[Evaluación de Impacto relativa a la Protección de Datos (EIPD)]]).

> [!example] Gráfico "Riesgo según probabilidad e impacto" (PDF)
> Plano con probabilidad en el eje X e impacto en el eje Y, con cuatro zonas numeradas:
>
> | Zona | Posición | Lectura |
> |---|---|---|
> | 1 | Arriba a la derecha | Alta probabilidad y alto impacto (zona roja, riesgo máximo) |
> | 2 | Centro | Riesgo intermedio |
> | 3 | Abajo a la izquierda | Baja probabilidad y bajo impacto (zona verde) |
> | 4 | Arriba a la izquierda | Alto impacto, baja probabilidad |

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#1.1 Metodologías|B4-T5 › 1.1 Metodologías]]**

| Metodología | Contenido |
|---|---|
| **SGSI** (Sistemas de Gestión de la Seguridad de la Información) | **ISO/IEC 27001 y 27002**: basado en la estrategia de mejora continua **PDCA** (Plan → Do → Check → Act → ...) |
| **ENS** (Esquema Nacional de Seguridad) | De **obligado cumplimiento por la Admón Pública**. Análisis y gestión de riesgos. Métodos/herramientas: **MAGERIT** (herramienta de apoyo a Pilar y µPilar), OCTAVE, CRAMM, MEHARI, SP800-30, UNE 71504, EBIOS |
| **Common Criteria** (EAL 1-7) | Relacionados: ITSEC, CTCPSEC, TCSEC. Usado para la construcción del **eDNI** |
| Otras | ISM3, Cobit, SOGP, TLLJO, ITIL |

Ver el desarrollo legal del ENS en [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI]], [[NTI e ITS (desarrollo normativo del ENI y del ENS)]] y la herramienta [[Magerit, PILAR y µPILAR]]. Sobre el eDNI: [[DNI electrónico (DNIe)]].

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#6. Conexiones con otros temas|B4-T5 › 6. Conexiones con otros temas]]**

> [!complemento] CPD, ITIL, dispositivos móviles e ingeniería social (conocimiento general de Claude: no viene del PDF; INAP 2019, 2024 y 2025)
> - **ITIL**: **colección de buenas prácticas para la gestión de servicios de TI** (hoy ITIL 4, de AXELOS). No es una metodología de riesgos (eso es MAGERIT) ni una librería Java.
> - **Modalidades de gestión de dispositivos móviles:**
>   - **BYOD** (*Bring Your Own Device*): **el usuario usa su propio dispositivo** para trabajar.
>   - **CYOD**: el usuario elige entre los dispositivos que ofrece la empresa.
>   - **COPE**: el dispositivo es de la empresa, pero se permite el uso personal.
>   - **COBO**: el dispositivo es de la empresa y solo para trabajo.
> - **Mínimo privilegio** (ENS, RD 311/2022): **conceder a cada usuario únicamente los permisos estrictamente necesarios para sus funciones**. Ver [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI]].

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#🧩 Ampliación (10-12-2026)|B4-T5 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] NIS2, CVSS y control de acceso · conocimiento general de Claude
> | Vulnerabilidades | Qué es |
> |---|---|
> | **CVE** | Identificador de **una vulnerabilidad concreta** (CVE-año-número) |
> | **CWE** | **Tipo** de debilidad |
> | **CVSS** | **Gravedad** de 0 a 10: baja 0,1–3,9 · media 4,0–6,9 · alta 7,0–8,9 · **crítica 9,0–10** |
> | **KEV** | Catálogo de CISA con las que **ya se están explotando** |

> [!complemento]- 🔒 Lo preguntó el INAP en 2024–2026 y no está en tu nota (plegado: son exámenes que tienes reservados)
> - 2025 LI: NVD es una base de datos de vulnerabilidades (las otras opciones: UTM, CVDB y SCAP).
> - 2025 LI y PI: según el CCN-CERT, un requisito para una contraseña robusta es usar frases cortas sin sentido.
> - 2026 LI: OCTAVE, MAGERIT y NIST SP 800-30 son metodologías de riesgos; PRICE3 no.

> [!example]- Preguntas reales (8; las 4 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 85** · ¿Cómo se llama la causa potencial de un incidente que puede causar daños a un sistema de información o a una organización? → **Amenaza**
> - **2019 LI nº 67** · Indique cuál de las siguientes opciones se corresp onde con el concepto de ITIL: → **Es una colección de mejores prácticas de gestión de servi cios de tecnologías de la información.**
> - **2019 LI nº 76** · ¿Qué modalidad de gestión de dispositivos móviles se basa en permitir al usuario usar su propio dispositivo personal para tareas profesionales o educativas? → **BYOD**
> - **2019 PI nº 50** · En el contexto de la gestión de dispositivos móvil es, qué significan las siglas BYOD: → **Bring Your Own Device.**

### 11. Ataques: phishing y variantes, pharming, spoofing, sniffing, DDoS, malware

*B4-T5 · salió en 2018 · 2019 · 2024 · 2025 · 7 preguntas en la 1ª parte · 4 en el Supuesto II*

> [!tip] Ya lo estudias en otro bloque
> - [[B3 - T8 ACCESIBILIDAD|B3-T8]]: ataques web: clickjacking, XSS y CSRF (lo estudias en el B3)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: el clickjacking secuestra los clics dirigidos a un sitio aparentemente inocente y los redirige a otro.
> - 2019 PI: Ryuk es un ransomware.
> - 🔒 2024 LI: qué es cada ataque (sniffing, spoofing, DDoS, escaneo de puertos); 2024 LI y PI: el ataque por llamadas telefónicas; 2024 LI: el señuelo para atacantes (está en la ficha de seguridad perimetral); 2025: en qué consiste el pharming.

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#Ataques y otras amenazas|B4-T5 › Ataques y otras amenazas]]**

| Amenaza | Descripción |
|---|---|
| **Hoaxes** | Bulo, mensaje que da falsas advertencias |
| **SQL Injection** | Ejecución de código SQL no autorizado por falta de validación en entradas de una app web. Herramienta para probarlo: sqlmap (ver [[B3 - T3 SQL]]) |
| **Eavesdropping** | Escuchar en secreto conversaciones privadas |
| **XSS** (Cross Site Scripting) | Permite a una tercera persona inyectar en páginas web código javascript malicioso. **CSP** (Content Security Policy) es una técnica de seguridad que evita XSS restringiendo los orígenes de los contenidos |
| **Hijacking** | Robo de una sesión ya iniciada |
| **Phishing** | Suplantación de identidad. Ej: al recibir un email supuestamente del banco. **QRishing** utiliza códigos QR |
| **Pharming** | Vulnerabilidad en servidores DNS. Tipo de phishing que redirige tráfico web, redirigiendo un dominio a otra IP |
| **Spoofing** | Suplantación de identidad |
| **DoS** | Denegación de Servicio. **Teardrop** (fragmentación IP). Técnicas de inundación o *flooding*: **SYN flood**, **ICMP Flood / Smurf**, **UDP Flood** |
| **DDoS** | Denegación de Servicio Distribuido. **Botnets**: redes de equipos infectados (bots/zombies) |

> [!tip] Pharming vs Phishing
> Phishing engaña al usuario (email, QR); pharming ataca la resolución DNS para que un dominio legítimo lleve a otra IP sin que el usuario haga nada raro.

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#6. Conexiones con otros temas|B4-T5 › 6. Conexiones con otros temas]]**

> [!complemento] CPD, ITIL, dispositivos móviles e ingeniería social (conocimiento general de Claude: no viene del PDF; INAP 2019, 2024 y 2025)
> - **Variantes de phishing:**
>
>   | Ataque | Canal o blanco |
>   |---|---|
>   | **Vishing** | **Llamadas telefónicas** (*voice*) |
>   | **Smishing** | **SMS** |
>   | **Whaling** | Directivos («peces gordos») |
>   | *Spear phishing* | Una persona u organización concreta |
>   | **Pharming** | Redirige a una web falsa manipulando el **DNS** o el fichero `hosts` |
>   | QRishing | Códigos QR |

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#Software malicioso (malware)|B4-T5 › Software malicioso (malware)]]**

| Tipo | Descripción |
|---|---|
| **Virus** | |
| **Gusanos** | Se duplica en RAM/RED sin ficheros |
| **Troyanos** | Administración remota |
| **Rootkits** | Permanece oculto con permisos de root |
| **Backdoor** | Acceso sin autenticación |
| **Spyware** | Recopila datos para venderlos a agencias de publicidad |
| **Ransomware** | Cifran archivos para pedir rescate |
| **Keylogger o stealers** | Roban información sensible |
| **Adware** | Muestran publicidad |
| **Rogue** | Hacen creer que el PC está infectado. Antivirus falso |

> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)
> - 2019 PI: Ryuk es un ransomware.

> [!example]- Preguntas reales (6; las 4 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 96** · Señale cuál de las siguientes descripciones se corresponde con la amenaza denominada "Clickjacking": → **Un usuario malicioso secuestra las pulsaciones de ratón dirigidas a un sitio aparentemente inocente y las redirige a otro sitio, engañando a usuarios de Internet.**
> - **2019 PI nº 42** · ¿Qué tipo de ataque lleva a cabo el virus Ryuk? → **Ransomware**

### 12. Correo: SMTP, POP3, IMAP, puertos y DNS (MX, SOA, DKIM)

*B4-T3.1 · salió en 2018 · 2019 · 2022 · 2024 · 2025 · 15 preguntas en la 1ª parte · 11 en el Supuesto II*

> [!tip] Ya lo estudias en otro bloque
> - [[B2 - T4.2 WINDOWS Y SISTEMAS OPERATIVOS MOVILES|B2-T4.2]]: Exchange ActiveSync (lo estudias en el B2)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 PI: IMAP = Internet Message Access Protocol. 2019 PI: SMTP = Simple Mail Transfer Protocol.
> - 2018 PI: SMTP es el que envía el correo entre servidores. 2019 LI: SMTP va del usuario a su servidor y entre servidores; POP3 o IMAP, del servidor de destino al destinatario.
> - 2018 LI: el comando POP3 que da el nº de mensajes y lo que ocupan es STAT; IMAP sobre TLS usa el 993; lo falso de ActiveSync es que use JSON.
> - 2022 LI y PI: Outlook no es un protocolo de correo.
> - 2019 LI y PI: el registro DNS con las características básicas del dominio y de su zona es el SOA.
> - 🔒 2024 LI: la ventaja de IMAP frente a POP3; 2024 PI: qué no es un protocolo de acceso al correo; 2025 PI: el registro que firma los correos del dominio y la función del DNS.

**De tu nota · [[B4 - T3.1 CORREO#1. Agentes del correo|B4-T3.1 › 1. Agentes del correo]]**

| Siglas | Nombre | Papel |
|---|---|---|
| **MUA** | Mail User Agent | Cliente de correo del usuario |
| **MTA** | Mail Transfer Agent | Servidor que transfiere el correo entre dominios |
| **MSA** | Mail Submission Agent | Recibe el envío de los MUA dentro de una organización |
| **MDA** | Mail Delivery Agent | Entrega el mensaje al buzón (spool) |
| **MAA** | Mail Access Agent | Da acceso al buzón al usuario (IMAP/POP3) |

- Una **MTA por cada dominio**. Las **MSA** se usan para gobernar en una organización el envío de mails, para distribuir y dividir de forma controlada el envío y no tumbar las MTAs.

- Si en el MAA hubiese un **webmail**, como OWA, no iría por IMAP/POP3 sino por **HTTP**.

**De tu nota · [[B4 - T3.1 CORREO#3.1 Comparativa de puertos|B4-T3.1 › 3.1 Comparativa de puertos]]**

| Protocolo | Función | Puerto | Puerto seguro |
|---|---|---|---|
| **POP3** (Post Office Protocol) | Recepción. Orientado a **descarga**. Muy simple | **110** | **995** |
| **IMAP** (Internet Message Access Protocol) | Recepción. **Carpetas en el servidor**, uso **online** | **143** | **993** |
| **SMTP** (Simple Mail Transfer Protocol) | Envío / transferencia | **25** y también **2525** | **587** (STARTTLS) y **465** (TLS implícita, SMTPS). El PDF daba el 465 por obsoleto; la RFC 8314 (2018) lo vuelve a recomendar |

**De tu nota · [[B4 - T3.1 CORREO#3.2 POP3 — comandos|B4-T3.1 › 3.2 POP3 — comandos]]**

| Comando | Qué hace |
|---|---|
| `USER texto` / `PASS texto` | Usuario y contraseña |
| `LIST` | Lista nº de mensajes y tamaño |
| `RETR nº mensaje` | Descarga el mensaje |
| `DELE nº mensaje` | **Marca** el mensaje para borrado |
| `STAT` | Muestra el total de mensajes y el tamaño |
| `QUIT` | Sale. **Si hago `DELE` y luego `QUIT`, borra** |

**De tu nota · [[B4 - T3.1 CORREO#5. Securización del correo|B4-T3.1 › 5. Securización del correo]]**

| Mecanismo | Nombre completo | Qué hace |
|---|---|---|
| **SPF** | Sender Policy Framework | Especifica **qué servidores están autorizados a enviar** correos en nombre del dominio. Se comprueban las **IPs autorizadas** en el **registro TXT** |
| **DKIM** | Domain Keys Identified Mail | Agrega una **firma digital** a cada correo que se envía desde su dominio. La **clave pública** está registrada en un **registro TXT** |
| **DMARC** | Domain-based Message Authentication, Reporting & Conformance | **Complementa a SPF y DKIM**. Indica **qué hacer** si los correos no pasan SPF o DKIM |
| **ARC** | Authenticated Received Chain | Verifica la autenticación de correo de los mensajes **reenviados** y los servidores de reenvío. **Añade cabeceras** |
| **DANE** | DNS-Based Authentication of Named Entities | Infraestructura **DNSSEC**. Usa los registros **TLSA**. Establece **canal seguro remitente-destinatario** |

> [!important] Qué registro DNS usa cada uno
> SPF → registro **TXT** (IPs autorizadas). DKIM → registro **TXT** (clave pública). DMARC → complementa a ambos (qué hacer si fallan). DANE → registro **TLSA** + DNSSEC.

**De tu nota · [[B4 - T3.1 CORREO#6.2 Tipos de registro|B4-T3.1 › 6.2 Tipos de registro]]**

| Registro | Función | Ejemplo del PDF |
|---|---|---|
| **A** | Direcciones IP correspondientes a tus dominios y subdominios | `www.example.com. 12879 IN A 93.184.216.34` |
| **PTR** | Búsqueda **inversa** (IP → nombre) | `34.216.184.93.in-addr.arpa. IN PTR ruinosa.com.` |
| **MX** | Especifica a un **MTA emisor** en qué MTA(s) deberían ser entregados los emails | `example.com. IN MX 10 mail1.example.com.` / `IN MX 20 mail2...` / `IN MX 30 mail3...` |
| **CNAME** | Redirecciones desde subdominios a otros dominios/subdominios. Una especie de **alias** | `www.example.net. CNAME www.example.com` |
| **TXT** | Almacenar info relacionada con tu dominio. Muy común: **SPF**, para prevenir ataques de *spoofing* | `gmx.es. IN TXT 14400 v=spf1 ip4:213.165.64.0/23 ip4:74.208.5.64/26 … ip4:82.165.159.0/24 -all` |
| **AAAA** | Mapea un nombre de dominio a la dirección **IPv6** del ordenador que aloja el dominio | `www.example.com. IN AAAA 2606:2800:220:1:248:1893:25c8:1946` |
| **SRV** | Indica qué **servicios** queremos ofrecer bajo nuestro dominio. Ejemplo: VoIP. No solo se usa CNAME para algunos servicios | Formato general: `_service._proto.name. TTL class SRV priority weight port target`. SIP: `_sip._tcp.example.com. 86400 IN SRV 0 5 5060 sipserver.example.com.`. Correo (MSA): `_submission._tcp.example.com. SRV 0 1 587 mail.example.com.` |
| **CAA** | **Restringir qué entidades pueden expedir certificados** para un dominio | `acme.com. CAA 0 issue "comodo.com"` / `acme.com. CAA 0 issue "letsencrypt.org"` |
| **SOA** | "Inicio De Autoridad": info importante sobre un dominio o zona: **email del administrador**, cuándo se actualizó por última vez, **tiempos de refresco, reintento, caducidad y TTL mínimo** | — |
| **TLSA** | TLS Authentication. Almacena las **huellas digitales de un certificado TLS/SSL** | — |

> [!important] Registros clave para el correo
> **MX** (a qué MTA entregar; el número menor = mayor prioridad, ver ampliación), **TXT** (SPF y clave pública de DKIM), **TLSA** (DANE), **SRV** (servicio `_submission._tcp` del MSA en el puerto 587), **PTR** (resolución inversa).

> [!example]- Preguntas reales (13; las 4 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 77** · ¿Cuál es el puerto por defecto usado por IMAP sobre TLS? → **993**
> - **2018 LI nº 78** · ¿Cuál de las siguientes opciones sobre el protocolo Exchange ActiveSync es FALSA? → **Consigue un mayor rendimiento gracias al empleo de JSON para la reducción del peso de los mensajes.**
> - **2018 LI nº 79** · En el protocolo de correo electrónico POP3, el comando que permite obtener información acerca del número de mensajes del servidor y lo que ocupan en total en bytes es: → **STAT**
> - **2018 PI nº 38** · ¿A qué se corresponden las siglas del protocolo IMAP? → **Internet Message Access Protocol.**
> - **2018 PI nº 39** · Seleccione entre los protocolos siguientes aquel que se emplea en el envío de correos electrónicos entre servidores de correo: → **SMTP**
> - **2019 LI nº 62** · Considerando que tanto en el punto de origen como en el punto de destino disponemos de un ordenador de usuario con un cliente de correo electrónico instalado y un servidor de correo electrónico, ¿qué papel juegan los protocolos SMTP, POP3 e IMAP durante el envío de uno de estos correos electrónicos? → **SMTP se usa desde el ordenador del usuario de origen al servidor de correo electrónico en el origen, así como desde el servidor de origen al servidor de destino. POP3 o IMAP se usan desde el servidor de correo en el destino hasta el ordenador del destinatario, para enviarle el mensaje cuando se conecte.**
> - **2019 LI nº 75** · ¿Cuál de los siguientes registros DNS proporciona información sobre las características básicas del dominio y de la zona en la que se encuentra? → **SOA**
> - **2019 PI nº 38** · El protocolo SMTP es acrónimo de: → **Simple Mail Transfer Protocol.**
> - **2022 LI nº 66** · ¿Cuál de los siguientes NO es un protocolo de correo electrónico? → **Outlook**

### 13. VPN: PPTP, L2TP, IPSec, TLS, AAA y WireGuard

*B4-T9, B4-T6.1 · salió en 2018 · 2019 · 2022 · 2026 · 9 preguntas en la 1ª parte · 5 en el Supuesto II*

> [!tip] Ya lo estudias en otro bloque
> - [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI|B1-T8]]: la serie 800 de guías CCN-STIC (lo estudias en el B1)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI (reserva): L2TP = Layer 2 Tunneling Protocol.
> - 2018 LI: OpenVPN no es compatible con IPSec, IKE, PPTP ni L2TP.
> - 2019 LI: «P2TP» no se usa en las VPN de nivel de enlace.
> - 2022 LI: KSEC no es un protocolo de cifrado de VPN (las otras opciones: PPTP/MPPE, IPSec y L2TP/IPSec).
> - 2022 PI: AAA = Autenticación, Autorización y Contabilización; la VPN de nivel de transporte usa sobre todo TLS.
> - 🔒 2026: qué es VPLS, el túnel que recomienda el CCN-CERT y el estándar de seguridad en la capa de enlace (este, en la reserva).

**De tu nota · [[B4 - T9 SEGURIDAD EN REDES Y VPN#2. VPN (Red Privada Virtual)|B4-T9 › 2. VPN (Red Privada Virtual)]]**

Extensión de una LAN a través de una red pública. Reduce los costes al no necesitar líneas dedicadas. Ofrece mecanismos de **confidencialidad, integridad y autenticación (CIA)**. Referencia: **Guía CCN 836**.

| Tipo de VPN | Descripción (PDF) |
|---|---|
| De acceso remoto | Integración de un equipo de un empleado en la red de la organización |
| De sitio a sitio | Integración de sedes de una organización. De router a router |
| De equipo a equipo | No se tiene acceso a las redes a las que pertenezcan los equipos |

Diagramas del PDF: VPN de acceso remoto (equipo cliente remoto con software VPN → Internet → firewall → concentrador VPN) y VPN de sitio a sitio (concentradores VPN con firewall en cada sede unidos a través de Internet).

**De tu nota · [[B4 - T9 SEGURIDAD EN REDES Y VPN#2.1 Protocolos de tunneling|B4-T9 › 2.1 Protocolos de tunneling]]**

No son punto a punto al atravesar Internet. Son **estáticos**, al ser siempre los mismos extremos.

##### VPN sitio a sitio

- **Familia IPSec** (ver sección 3).
- **GRE**: protocolo para encapsular datos. IP protocol **47**. **No seguro**. Usado con otros para dar seguridad. El payload de GRE es el paquete IP de tráfico privado. GRE va sobre paquete IP con IPs públicas porque atraviesa Internet. Podría llevar IPv4 dentro e IPv6 fuera o al revés.

##### VPN de acceso remoto

| Protocolo | Nivel | Descripción (PDF) |
|---|---|---|
| PPTP | 2 (enlace) | Encripta y autentica. Para encriptar usa la extensión MPPE. Usa GRE |
| L2F | 2 (enlace) | Encripta y autentica. No encripta por sí solo |
| L2TP / IPSec | 2 (enlace) | Encriptación y autenticación. Encripta con IPSec. Sobre UDP |
| SSL/TLS | Transporte | Producto: OpenVPN |
| SSTP | — | Usa SSL |
| SSH | Aplicación | — |
| WireGuard | Red | App y protocolo. Trabaja a nivel de red |

- PPTP, L2F y L2TP son **no seguros** porque eran líneas dedicadas. Nivel de enlace.
- **SSL, SSH y SSTP usan menos overhead**.
- Diagrama del PDF: encapsulado L2TP: cabeceras nuevas del túnel (Ethernet, IP, UDP, L2TP) delante del paquete original (Ethernet Header, IP Header, TCP Segment, Data), que pasa a ser el *tunnel payload*.

Para SSH como túnel ver [[Túneles SSH (-L y -R)]]; para TLS ver [[B4 - T8 HTTP SSL TLS]].

**De tu nota · [[B4 - T9 SEGURIDAD EN REDES Y VPN#3.1 Protocolos|B4-T9 › 3.1 Protocolos]]**

| Protocolo | IP Protocol | Qué asegura | Detalles (PDF) |
|---|---|---|---|
| AH (*Authentication Header*) | **51** | Integridad, autenticación de origen y evita ataques de *replay* (playback/repetición/reinyección) | En el datagrama se incrusta una cabecera para meter seguridad. Los 2 routers deben tener la misma clave |
| ESP (*Encapsulating Security Payload*) | **50** | Confidencialidad, integridad y autenticación de origen | Cifra el payload con AES. Podría configurarse sin cifrado, solo para autentificar, pero está desaconsejado |
| IKE / ISAKMP / OAKLEY / IKE2 (*Internet Key Exchange*) | — | Intercambio de claves | Ver más abajo |

**IKE / ISAKMP / OAKLEY / IKE2**: protocolos para el intercambio de claves (DH – Diffie-Hellman), intercambio de opciones criptográficas entre pares, autenticación entre pares (funciona tanto con certificados X.509 como con una *pre-shared key*) y gestión de las **Asociaciones de Seguridad** (*Security Association*, SA) en cada dirección de la comunicación.

> [!tip] Números a memorizar
> AH = IP protocol 51 (A de "Authentication", sin cifrar). ESP = IP protocol 50 (cifra). GRE = IP protocol 47.

**De tu nota · [[B4 - T9 SEGURIDAD EN REDES Y VPN#🧩 Ampliación (10-12-2026)|B4-T9 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] Cifrado wifi, MACsec y operaciones de seguridad · conocimiento general de Claude
> | Concepto | Qué recordar |
> |---|---|
> | **ChaCha20-Poly1305** | Cifrado autenticado que usan **WireGuard** y TLS 1.3 |
> | **MACsec (802.1AE)** | Cifra en **capa 2**, salto a salto. 802.1X solo **autentica** |

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#🧩 Ampliación (10-12-2026)|B4-T6.1 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] Cableado, fibra y módulos · conocimiento general de Claude
> | Elemento | Qué recordar |
> |---|---|
> | **VPLS** | Une sedes por MPLS como si fueran una **misma LAN** (capa 2) |

> [!example]- Preguntas reales (9; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI reserva nº 3** · ¿Cuál de las siguientes afirmaciones es correcta? → **L2TP se refiere a Layer 2 Tunneling Protocol.**
> - **2018 LI nº 98** · ¿Cuál de las siguientes opciones es cierta con respecto a los protocolos IPSec, PPTP y OpenVPN? → **El protocolo OpenVPN no es compatible con IPSec, IKE, PPTP y L2TP.**
> - **2019 LI nº 78** · En relación con las VPN de nivel de enlace, ¿cuál de los siguientes protocolos NO se utiliza para la implementación de dicha VPN? → **P2TP (Point two Tunneling Protocol).**
> - **2022 LI nº 78** · Entre los protocolos que puede usar una VPN para proporcionar cifrado NO se encuentra: → **KSEC 1.1**
> - **2022 PI nº 41** · Los protocolos AAA se descomponen en tres procesos entrelazados. Señale la respuesta correcta: → **Autenticación, Autorización, Contabilización.**
> - **2022 PI nº 50** · De los siguientes protocolos de seguridad, indique cuál es el más empleado por las VPN de nivel de transporte: → **TLS**

### 14. Medios de transmisión: par trenzado, fibra, atenuación y diafonía

*B4-T6.1 · salió en 2018 · 2022 · 2024 · 2025 · 7 preguntas en la 1ª parte*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: los medios no guiados necesitan dispositivos que emitan o capten la señal.
> - 2018 PI: la fibra monomodo usa las longitudes de onda de 1310 y 1550 nm.
> - 2022 LI: lo incorrecto de la fibra óptica plástica (POF) es que tenga un núcleo menor que la tradicional.
> - 2022 PI: el UTP no tiene ningún apantallamiento (FTP y STP sí).
> - 🔒 2024 LI: la categoría de cable de 10 Gbps (anulada); 2024 PI: la inducción de corriente entre pares vecinos; 2025 PI: la pérdida de energía de la señal.

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#10. Medios de transmisión|B4-T6.1 › 10. Medios de transmisión]]**

Un medio de transmisión es el material o soporte que compone el canal por el que se envían datos. Según la necesidad de soporte físico:

| Guiados | No guiados |
|---|---|
| Señales eléctricas u ópticas (coaxial, par trenzado, fibra óptica) | Radioeléctricas: radiofrecuencia (regulado por ley), microondas (directa), infrarrojos (IrDA) |

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#10.4 Adaptadores de conexión|B4-T6.1 › 10.4 Adaptadores de conexión]]**

> [!complemento] POLAN y medios no guiados (conocimiento general de Claude: no viene del PDF; INAP 2018 y 2022 PI)
> - **Medios guiados frente a no guiados:**
>   - Los **guiados** confinan la señal en un medio físico (par trenzado, coaxial, fibra).
>   - Los **no guiados** (radio, microondas, infrarrojos) la transmiten por el aire y **necesitan antenas u otros dispositivos que emitan y capten la señal**.

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#10.2 Par trenzado|B4-T6.1 › 10.2 Par trenzado]]**

- Conector **RJ-45** hasta categoría 6; **GG-45** para categoría 7.

- La calidad marca la atenuación y la diafonía.

| Tipo | Descripción | Cat. (según PDF) |
|---|---|---|
| UTP (Unshielded Twisted Pair) | Los pares no tienen ningún tipo de cobertura; son los que peor aíslan las interferencias | 1 |
| STP (Shielded Twisted Pair) | Blindaje individual en cada par, mejorando la protección frente a la diafonía. Conectores RJ-49 y RJ-45 | 2 |
| FTP (Foiled Twisted Pair) | Apantallado exterior para el conjunto de cables, de aluminio y plástico. A veces los pares están separados entre sí por un núcleo de plástico | 3 |
| SFTP (Screened Foiled Twisted Pair) | Mismo apantallamiento que FTP y además una malla metálica que refuerza la protección exterior (se conecta a tierra para descargar ondas electromagnéticas) | 6a |
| SSTP (Screened Shielded Twisted Pair) | Blindaje individual de aluminio en cada par y además apantallado y blindado en el exterior con malla metálica: soporta mayores distancias y transferencias | 7 |

- **Categorías**: Norma **TIA/EIA 568**; establece prestaciones específicas para los cables y los elementos de interconexión, siendo necesario que todos pertenezcan a la misma categoría. Color sólido con el mismo color pero rayado.

- **Clase**: **ISO/IEC 11801**; establece prestaciones para el conjunto de los elementos intervinientes en una conexión. Es posible establecer una correlación entre categorías y clases.

| Categoría | Velocidad máx. | Clase | Comentario |
|---|---|---|---|
| 5e | 1 Gbps – 100 m | D | No se usa. Puede llegar a 2.5 Gbps |
| 6 | 10 Gbps – 55 m | E | |
| 6a | 10 Gbps – 100 m | EA | No reconocido en TIA, sí en ISO |
| 7 | 10 Gbps – 100 m | F | No reconocido en TIA, sí en ISO |
| 7a | 10 Gbps – 100 m | FA | |
| 8.1 y 8.2 | 40 Gbps – 30 m | | |

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#Ventanas de transmisión|B4-T6.1 › Ventanas de transmisión]]**

Ventanas: rangos de longitud de onda donde la atenuación por km es pequeña.

| Ventana | Longitud de onda | Uso |
|---|---|---|
| 1ª | 850 nm | Se sigue usando, pero principalmente en redes de área local |
| 2ª | 1310 nm | Se estandariza como **banda O** (Original). Redes de área extensa |
| 3ª | 1550 nm | Estandarizada como **banda C** (Conventional). Suele usarse en transmisiones de 80 km o más. Bandas S, C y L. Banda U de 1600 nm |

El gráfico de atenuación del PDF marca además las bandas E (Extended), S (Short), C (Conventional), L (Long) y U (Ultra-long) y la curva de fibra multimodo frente a monomodo.

- **Pico de agua**: atenuación producida por la absorción de agua de la fibra (ion hidroxilo OH). Hoy se ha suavizado mucho, igual que para las ventanas L y U, gracias a los nuevos procesos de fabricación.

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#6.3 Conceptos de una señal e impedimentos de transmisión|B4-T6.1 › 6.3 Conceptos de una señal e impedimentos de transmisión]]**

| Concepto | Descripción |
|---|---|
| Longitud de onda | Distancia entre dos puntos equifásicos consecutivos de la misma |
| Frecuencia | Número de oscilaciones por segundo (hercios) |
| Interferencia | Superposición de señales que forman otra diferente |
| Diafonía o crosstalk | Tipo especial de interferencia: parte de una señal de un circuito se acopla en otro próximo (acoplamiento de señal; un hilo molesta al otro dentro de un cable) |
| Diafonía NEXT (Near-end crosstalk) | Dentro del mismo cable |
| Power-Sum NEXT | Varios pares trenzados molestan a un par dentro del mismo cable |
| Diafonía Alien | Interferencia por la cercanía de **otros cables de red** (por ejemplo en los racks de planta); puede provocar atenuación de las señales originales |
| Ruido | Señal externa que se suma a la transmitida corrompiéndola; si es elevado la comunicación puede resultar ininteligible. Acoplamiento externo. Se mide la relación señal/ruido en decibelios (dB) |
| Desfase | Consecuencia de las diferentes velocidades de propagación de las frecuencias que forman una señal (o de alguna de sus componentes) |
| Atenuación | Pérdida de potencia de la señal transmitida. Aumenta con la frecuencia y con la distancia recorrida |

> [!important] Amplificador vs repetidor
> El **amplificador** amplifica la señal **y el ruido**. El **repetidor** interpreta la señal y la **regenera**, limpiándola de ruido.

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#🧩 Ampliación (10-12-2026)|B4-T6.1 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] Cableado, fibra y módulos · conocimiento general de Claude
> | Elemento | Qué recordar |
> |---|---|
> | **POF** | Fibra de **plástico** |

> [!example]- Preguntas reales (7; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 82** · Señale la correcta en cuanto a los medios de transmisión: → **En los medios de transmisión no guiados es necesario el uso de dispositivos que emitan o capten la señal.**
> - **2018 PI nº 42** · Indique qué longitudes de onda son las apropiadas para utilizar con fibra monomodo: → **1310 y 1550 nm.**
> - **2022 LI nº 72** · Cuál es la respuesta INCORRECTA acerca de la fibra óptica plástica (POF): → **Ofrece un núcleo conductor menor que el de la fibra tradicional.**
> - **2022 PI nº 44** · ¿Cuál de estos tipos de cable NO ofrece ningún tipo de apantallamiento? → **UTP**

### 15. SSL/TLS: versiones, handshake y certificados

*B4-T8 · salió en 2018 · 2019 · 2022 · 2025 · 7 preguntas en la 1ª parte · 6 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: HelloRequest no es un mensaje de TLS 1.3 (ServerHello, HelloRetryRequest y ClientHello sí).
> - 2018 PI: en TLS 1.3 el handshake lo inicia el cliente.
> - 2019 LI: la última versión estable es TLS 1.3.
> - 2022 LI y PI: el navegador necesita la clave pública del certificado del sitio. 2022 PI: el certificado no contiene la clave privada.
> - 🔒 2025: la ventaja técnica de TLS 1.3 frente a TLS 1.2.

**De tu nota · [[B4 - T8 HTTP SSL TLS#5. SSL/TLS|B4-T8 › 5. SSL/TLS]]**

SSL/TLS (versiones TLS 1.2 y TLS 1.3) se usa para cifrar un canal HTTP (HTTPS), FTP (FTPS), email (SMTP, IMAP, POP3), LDAP (LDAPS), etc.

**De tu nota · [[B4 - T8 HTTP SSL TLS#5.3 Handshake de SSL/TLS|B4-T8 › 5.3 Handshake de SSL/TLS]]**

| Paso | Trama | Contenido |
|---|---|---|
| 1 | Cliente → Servidor: `client-hello` | Versión SSL, nº aleatorio, extensiones. Lista de *cipher suites*: lista de algoritmos de cifrado que el cliente sabe manejar (simétrico para cifrar el canal, asimétricos para cifrar la clave simétrica y el algoritmo para calcular la MAC) |
| 2 | Servidor → Cliente: `server-hello` | *Cipher suite* elegida (ejemplo: `TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA_256`), certificado del servidor, nº aleatorio, Session ID, lista de CA que reconoce, extensiones. Se valida el certificado del servidor |
| 3 | Cliente → Servidor: intercambio PRE-master | Clave *pre-master* cifrada con la clave pública del servidor |
| 4 | Generación del *master secret* | Servirá para generar la clave simétrica de sesión |
| 5 | `Finished` | Cliente y servidor ya tienen la clave simétrica y se puede cifrar el canal |

> [!important] Por qué funciona
> Como en el certificado del servidor viene la clave pública, el cliente puede mandar cifrada la clave simétrica y solo el servidor podrá descifrarla con su clave privada. Ver [[Criptografía asimétrica (clave pública y privada)]] y [[Certificado TLS-SSL (X.509)]]. Para servir varios certificados en una misma IP: [[SNI (Server Name Indication)]].

**De tu nota · [[B4 - T8 HTTP SSL TLS#9. Estándares PKCS (Public-Key Cryptography Standards)|B4-T8 › 9. Estándares PKCS (Public-Key Cryptography Standards)]]**

> [!complemento] Mensajes del handshake de TLS 1.3 y contenido del certificado (RFC 8446 y conocimiento general de Claude; INAP 2018, 2022 PI y 2025)
> - **Mensajes del handshake en TLS 1.3 (RFC 8446):**
>   - **ClientHello**, **ServerHello** y **HelloRetryRequest** (el servidor pide otro ClientHello con otro grupo de claves).
>   - **HelloRequest ya no existe en TLS 1.3**: era de TLS 1.2. Es la respuesta de «cuál NO es».
> - **Ventaja principal de TLS 1.3**: completa el handshake en **un solo viaje de ida y vuelta (1-RTT)**, frente a los 2-RTT de TLS 1.2, y permite **0-RTT** al reanudar una sesión con PSK. Sigue usando certificados.

**De tu nota · [[B4 - T8 HTTP SSL TLS#7.2 Campos más importantes|B4-T8 › 7.2 Campos más importantes]]**

| Campo | Contenido (PDF) |
|---|---|
| Versión | — |
| Número de serie | — |
| Id del algoritmo usado por la CA para firmar | — |
| Emisor | CA que lo emite. No todos los navegadores reconocen todas las CA |
| Validez | — |
| Sujeto | Para quién se emite. Dominio. **SAN** (*Subject Alternative Name*): se expide para un dominio principal y otros dominios asociados. **Wildcard**: se expide para un dominio y todos sus subdominios, como `*.loquesea.com`. Ejemplo: loquesea.com, correo.loquesea.com, ftp.loquesea.com, etc. |
| Algoritmo de la clave pública del sujeto | — |
| Clave pública del sujeto | — |
| Firma digital | Creada por la CA. Se hace un hash de todo lo anterior (I) y luego se cifra (C) con la clave privada de la CA para asegurar la autenticidad (A) de la CA |

> [!example]- Preguntas reales (6; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 94** · De acuerdo al RFC 8446, ¿cuál de las siguientes opciones NO representa uno de los tipos de mensajes mediante los que TLS v 1.3 negocia los parámetros de seguridad de la conexión? → **HelloRequest**
> - **2018 PI nº 50** · En un protocolo de conexión TLS v1.3, ¿quién inicia la conexión en el proceso Handshake? → **El cliente.**
> - **2019 LI nº 68** · ¿Cuál es la última versión estable del protocolo T LS? → **TLS 1.3**
> - **2022 LI nº 76** · ¿Qué parte de un certificado de sitio web necesita un navegador para establecer una conexión segura HTTPS? → **La clave pública del certificado del sitio web, para que el navegador descifre los mensajes enviados por ese sitio web.**
> - **2022 PI nº 47** · ¿Qué información NO contiene un certificado SSL/TLS? → **La clave privada.**

### 16. Virtualización: hipervisor tipo 1 y tipo 2

*B4-T3.2.1 · salió en 2018 · 2022 · 2025 · 2026 · 6 preguntas en la 1ª parte*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 PI: el hipervisor que se comporta como un programa más sobre el sistema operativo es el de tipo 2.
> - 2018 LI: PowerVM es una solución de virtualización.
> - 2022 LI: lo falso es que la virtualización obligue a invertir más en hardware específico.
> - 🔒 2025 y 2026: qué caracteriza al hipervisor de tipo 1; 2026: un ejemplo de tipo 1.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#1. Concepto de virtualización|B4-T3.2.1 › 1. Concepto de virtualización]]**

- Camino: **FÍSICO → VIRTUAL → CLOUD**.
- Una virtualización es una **abstracción**: algo que no existe pero simula serlo.
- Se crea mediante una **capa de abstracción (SW)**, para una serie de recursos HW (CPU, memoria, red, etc.), incluso del SO, la posibilidad de **multiplexarlos** entre varios clientes. Permite crear **máquinas virtuales** y repartir/multiplexar los recursos HW para que parezca que tenemos varias máquinas (lógicas).
- Ese SW es el llamado **Hipervisor** o **VMM** (*Virtual Machine Monitor*).

| Ventaja de la virtualización | Explicación |
|---|---|
| Optimización del uso del HW | Se aprovecha mejor el hardware |
| **Aislamiento** entre máquinas | Si cae una no afecta a las otras |
| Mejor aprovisionamiento y administración del entorno | Amplías y reduces los recursos **bajo demanda** |

> [!important] Virtualización vs Cloud
> La principal característica de **Cloud** es la **gestión de la demanda y tarificación por consumo**, con sistemas de **autoescalado** por si aumenta la demanda. En la virtualización te podías quedar sin recursos; en Cloud es casi imposible.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#Hipervisor tipo 1 vs tipo 2|B4-T3.2.1 › Hipervisor tipo 1 vs tipo 2]]**

> [!note] Esquema del PDF (diagrama)
> **Tipo 1**: `MV | MV` (cada una con `APP` y `SO`) → `HIPERVISOR` → `HARDWARE`. Ejemplos: **KVM / Hyper-V / XEN**, **VMware ESX**, **XCP-ng**.
> **Tipo 2**: `MV | MV` (cada una con `APP` y `SO`) → `HIPERVISOR` → `SIST. OPER.` → `HARDWARE`. Ejemplos: **VMware Player**, **VirtualBox**, **Parallels (Mac)**.

| | Tipo 1 | Tipo 2 |
|---|---|---|
| Se sitúa sobre | El **hardware** directamente | Un **sistema operativo** (que a su vez está sobre el HW) |
| Ámbito | Mezcla y optimización del HW y SO del tipo 2, **diseño orientado a la virtualización** | **Doméstico** (menos optimizado) |
| Productos | KVM / Hyper-V / XEN, VMware ESX, XCP-ng | VMware Player, VirtualBox, Parallels (Mac) |

> [!important] Trampa: Hyper-V
> **Hyper-V se instala sobre Windows y parecería que es de Tipo 2, pero se sitúa encima del HW, por debajo del SO** → es de **Tipo 1**.

> [!complemento] Complemento · Conocimiento general (Claude): sinónimos, productos, paravirtualización, anillos y emulación
> - **Sinónimos**: tipo 1 = **nativo**, ***bare metal*** (metal desnudo), *unhosted*; tipo 2 = ***hosted***, **alojado**. **Híbrido**: SO anfitrión + hipervisor que unas veces va directo al hardware y otras usa los servicios del anfitrión. Lo más próximo al hardware: en el tipo 1, el hipervisor; en el tipo 2, el SO anfitrión.
> - **Más productos**: tipo 1 = VMware **ESXi** y **vSphere** (suite: ESXi + vCenter), **Citrix Hypervisor** (antes XenServer), **Oracle VM** (Server, basado en Xen), **Proxmox VE** (libre, KVM + LXC), **RHEV** (KVM). Tipo 2 = VMware **Workstation**/Player y **Fusion** (Mac), **Parallels Desktop** (Mac; de la empresa Parallels, no de VMware), **VirtualBox**, **QEMU**. **KVM** = *Kernel-based Virtual Machine*: módulo **`kvm.ko`**, en Linux desde la **2.6.20**, libre; lo creó Qumranet, que compró Red Hat. **Xen** nació en la Universidad de **Cambridge**; desde 2013 es el Xen Project de la Linux Foundation. **OpenStack** no es un hipervisor, sino una plataforma de nube que los gestiona. Propietarios: VMware, PowerVM (IBM).

> [!example]- Preguntas reales (6; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 74** · De las siguientes, ¿cuál es una solución de virtualización? → **PowerVM**
> - **2018 PI nº 37** · En el contexto de la virtualización de sistemas, indique cuál de los siguientes hipervisores se comportaría como un programa más ejecutándose sobre el sistema operativo instalado sobre la máquina real: → **Hipervisor tipo 2.**
> - **2022 LI nº 63** · Respecto a la virtualización de máquinas, indique la opción FALSA: → **Requiere aumentar la inversión en hardware específico para la virtualización.**

### 17. Herramientas del CCN-CERT y guías CCN-STIC

*B4-T5 · salió en 2018 · 2019 · 2022 · 2024 · 7 preguntas en la 1ª parte · 3 en el Supuesto II*

Sale en casi todas las convocatorias, y a veces también en el Bloque I (ENS): es de lo más rentable del bloque.

> [!tip] Ya lo estudias en otro bloque
> - [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI|B1-T8]]: LUCIA y las guías CCN-STIC de la serie 800 (lo estudias en el B1)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: MARTA analiza de forma automatizada ficheros que pueden tener un comportamiento malicioso.
> - 2019 LI: MARIA hace análisis estático de código dañino con varios motores antivirus y antimalware.
> - 2019 PI: CLAUDIA detecta amenazas complejas en el puesto del usuario.
> - 2022 PI: la guía CCN-STIC de «Seguridad en Redes Privadas Virtuales» es la 836.
> - 🔒 2024 LI: la herramienta de ticketing de incidentes del ENS; 2024 LI y PI: la herramienta que da visibilidad y control sobre la red.

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#2. Herramientas del CCN|B4-T5 › 2. Herramientas del CCN]]**

| Herramienta | Función |
|---|---|
| **ADA** | Plataforma de análisis avanzado de malware. Integra **MARIA** (multiantivirus) y **MARTA** (multisandboxing) |
| **AMPARO** | Implantación de seguridad y conformidad del ENS |
| **ANA** | Automatización y normalización de auditorías. Detección de vulnerabilidades, capacidad de vigilancia y saber superficie de exposición. Versiones: **ANA On Premise** (instalación independiente del resto de organismos) y **ANA Central** (nube privada) |
| **ANGELES** | Portal de formación en ciberseguridad |
| **ATENEA** | Web con desafíos de seguridad. Jugar y aprender |
| **CARLA** | Protección y trazabilidad del dato |
| **CARMEN** | Defensa de ataques avanzados/APT. Dispositivo situado en la **DMZ** que analiza el tráfico de red ([[DMZ (zona desmilitarizada)]]). Centro de Análisis de Registros y Minería de Eventos, destinada a los analistas de seguridad. Facilita la toma de decisiones e identifica amenazas en la organización. **IPS** |
| **CCNDroid** | Seguridad para Android |
| **CLARA** | Auditoría de cumplimiento ENS/STIC en sistemas Windows. Analiza las características de seguridad técnicas |
| **CLAUDIA** | Detección de amenazas complejas en el puesto de usuario |
| **microCLAUDIA** | Centro de vacunación |
| **ELENA** | Simulador de técnicas de cibervigilancia |
| **ELSA** | Exposición Local y Superficie de Ataque. Detecta vectores de ataque y analiza vulnerabilidades para reducir ciberataques |
| **EMMA** | Visibilidad y control sobre la red |
| **GLORIA** | Gestor de logs para responder ante incidentes y amenazas. **SIEM**. Se integra con CARMEN, REYES y LUCIA |
| **INES** | Informe Nacional del Estado de Seguridad. Portal que ofrece un conocimiento más rápido e intuitivo de su nivel de adecuación al ENS |
| **IRIS** | Muestra en tiempo real el estado de la ciberseguridad del sector público y a nivel nacional. Usa mapas interactivos |
| **LORETO** | Almacenamiento en la nube |
| **LUCIA** | Listado Unificado de Coordinación de Incidentes y Amenazas. Sistemas de Gestión Federada de Tickets. Tipos de ciberincidentes: propios del Organismo; del Sistema de Alerta Temprana de Red SARA (**SAT-SARA**, ver [[Red SARA]]); del Sistema de Alerta Temprana de Internet (**SAT-INET**) |
| **MÓNICA** | Gestión de eventos e información de seguridad. **NG SIEM** (Next Generation). Se integra con CARMEN, REYES y LUCIA |
| **OLVIDO** | Borrado seguro de datos |
| **metaOLVIDO** | Previene fugas de información y limpia metadatos e información sensible oculta en los ficheros ofimáticos publicados |
| **PILAR** | Análisis y Gestión de Riesgos siguiendo metodología de **Magerit** ([[Magerit, PILAR y µPILAR]]). Variantes: PILAR, PILAR Basic, µPILAR, **RMAT** (herramienta de configuración para consultores y grandes organizaciones). **EAR** (Entorno de Análisis de Riesgos) |
| **REYES** | Intercambio de información de ciberamenazas. Análisis de ciberincidentes y compartir información de ciberamenazas |
| **ROCIO** | Inspección de Operación. Auditoría de configuraciones de dispositivos de red |
| **VANESA** | Grabaciones y emisiones de vídeo en streaming. Formación y sensibilización |

> [!tip] Agrupar las herramientas del CCN
> - SIEM / gestión de eventos y logs: **GLORIA**, **MÓNICA** (ambos se integran con CARMEN, REYES y LUCIA).
> - Malware / amenazas: **ADA** (MARIA + MARTA), **CARMEN** (APT, en la DMZ), **CLAUDIA** / **microCLAUDIA** (puesto de usuario).
> - Incidentes: **LUCIA** (tickets federados), **REYES** (ciberamenazas), **IRIS** (estado nacional), **EMMA** (visibilidad de red), **CCNDroid** (Android).

> [!complemento] Complemento · Conocimiento general (Claude): matices de las herramientas del CCN y los CERT españoles
> - **CARMEN** vigila la **red** (APT); **CLAUDIA** es su complemento en el **endpoint** (sensores en los equipos; malware complejo y movimiento lateral); **microCLAUDIA** reparte **vacunas** contra el ransomware con un agente ligero para Windows.
> - **GLORIA** fue el SIEM del CCN; hoy el SIEM es **MÓNICA** (NG SIEM) y GLORIA queda como **gestor de logs**.
> - **EMMA** está discontinuada; queda su módulo **EMMA-VAR** (**V**igilancia en los **A**ccesos **R**emotos): comprueba la seguridad del equipo que se conecta por VPN y no lo deja entrar si no es seguro.

> [!example]- Preguntas reales (6; las 2 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 84** · La herramienta del CCN-CERT dedicada al análisis automatizado de ficheros que puedan tener un comportamiento malicioso se llama: → **MARTA**
> - **2019 LI nº 77** · La herramienta del CCN-CERT que permite realizar an álisis estático de código dañino a través de múltip les motores antivirus y antimalware para plataformas Windows y Linux es: → **MARIA**
> - **2019 PI nº 49** · ¿Cuál de las siguientes herramientas del CCN-CERT se utiliza para la detección de amenazas complejas en el puesto del usuario? → **CLAUDIA**
> - **2022 PI nº 49** · ¿Cuál de las siguientes Guias de Seguridad CCN-STIC trata sobre la “Seguridad en Redes Privadas Virtuales”? → **836**

### 18. IPv6: tipos de dirección (FF00::/8) y cabecera

*B4-T7.1 · salió en 2018 · 2019 · 2022 · 2025 · 8 preguntas en la 1ª parte · 1 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2019 LI, 2022 LI y 2022 PI: el prefijo de multicast en IPv6 es FF00::/8.
> - 2018 PI: el campo «Clase de tráfico» de IPv6 tiene 8 bits.
> - 2018 LI: RIPng es un protocolo de enrutamiento para IPv6.
> - 2022 PI (reserva): en ICMPv6, el mensaje de error «Paquete demasiado grande» es el tipo 2.
> - 🔒 2025 LI y PI: para qué sirve el campo Hop Limit.

**De tu nota · [[B4 - T7.1 TCP IP#6. Datagrama IPv6|B4-T7.1 › 6. Datagrama IPv6]]**

Las direcciones son de 128 bits frente a 32 de IPv4. Cabecera de 40 bytes (40 octetos), frente a 20 de IPv4. Host: 64 bits menos significativos.

Cabecera básica (diagrama): Ver, Traffic Class, Flow Label, Payload Length, Next Header (= UL, capa superior), Hop Limit, Source IPv6 Address, Destination IPv6 Address. Después, el Upper Layer (UL) Header y el Payload.

**De tu nota · [[B4 - T7.1 TCP IP#6.3 Sintaxis / compresión de direcciones|B4-T7.1 › 6.3 Sintaxis / compresión de direcciones]]**

- Se eliminan los 0 por la izquierda.

- Cambiar grupos seguidos de :0 por :: solo se puede hacer una vez. Lo habitual es comprimir el mayor grupo de ceros.

> [!complemento] Complemento · Conocimiento general (Claude): la ambigüedad del doble `::`, loopback e interoperabilidad
> - Link-local (FE80::/10) ≈ **APIPA** (169.254/16: no pasa ningún router); las **ULA** (FC00::/7) ≈ privadas 10/8, 172.16/12, 192.168/16. `2001:DB8::/32` = rango **de documentación**.

**De tu nota · [[B4 - T7.1 TCP IP#6.4 Tipos de direcciones|B4-T7.1 › 6.4 Tipos de direcciones]]**

Ya no existe broadcast. Loopback: IPv4 127.0.0.1 /8 y IPv6 ::1/128.

| Tipo | Prefijo | Características |
|---|---|---|
| Unicast Link-Local (no enrutable) | FE80::/10 | Autoconfiguración y descubrimiento de vecindario. ≈ direcciones APIPA. 10 bits de prefijo (FE 10-00 0000) + 54 ceros + 64 de interface. No tiene identificador de red al no ser enrutable |
| Unicast Unique-Local (enrutable en tu red) | FC00::/7 (F 110-0/1) | Antes llamado Site-Local. ≈ direcciones privadas. Se divide en 2 bloques: FD00::/8 (cuarto bit a 1) y FC00::/8 (sin uso definido, cuarto bit a 0). 7 prefijo + 1 + 40 random + 16 subred + 64 interface |
| Unicast Global (pública) | 2000::/3 | Las redes empiezan por 2 o por 3 (0010 o 0011). La subred son 16 bits o menos. 001 + prefijo global (3 + 45 bits) + subred (16) + interface ID (64) |
| Multicast | FF00::/8 | Grupo de interfaces. FF02::1 = todos los nodos (scope 02 = link local). FF02::2 = todos los routers (scope 02 = link local) |
| Anycast | (como unicast) | Un interface dentro de un grupo. Varios equipos pueden tener la misma IP y el router decide a quién le entrega la información. Se usa para sistemas de alta disponibilidad |

Formato de la dirección multicast (diagrama): 8 bits a 1 (0xFF) + 4 bits de flags (0 R P T) + 4 bits de ámbito (scope) + 112 bits de identificador de grupo.

> [!complemento] Complemento · Temario complementario (SISTEMAS/Sistemas y Sistemas(1)), revisado
> | Dirección | Nombre | Para qué |
> |---|---|---|
> | `FF01::1` | Todos los nodos, ámbito **interfaz** | No sale del propio equipo |
> | `FF02::1` / `FF02::2` | Todos los nodos / todos los routers del **enlace** | Sustituyen al broadcast; los routers no los reenvían |

> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)
> - 2022 PI (reserva): en ICMPv6, el tipo 2 es el error «Paquete demasiado grande» (Packet Too Big). Tu nota nombra el mensaje (en el NAT de IPv4), pero no su tipo.

> [!example]- Preguntas reales (7; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 87** · Indique cuál de las siguientes afirmaciones sobre RIPng es verdadera: → **Es un protocolo de enrutamiento para IPv6.**
> - **2018 PI nº 45** · En IPv6, el campo "Clase de Tráfico" tiene un tamaño de: → **8 bits.**
> - **2019 LI nº 72** · ¿Cuál es el prefijo para las direcciones multicast en el protocolo IPv6? → **FF00::/8**
> - **2022 LI nº 73** · ¿Cuál es el prefijo de dirección de Multicast en IPv6? → **FF00::/8**
> - **2022 PI reserva nº 5** · Señale cuál es el valor del campo Tipo del protocolo ICMPv6 cuyo mensaje de error es “Paquete demasiado Grande”: → **2**
> - **2022 PI nº 46** · ¿Cuál es la el prefijo de dirección de Multicast en IPv6? → **FF00::/8**

### 19. Gestión de red: SNMP, CMIP y FCAPS

*B4-T4 · salió en 2018 · 2019 · 2022 · 2026 · 7 preguntas en la 1ª parte · 1 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: los mensajes no solicitados que envían los agentes cuando ocurre algo son los Trap.
> - 2019 LI: la última versión de SNMP es la v3.
> - 2019 PI: SNMP es un protocolo de gestión de los dispositivos de una red; 2022 LI y PI: CMIP también.
> - 2022 LI: para recuperar datos voluminosos de una tabla MIB grande se usa GET BULK.
> - 🔒 2026: cuál de las cinco áreas de FCAPS es la falsa.

**De tu nota · [[B4 - T4 ADMON REDES#2.4 El protocolo (RFC 1157): PDUs|B4-T4 › 2.4 El protocolo (RFC 1157): PDUs]]**

Estructura del mensaje SNMP (diagrama del PDF): `IP header | UDP header | Versión | Community name | SNMP PDU`.

- **Community**: cadena de seguridad (≈ contraseña).

| Sentido | Puerto UDP | PDU | Función |
|---|---|---|---|
| Gestor → Agente | **161** | **Get** + **Response** (van de la mano) | Consulta de un valor y su respuesta |
| Gestor → Agente | **161** | **GetNext** | Da la información del siguiente OID. Ej: para navegar por una tabla. Usado por `snmpwalk` |
| Gestor → Agente | **161** | **Set** | Modificar un valor |
| Agente → Gestor | **162** | **Trap** | Alarma. Ej: si reinicias `snmpd` en la máquina monitorizada, manda un trap al gestor |

> [!important] Puertos
> El Gestor pregunta al **161** del Agente; el Agente avisa (trap) al **162** del Gestor. Truco: 161 = "consulta" (el agente escucha), 162 = "alarma" (el gestor escucha).

| Comando | Qué hace |
|---|---|
| `snmpget` | Usa consultas de recuperación simples, para obtener un objeto específico (OID – Object Identifier) |
| `snmpwalk` | Dado un primer OID, va recuperando lo que devuelve *GetNext Request* y con esa información podemos movernos por la tabla. Es como un recorrido en profundidad del árbol |

**De tu nota · [[B4 - T4 ADMON REDES#2.6 Versiones de SNMP|B4-T4 › 2.6 Versiones de SNMP]]**

| Versión | Características |
|---|---|
| **v1** | RFC 1155 (SMI), 1156 (MIB 1), 1157 (protocolo), 1213 (MIB 2). PDU Trap con formato propio |
| **v2c** | *Community based*. **Es la usada hoy día**. **Incompatible con la v1**. Amplía el modelo con la **RFC 2578** (SMI v2): nuevos tipos de datos, macro `NOTIFICATION-TYPE` y árbol core más completo con la rama MIB-2. Nuevas primitivas: GetBulk, SNMPv2-Trap, Inform, Report |
| **v3** | Añade **seguridad SSH** (según el PDF). No muy extendida porque da problemas de compatibilidad al ser tan reciente |

| Primitiva | Qué hace |
|---|---|
| **GetBulk** | Obtiene todo lo que cuelga de la rama. No hace GetNext, sino que es masivo |
| **SNMPv2-Trap** | Tramas tipo trap en la versión 2c |
| **Inform** | **Gestor-Gestor**. Sirve para comunicación entre Gestores |
| **Report** | No está definido aún su uso |

> [!note] Ampliación (conocimiento general, no viene del PDF)
> El PDF dice que SNMPv3 "añade seguridad SSH". Conviene saber que, en general, lo que añade SNMPv3 es autenticación y cifrado propios del protocolo (modelo de seguridad basado en usuario, USM), no el protocolo SSH de [[B4 - T1.2 ADMON SSOO - SSH]]. Para el examen, tener presente el enunciado del temario ("seguridad") y no confundir con la community de v1/v2c, que viaja en claro.

**De tu nota · [[B4 - T4 ADMON REDES#SNMP vs CMIP/CMIS|B4-T4 › SNMP vs CMIP/CMIS]]**

| Aspecto | SNMP | CMIP/CMIS |
|---|---|---|
| Pila | TCP/IP | OSI |
| Crear y borrar objetos | **No lo permite** (la estructura ya está definida por el estándar y por el fabricante) | **Permite borrar y crear** |
| Conexión | **No orientado a conexión** (UDP) | **Orientado a conexión** |
| Alarmas | Trap | *Event driven* (es como el Trap de SNMP) |

**De tu nota · [[B4 - T4 ADMON REDES#🧩 Ampliación (10-12-2026)|B4-T4 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] FCAPS y herramientas de monitorización · conocimiento general de Claude
> **FCAPS** (modelo de gestión de red de ISO): **F**allos, **C**onfiguración, **A** (*Accounting*, contabilidad), **P**restaciones y **S**eguridad.

> [!example]- Preguntas reales (6; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 81** · Dentro del protocolo SNMP v3, ¿cómo se denomina a los mensajes no solicitados por el administrador SNMP que remiten los agentes cuando ocurre algún evento inesperado? → **Trap**
> - **2019 LI nº 65** · ¿Cuál es la última versión del protocolo de admini stración de red SNMP? → **SNMP v3**
> - **2019 PI nº 40** · Indique cuál de los siguientes es un protocolo ori entado a la gestión de los dispositivos de una red: → **SNMP**
> - **2022 LI nº 67** · De los siguientes protocolos, ¿cuál se utiliza para administrar dispositivos de una red? → **CMIP**
> - **2022 LI nº 68** · ¿Cuál es el comando usado por el administrador SNMP que se utiliza para recuperar datos voluminosos de una tabla MIB grande? → **GET BULK**


## 🟠 Nivel 2 · Muy probable

### 20. Contenedores: Docker y Kubernetes

*B4-T3.2.1, B4-T3.2.2, B4-T3.3 · salió en 2022 · 2024 · 2025 · 2026 · 8 preguntas en la 1ª parte · 14 en el Supuesto II*

Los comandos de Docker salen en todos los Supuestos II (ps, ps -a, stop, kill, rm, pull…).

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2022 PI (reserva): LXC es una tecnología de virtualización en el nivel de sistema operativo para Linux.
> - 2022 LI: lo que identifica unívocamente a un objeto de Kubernetes va en metadata (las otras opciones: kind, spec y apiVersion).
> - 2022 PI: Kubernetes no provee ni adopta un sistema exhaustivo de mantenimiento, administración o corrección automática de errores.
> - 🔒 2024: tecnologías de contenerización; 2025 LI y PI: el comando de Docker que crea y arranca un contenedor; 2025: el componente de Kubernetes que decide en qué nodo va cada Pod; 2026: qué es Kubernetes.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#4. Virtualización ligera (contenedores)|B4-T3.2.1 › 4. Virtualización ligera (contenedores)]]**

- Ideal para **aplicaciones**. La virtualización **clásica** es para **servicios**, como Oracle, Correo, DNS, etc.

- **No existe hipervisor**: se sustituye por una capa de acceso al **kernel / gestor de contenedores**.

- Productos: **Docker** (fue el primero), **Podman**, **RKT**, **Mesos**, **LXC**, **OpenVZ**.

| | Máquina virtual (hipervisor) | Contenedor |
|---|---|---|
| Qué se virtualiza | HW (cada MV con su SO invitado completo) | **El kernel** (SO compartido del host) |
| Capa intermedia | Hipervisor | Capa de acceso al kernel / gestor de contenedores (Docker) |
| Uso ideal | **Servicios** (Oracle, correo, DNS) | **Aplicaciones**, servicios pequeños, distribuibles |

**De tu nota · [[B4 - T3.2.2 VIRTUALIZACION - DOCKER#1.2 Ciclo de vida de contenedores e imágenes|B4-T3.2.2 › 1.2 Ciclo de vida de contenedores e imágenes]]**

| Comando | Qué hace |
|---|---|
| `docker pull imagen` | Descarga una imagen del hub (**DockerHub**). Ej.: `docker pull jenkins` |
| `docker run imagen` | **Arranca un nuevo contenedor** en base a una imagen y devuelve su identificador (≈ hash) |
| `docker create NombreImagen` | **Crea** un contenedor pero **no lo arranca** |
| `docker start/stop id_del_contenedor` | Arrancar y parar un contenedor |
| `docker kill id_contenedor` | Hace el stop de forma **inmediata** |
| `docker build -t NombreImagen:TagImagen` | Crea una imagen a partir del fichero **Dockerfile** situado en el directorio actual |
| `docker attach id_del_contenedor` | Enlaza la salida, la entrada y el error al contenedor. Permite **conectarnos / unirnos** a un contenedor en ejecución. Ej.: `docker attach 07b0b6f434fe` |
| `docker exec` | **Ejecutar un comando contra un contenedor en ejecución**. Ej.: `docker exec -it centos bash` (entramos en el bash del contenedor) |
| `docker export` | Guarda un contenedor en un **tar**, hace un **backup** |
| `docker commit` | Crea una **imagen a partir de un contenedor** ya en ejecución |
| `docker rm id_del_contenedor` | **Borrar contenedor**. Ej.: `docker rm 9f215ed0b0d3` |
| `docker rmi id_de_la_imagen` | **Borrar imágenes**. Ej.: `docker rmi 7a86f8ffcb25` |

> [!important] Pares confundibles
> `docker rm` borra **contenedores**; `docker rmi` borra **imágenes**. `docker create` crea pero **no arranca**; `docker run` crea **y arranca**. `docker stop` vs `docker kill` (inmediato). `docker attach` (se engancha a la entrada/salida del contenedor) vs `docker exec` (ejecuta un comando nuevo dentro). `docker commit` = imagen desde contenedor; `docker export` = contenedor a tar (backup).

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#4.2 Orquestación: Kubernetes / Docker Swarm|B4-T3.2.1 › 4.2 Orquestación: Kubernetes / Docker Swarm]]**

Cuando hay **muchos contenedores y muchos nodos** donde distribuirlos (**orquestación**): **Kubernetes / Docker Swarm**. Permiten:

- Se instala en el **servidor central** y el agente **Kubelet** en los **nodos**.

**Pod**: agrupación de contenedores para administrarlos de forma agrupada. Se agrupan en una misma **IP** contenedores y volúmenes. **IP flotante**: una misma IP para varias máquinas o para varios contenedores.

**De tu nota · [[B4 - T3.2.2 VIRTUALIZACION - DOCKER#3.3 Glosario de Kubernetes|B4-T3.2.2 › 3.3 Glosario de Kubernetes]]**

| Concepto | Definición (según el PDF) |
|---|---|
| **Cluster** | Conjunto de máquinas **físicas o virtuales** y otros recursos utilizados por Kubernetes |
| **Nodo** | Una máquina física o virtual ejecutándose en Kubernetes donde los **pods pueden ser programados** |
| **Pod** | La **unidad más pequeña desplegable** que puede ser creada, programada y manejada por Kubernetes. Es un grupo de **uno o más contenedores**, con **almacenamiento compartido** entre ellos |
| **Replication Controller** | Se asegura de que el **número especificado de réplicas** del pod estén ejecutándose. Permite **escalar** fácilmente los sistemas y maneja la **re-creación de un pod** cuando ocurre un fallo |
| **Service** | **Abstracción** que define un conjunto de pods y la lógica para acceder a los mismos |

**De tu nota · [[B4 - T3.3 MICROSERVICIOS#7. Escalado|B4-T3.3 › 7. Escalado]]**

> [!complemento] Componentes de Kubernetes y beneficios de los microservicios (conocimiento general de Claude: no viene del PDF; INAP 2024 y 2025)
> | Dónde | Componente | Qué hace |
> |---|---|---|
> | **Plano de control** | **kube-apiserver** | La **API**: la puerta de entrada al clúster (`kubectl` habla con él) |
> | | **etcd** | Almacén **clave-valor** con **el estado** del clúster |
> | | **kube-scheduler** | **Decide en qué nodo se ejecuta cada Pod** según los recursos libres y las restricciones (respuesta de INAP 2025) |
> | | **kube-controller-manager** | Ejecuta los **controladores**, que llevan el estado real al deseado (réplicas, nodos caídos) |
> | **Cada nodo** | **kubelet** | Agente que arranca y vigila los Pods del nodo |
> | | **kube-proxy** | Reglas de red de los Servicios |
> | | *Container runtime* | containerd o CRI-O: ejecuta los contenedores |

> [!complemento] Objetos de Kubernetes y lo que Kubernetes no hace (conocimiento general de Claude: no viene del PDF; INAP 2022 LI y PI)
> - **Objetos básicos de Kubernetes: Pod, Service, Volume y Namespace** (respuesta oficial). Por encima de ellos están los controladores: Deployment, ReplicaSet, StatefulSet, DaemonSet y Job.
> - Cada objeto se describe en YAML con `apiVersion`, `kind`, **`metadata`** y `spec`. En **`metadata`** van los datos que **identifican unívocamente al objeto**: `name`, `namespace` y `uid`, más las etiquetas (`labels`). En `spec`, el estado deseado; en `status`, el real.
> - Según su propia documentación, Kubernetes **no es un PaaS completo**: **no provee ni adopta un sistema exhaustivo de configuración, mantenimiento, administración o autorreparación de las máquinas**. Tampoco despliega código fuente ni compila la aplicación, ni trae middleware (bases de datos, colas) incorporado.

> [!example]- Preguntas reales (7; las 4 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2022 LI nº 65** · ¿En qué campo del objeto de Kubernetes hay que incluir los valores que permiten identificar unívocamente al objeto? → **metadata**
> - **2022 PI reserva nº 2** · En Linux, ¿qué es LXC? → **Es una tecnología de virtualización en el nivel de sistema operativo para Linux.**
> - **2022 PI nº 37** · Señale la respuesta correcta acerca del concepto de Kubernetes: → **No provee ni adopta un sistema exhaustivo de mantenimiento, administración o corrección automática de errores.**

### 21. Wi-Fi y Bluetooth: estándares, seguridad, WPS y KRACK

*B4-T6.2, B4-T10 · salió en 2018 · 2019 · 2022 · 9 preguntas en la 1ª parte · 3 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 PI: lo falso de Bluetooth es que opere en la banda ISM de 5 GHz (sí es WPAN, forma piconets y su pila incluye LMP y L2CAP).
> - 2019 LI: una scatternet es un grupo de piconets.
> - 2019 LI y PI: Wi-Fi 6 = IEEE 802.11ax; lo falso es que WEP sea más seguro que WPA2 (5 GHz tiene menor alcance que 2,4 GHz y WPA3 surge tras KRACK).
> - 2022 LI: portal cautivo = página web que gestiona el acceso de los usuarios a una red, generalmente inalámbrica. 2022 LI (reserva): WPS se configura por PIN, PBC, NFC y USB.
> - 2022 PI (reserva): lo falso de KRACK es que se use «distinta clave» con valores nonce ya usados.

**De tu nota · [[B4 - T6.2 REDES MOVILES#6.2 Seguridad|B4-T6.2 › 6.2 Seguridad]]**

| Mecanismo | Característica |
|---|---|
| SSID | El router manda continuamente el nombre de la red en la trama **Beacon Frame** |
| WEP | Clave de 64/128 bits. Algoritmo simétrico de cifrado **RC4**. Usa vector de inicialización (IV) |
| WPA | Protocolo **TKIP**, que cambia las claves y los IV dinámicamente |
| WPA2 | Utiliza **AES** como algoritmo de cifrado. **802.11i** |
| WPA3 | **WiFi Easy Connect**. WPA3-Personal: clave de 128 bits. WPA3-Enterprise: 192 bits |

> [!tip] Secuencia de seguridad
> WEP (RC4, IV) → WPA (TKIP, claves dinámicas) → WPA2 (AES, 802.11i) → WPA3 (Easy Connect; 128 bits personal, 192 empresa).

**De tu nota · [[B4 - T6.2 REDES MOVILES#6.3 Especificaciones (tabla del PDF)|B4-T6.2 › 6.3 Especificaciones (tabla del PDF)]]**

| Estándar | Alias | Modulación | Flujos | Banda | Velocidad |
|---|---|---|---|---|---|
| 802.11a | WIFI 2 | 64 QAM | - | 5 GHz | 54 Mbps |
| 802.11b | WIFI 1 | 64 QAM | - | 2.4 GHz | 11 Mbps |
| 802.11g | WIFI 3 | 64 QAM | - | 2.4 GHz | 54 Mbps |
| 802.11n | WIFI 4 | 64 QAM | - | 2.4 GHz y 5 GHz | 150 Mbps |
| 802.11ac | WIFI 5 | 256 QAM | 4 | 5 GHz | 3.5 Gbps |
| 802.11ax | WIFI 6 | 1024 QAM | 8 | 2.4 GHz y 5 GHz | 9.6 Gbps |
| (802.11ax) | WIFI 6E | | | Incluye banda de 6 GHz | |
| 802.11be | WIFI 7 | 4096 QAM | 16 | 2.4 GHz, 5 GHz y 6 GHz | 46 Gbps |

| | Wi-Fi 4 | Wi-Fi 5 | Wi-Fi 6 | Wi-Fi 6E | Wi-Fi 7 (esperado) |
|---|---|---|---|---|---|
| Lanzamiento | 2007 | 2013 | 2019 | 2021 | 2024 |
| Estándar IEEE | 802.11n | 802.11ac | 802.11ax | 802.11ax | 802.11be |
| Velocidad máx. | 1.2 Gbps | 3.5 Gbps | 9.6 Gbps | 9.6 Gbps | 46 Gbps |
| Bandas | 2.4 y 5 GHz | 5 GHz | 2.4 y 5 GHz | 6 GHz | 1-7.25 GHz (incluye 2.4, 5 y 6 GHz) |
| Seguridad | WPA2 | WPA2 | WPA3 | WPA3 | WPA3 |
| Tamaño de canal | 20, 40 MHz | 20, 40, 80, 80+80, 160 MHz | 20, 40, 80, 80+80, 160 MHz | 20, 40, 80, 80+80, 160 MHz | Hasta 320 MHz |
| Modulación | 64-QAM, OFDM | 256-QAM, OFDM | 1024-QAM, OFDMA | 1024-QAM, OFDMA | 4096-QAM, OFDMA (con extensiones) |
| MIMO | 4x4 MIMO | 4x4 MIMO, DL MU-MIMO | 8x8 UL/DL MU-MIMO | 8x8 UL/DL MU-MIMO | 16x16 MU-MIMO |

> [!note]
> La velocidad de WiFi 4 es 150 Mbps en la tabla de especificaciones y 1.2 Gbps en el cuadro "Wi-Fi generations" del PDF; ambos aparecen así en la fuente (el cuadro da el máximo de la generación).

> [!complemento] Complemento · Conocimiento general (Claude): WiGig, MIMO, BSS Coloring y MLO
> - **WiGig** (Wi-Fi de **60 GHz**): **802.11ad** (hasta **7 Gbps**) y su mejora **802.11ay** (de 20 a unos 40 Gbps). Muy rápido y de muy baja latencia, pero **no atraviesa paredes** (de 1 a 10 m, una habitación). **Complementa** al Wi-Fi, no lo sustituye.
> - **OFDMA** es la técnica de **acceso al medio** (reparte el canal en subportadoras entre varios clientes) y **QAM** es la **modulación**: 1024-QAM en Wi-Fi 6 y **4096-QAM** en Wi-Fi 7.
> - **Wi-Fi 6E** = 802.11ax **más la banda de 6 GHz**: misma velocidad que Wi-Fi 6 (9,6 Gbps), pero mucho más espectro libre.
> - **Wi-Fi 7** (802.11be): más ancho de banda y **menos latencia**. Su novedad es **MLO** (*Multi-Link Operation*): usa **varias bandas a la vez** (2,4, 5 y 6 GHz) en paralelo, como una agregación de enlaces sin cables. **Wi-Fi 8** = **802.11bn**.
> - **2,4 GHz frente a 5 GHz**: 2,4 llega más lejos y atraviesa mejor las paredes, pero está saturada (pocos canales, microondas, otros aparatos de la banda ISM). 5 GHz tiene más canales y más velocidad, pero menos alcance.
> - **802.11n** (Wi-Fi 4) llega a **600 Mbps** con 4 flujos (150 Mbps por flujo).

**De tu nota · [[B4 - T6.2 REDES MOVILES#5.1 Bluetooth, ZigBee y Z-Wave|B4-T6.2 › 5.1 Bluetooth, ZigBee y Z-Wave]]**

- **Bluetooth: 802.15.1.** Desarrollado por Bluetooth SIG. Banda de los 2.4 GHz. Tiene muchos perfiles, según el caso de uso.

| Versión | Velocidad | Nota |
|---|---|---|
| v4 | 32 Mbps | **BLE** (Bluetooth Low Energy) ≈ ZigBee |
| v5 | 50 Mbps | Versión 5.1: mesh / malla |

> [!complemento] Complemento · Conocimiento general (Claude): Bluetooth por dentro, WPS, dividendo digital y calidad de la señal
> - **Bluetooth** usa de **2.402 a 2.480 MHz**: 79 canales de 1 MHz en el clásico y 40 de 2 MHz en BLE. Salta de canal muchas veces por segundo: es **espectro ensanchado por salto de frecuencia (FHSS)**, una idea que patentaron en 1942 **Hedy Lamarr y George Antheil** para guiar torpedos. WLAN (Wi-Fi) = red local sin cables; WPAN (Bluetooth) = sustituto de los cables de corto alcance.
> - **WPS** (*Wi-Fi Protected Setup*): une un dispositivo a la red Wi-Fi con un **botón** o un **PIN** de 8 cifras, sin escribir la contraseña. El PIN se rompe por fuerza bruta en pocas horas, así que se recomienda **desactivarlo**.

**De tu nota · [[B4 - T10 REDES LAN#8. Estándares IEEE 802|B4-T10 › 8. Estándares IEEE 802]]**

> [!complemento] Lo que el INAP ha preguntado de LAN inalámbrica, bus y 802.1Q (conocimiento general de Claude: no viene del PDF; INAP 2019, 2022 y 2025)
> - **Bluetooth: piconet y scatternet.** Una **piconet** es 1 maestro con hasta **7 esclavos activos**. Una **scatternet** es **un grupo de piconets** interconectadas: un dispositivo participa en dos piconets y hace de puente. No es una MAN ni una red Wi-Fi.
> - **Portal cautivo**: **página web que gestiona el acceso de los usuarios a una red**, generalmente inalámbrica (hoteles, aeropuertos). Hasta que te identificas o aceptas condiciones, el tráfico se redirige a esa página.
> - **Seguridad Wi-Fi:** WEP < WPA < WPA2 < WPA3. «WEP es más seguro que WPA2» es la INCORRECTA. 2,4 GHz llega más lejos que 5 GHz e interfiere con Bluetooth (ver [[B4 - T6.2 REDES MOVILES]]).
> - **KRACK** (*Key Reinstallation Attack*, Mathy Vanhoef, 2017):
>   - Ataca el **4-way handshake** de **WPA2**, es decir, su proceso de negociación de claves.
>   - Fuerza a **reinstalar una clave que ya está en uso**, así que **la misma clave** se usa con **valores nonce que ya se usaron**. La opción INCORRECTA dice «distinta clave».
>   - En la pregunta de 2022, el INAP dio por buena «afecta únicamente a WPA2».
>   - **WPA3** responde a KRACK, entre otros: sustituye la PSK por **SAE** (*Dragonfly*).

> [!example]- Preguntas reales (7; las 0 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 PI nº 44** · Señale la respuesta INCORRECTA en relación con la tecnología Bluetooth: → **Los sistemas Bluetooth operan en la banda ISM de los 5 GHz.**
> - **2019 LI nº 70** · Sobre redes inalámbricas, indique cuál de las sigu ientes afirmaciones es INCORRECTA: → **La seguridad del protocolo WEP es superior a la del pr otocolo WPA2.**
> - **2019 LI nº 71** · El estándar comercializado con el nombre de Wi-Fi 6 se corresponde con el estándar de IEEE: → **802.11ax**
> - **2019 LI nº 79** · ¿Qué es una red Scatternet? → **Es un grupo de Piconets.**
> - **2022 LI reserva nº 5** · Indique cuáles son los diferentes tipos de configuración contemplados para WPS: → **PIN, PBC, NFC, USB**
> - **2022 LI nº 77** · ¿Qué es un portal cautivo? → **Una página web que gestiona el acceso de los usuarios a una red, generalmente inalámbrica.**
> - **2022 PI reserva nº 1** · Señale la respuesta INCORRECTA con respecto al ataque KRACK: → **Distinta clave de cifrado es utilizada con valores NONCE que ya han sido utilizados en pasado.**

### 22. Familia IEEE 802: Spanning Tree, VLAN 802.1Q y PoE

*B4-T10 · salió en 2018 · 2022 · 2024 · 2025 · 2026 · 9 preguntas en la 1ª parte · 5 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: STP usa los paquetes BPDU (Bridge Protocol Data Units).
> - 2022 PI (reserva): 802.11 = Wireless LAN.
> - 🔒 2024 LI (reserva): el número de RSTP; 2024 LI y PI: lo falso sobre PoE y qué es 802.11; 2025: el campo de prioridad de 802.1Q; 2026: qué especifica 802.3.

**De tu nota · [[B4 - T10 REDES LAN#8. Estándares IEEE 802|B4-T10 › 8. Estándares IEEE 802]]**

| Estándar | Descripción |
|---|---|
| 802.1q | VLAN |
| 802.1d | STP |
| 802.1s | MSTP |
| 802.1w | RSTP |
| 802.1aq | SPB |
| 802.1x | Control de acceso a redes en base a puertos |
| 802.2 | Control del enlace lógico. LLC (*Logical Link Control*) |
| 802.3 | Ethernet |
| 802.3u | 100BASE-TX y 100BASE-FX. 100 Mbps. Fast Ethernet |
| 802.3z | 1000BASE-X. Fibra óptica 1 Gbps. Giga Ethernet |
| 802.3ab | 1000BASE-T. Par trenzado. 1 Gbps. Giga Ethernet |
| 802.3ae | 10GBASE-SR y 10GBASE-LR. 10 Gbps |
| 802.3ba | 40 Gbps y 100 Gbps |
| 802.3af | PoE (*Power over Ethernet*). Máx. de 15,4 W por boca |
| 802.3at | PoE+. Máx. de 30 W por boca |
| 802.3bt | PoE++ (type 3: 60 W máx., type 4: 100 W máx. por boca) |
| 802.4 | Token Bus |
| 802.5 | Token Ring |
| 802.6 | Redes MAN DQDB (*Distributed Queue Dual Bus*) |
| 802.8 | FDDI (*Token Passing*) |
| 802.11 | Inalámbrica (Wi-Fi, *Wireless Fidelity*) |
| 802.15 | Inalámbrica PAN |
| 802.15.1 | Bluetooth |
| 802.15.4 | ZigBee (*Low Rate WPAN*) |
| 802.16 | WiMAX. Tecnología inalámbrica en entorno MAN |

> [!tip] Sufijos de 802.3
> u = Fast (100 Mbps), z / ab = Giga (1 Gbps, fibra / par trenzado), ae = 10 Gbps, ba = 40 y 100 Gbps; af / at / bt = PoE (15,4 W / 30 W / 60-100 W).

> [!complemento] Lo que el INAP ha preguntado de LAN inalámbrica, bus y 802.1Q (conocimiento general de Claude: no viene del PDF; INAP 2019, 2022 y 2025)
> - **Campos de la etiqueta 802.1Q** (4 bytes, entre la MAC de origen y el Tipo):
>
> | Campo | Bits | Qué hace |
> |---|---|---|
> | **TPID** (*Tag Protocol Identifier*) | 16 | Vale **0x8100**: indica que la trama va etiquetada |
> | **PCP** (*Priority Code Point*) | 3 | **8 niveles de prioridad (Class of Service, 802.1p)**: respuesta de INAP 2025 |
> | **DEI** (antes **CFI**) | 1 | Marca la trama como descartable si hay congestión |
> | **VID** (*VLAN ID*) | 12 | Identificador de la VLAN (4096 valores) |

**De tu nota · [[B4 - T10 REDES LAN#5.4 Spanning Tree|B4-T10 › 5.4 Spanning Tree]]**

| Algoritmo | Norma |
|---|---|
| STP | 802.1d |
| MSTP | 802.1s |
| RSTP | 802.1w |
| SPB | 802.1aq |

**BPDU** (*Bridge Protocol Data Units*): tramas con información del protocolo Spanning Tree (STP). Los switches mandan BPDU con multicast. Hay dos tipos:

- BPDU de **configuración**, para proveer información a todos los switches.
- **TCN** (*Topology Change*), avisa sobre cambios en la topología.

**De tu nota · [[B4 - T10 REDES LAN#7. VLAN — IEEE 802.1q|B4-T10 › 7. VLAN — IEEE 802.1q]]**

- El switch por defecto crea la **VLAN 1** con todos los equipos. En un switch defines las VLAN y asignas los hosts.

- Para configurar VLAN en el nivel 2 hay puertos **etiquetados o Trunk (troncales)** y puertos **no etiquetados o Access (de acceso)**. Terminología Cisco (Trunk / Access).

- 802.1q es una modificación de la trama Ethernet que mete una **cabecera de 4 bytes** (*tagging* o encapsulación) donde se informa el id de la VLAN (**12 bits: 4096 redes**). Quien pone la etiqueta es el switch.

| Puerto | Etiquetado | Quién lo usa |
|---|---|---|
| Trunk (troncal) | Etiquetado | Conexiones entre switches (puertos troncales) |
| Access (acceso) | No etiquetado | Hosts (no saben a qué VLAN pertenecen) |

> [!example]- Preguntas reales (7; las 5 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 100** · ¿Cuál de las siguientes opciones representa el nombre de los paquetes que utiliza el protocolo STP para determinar la topología de la red y evitar la aparición de bucles en redes de datos? → **BPDUs (Bridge Protocol Data Units)**
> - **2022 PI reserva nº 4** · Indique la respuesta correcta respecto a correspondencia entre los grupos de trabajo de la familia IEEE 802 y su nomenclatura: → **802.11 – Wireless LAN**

### 23. Dispositivos de interconexión, topologías y tipos de red

*B4-T10, B4-T6.1 · salió en 2018 · 2022 · 2024 · 2025 · 9 preguntas en la 1ª parte*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: el que usa tablas de encaminamiento es el router.
> - 2022 LI: el router trabaja a nivel 3. 2022 LI (reserva): SOHO = Small Office, Home Office.
> - 2022 PI: la topología con enlaces punto a punto entre vecinos que operan en un solo sentido es el anillo; POLAN usa fibra óptica pasiva entre el equipamiento central y los usuarios.
> - 🔒 2024: la topología con todos los nodos unidos a uno central; 2025 PI: qué dispositivo separa los dominios de colisión pero no los de difusión; 2025 LI: para qué sirven los terminadores del bus.

**De tu nota · [[B4 - T10 REDES LAN#5.1 Dominios de colisión y de difusión|B4-T10 › 5.1 Dominios de colisión y de difusión]]**

| Concepto | Descripción (PDF) |
|---|---|
| Dominio de colisión | Conjunto de nodos que comparten el mismo medio de transmisión y compiten por el acceso. Puede haber colisiones (en un hub se producen). Cuanto más grande es (mayor número de equipos) peor es el rendimiento de la red. Para mejorarlo se **segmenta** la red. Si queda un solo equipo en cada dominio de colisión se habla de **microsegmentación** |
| Dominio de difusión | Direcciones de broadcast `FF:FF:FF:FF:FF:FF`. Conjunto de estaciones de una misma LAN que pueden recibir mensajes de broadcast de otra estación de la red |
| Tormentas de broadcast | Se producen en redes mal diseñadas o en las que existan caminos redundantes no previstos (bucles). Un mensaje broadcast puede quedarse en la red indefinidamente, degradándola o colapsándola |

**De tu nota · [[B4 - T10 REDES LAN#5.2 Comparativa de dispositivos|B4-T10 › 5.2 Comparativa de dispositivos]]**

| Dispositivo | Nivel OSI | Dominios de colisión | Dominios de difusión | Notas (PDF) |
|---|---|---|---|---|
| Repetidor | 1 (físico) | Extiende el dominio de colisión (malo) | Comparte | Regenera y amplifica la señal cuando hay atenuación. Reenvía todos los datos |
| Concentrador / Hub | 1 (sin lógica) | Comparte | Comparte | Conexión de equipos adyacentes mediante bus común. La señal entra por un puerto y se reparte a todos los demás, por lo que se divide la velocidad entre todos los puertos |
| Puente / Bridge | 1 y 2 | Separa (1 por cada interfaz) | No separa | Separan redes a nivel de enlace. Interconectan redes locales con distintos medios físicos. Aprenden las MAC y las almacenan en una tabla. Filtrado y reenvío de tramas (software). Maneja grupos, de modo que solo pasa información al otro lado cuando hace falta |
| Conmutador / Switch | 2 | Separa | No separa | Evolución de los bridges transparentes. Ver 5.3 |
| Encaminador / Router | hasta 3 | Separa | Separa | El tráfico de difusión se queda en cada subred |
| Pasarela / Gateway | 4 - 7 | — | — | Interconectan redes con protocolos de alto nivel diferentes y aseguran que los datos de una red son compatibles con los de la otra. Ventajas: permiten la interconexión de protocolos. Desventajas: muy caros; la conversión de protocolos supone una alta carga en el gateway, pudiendo producirse cuellos de botella si la red no está optimizada |

> [!important] Hub vs switch vs router
> Hub: un único dominio de colisión y de difusión (el ancho de banda se reparte). Switch: separa dominios de colisión pero **no** de difusión (el ancho de banda no se reparte entre puertos). Router: separa **ambos**. Las VLAN permiten separar dominios de difusión en un switch.

**De tu nota · [[B4 - T10 REDES LAN#1. Tipos de redes|B4-T10 › 1. Tipos de redes]]**

| Tipo | Descripción (PDF) |
|---|---|
| Redes de difusión | Redes *broadcast*. Canal compartido entre todos los terminales. Hub / concentrador |
| Redes punto a punto | Entre pares. El destino es unívoco y no es necesario poner dirección de destino. Modalidades de transmisión: Simplex, Half-Duplex, Duplex o Full-Duplex |

| Red | Alcance y características |
|---|---|
| PAN | Personal. 10-100 m. Poca información y poca energía. Bluetooth, ZigBee, IoT. 802.15 |
| LAN | IEEE 802.3. 300 m – 1 km |
| MAN | Misma ciudad. 10 – 100 km |
| WAN | Alcance global. Tecnologías: Frame Relay, ATM, PPP, MPLS, HDLC |

> [!complemento] Complemento · Conocimiento general (Claude): más tipos de red, el router doméstico y los componentes de una red
> - **SOHO** (*Small Office, Home Office*): una LAN pequeña, de casa o de un pequeño negocio, con el **router doméstico** del operador. Ese aparato junta varias cosas: un **router** con su **puerto WAN**, que va al **ONT** (*Optical Network Terminal*, en castellano **PTO**, Punto de Terminación Óptica: pasa de luz a Ethernet), un **switch** pequeño, un **punto de acceso Wi-Fi** y un **cortafuegos**.

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#10.4 Adaptadores de conexión|B4-T6.1 › 10.4 Adaptadores de conexión]]**

> [!complemento] POLAN y medios no guiados (conocimiento general de Claude: no viene del PDF; INAP 2018 y 2022 PI)
> - **POLAN** (*Passive Optical LAN*): **red de área local que usa fibra óptica pasiva para llevar los datos entre el equipamiento central y los usuarios**.
>   - Usa la tecnología de **GPON**: una **OLT** en el centro de datos, **divisores (*splitters*) pasivos**, que no necesitan alimentación, y una **ONT** junto al usuario.
>   - Sustituye el cableado de cobre y los *switches* de planta.
>   - Distractores: «red de zona geográfica extensa» es una WAN; «generador y discriminador» es una **GAN** ([[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]); «red de almacenamiento dedicada» es una **SAN**.

**De tu nota · [[B4 - T10 REDES LAN#8. Estándares IEEE 802|B4-T10 › 8. Estándares IEEE 802]]**

> [!complemento] Lo que el INAP ha preguntado de LAN inalámbrica, bus y 802.1Q (conocimiento general de Claude: no viene del PDF; INAP 2019, 2022 y 2025)
> - **Terminadores en topología de bus**: una resistencia en cada extremo del cable (50 Ω en coaxial) que **absorbe la energía de la señal al final del cable y evita las interferencias por reflexión**. Sin ellos, la señal rebota y colisiona.

> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)
> - 2022 PI: topología de anillo = cada equipo tiene un enlace punto a punto directo con sus vecinos, que operan en un solo sentido. Tu nota no explica las topologías: solo las nombra («estrella, bus, anillo, etc.»).

> [!complemento]- 🔒 Lo preguntó el INAP en 2024–2026 y no está en tu nota (plegado: son exámenes que tienes reservados)
> - 2024 LI: la topología en la que todos los nodos se conectan directamente a un nodo central es la estrella.

> [!example]- Preguntas reales (9; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 99** · De entre los siguientes, ¿qué dispositivo utiliza tablas de encaminamiento? → **Un router.**
> - **2022 LI reserva nº 1** · ¿A qué se corresponden las siglas de Red SOHO? → **Small Office, Home Office.**
> - **2022 LI nº 71** · ¿Cuál de estos equipos de interconexión trabaja a nivel de red (nivel 3 del modelo OSI)? → **Enrutadores (Routers).**
> - **2022 LI nº 80** · ¿Qué dispositivo tiene como objetivo principal filtrar el tráfico de una LAN para que el trafico local continúe siendo local pero permitiendo conectividad a otros segmentos? → **anulada**
> - **2022 PI nº 39** · Dentro de la topología de las redes de área local, aquella que se caracteriza por existir un enlace punto a punto directo entre los Equipos Terminal de Datos (DTE) vecinos que operan en un solo sentido, se denomina: → **Topología de anillo.**
> - **2022 PI nº 43** · ¿Qué es una red POLAN? → **Es un tipo de red que utiliza fibra óptica pasiva para transportar señales de datos entre el equipamiento central y los dispositivos de usuario, eliminando la necesidad de equipos intermedios.**

### 24. Seguridad perimetral: cortafuegos, DMZ, IDS/IPS y honeypot

*B4-T9 · salió en 2018 · 2022 · 2025 · 4 preguntas en la 1ª parte · 19 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: un cortafuegos DPI inspecciona el contenido completo del paquete (lo falso: que el stateless guarde las sesiones, que el stateful no las guarde y que los de próxima generación no traigan NAT ni VPN).
> - 2022 PI (reserva): OSSEC es un HIDS.
> - 🔒 2025 LI y PI: la configuración que aísla los servidores que dan servicio al exterior.

**De tu nota · [[B4 - T9 SEGURIDAD EN REDES Y VPN#1.1 Cortafuegos / Firewall|B4-T9 › 1.1 Cortafuegos / Firewall]]**

| Tipo | Nivel | Descripción (PDF) |
|---|---|---|
| Filtrado de paquetes (*Package Filtering*) | Red y un poco de transporte | Trabaja con IP y puertos. ≈ iptables |
| *Circuit-Level Gateway* | Sesión (ej. TCP) | Controla que el TCP Handshake se haga correctamente |
| *Application Level Gateway* / *Forward Proxy* / *Reverse Proxy* | Aplicación (ej. HTTP) | Productos: Squid, Nginx, Varnish, HAProxy |
| *Stateful Inspection* | — | Tienen información histórica almacenada, para poder tomar mejores decisiones. Ej.: `conntrack` es un módulo que amplía la funcionalidad de iptables |
| *Next Generation* | — | **IPS** (Sistemas de Prevención de Intrusos); **WAF** (*Web Application Firewall*): vulnerabilidades web ya detectadas, OWASP, ejemplo Apache ModSecurity; **UTM** (Gestión Unificada de Amenazas): es un firewall con antivirus, IPS, etc. |

> [!important] NetFilter es el firewall de Linux
> **NetFilter** es el firewall de Linux (no el proxy; así lo corrige la entrada de Actualizaciones del 22/02/2026). Formas de administrarlo / *frontends*: **iptables**, **firewalld** (comando `firewall-cmd`), **nftables** y **ufw**. Ver el apartado de iptables en [[B2 - T4.3 LINUX]].

> [!complemento] Complemento · Conocimiento general (Claude): qué hace el cortafuegos al rechazar, y UTM frente a NGFW
> - **UTM** (*Unified Threat Management*): un solo aparato que junta cortafuegos, antivirus, antispam, IPS, VPN y filtrado web. **NGFW** (*Next-Generation Firewall*): además entiende las **aplicaciones** (capa 7), no solo IP y puertos. **WAF**: protege aplicaciones web (XSS, CSRF, inyección SQL).

**De tu nota · [[B4 - T9 SEGURIDAD EN REDES Y VPN#1.2 Arquitecturas de referencia|B4-T9 › 1.2 Arquitecturas de referencia]]**

| Arquitectura | Descripción (PDF) |
|---|---|
| *Screening Router* | Filtrado de paquetes. Separa la red externa de la interna con un único equipo, el router. El router está expuesto |
| *Screened Host* | Solo se permiten conexiones hacia un determinado host. Todo pasa por el *Bastion Host*. El router sigue estando expuesto. Filtrado de paquetes |
| *Dual-Homed Host* | El host tiene 2 tarjetas de red, una para la red interna y otra para la externa. Intercambio a nivel de aplicación. No hay routing, solo "reparto". Establece de dónde a dónde va a permitir que se dialogue. Ej.: si llega algo al puerto 80, se lo entrega al host XX |
| *Screened Subnet* (DMZ) | Este FW solo permitirá acceso a elementos que tengamos en la DMZ: web, DNS autoritativo, MTA, proxy inverso, servidor de VPN, etc. El tráfico de la DMZ a la red interna está prohibido. El router externo generalmente hace PAT (*Port Address Translation*). Red interior "desconectada" lógicamente de la exterior. Podemos tener 1 o más *bastion hosts*, cada uno con diferentes servicios |

- **Bastion Host**: máquina accesible desde el exterior que debemos securizar/fortificar (*hardening*). Hace de proxy frente a otros hosts.

- Diagramas del PDF: Screening Router (Internet → router/filtrado → red interna con un único equipo de separación); Screened Host (Internet → router con filtrado → *Bastion Host* → red interna); Dual-Homed Host (host con dos tarjetas entre Internet y red interna); Screened Subnet (Internet → router externo/firewall → red perimétrica con bastion host(s) → firewall → red interna).

**De tu nota · [[B4 - T9 SEGURIDAD EN REDES Y VPN#1.3 Sistemas de protección contra intrusos|B4-T9 › 1.3 Sistemas de protección contra intrusos]]**

| Sistema | Naturaleza | Descripción (PDF) | Productos |
|---|---|---|---|
| IDS (*Sistemas de Detección de Intrusos*) | Pasivos | Analizan tráfico de un único sitio. Sniffer de red que detecta incidencias y las registra. Puede generar alarmas usando SNMP. Busca patrones/firmas de ataque y comportamientos anormales | — |
| NIDS | IDS | Vigila la red. Captura tráfico de la red | SNORT, Suricata |
| HIDS | IDS | Vigila cambios en un host. Suelen centrarse en abusos de privilegios | OSSEC, SAGAN, TRIPWIRE |
| IPS (*Sistemas de Prevención de Intrusos*) | Activos | IDS + acción contra el ataque (bloqueo o descarte de paquetes o acciones) | SNORT, Suricata, OSSEC, Sagan, Bro, Fail2Ban, AJDE, Samhain |
| SIEM (*Gestión de Eventos e Información de Seguridad*) | Pasivos | Analizan la información de **muchos sitios**, recogiendo los logs | ELK, Qradar, Metron, OSSIM, Gloria/Mónica (CCN) |

- Subtipos de IPS: **NIPS** (network), **WIPS** (wireless), **HIPS** (host), **NBA** (detecta comportamientos anómalos en la red).

- **Honeypots**: sistema configurado con vulnerabilidades para atraer a los atacantes y estudiarlos. Separado de la red real.

> [!important] IDS vs IPS vs SIEM
> IDS: pasivo, analiza un único sitio, detecta y registra. IPS: activo (IDS + acción contra el ataque: bloquea o descarta). SIEM: pasivo, analiza información de muchos sitios recogiendo logs, los normaliza y correlaciona.

> [!example]- Preguntas reales (3; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 97** · De entre las siguientes afirmaciones relacionadas con el uso de cortafuegos, seleccione la afirmación correcta: → **Un cortafuegos DPI permite una inspección profunda del contenido completo del paquete.**
> - **2022 PI reserva nº 3** · ¿Cuál de las siguientes herramientas se utiliza para la detección y prevención de intrusiones (HIDS)? → **OSSEC**

### 25. Firma electrónica: proceso y formatos XAdES, CAdES y PAdES

*B4-T8 · salió en 2019 · 2022 · 2024 · 5 preguntas en la 1ª parte*

> [!tip] Ya lo estudias en otro bloque
> - [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI|B1-T8]]: formatos CAdES, XAdES, PAdES, cofirma y contrafirma (lo estudias en el B1)
> - [[B1 - T6.1 SOCIEDAD DE LA INFORMACION|B1-T6.1]]: sistemas de firma de la Administración

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2019 LI: lo falso es que la aplicación cifre el documento a firmar para asegurar la confidencialidad.
> - 2022 LI y PI: lo falso es que PAdES sea el formato de Microsoft Office (sí son ciertas: la cofirma pone a todos los firmantes al mismo nivel; XAdES da un XML y puede ser despegada, envolvente o envuelta).
> - 🔒 2024 LI y PI: para qué es apropiado CAdES.

**De tu nota · [[B4 - T8 HTTP SSL TLS#6.1 Firma digital|B4-T8 › 6.1 Firma digital]]**

El emisor entrega al receptor el documento y una información adicional que resulta de **cifrar (C) con la clave privada del emisor (A) el hash calculado del documento (I)**. Busca garantizar la Integridad y la Autenticación. El receptor puede comprobar la Autenticidad con la clave pública del emisor. Ver [[Firma electrónica vs Sello electrónico]].

**De tu nota · [[B4 - T8 HTTP SSL TLS#7.3 Formatos y versiones de firma admitidos con las Administraciones Públicas|B4-T8 › 7.3 Formatos y versiones de firma admitidos con las Administraciones Públicas]]**

El portal **Valide** y la aplicación **@Firma** permiten la firma de documentos electrónicos en los formatos XAdES, CAdES y PAdES. Ver [[@Firma]], [[AutoFirma]], [[CAdES, XAdES y PAdES (formatos de firma avanzada)]] y [[Perfiles de firma AdES (BES a A)]].

| Formato | Uso (PDF) |
|---|---|
| XAdES | Ficheros de tamaño pequeño (hasta 4 MB) |
| CAdES | Ficheros de tamaño grande (a partir de 4 MB) |
| PAdES | Para ver la información de tu firma y el contenido una vez firmado (PDF) |

> [!example]- Preguntas reales (5; las 2 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2019 LI nº 66** · ¿Indique la afirmación FALSA con respecto al proce so de firma digital? → **La aplicación cifra el documento a firmar asegurando la confidencialidad.**
> - **2022 LI nº 70** · Seleccione la respuesta INCORRECTA sobre la firma electrónica: → **El formato PAdES (Propietario Avanzado) es el formato propio utilizado por Microsoft Office, si bien existe una implementación abierta que se aplica en Open Office.**
> - **2022 PI nº 42** · Seleccione la respuesta INCORRECTA sobre la firma electrónica. → **El formato PAdES (Propietario Avanzado) es el formato propio utilizado por Microsoft Office, si bien existe una implementación abierta que se aplica en Open Office.**

### 26. Virtualización del escritorio (VDI)

*B4-T3.2.1 · salió en 2018 · 2022 · 2026 · 3 preguntas en la 1ª parte · 1 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: en VDI no persistente el usuario no conserva su escritorio al cerrar la sesión.
> - 2022 PI: lo falso es que la VDI necesite un hardware potente en el cliente.
> - 🔒 2026: qué es la VDI.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#2.4 Virtualización del puesto de usuario (escritorio y aplicaciones)|B4-T3.2.1 › 2.4 Virtualización del puesto de usuario (escritorio y aplicaciones)]]**

| Tipo | Descripción | Producto |
|---|---|---|
| **Infraestructura VDI** | Herramientas que te crean un **escritorio** | VMware Horizon / Xen Desktop |
| **Virtualización de aplicaciones** | Lo que muestras al usuario es un **acceso**, una interfaz para acceder a la aplicación | Citrix XenApp |

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#Hipervisor tipo 1 vs tipo 2|B4-T3.2.1 › Hipervisor tipo 1 vs tipo 2]]**

> [!complemento] Complemento · Conocimiento general (Claude): sinónimos, productos, paravirtualización, anillos y emulación
> - **VDI ≠ escritorio remoto**: la VDI separa el escritorio (que ya no es físico) de la máquina que procesa, y aporta aislamiento y control (Citrix, VMware Horizon); el escritorio remoto maneja otro PC físico por la red (RDP; **VNC** = *Virtual Network Computing*, el equivalente en Linux) y no es virtualización.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#🧩 Ampliación (10-12-2026)|B4-T3.2.1 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] Cloud: remate del apartado 6 · conocimiento general de Claude
> - **DBaaS** = base de datos como servicio (Amazon RDS). **DaaS** = escritorio como servicio (Azure Virtual Desktop): un VDI alquilado.
> - **VDI** (julio de 2026): **persistente** = siempre tu mismo escritorio, con tus cambios; **no persistente** = uno cualquiera, que se reinicia al salir. Necesita conexión constante con el servidor.

> [!example]- Preguntas reales (3; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 76** · En relación a la virtualización de escritorio, ¿qué opción NO es correcta?: → **VDI en modo no persistente cada usuario tiene su propia imagen de escritorio, que mantiene su configuración una vez cerrada la sesión.**
> - **2022 PI nº 35** · Señale la opción FALSA respecto a la virtualización del escritorio: → **Ofrece a los usuarios acceso remoto a escritorios completos, por lo que requiere acceder desde de un hardware potente para poder ejecutarlo.**

### 27. Voz sobre IP: SIP, H.323, RTP y RSVP

*B4-T7.2 · salió en 2018 · 2024 · 2026 · 4 preguntas en la 1ª parte*

> [!tip] Ya lo estudias en otro bloque
> - [[B2 - T2 PERIFERICOS Y ALMACENAMIENTO|B2-T2]]: videoconferencia: SIP, H.323 y H.245 (lo estudias en el B2; es nuevo de 2026)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: NETCDF no tiene que ver con la telefonía IP (H.323, SIP y RTP sí).
> - 🔒 2024 PI: qué es RSVP; 2026: el puerto de SIP y qué es H.245.

**De tu nota · [[B4 - T7.2 TCP IP - PROTOCOLOS#5.7 Tiempo real y multimedia|B4-T7.2 › 5.7 Tiempo real y multimedia]]**

| Protocolo | Nombre | Descripción | Puerto |
|---|---|---|---|
| RTP | Real-time Transport Protocol (Protocolo de transporte en tiempo real) | Protocolo de nivel de aplicación utilizado para la transmisión de información en tiempo real, como audio y vídeo en una videoconferencia. Representa la base de la industria de VoIP | 5004 |
| RTCP | Real Time Control Protocol (Protocolo de control en tiempo real) | Protocolo de comunicación que proporciona información de control asociada con un flujo de datos para una aplicación multimedia (flujo RTP). Trabaja junto con RTP en el transporte y empaquetado de datos multimedia, pero no transporta ningún dato por sí mismo. Recoge estadísticas de la conexión | 5005 |
| SIP | Session Initiation Protocol (Protocolo de inicio de sesión) | Permite el establecimiento de sesiones multimedia entre dos o más usuarios, mediante el intercambio de mensajes entre las partes que quieren comunicarse. Estándar para la iniciación, modificación y finalización de sesiones interactivas de usuario donde intervienen elementos multimedia como vídeo, voz, mensajería instantánea, juegos en línea y realidad virtual | 5060 |

**De tu nota · [[B4 - T7.2 TCP IP - PROTOCOLOS#8. Conexiones con otros temas|B4-T7.2 › 8. Conexiones con otros temas]]**

> [!complemento] Bucles de enrutamiento, RSVP y protocolos multimedia (conocimiento general de Claude: no viene del PDF; INAP 2024 PI y 2025 PI)
> - **Protocolos de sesión y multimedia, con sus RFC:**
>
> | Protocolo | RFC | Qué hace |
> |---|---|---|
> | **RSVP** | **2205** | **Reserva de recursos** en la red para **servicios integrados** (IntServ, calidad de servicio) |
> | **SDP** | 4566 | **Describe sesiones multimedia** para anunciarlas e invitar a ellas |
> | **RTSP 2.0** | 7826 | Protocolo de aplicación para **controlar la entrega** de datos en tiempo real (play, pause) |
> | **SAP** | 2974 | **Anuncia sesiones multimedia por multicast** |

> [!example]- Preguntas reales (4; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 95** · ¿Cuál de los siguientes protocolos NO tiene relación directa con la telefonía IP? → **NETCDF**

### 28. Puertos por defecto: la tabla maestra

*B4-T7.2 · salió en 2024 · 2026 · 3 preguntas en la 1ª parte · 4 en el Supuesto II*

Los puertos salen también dentro de otras fichas (IMAPS 993, HTTPS 443, SIP 5060) y en todos los Supuestos II.

> [!example] 🎯 Así lo ha preguntado el INAP
> - 🔒 2024 LI: los modos de transferencia de FTP; 2024 PI y 2026: el puerto 23.

**De tu nota · [[B4 - T7.2 TCP IP - PROTOCOLOS#7. Tabla maestra de puertos (resumen de todo el PDF)|B4-T7.2 › 7. Tabla maestra de puertos (resumen de todo el PDF)]]**

| Puerto | Protocolo | Transporte |
|---|---|---|
| 20 / 21 | FTP (data / control) | TCP |
| 22 | SSH y SFTP | TCP |
| 23 | Telnet | TCP |
| 25, 2525, 587, 465 (SMTPS) | SMTP | TCP |
| 53 (853 sobre TLS) | DNS | UDP y TCP |
| 67 y 68 | DHCP (IPv4) | UDP |
| 69 | TFTP | UDP |
| 80 | HTTP | TCP |
| 110 / 995 (cifrado) | POP3 | TCP |
| 123 | NTP | UDP |
| 137 | NetBIOS | |
| 143 / 993 (cifrado) | IMAP4 | TCP-UDP / TCP |
| 161 y 162 | SNMP | UDP |
| 179 | BGP | TCP |
| 389 / 636 (seguro) | LDAP | |
| 443 | HTTPS | TCP |
| 445 | SMB/CIFS | TCP |
| 515 | LPD/LPR | TCP |
| 520 / 521 | RIP / RIPng | UDP |
| 530 | RPC | |
| 546 / 547 | DHCP6 (cliente / servidor) | UDP |
| 560 | RMON | UDP |
| 631 | IPP | |
| 646 | LDP | UDP-TCP |
| 873 | RSYNC | |
| 989 / 990 | FTPS (data / control) | |
| 1433 | SQL Server | |
| 1521 (2483) | Oracle | |
| 3306 | MySQL | |
| 3389 | RDP | |
| 5004 / 5005 | RTP / RTCP | |
| 5060 | SIP | |
| 5432 | PostgreSQL | |

> [!complemento] Complemento · Conocimiento general (Claude): puertos que pregunta el test TAI 0 y no están en la tabla
> **43** Whois · **70** Gopher · **88** Kerberos · **115** SFTP (*Simple* File Transfer Protocol, antiguo; no confundir con el SFTP de SSH, que va por el 22) · **119** NNTP (noticias) · **194** IRC · **220** IMAP3 · **27017** MongoDB. Rangos: **0–1023** puertos bien conocidos (*well-known*), **1024–49151** registrados, **49152–65535** dinámicos o efímeros. **RDAP** (*Registration Data Access Protocol*) es el sucesor moderno de Whois: va sobre HTTPS y devuelve JSON.

> [!example]- Preguntas reales (3; las 3 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)

### 29. Redes móviles e IoT: LPWAN, Bluetooth LE y dividendo digital

*B4-T6.2 · salió en 2018 · 2024 · 2025 · 4 preguntas en la 1ª parte*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: el segundo dividendo digital libera la banda de 700 MHz.
> - 🔒 2024: qué no es una tecnología LPWAN; 2025 LI y PI (reserva): cuántos canales de Bluetooth LE usa el Extended Advertising.

**De tu nota · [[B4 - T6.2 REDES MOVILES#5.1 Bluetooth, ZigBee y Z-Wave|B4-T6.2 › 5.1 Bluetooth, ZigBee y Z-Wave]]**

> [!complemento] Complemento · Conocimiento general (Claude): Bluetooth por dentro, WPS, dividendo digital y calidad de la señal
> - **Dividendo digital**: liberar frecuencias de la TDT para la telefonía móvil. **Primero**: **790–862 MHz** (canales UHF **61–69**, banda de 800 MHz, para 4G). **Segundo**: **694–790 MHz** (canales **49–60**, banda de 700 MHz, para 5G; en España, en 2020).

**De tu nota · [[B4 - T6.2 REDES MOVILES#6.4 QAM: modulación de amplitud en cuadratura|B4-T6.2 › 6.4 QAM: modulación de amplitud en cuadratura]]**

> [!complemento] LPWAN (conocimiento general de Claude: no viene del PDF; INAP 2024)
> **LPWAN** (*Low Power Wide Area Network*) son redes para el **Internet de las cosas**: **largo alcance** (kilómetros), **muy bajo consumo** (baterías que duran años) y **poca velocidad**.
> - **Son LPWAN:** **LoRaWAN**, **Sigfox**, **NB-IoT** y LTE-M (las dos últimas, sobre la red móvil).
> - **No es LPWAN: Bluetooth LE.** Es de bajo consumo, pero de **corto alcance** (una WPAN). Tampoco lo son ZigBee ni Wi-Fi.

> [!complemento]- 🔒 Lo preguntó el INAP en 2024–2026 y no está en tu nota (plegado: son exámenes que tienes reservados)
> - 2025 LI y PI (reserva): el Extended Advertising de Bluetooth 5.0 usa 40 canales de Bluetooth LE.

> [!example]- Preguntas reales (3; las 2 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 86** · En relación con el segundo dividendo digital, ¿qué banda es la que necesitará ser liberada? → **La banda de 700 MHz.**

### 30. 🆕 Cloud computing: IaaS, PaaS, SaaS y nubes privada, pública e híbrida

*B4-T3.2.1 · salió en ningún examen todavía · 0 preguntas en la 1ª parte*

🆕 Entra por primera vez en el programa de 2026 (IV.3). Aún no ha caído en la 1ª parte, pero lo nuevo del programa es candidato claro (en tu web es 🔥🔥🔥🔥).

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#6. Cloud computing: características, modelos de servicio y nubes privadas, públicas e híbridas|B4-T3.2.1 › 6. Cloud computing: características, modelos de servicio y nubes privadas, públicas e híbridas]]**

> [!complemento] Conocimiento general de Claude · apartado nuevo por la convocatoria 2026 (programa IV.3)
> El programa de 2026 añade al epígrafe IV.3: «**Cloud Computing. IaaS, PaaS, SaaS. Nubes privadas, públicas e híbridas**». El PDF solo trae la tabla del apartado 5, así que todo este apartado es conocimiento general. La referencia clásica es la definición del **NIST** (SP 800-145, 2011), que fija **5 características, 3 modelos de servicio y [[Modelos de despliegue cloud (pública, privada, híbrida, comunitaria)|4 modelos de despliegue]]**.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#6.1 Definición y características esenciales (NIST)|B4-T3.2.1 › 6.1 Definición y características esenciales (NIST)]]**

- **[[Cloud computing (características NIST)|Computación en la nube]]**: modelo que da acceso **por red, bajo demanda**, a un conjunto **compartido** de recursos configurables (redes, servidores, almacenamiento, aplicaciones, servicios) que se aprovisionan y liberan **rápidamente** con un esfuerzo mínimo de gestión.

| Característica (NIST) | Qué significa |
|---|---|
| **Autoservicio bajo demanda** | El cliente se da de alta recursos él solo (desde una consola o una API), sin hablar con nadie del proveedor |
| **Amplio acceso a la red** | Se accede por la red con mecanismos estándar desde cualquier dispositivo |
| **Agrupación de recursos** (*resource pooling*) | Los recursos del proveedor se comparten entre muchos clientes (**multiinquilino**, *multi-tenant*); el cliente no sabe en qué máquina exacta está |
| **Elasticidad rápida** | Los recursos crecen y decrecen según la demanda, incluso solos (**autoescalado**); parecen ilimitados |
| **Servicio medido** | Se mide el consumo y se **paga por uso** (*pay-per-use*) |

> [!tip] Mnemotecnia: «A-A-A-E-M»
> **A**utoservicio · **A**cceso por red · **A**grupación · **E**lasticidad · **M**edido. Encaja con lo del apartado 1: lo que distingue el cloud de la simple virtualización es la **demanda**, la **elasticidad** y el **pago por consumo**.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#6.2 Modelos de servicio y responsabilidad compartida|B4-T3.2.1 › 6.2 Modelos de servicio y responsabilidad compartida]]**

Cuanto más «arriba» se contrata, más gestiona el proveedor y menos el cliente:

| Capa | On-premise (CPD propio) | **IaaS** | **PaaS** | **SaaS** |
|---|---|---|---|---|
| Datos y accesos | Cliente | Cliente | Cliente | **Cliente** |
| Aplicación | Cliente | Cliente | Cliente | Proveedor |
| Entorno de ejecución, [[Middleware\|middleware]] | Cliente | Cliente | Proveedor | Proveedor |
| Sistema operativo | Cliente | **Cliente** | Proveedor | Proveedor |
| Virtualización, servidores, almacenamiento, red | Cliente | **Proveedor** | Proveedor | Proveedor |
| CPD físico | Cliente | Proveedor | Proveedor | Proveedor |

| Modelo | El cliente recibe… | Ejemplos |
|---|---|---|
| **IaaS** | Máquinas virtuales, almacenamiento y red; instala su sistema operativo | AWS EC2, Azure Virtual Machines, Google Compute Engine, **OpenStack** (libre) |
| **PaaS** | Una plataforma donde desplegar su código sin gestionar servidores | OpenShift, Heroku, Google App Engine, AWS Elastic Beanstalk, Azure App Service |
| **SaaS** | Una aplicación terminada que usa por el navegador | **Microsoft 365**, **Google Workspace**, Salesforce, servicios de correo web |
| **FaaS** (*serverless*) | Ejecutar **funciones** sueltas por eventos, pagando por ejecución | AWS Lambda, Azure Functions, Google Cloud Functions (ver [[B4 - T3.3 MICROSERVICIOS]]) |
| **CaaS / KaaS** | Contenedores u orquestación con Kubernetes gestionados | Amazon EKS, Azure AKS, Google GKE |

> [!important] [[Responsabilidad compartida (cloud)|Responsabilidad compartida]]
> En **todos** los modelos, la seguridad **de los datos** y la gestión de **accesos** siguen siendo del cliente. El proveedor responde de la seguridad **de** la nube; el cliente, de lo que pone **en** la nube. Por eso una Administración sigue siendo **[[Responsable y Encargado del tratamiento|responsable del tratamiento]]** de los datos personales que suba (RGPD; ver [[B1 - T7 PROTECCION DE DATOS|B1-T7]]).

> [!example] Pregunta real (2018 PI, supuesto n.º 8)
> «Cloud Computing de **software libre**» para el nuevo CPD: **OpenStack**. Azure, Salesforce y AWS son servicios comerciales.

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#6.3 Modelos de despliegue: nubes privadas, públicas e híbridas|B4-T3.2.1 › 6.3 Modelos de despliegue: nubes privadas, públicas e híbridas]]**

| Modelo | Quién la usa | Dónde está | Ventajas | Inconvenientes |
|---|---|---|---|---|
| **Pública** | Cualquiera: muchos clientes comparten la infraestructura del proveedor | En los CPD del proveedor (AWS, Azure, Google Cloud…) | Sin inversión inicial (CAPEX → OPEX), elasticidad casi ilimitada, pago por uso | Menos control, dependencia del proveedor, dónde están los datos (soberanía) |
| **Privada** | **Una sola** organización | En su CPD (*on-premise*) o en el de un tercero, pero dedicada | Control, seguridad, cumplimiento normativo | Inversión y mantenimiento propios; elasticidad limitada a lo que se ha comprado |
| **Híbrida** | Una organización que **combina** privada y pública, **conectadas** entre sí | En los dos sitios | Lo sensible en la privada y los picos de demanda en la pública (*cloud bursting*) | Más compleja de integrar y de asegurar |
| **Comunitaria** | **Varias organizaciones** con necesidades comunes (p. ej. varias Administraciones) | Compartida entre ellas | Reparte costes y cumple requisitos comunes | Gobernanza compartida |

- **Multicloud**: usar **varios proveedores públicos** a la vez (no es lo mismo que híbrida, que mezcla privada y pública).

- **Riesgos típicos**: **dependencia del proveedor** (*vendor lock-in*), **soberanía y localización** de los datos, disponibilidad de la conexión, costes que crecen sin control.

- **Edge computing** (computación en el borde): procesar los datos cerca de donde se generan (sensores, dispositivos) para reducir la latencia, en lugar de mandarlo todo a la nube.

> [!note] Nube en la Administración
> - El [[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI|ENS]] (RD 311/2022) se aplica también a los proveedores que prestan servicios en la nube al sector público, que deben estar certificados en la categoría que corresponda. El CCN publica guías específicas, como la **[[CCN-STIC|CCN-STIC 823]]** (seguridad en entornos cloud).
> - La **Nube SARA** del apartado 5 es la nube de la AGE sobre la [[Red SARA]].

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#🧩 Ampliación (10-12-2026)|B4-T3.2.1 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] Cloud: remate del apartado 6 · conocimiento general de Claude
> - El **NIST** (SP 800-145) define **5 características, 3 modelos de servicio (IaaS, PaaS, SaaS) y 4 de despliegue** (privada, comunitaria, pública, híbrida). **FaaS, CaaS, DBaaS o DaaS no son del NIST**, y **multinube** tampoco: es usar varias nubes **públicas** de distintos proveedores (la **híbrida** une privada y pública).
> - **DBaaS** = base de datos como servicio (Amazon RDS). **DaaS** = escritorio como servicio (Azure Virtual Desktop): un VDI alquilado.
>
> | ¿Quién gestiona…? | IaaS | PaaS | SaaS |
> |---|---|---|---|
> | Aplicación | Cliente | Cliente | Proveedor |
> | Sistema operativo y *middleware* | Cliente | Proveedor | Proveedor |
> | Servidores, red, almacenamiento | Proveedor | Proveedor | Proveedor |
> | **Datos y accesos** | **Cliente** | **Cliente** | **Cliente** |


## 🟡 Nivel 3 · Si te sobra tiempo

### 31. ARP, RARP, protocolos de enrutamiento y bucles

*B4-T7.1, B4-T7.2 · salió en 2018 · 2019 · 2024 · 4 preguntas en la 1ª parte · 3 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: el protocolo que da la IP a partir de la MAC es RARP.
> - 2019 LI: IGRP es de vector de distancia (las otras opciones: OSPF, IS-IS y OLSR).
> - 🔒 2024 LI: el protocolo que da la dirección física a partir de la lógica; 2024 PI: el mecanismo de temporizador contra los bucles de enrutamiento.

**De tu nota · [[B4 - T7.1 TCP IP#2.1 ARP y VLAN|B4-T7.1 › 2.1 ARP y VLAN]]**

- Protocolo ARP: obtiene la dirección MAC de una IP. Usa broadcast (MAC FF FF FF FF FF FF). Caché ARP (IP - MAC). RARP hace lo inverso (ver [[B4 - T7.2 TCP IP - PROTOCOLOS]]).

> [!note] Ampliación (conocimiento general, no viene del PDF)
> La idea de aislar zonas lógicas independientemente de la topología física es la misma que usa el zoning de una SAN Fibre Channel: ver [[Zoning (SAN)]] (que el propio tema [[B4 - T1.1 ADMON SSOO]] compara con las VLAN).

**De tu nota · [[B4 - T7.2 TCP IP - PROTOCOLOS#1.1 Protocolos de enrutamiento (capa de red)|B4-T7.2 › 1.1 Protocolos de enrutamiento (capa de red)]]**

Protocolos utilizados para apoyar el enrutamiento de datagramas IP y el intercambio de información de enrutamiento.

| Protocolo | Tipo | Descripción | Puerto |
|---|---|---|---|
| RIP (Routing Information Protocol, "contador de saltos, máx. 15") | IGP | Protocolo tipo Interior Gateway Protocol utilizado por los routers para intercambiar información acerca de redes IP a las que se encuentran conectados. Algoritmo de encaminamiento basado en el vector de distancia: calcula la métrica o ruta más corta posible hasta el destino a partir del número de "saltos" o equipos intermedios que los paquetes IP deben atravesar. El límite máximo de saltos es 15: al llegar a 16 se considera una ruta inalcanzable o no deseable. A diferencia de otros protocolos, RIP es un protocolo libre, es decir, puede ser usado por diferentes routers y no únicamente por un solo propietario, como es el caso de IGRP y EIGRP, que son de Cisco Systems | 520 udp |
| RIPng | IGP | Versión de RIP para IPv6 | 521 udp |
| OSPF (Open Shortest Path First) | IGP | Protocolo de red tipo IGP que usa el algoritmo Dijkstra para calcular la ruta más corta entre dos nodos (protocolo IP 89). Ver [[Algoritmo de Dijkstra]] | |
| IGRP (Interior Gateway Routing Protocol) | Vector-distancia (Cisco) | Protocolo de enrutamiento basado en el algoritmo vector-distancia, aunque también tiene en cuenta el estado del enlace. Utiliza una métrica compuesta para determinar la mejor ruta basándose en el ancho de banda, el retardo, la confiabilidad y la carga del enlace. Protocolo propietario de CISCO Systems, no hay implementaciones para equipos de otros fabricantes. No mantenido actualmente por CISCO | |
| EIGRP (Enhanced Interior Gateway Routing Protocol) | Vector-distancia (Cisco) | Versión mejorada de IGRP. Protocolo de enrutamiento de vector distancia que ofrece lo mejor de los algoritmos de vector de distancias. EIGRP es algo más fácil de configurar que OSPF. Protocolo propietario de CISCO Systems, no hay implementaciones para equipos de otros fabricantes | |
| BGP (Border Gateway Protocol) | Exterior | Protocolo mediante el cual se intercambia información de encaminamiento entre Sistemas Autónomos (AS). Por ejemplo, los proveedores de servicio (ISP) registrados en Internet suelen componerse de varios sistemas autónomos y para este caso es necesario un protocolo como BGP para comunicarse entre ellos | 179 tcp |
| EGP (Exterior Gateway Protocol) | Exterior | Protocolo estándar usado para intercambiar información de encaminamiento entre sistemas autónomos en los primeros años de Internet, hasta que fue completamente reemplazado por BGP a mediados de los 90 | |

> [!important] Comparación rápida
> RIP (UDP 520, máx. 15 saltos, libre) frente a IGRP/EIGRP (propietarios de Cisco). BGP es el único de la lista que va sobre TCP (179). La comparación RIP/OSPF con algoritmo, distancia administrativa, etc. está en [[B4 - T7.1 TCP IP]].

**De tu nota · [[B4 - T7.2 TCP IP - PROTOCOLOS#8. Conexiones con otros temas|B4-T7.2 › 8. Conexiones con otros temas]]**

> [!complemento] Bucles de enrutamiento, RSVP y protocolos multimedia (conocimiento general de Claude: no viene del PDF; INAP 2024 PI y 2025 PI)
> - **Soluciones a los bucles de los protocolos vector-distancia** («cuenta a infinito», como en RIP):
>
> | Mecanismo | Qué hace |
> |---|---|
> | **Split horizon** | **No anunciar una ruta por la interfaz por la que se aprendió** |
> | **Poison reverse** | Sí anunciarla de vuelta, pero con **métrica infinita** (16 en RIP) |
> | **Route poisoning** | Anunciar la ruta caída con métrica infinita |
> | **Triggered updates** | Enviar la actualización **en cuanto cambia** algo, sin esperar al temporizador periódico |
> | **Hold down** | Al marcar una ruta como inalcanzable, se **arranca un temporizador** y se ignoran actualizaciones peores. Si al expirar la distancia **sigue siendo infinita**, **se elimina la ruta** (respuesta de INAP 2024) |
> | Máximo de saltos | Poner un tope (15 en RIP; 16 = infinito) |

> [!example]- Preguntas reales (4; las 2 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 83** · Indique el protocolo que permite conocer la dirección IP asociada a una dirección MAC: → **RARP**
> - **2019 LI nº 73** · De los siguientes protocolos de enrutamiento, ¿cuá l utiliza un algoritmo de vector de distancia? → **IGRP**

### 32. Almacenamiento: DAS, SAN, NAS, thin provisioning e infraestructura convergente

*B4-T1.1, B4-T3.2.1 · salió en 2019 · 2024 · 3 preguntas en la 1ª parte · 1 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2019 LI: thin provisioning = virtualización del almacenamiento que asigna el espacio de forma justa y puntual.
> - 🔒 2024 LI: SAN frente a NAS; 2024 PI: qué es la infraestructura convergente.

**De tu nota · [[B4 - T1.1 ADMON SSOO#3. Sistemas de almacenamiento (DAS / SAN / NAS)|B4-T1.1 › 3. Sistemas de almacenamiento (DAS / SAN / NAS)]]**

| | DAS | SAN | NAS |
|---|---|---|---|
| Conexión | Física directa | Red de almacenamiento independiente (switches FC o IP) | Red IP normal (Ethernet) |
| Modo de acceso | Bloque | Bloque | Fichero |
| Consumido por | Un único servidor | Varios servidores (necesitan acceso a la red de almacenamiento y a la de máquinas) | Varios equipos vía red IP |
| Sistema de ficheros | Arriba, en el servidor | Arriba, en el servidor (abajo solo hay bloques) | Abajo, en el propio NAS (NFS/CIFS es una vista instrumental de esos ficheros) |
| Marcas comerciales | — | EMC | Netapp, Qnap, Synology |

- **[[DAS (Direct Attached Storage)|DAS (Direct Attached Storage)]]**: conexión física. Gestionar directamente los drivers aporta gran velocidad. Orientado a ser consumido por un único servidor.
- **[[SAN (Storage Area Network)|SAN (Storage Area Network)]]**: sistema de almacenamiento compartido, accedido a través de switches, por la red. Es una red de almacenamiento independiente de la red de máquinas — los servidores que necesitan este tipo de almacenamiento tienen acceso a las dos redes. Los switches IP son más lentos pero más baratos; los switches FC (Fiber Channel) son más caros pero más rápidos. El acceso, sea por FC o IP, se hace con comandos [[SCSI (Small Computer System Interface)|SCSI]] a través de la SCSI Layer, con los protocolos SCSI o FCP. Las cabinas de discos también se llaman cabinas de almacenamiento o **Storage Arrays**.
- **[[NAS (Network Attached Storage)|NAS (Network Attached Storage)]]**: sistema de almacenamiento compartido al que se accede por la propia red IP, por Ethernet. NFS/CIFS es un file system instrumental, ya que realmente es una vista de los ficheros de abajo. Acceso en modo fichero. Si tenemos HBA a un FC, el sistema de ficheros es ZFS.
- Comandos para obtener información de la tarjeta HBA de FC: `syminq hba` | `/usr/sbin/hbanyware/hbacmd listHBAs` | `systool -c fc_host -v`
- VMware Xserver coge el almacenamiento para las máquinas virtuales de discos de SAN.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Regla mnemotécnica rápida: DAS = "mío y solo mío" (sin red de por medio). SAN = "bloques compartidos por red dedicada" (el servidor cree que el disco es local, aunque no lo es). NAS = "ficheros compartidos por la red normal" (el servidor pide ficheros, no bloques — el trabajo de sistema de ficheros ya lo hace el propio NAS).

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#2.2 Virtualización del almacenamiento|B4-T3.2.1 › 2.2 Virtualización del almacenamiento]]**

| Nivel | Tipo | Técnica |
|---|---|---|
| **Bloque** | De servidor | **LVM** — ver [[LVM (Logical Volume Manager)]] |
| **Bloque** | De dispositivo | **RAID**: la controladora me abstrae — ver [[RAID (Redundant Array of Independent Disks)]] |
| **Bloque** | De red | **SAN, vSAN**: se usan las **LUNs** para abstraerse — ver [[SAN (Storage Area Network)]] y [[LUN y LUN Masking]] |
| **Fichero** | — | **NAS** (NFS / CIFS / AFP) — ver [[NAS (Network Attached Storage)]] |

**De tu nota · [[B4 - T3.2.1 VIRTUALIZACION#6.3 Modelos de despliegue: nubes privadas, públicas e híbridas|B4-T3.2.1 › 6.3 Modelos de despliegue: nubes privadas, públicas e híbridas]]**

> [!complemento] Infraestructura convergente frente a hiperconvergente (conocimiento general de Claude: no viene del PDF; INAP 2024 PI)
> | | **Convergente (CI)** | **Hiperconvergente (HCI)** |
> |---|---|---|
> | Qué es | Solución **definida por hardware** que **combina cómputo, red, almacenamiento y virtualización** en un paquete preconfigurado y validado por el fabricante | Solución **definida por software**: todo corre en nodos x86 estándar y el almacenamiento se virtualiza entre ellos (vSAN, Nutanix) |
> | Componentes | Siguen siendo **equipos separados**, integrados y gestionados juntos | **Un solo tipo de nodo**; se crece añadiendo nodos |

> [!example]- Preguntas reales (3; las 2 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2019 LI nº 60** · En el contexto de la administración del almacenamiento, ¿qué es el “Thin Provisioning”? → **Es método de virtualización de almacenamiento que per mite que el espacio se asigne de forma justa y puntual.**

### 33. Directorio Activo, port security, monitorización e ITSM

*B4-T4, B4-T5 · salió en 2018 · 2025 · 2026 · 5 preguntas en la 1ª parte · 6 en el Supuesto II*

> [!tip] Ya lo estudias en otro bloque
> - [[B2 - T4.2 WINDOWS Y SISTEMAS OPERATIVOS MOVILES|B2-T4.2]]: Directorio Activo: bosque, árbol, dominio, OU, GPO y PSO (lo estudias en el B2)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: jerarquía del Directorio Activo: bosque, árbol, dominio, unidad organizativa.
> - 🔒 2025: el objeto del Directorio Activo que da políticas de contraseña distintas, y qué es una MAC sticky; 2026: una plataforma de monitorización y un sistema ITSM.

**De tu nota · [[B4 - T4 ADMON REDES#5. Conexiones con otros temas|B4-T4 › 5. Conexiones con otros temas]]**

> [!complemento] Active Directory y seguridad de puertos en switches (conocimiento general de Claude: no viene del PDF; INAP 2018 y 2025)
> - **Jerarquía de Active Directory, de mayor a menor: bosque → árbol → dominio → unidad organizativa (UO).**
>   - **Bosque**: el conjunto de árboles; comparte esquema y catálogo global.
>   - **Árbol**: dominios con un espacio de nombres DNS contiguo.
>   - **Dominio**: frontera de administración y de replicación.
>   - **UO**: contenedor dentro de un dominio para delegar la administración y aplicar GPO.
> - **Port security en switches** (Cisco): limita qué direcciones MAC pueden usar un puerto.
>   - Una **MAC *sticky*** es una dirección **aprendida dinámicamente que pasa a la configuración en ejecución** (*running-config*) y **puede guardarse** en la de inicio para que **sobreviva a un reinicio**.
>   - Distractores: apagar el puerto al recibir una BPDU es **BPDU Guard**; pasar directamente a *forwarding* sin esperar a Spanning Tree es **PortFast**.

**De tu nota · [[B4 - T4 ADMON REDES#🧩 Ampliación (10-12-2026)|B4-T4 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] FCAPS y herramientas de monitorización · conocimiento general de Claude
> | Herramienta | Qué es |
> |---|---|
> | **Datadog** | Monitorización en la nube (SaaS, de pago) |

**De tu nota · [[B4 - T5 SEGURIDAD SI Y CPD#4. Herramientas de gestión de incidencias / ticketing|B4-T5 › 4. Herramientas de gestión de incidencias / ticketing]]**

| | | | |
|---|---|---|---|
| GLPI | Bugzilla | Trac | SpiceWorks help desk |
| Request Tracker (RT) | Redmine | OTRS | Remedy (soporte al **SLA**) |
| MANTIS Bug Tracker | JIRA | OSTicket | |

> [!example]- Preguntas reales (5; las 4 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 73** · Señale la respuesta que refleja, de forma ordenada, la estructura jerárquica del Directorio Activo de Microsoft. → **Bosque, árbol, dominio, unidad organizativa.**

### 34. Administración de SGBD: Oracle, PostgreSQL y puertos

*B4-T2.1 · salió en 2018 · 2026 · 4 preguntas en la 1ª parte · 6 en el Supuesto II*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI: en Oracle, el tablespace es una unidad lógica de almacenamiento (lo falso: que un datafile pueda pertenecer a varios tablespaces).
> - 2018 LI: en psql, «\list» muestra las bases de datos; las instantáneas (snapshots) de SQL Server permiten, entre otras cosas, sacar informes de un momento dado.
> - 🔒 2026: un comando de RMAN.

**De tu nota · [[B4 - T2.1 ADMON BBDD#2. Puertos TCP (tabla resumen del PDF)|B4-T2.1 › 2. Puertos TCP (tabla resumen del PDF)]]**

| SGBD | Puerto TCP |
|---|---|
| Oracle | 1521 / 2483 / 2484 |
| SQL Server | 1433 |
| MySQL | 3306 |
| Postgres | 5432 |

> [!important] Oracle: 1521 sustituido por 2483 y 2484 (TLS)
> El puerto 1521 de Oracle está ahora reemplazado por el **2483** y el **2484** (TLS). Es un dato de actualización oficial (puerto 2484 con TLS).

**De tu nota · [[B4 - T2.1 ADMON BBDD#3.2 Estructura lógica vs física|B4-T2.1 › 3.2 Estructura lógica vs física]]**

| Estructura lógica | Estructura física (dentro del SO, pero fuera de Oracle) |
|---|---|
| Base de datos | — |
| Tablespaces | Archivos de datos |
| Segmentos | (una tabla puede estar en varios data files) |
| Extensiones | — |
| Bloques | Bloques del SO (existe un **mapeo** entre bloques lógicos y físicos) |

| Concepto | Definición del PDF |
|---|---|
| **Tablespace** | Agrupa segmentos/objetos. Puede guardarse en uno o varios ficheros |
| **Segmento** | Tabla, Índice, Undo, LOB, etc. Una tabla puede estar en varios data files. Al crear una tabla puedes especificar a qué tablespace pertenece |
| **Extensión** | Los segmentos se dividen en *Logical Extents*, como el LVM ([[LVM (Logical Volume Manager)]]). Son datos contiguos |
| **Bloque** | Cada extensión tiene uno o varios bloques lógicos. Existe un mapeo entre los bloques lógicos y los físicos |

> [!important] Tablespaces por defecto en Oracle
> `system` / `user` / `sysaux` (según el PDF y su actualización oficial).

**De tu nota · [[B4 - T2.1 ADMON BBDD#3.5 Backup en Oracle|B4-T2.1 › 3.5 Backup en Oracle]]**

| Herramienta | Ejemplo / nota |
|---|---|
| **RMAN** | `RMAN > BACKUP TABLESPACE ts_data FORMAT '/location' TAG 'nombre' FROM TIME ___ UNTIL TIME ___` |
| **Data Pump** | Exportación/importación (detalle en [[B4 - T2.2 ADMON BBDD - SGBD]]) |

**De tu nota · [[B4 - T2.1 ADMON BBDD#🧩 Ampliación (10-12-2026)|B4-T2.1 › 🧩 Ampliación (10-12-2026)]]**

> [!complemento] Copias en caliente y scripts de RMAN · conocimiento general de Claude
> | Concepto | Qué es |
> |---|---|
> | `LIST SCRIPT NAMES` | RMAN: lista los scripts guardados en el catálogo de recuperación |

> [!complemento] Lo preguntó el INAP y no está en tu nota (respuesta de la plantilla oficial)
> - 2018 LI: en el terminal psql de PostgreSQL, «\list» muestra las bases de datos.
> - 2018 LI: las instantáneas de base de datos (snapshots) de SQL Server fijan su estado en un momento dado y permiten, entre otras cosas, sacar informes de ese momento. Tu nota solo trae el nivel de aislamiento Snapshot, que es otra cosa.

> [!example]- Preguntas reales (4; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 39** · En relación al gestor de base de datos ORACLE, señale la correcta: → **Un tablespace es una unidad lógica de almacenamiento.**
> - **2018 LI nº 47** · En PostgreSQL 9.2, una vez conectado al terminal interactivo de PostgreSQL mediante el comando psql, ¿qué opción se puede ejecutar para obtener las bases de datos disponibles? → **\list**
> - **2018 LI nº 51** · De entre las siguientes, señale cuál es una ventaja de las instantáneas de Base de Datos (snapshot) en SQLSERVER: → **Permiten crear instantáneas de un momento temporal determinado permitiendo, entre otros, la generación de informes a partir de los datos contenidos en las mismas.**

### 35. Microservicios

*B4-T3.3 · salió en 2019 · 2024 · 2 preguntas en la 1ª parte*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2019 LI: las dos estrategias de composición son coreografía y orquestación.
> - 🔒 2024 PI: qué no es un beneficio de los microservicios.

**De tu nota · [[B4 - T3.3 MICROSERVICIOS#1. Concepto y características|B4-T3.3 › 1. Concepto y características]]**

Los **contenedores son ideales para las arquitecturas de μs** (ver [[B4 - T3.2.1 VIRTUALIZACION]]). Son servicios que pueden ser **desplegados de manera independiente** y que se modelan **alrededor de un dominio de negocio**.

| Característica | Explicación |
|---|---|
| Tamaño | "μ" **no** significa muy pequeño: el tamaño lo dictará el **servicio que preste** |
| Cajas negras | Tienen una funcionalidad definida y producen un resultado |
| Tipo de arquitectura | Son un **tipo de SOA** — ver [[SOA (arquitectura orientada a servicios)]] |
| Acoplamiento | **Muy débilmente acoplados** |
| Granularidad | **Muy fina** (poca responsabilidad) |
| Comunicación | Mediante **protocolos ligeros** (http) |
| Equipos | **Equipos de desarrollo independientes** |
| Tecnología | Pueden definirse en **diferentes lenguajes** y con **distintas BD**. Cada μs puede tener su BD (100 % independiente) |
| Resiliencia | Si falla un μs **no se viene abajo toda la app** |

> [!important] Idea clave
> No todo funciona mejor con μs. Son un tipo de SOA, con granularidad muy fina y cada μs con su propia BD (100 % independiente).

**De tu nota · [[B4 - T3.3 MICROSERVICIOS#5.1 Orquestación|B4-T3.3 › 5.1 Orquestación]]**

| Concepto | Definición |
|---|---|
| **Nodo** | Elemento del clúster que puede albergar **pods** en su interior |
| **Clúster** | Agrupación de nodos a orquestar. **Al menos 1 master y 1 worker** |
| **Pod** | Conjunto de **uno o más contenedores** |
| **Servicio** | Conjunto de pods a los que enviamos tráfico (**ingress**) |
| **Volumen** | Directorio con datos accesibles a los contenedores del pod |
| **Namespace** | **Clúster virtual** o partición de nuestro clúster |

Productos: **Docker Swarm** y **Kubernetes** (ver [[B4 - T3.2.1 VIRTUALIZACION]] y el laboratorio [[B4 - T3.2.2 VIRTUALIZACION - DOCKER]]).

**De tu nota · [[B4 - T3.3 MICROSERVICIOS#7. Escalado|B4-T3.3 › 7. Escalado]]**

> [!complemento] Componentes de Kubernetes y beneficios de los microservicios (conocimiento general de Claude: no viene del PDF; INAP 2024 y 2025)
> **Beneficios de los microservicios:** escalado flexible e independiente, integración y entrega continuas, resistencia a errores (una funcionalidad se degrada sin tumbar la aplicación) y **libertad tecnológica** (cada servicio con su lenguaje y su base de datos, «políglota»). Por eso «el enfoque de diseño único, **sin posibilidad de elegir la tecnología**» **NO** es un beneficio: eso describe el monolito.

> [!example]- Preguntas reales (2; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2019 LI nº 63** · En las arquitecturas de microservicios las funcion alidades se implementan mediante la composición de distintos microservicios. Existen dos estrategias para gestionar esta composición, que son: → **Coreografía y orquestación.**

### 36. Organismos: ITU, IETF, ICANN, IANA

*B4-T7.1 · salió en 2022 · 2024 · 2 preguntas en la 1ª parte*

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2022 LI: el organismo de la ONU especializado en telecomunicaciones es la ITU.
> - 🔒 2024: qué es el IETF.

**De tu nota · [[B4 - T7.1 TCP IP#3.1 Organización de Internet y RFC|B4-T7.1 › 3.1 Organización de Internet y RFC]]**

Diagrama "Modelo Organizativo de Internet" del PDF:

| Ámbito | Organismo | Detalle |
|---|---|---|
| Estandarización | ISOC | Sociedad de la que cuelga el comité IAB |
| | IAB (comité) | De él dependen IETF e IRTF |
| | IETF | Publicación de estándares: RFC (Request For Comments) |
| | IRTF | Investigación |
| Gestión / Control | ICANN | |
| | IANA (departamento de ICANN) | Asigna a los RIR |
| | RIR (entidades de registro regionales) | RIPE NCC (Europa), LACNIC (Latam), APNIC (Asia Pacífico), AFRINIC (África), ARIN (América) |
| | LIR / RIR local | Por debajo de los RIR |
| | ISP | Último escalón |

- RFC: publicaciones que describen el funcionamiento de Internet y otras redes, protocolos, procedimientos...
- Los RIR se encargan de asignar direcciones IP y números de sistemas autónomos (AS) para su encaminamiento BGP.

**De tu nota · [[B4 - T7.1 TCP IP#12. Conexiones con otros temas|B4-T7.1 › 12. Conexiones con otros temas]]**

> [!complemento] Primitivas OSI, organismos de Internet y direcciones asignables (conocimiento general de Claude: no viene del PDF; INAP 2018, 2019, 2022 y 2024)
> - **Organismos:**
>   - **IETF**: **crea los estándares de Internet** (RFC).
>   - **ICANN**: coordina el DNS y los identificadores de Internet.
>   - **IANA**: funciones de la raíz del DNS y asignación de direcciones y números.
>   - **IGF**: el **Foro de Gobernanza de Internet** (ONU).

> [!example]- Preguntas reales (2; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2022 LI nº 75** · ¿Cuál de los siguientes organismos está especializado en telecomunicaciones de la Organización de las Naciones Unidas (ONU), encargado de regular las telecomunicaciones a nivel internacional entre las distintas administraciones y empresas operadoras? → **ITU**

### 37. Conmutación de circuitos y de paquetes; bit de paridad

*B4-T6.1 · salió en 2018 · 2025 · 3 preguntas en la 1ª parte*

> [!tip] Ya lo estudias en otro bloque
> - [[B2 - T1 INFORMATICA BASICA|B2-T1]]: detección de errores y bit de paridad (lo estudias en el B2)

> [!example] 🎯 Así lo ha preguntado el INAP
> - 2018 LI y PI: con paridad impar, a 0111011 y a 0011100 se les añade un 0 (las dos ya tienen un número impar de unos).
> - 🔒 2025: lo que define a la conmutación de circuitos frente a la de paquetes.

**De tu nota · [[B4 - T6.1 REDES DE CONMUTACION Y MEDIOS DE TRANSMISION#1. Tipos de redes de conmutación|B4-T6.1 › 1. Tipos de redes de conmutación]]**

| Tipo | Idea clave | Ejemplos |
|---|---|---|
| Conmutación de circuitos | Se establece un circuito para la comunicación entre dos usuarios y se **reservan recursos**, que permanecen mientras dure la "sesión". No se aprovecha el ancho de banda cuando no hay nada que decir, porque los recursos están reservados solo para esa comunicación | RTB / RDSI |
| Conmutación de paquetes | El mensaje se divide en unidades pequeñas. **Multiplexación**: aprovechamiento total de los recursos (si tú no los usas, otro podrá usarlos). **Encaminamiento** | Datagramas y circuitos virtuales |

##### 1.1 Conmutación de paquetes: datagramas vs circuitos virtuales

| | Datagramas | Circuitos virtuales |
|---|---|---|
| Orientación | **No orientado a conexión** | **Orientado a conexión** |
| Entrega | No hay garantía de entrega; los paquetes podrían llegar desordenados | Existe un establecimiento de ruta previo |
| Tipos | — | Permanentes (clientes importantes) o conmutados |
| Ejemplos | IP | ATM, Frame Relay, MPLS, X.25 (antiguo; redes de transporte de datos; redes de valor añadido) |

##### 1.2 Otras categorías de comunicaciones

| Categoría | Descripción | Ejemplos |
|---|---|---|
| Redes de difusión | Cuando comparten los medios | LAN BUS, Wireless, etc. |
| Redes de punto a punto | Enlace dedicado entre extremos | LAN Estrella |

> [!example]- Preguntas reales (2; las 1 de 2024–2026 no se copian aquí: están reservadas para tus simulacros)
> - **2018 LI nº 88** · En una transmisión se envían secuencialmente dos tramas (A:0111011; B:0011100). Para incorporar un mecanismo de detección de errores se va a añadir un bit de paridad impar a cada una. ¿Cuáles serían los bits de paridad impar en cada caso? → **A:0; B:0**


## 🔑 Resumen ultra-rápido

- **🔴 Nivel 1 · Sale siempre:** 1. HTTP: códigos de respuesta y versiones · 2. CPD: norma TIA-942 (Tier I a IV), zonas y eficiencia (PUE) · 3. Modelo OSI y TCP/IP, y transporte (TCP y UDP) · 4. Ethernet: CSMA/CD, subcapas LLC y MAC, tramas y transceptores · 5. Criptografía: simétricos frente a asimétricos · 6. IPv4: clases, direcciones asignables, subredes y NAT · 7. Linux: los comandos que caen · 8. Windows: net user, net start, PowerShell, WSUS y sfc · 9. Backup: completa, incremental, diferencial, 3-2-1 y snapshots · 10. Seguridad: amenaza, riesgo, metodologías, ITIL, BYOD y vulnerabilidades · 11. Ataques: phishing y variantes, pharming, spoofing, sniffing, DDoS, malware · 12. Correo: SMTP, POP3, IMAP, puertos y DNS (MX, SOA, DKIM) · 13. VPN: PPTP, L2TP, IPSec, TLS, AAA y WireGuard · 14. Medios de transmisión: par trenzado, fibra, atenuación y diafonía · 15. SSL/TLS: versiones, handshake y certificados · 16. Virtualización: hipervisor tipo 1 y tipo 2 · 17. Herramientas del CCN-CERT y guías CCN-STIC · 18. IPv6: tipos de dirección (FF00::/8) y cabecera · 19. Gestión de red: SNMP, CMIP y FCAPS
- **🟠 Nivel 2 · Muy probable:** 20. Contenedores: Docker y Kubernetes · 21. Wi-Fi y Bluetooth: estándares, seguridad, WPS y KRACK · 22. Familia IEEE 802: Spanning Tree, VLAN 802.1Q y PoE · 23. Dispositivos de interconexión, topologías y tipos de red · 24. Seguridad perimetral: cortafuegos, DMZ, IDS/IPS y honeypot · 25. Firma electrónica: proceso y formatos XAdES, CAdES y PAdES · 26. Virtualización del escritorio (VDI) · 27. Voz sobre IP: SIP, H.323, RTP y RSVP · 28. Puertos por defecto: la tabla maestra · 29. Redes móviles e IoT: LPWAN, Bluetooth LE y dividendo digital · 30. 🆕 Cloud computing: IaaS, PaaS, SaaS y nubes privada, pública e híbrida
- **🟡 Nivel 3 · Si te sobra tiempo:** 31. ARP, RARP, protocolos de enrutamiento y bucles · 32. Almacenamiento: DAS, SAN, NAS, thin provisioning e infraestructura convergente · 33. Directorio Activo, port security, monitorización e ITSM · 34. Administración de SGBD: Oracle, PostgreSQL y puertos · 35. Microservicios · 36. Organismos: ITU, IETF, ICANN, IANA · 37. Conmutación de circuitos y de paquetes; bit de paridad

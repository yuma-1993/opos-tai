> [!abstract] Qué vas a leer
> El test gira en torno a cuatro ideas: **las generaciones de Wi-Fi** (qué estándar es cada una, sus bandas y velocidades), **las técnicas que las hacen más rápidas** (QAM, OFDMA, MIMO, BSS Coloring, MLO), **cómo se organiza una red Wi-Fi** (BSS, ESS, SSID, BSSID) y **WiGig**, el Wi-Fi de 60 GHz. Al final, unos matices de vocabulario (handover, roaming) y las preguntas del test que conviene matizar.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. Las tablas de generaciones, QAM, SU/MU-MIMO y la arquitectura ad hoc / infraestructura / malla ya estaban en tu nota **B4-T6.2 Redes móviles** (§6). Lo que faltaba (BSS/ESS y sus identificadores, WiGig, MIMO y multitrayectoria, BSS Coloring, MLO, 6E, Wi-Fi 8) se ha añadido allí como complemento naranja.

## 1. El estándar y sus generaciones

Wi-Fi es la **marca** de la Wi-Fi Alliance para los equipos que cumplen la norma **IEEE 802.11** (IEEE = *Institute of Electrical and Electronics Engineers*). Desde 2018 las versiones tienen un nombre comercial con número, más fácil de recordar que las letras:

| Estándar | Nombre | Bandas | Velocidad máxima teórica | Modulación | Acceso al medio | Lo nuevo |
|---|---|---|---|---|---|---|
| **802.11n** | **Wi-Fi 4** | 2,4 GHz (5 GHz opcional) | **600 Mbps** (4 flujos × 150) | 64-QAM | OFDM | **SU-MIMO** |
| **802.11ac** | **Wi-Fi 5** | **Solo 5 GHz** | 1,3 Gbps (ola 1) / **3,5 Gbps** (ola 2) | 256-QAM | OFDM | **MU-MIMO** de bajada |
| **802.11ax** | **Wi-Fi 6** | 2,4 y 5 GHz | **9,6 Gbps** | **1024-QAM** | **OFDMA** | MU-MIMO de subida y bajada, **BSS Coloring**, TWT |
| 802.11ax | **Wi-Fi 6E** | 2,4, 5 y **6 GHz** | 9,6 Gbps (igual) | 1024-QAM | OFDMA | **La banda de 6 GHz** |
| **802.11be** | **Wi-Fi 7** | 2,4, 5 y 6 GHz | **46 Gbps** | **4096-QAM** | OFDMA | **MLO**, canales de 320 MHz, 16 flujos |
| **802.11bn** | **Wi-Fi 8** | — | — | — | — | En desarrollo, centrado en la fiabilidad |

> [!tip] Cómo recordar las letras
> **n**-**ac**-**ax**-**be**-**bn** = 4-5-6-7-8. Una pista: la **a** de *ax* y la **e** de *be* van seguidas en el alfabeto, como el 6 y el 7.

> [!important] Wi-Fi 6E no es más rápido que Wi-Fi 6
> Tiene **la misma velocidad teórica** (9,6 Gbps). Lo que gana es **espectro**: la banda de 6 GHz, casi vacía, con muchos más canales y menos interferencia. Se nota en sitios con muchos dispositivos.

Todas las velocidades son **máximas teóricas**, de laboratorio. La real depende de las paredes, la distancia, los vecinos y cuántos equipos haya conectados.

## 2. Las bandas: 2,4, 5, 6 y 60 GHz

La regla física es sencilla: **a más frecuencia, más velocidad posible pero menos alcance** y peor paso a través de paredes.

| Banda | A favor | En contra |
|---|---|---|
| **2,4 GHz** | Llega lejos y atraviesa paredes; todos los dispositivos la entienden | Saturada: pocos canales que no se pisen y mucha interferencia (es banda **ISM**: microondas, juguetes de radiocontrol, Bluetooth) |
| **5 GHz** | Más canales, más ancho de banda, menos interferencia | Menos alcance y peor con los obstáculos; los equipos muy antiguos no la usan |
| **6 GHz** (6E y 7) | Mucho espectro libre | Aún menos alcance |
| **60 GHz** (WiGig) | Velocidades de varios gigabits y latencia mínima | No atraviesa ni una pared: una sola habitación |

Por eso casi todos los puntos de acceso son **de doble banda** (o triple): emiten a la vez en 2,4 y en 5 GHz, y cada dispositivo usa la que puede.

## 3. Cómo se consigue más velocidad

### Modulación: QAM

**QAM** (*Quadrature Amplitude Modulation*, modulación de amplitud en cuadratura) codifica bits variando **la amplitud y la fase** de la onda. Cada combinación posible es un «símbolo», y cuantas más combinaciones distinga el receptor, más bits lleva cada símbolo:

| Modulación | Bits por símbolo | Generación |
|---|---|---|
| 256-QAM | 8 | Wi-Fi 5 |
| **1024-QAM** | **10** | **Wi-Fi 6** |
| **4096-QAM** | **12** | **Wi-Fi 7** |

El precio: con tantos símbolos tan parecidos, solo funciona con **muy buena señal**, cerca del punto de acceso.

### Acceso al medio: OFDMA

**OFDMA** (*Orthogonal Frequency Division Multiple Access*, acceso múltiple por división de frecuencias ortogonales) **no es una modulación**: es cómo se **reparte el canal**. Divide el canal en muchas subportadoras y asigna grupos de ellas a **varios clientes en la misma transmisión**. Antes (OFDM), cada transmisión era para un solo cliente aunque solo mandara un paquetito.

> [!important] No confundir
> **QAM = modulación** (cuántos bits por símbolo). **OFDMA = acceso al medio y multiplexación** (a quién le toca cada trozo del canal). Wi-Fi 6 y Wi-Fi 7 usan los dos.

### MIMO: varias antenas y los rebotes

**MIMO** (*Multiple Input Multiple Output*) usa **varias antenas** para enviar **varios flujos de datos a la vez** por el mismo canal. La clave es la **multitrayectoria**: la señal rebota en paredes y techos y llega por caminos distintos. Antes eso era un problema; con MIMO, como las antenas están en posiciones ligeramente distintas, cada flujo sigue su propio camino y el receptor los separa. Resultado: **más rendimiento y más alcance**. La **penetración de obstáculos no mejora**: eso depende de la banda.

| Variante | Qué hace | Desde |
|---|---|---|
| **SU-MIMO** (*Single User*) | Varios flujos, pero para **un solo cliente** cada vez; los demás esperan su turno | Wi-Fi 4 |
| **MU-MIMO** (*Multiple User*) | Flujos **simultáneos a varios clientes**, cada uno con su trayectoria | **Wi-Fi 5** (solo de bajada, 4 clientes), Wi-Fi 6 (subida y bajada, **8 flujos**), Wi-Fi 7 (**16 flujos**) |

### BSS Coloring

Cuando dos puntos de acceso cercanos (tuyos o del vecino) usan **el mismo canal**, cada uno oye las tramas del otro y espera a que el canal quede libre, aunque esa trama no le moleste. **BSS Coloring**, desde **Wi-Fi 6**, marca las tramas de cada BSS con un **color**: un número de 6 bits (de 1 a 63). Si un equipo oye una trama de **otro color** y con señal débil, sabe que es de otra red y **transmite igual**. Si dos BSS cercanos tienen el mismo color, **cambian de color**. Resultado: menos espera, más rendimiento en edificios llenos de redes.

### MLO: varias bandas a la vez (Wi-Fi 7)

**MLO** (*Multi-Link Operation*) es la gran novedad de Wi-Fi 7: el dispositivo se conecta **a la vez por varias bandas** (2,4, 5 y 6 GHz). Puede repartir los datos entre ellas (**más ancho de banda**, transmisión en paralelo) o mandar lo mismo por dos para que llegue seguro (**menos latencia**). Es la versión sin cables de la **agregación de enlaces** (*link aggregation*, *bonding*, *port channel*) de las redes cableadas.

Wi-Fi 7 se diseñó, en resumen, para dar **más ancho de banda y menos latencia**: 4096-QAM, canales de hasta 320 MHz, 16 flujos MU-MIMO y MLO.

## 4. Cómo se organiza una red Wi-Fi

### Los conjuntos de servicio

| Término | Qué es |
|---|---|
| **SS** (*Service Set*) | Un conjunto de dispositivos que se comunican por wifi |
| **BSS** (*Basic Service Set*) | La **unidad básica**: **un punto de acceso** (una radio) **y los clientes asociados** a él |
| **IBSS** (*Independent BSS*) | Una red **ad hoc**: sin punto de acceso, los equipos hablan directamente entre ellos |
| **ESS** (*Extended Service Set*) | **Varios BSS** unidos que forman **una sola red lógica**: varios puntos de acceso con el mismo nombre |

Por tanto, un BSS **no es lo mismo que una red Wi-Fi**: es solo una parte. Una casa con un único router tiene una red de un solo BSS (*monoBSS*). Una oficina con diez puntos de acceso tiene un ESS con diez BSS.

### Los identificadores

| Identificador | Qué es | Ejemplo |
|---|---|---|
| **SSID** (*Service Set Identifier*) | El **nombre de la red** que ve el usuario. Hasta **32 octetos**, normalmente texto. Lo emite el AP en las tramas *beacon* | `CasaWiFi` |
| **BSSID** (*Basic SSID*) | Identifica **cada BSS**: normalmente la **dirección MAC** de la radio del punto de acceso. Lo pone el fabricante | `00:11:22:33:44:55` |
| **ESSID** (*Extended SSID*) | El identificador del ESS. En la práctica es **el mismo texto que el SSID** | `CasaWiFi` |

Una red con **un solo SSID** puede tener **muchos BSSID**: uno por cada AP, y también uno por cada banda del mismo AP (la radio de 2,4 GHz y la de 5 GHz son dos BSS distintos con el mismo nombre). Así el móvil puede pasar de uno a otro sin que el usuario cambie de red.

> [!note] El BSSID de difusión
> Un BSSID con todos los bits a 1, `FF:FF:FF:FF:FF:FF`, es el **BSSID de difusión** (*broadcast* o comodín). Solo se usa en las **peticiones de sondeo** (*probe request*), cuando un dispositivo pregunta «¿qué redes hay por aquí?» a todos los puntos de acceso. El BSSID **no es la IP del router**: es una dirección de capa 2.

### Tres formas de montarla

| Montaje | Cómo es | Ventajas | Inconvenientes |
|---|---|---|---|
| **BSS** (un AP) | Un único punto de acceso para todo | Simple, barato; perfecto para una casa | Cobertura limitada, **sin redundancia** (si cae el AP, cae la red), sin itinerancia, no escala |
| **ESS básico** | Varios AP unidos **por cable** (switches), cada uno a su aire | Más cobertura, redundancia, **itinerancia básica** | Los AP no se coordinan: no hay rutas alternativas ni inteligencia |
| **ESS en malla** (*mesh*) | Varios AP que se hablan **por wifi** entre ellos | Rutas múltiples, **se reparan solos**, itinerancia avanzada, fácil de ampliar | Más caro; cada salto inalámbrico consume ancho de banda |

Y según haya o no punto de acceso: red **de infraestructura** (todo pasa por el AP) o red **ad hoc** o **independiente** (los equipos se conectan entre sí; Wi-Fi Direct).

## 5. WiGig: el Wi-Fi de 60 GHz

**WiGig** es Wi-Fi en la banda de **60 GHz**: ondas tan cortas que dan velocidades de varios gigabits, pero que **no atraviesan paredes** ni ventanas. Alcance de **1 a 10 metros**, una sola habitación sin obstáculos.

| Estándar | Velocidad |
|---|---|
| **802.11ad** | Hasta **7 Gbps** |
| **802.11ay** (su mejora) | De **20 a unos 40 Gbps** |

- **Ventajas**: muchísimo ancho de banda y **latencia mínima**. Sirve para streaming de vídeo sin comprimir, gafas de realidad virtual o bases de conexión inalámbricas.
- **No sustituye al Wi-Fi: lo complementa.** Los equipos WiGig suelen ser **tribanda** (2,4, 5 y 60 GHz) y saltan a 60 GHz solo cuando están cerca.
- Hoy está superado en la práctica: **Wi-Fi 7** da más velocidad teórica (46 Gbps) con frecuencias mucho más bajas, que sí atraviesan paredes.

## 6. Handover, roaming y otros términos

| Término | Qué es |
|---|---|
| **Handover** (inglés británico) / **handoff** (inglés de EE. UU.) | Una comunicación activa (llamada, sesión wifi, datos móviles) **pasa de una célula, antena o AP a otro sin cortarse**, dentro de la misma red u operador |
| **Reasignación de canal** | Cuando en el handover cambia también el **canal o la frecuencia** de radio |
| **Roaming** (itinerancia) | En sentido estricto, pasar a **otra red u otro operador**: te vas a Francia y tu móvil usa un operador francés |

Coloquialmente, en Wi-Fi se llama *roaming* a pasar de un AP a otro de la misma red, y muchos usan *roaming* y *handover* como sinónimos. Tu nota B4-T6.2 usa la distinción estricta: **roaming = cambio de operador, handover = cambio de celda**.

Curiosidad de vocabulario que pregunta el test: *fibra* es **fibre** en inglés británico y **fiber** en el de EE. UU.

## 7. Preguntas del test que conviene matizar

| Pregunta | Qué dice el test | Matiz |
|---|---|---|
| Definición de BSS Coloring | El color es «un valor que representa el **ancho de banda** de un canal» y, si coincide, «el sistema **cambia de canal**» | El color es un **número de 6 bits que identifica el BSS**, no un ancho de banda. Si dos BSS coinciden, **cambian de color**, no de canal |
| Definición de BSS | «Un punto de acceso» | Más preciso: **un punto de acceso y sus clientes** |
| Velocidad de Wi-Fi 4 | 600 Mbps | Correcto (4 flujos). Tu nota da 150 Mbps (un flujo) y 1,2 Gbps en otro cuadro: si sale, **600 Mbps** es la cifra del estándar |
| «5 GHz tiene más reflexión» | Lo da como motivo de su menor alcance | Lo que pasa a más frecuencia es que la señal **se atenúa y se absorbe más** al atravesar obstáculos |
| Wi-Fi 5 «exclusivamente 5 GHz» | Correcto | El estándar 802.11ac es solo de 5 GHz. Los routers Wi-Fi 5 que emiten en 2,4 GHz lo hacen **con 802.11n** |

## 🔑 Resumen ultra-rápido

- Wi-Fi = IEEE **802.11**. n = **4**, ac = **5**, ax = **6** (y 6E), be = **7**, bn = **8**. WiGig = **802.11ad** (7 Gbps) y **802.11ay** (20–40 Gbps), a **60 GHz**.
- Velocidades: Wi-Fi 4 600 Mbps; 5 3,5 Gbps; 6 y 6E 9,6 Gbps; 7 46 Gbps.
- Bandas: 4 → 2,4 (y 5 opcional); 5 → solo 5; 6 → 2,4 y 5; 6E y 7 → 2,4, 5 y **6 GHz**.
- 6E = Wi-Fi 6 + banda de 6 GHz: **misma velocidad**, más espectro.
- **QAM = modulación**: 1024 (Wi-Fi 6, 10 bits) y 4096 (Wi-Fi 7, 12 bits). **OFDMA = acceso al medio** (Wi-Fi 6 y 7).
- MIMO aprovecha la **multitrayectoria**: más rendimiento y alcance, no más penetración. SU-MIMO un cliente (Wi-Fi 4); **MU-MIMO** varios a la vez: Wi-Fi 5 (bajada), 6 (8 flujos), 7 (16 flujos).
- **BSS Coloring** desde Wi-Fi 6: color de 6 bits por BSS para ignorar tramas ajenas en el mismo canal.
- Wi-Fi 7: más ancho de banda y menos latencia; **MLO** = varias bandas a la vez (agregación sin cables).
- 2,4 GHz: alcance y paredes, pero saturada (ISM, microondas). 5 GHz: velocidad y canales, menos alcance.
- **BSS** = un AP y sus clientes; **IBSS** = ad hoc; **ESS** = varios BSS como una red.
- **SSID** = nombre (hasta 32 octetos); **BSSID** = MAC de la radio del AP; **ESSID** = el mismo texto que el SSID. BSSID `FF:FF:FF:FF:FF:FF` = difusión, solo en peticiones de sondeo.
- Montajes: BSS (simple, sin redundancia) < ESS básico (varios AP por cable) < ESS en malla (se hablan por wifi y se reparan solos).
- Handover (UK) = handoff (US): cambiar de célula o AP sin cortar; roaming estricto = cambiar de operador.

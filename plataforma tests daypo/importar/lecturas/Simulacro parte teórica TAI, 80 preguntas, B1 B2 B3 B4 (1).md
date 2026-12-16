<!-- Repaso por bloques: de la Constitución al cloud | Los cuatro bloques -->
> [!abstract] Qué vas a leer
> Un simulacro de 80 preguntas sueltas, aquí **ordenadas por bloque** para poder estudiarlas. En cada apartado va el dato que se pregunta y la idea que lo explica. Al final, las preguntas que conviene matizar.

> [!note] De dónde sale cada cosa
> Los datos del Bloque I están comprobados con el texto de las leyes del BOE. El resto es **conocimiento general** de Claude.

## 1. Bloque I: Constitución

| Tema | Lo que hay que saber | Art. CE |
|---|---|---|
| Vinculación | Los derechos del **Capítulo II** del Título I vinculan a **todos los poderes públicos** | 53.1 |
| Principios rectores | Los del **Capítulo III** **informarán** la legislación, la práctica judicial y la actuación de los poderes públicos | 53.3 |
| Defensor del Pueblo | **Ley orgánica**; alto comisionado **de las Cortes**, para defender el **Título I** | 54 |
| El Rey | **Jefe del Estado**, símbolo de su unidad y permanencia; **arbitra y modera**. **Inviolable** y sin responsabilidad | 56 |
| Inelegibles | TC, altos cargos **salvo los miembros del Gobierno**, Defensor del Pueblo, jueces y fiscales en activo, militares, juntas electorales | 70.1 |
| Diputación Permanente | Mínimo **21** miembros, en proporción a los grupos | 78.1 |
| Gobierno | Dirige la **política** interior y exterior, la **Administración** civil y militar y la **defensa** | 97 |
| Los demás miembros | Los nombra y separa **el Rey, a propuesta del Presidente** | 100 |

### Los tres estados

| Estado | Quién lo declara | Papel del Congreso |
|---|---|---|
| **Alarma** | Gobierno, 15 días | Se le **da cuenta**; autoriza la prórroga |
| **Excepción** | Gobierno, 30 días | **Autoriza antes** |
| **Sitio** | **El Congreso**, por **mayoría absoluta** | Lo declara, a propuesta **exclusiva** del Gobierno |

> [!important] Los derechos del detenido
> El art. 55.1 permite suspender derechos en excepción y en sitio. Pero el **17.3** (información al detenido, no declarar, abogado) queda **exceptuado** en el de excepción: solo se puede suspender en el **estado de sitio**. Y en el de **alarma** no se suspende ninguno.

## 2. Bloque I: el resto

- **RGPD**: el **responsable** decide los fines y medios; el **encargado** trata datos **por su cuenta** y sigue sus instrucciones.
- **Categorías especiales**: prohibido tratarlas, salvo excepciones. Un brazo que no permite identificar a nadie no es dato biométrico.
- **Consentimiento de menores**: en España, mayores de **14** años (art. 7 LO 3/2018). Los Estados pueden bajar la edad, pero **nunca de 13**.
- **Agenda 2030**: **17** ODS.
- **Digitalización** (RD 203/2021): proceso **tecnológico** que convierte un documento en papel u otro soporte en ficheros con la imagen **codificada, fiel e íntegra**.
- **Canales de asistencia**: presencial, portales y sedes, **redes sociales**, teléfono, correo electrónico y cualquier otro.
- **DNIe**: acredita la identidad **física y digitalmente** y permite firmar.
- **Grado de discapacidad**: válido en **todo el territorio nacional**.
- **Hora oficial**: Real Instituto y Observatorio de la Armada, con **NTP**.

## 3. Bloque II: informática básica

| Dato | Idea |
|---|---|
| **1 GiB = 1.024 MiB**; **1 GB = 1.000 MB** | Base 2 frente a base 10 |
| **Nibble = 4 bits**; punto de memoria = 1 bit | |
| **GNU/Linux** es el sistema operativo | **Linux** es solo el **núcleo**; **Android** usa Linux, sin GNU |
| Cola = **FIFO**; pila = LIFO | |
| **TAD / TDA** = Tipo Abstracto de Datos | Operaciones definidas, sin decir cómo se implementan |
| Registros: lo más rápido y caro | Jerarquía de memoria |
| Líneas de mercurio | **Primera** generación |
| **SAS**: 10.000-15.000 rpm, **servidores** | SATA: 5.400-7.200 rpm |
| **AES** simétrico, **DSA** asimétrico | |
| **SSI** = *Single System Image* | Un clúster que parece **una sola máquina** |
| **SSO** = *Single Sign-On* | Un inicio de sesión para **varios** servicios |
| **NoSQL** | Escala en **horizontal** (más máquinas) |
| Ley de **Moore** | El test la da por incumplida hoy |

> [!tip] Recorridos de un árbol binario
> **Inorden = preorden** → ningún nodo tiene hijo izquierdo: lineal **derecho**. **Inorden = postorden** → lineal **izquierdo**. Pruébalo con dos nodos y sale solo.

## 4. Bloque III: desarrollo

- **Java**: `extends` para **clases**, `implements` para **interfaces**. `protected` **incluye** el acceso de paquete. Sin herencia múltiple de clases.
- **`>>>`**: desplaza a la derecha **rellenando con ceros**, sin mirar el signo. `>>` conserva el signo.
- **Pila y montón** (*stack* y *heap*): la pila guarda llamadas y variables locales; el montón, los **objetos**.
- **SQL** es un **DSL**: lenguaje de dominio específico.
- **Claves candidatas**: entre ellas se elige la **primaria**, que **nunca es NULL**. Integridad **referencial** = regla de las **claves foráneas**.
- **Tipo de correspondencia**: cardinalidad **máxima** (1:1, 1:N, N:M).
- **URN** da el **nombre**; **URL**, además, la **ubicación**. Las dos son **URI**.
- **XML distingue mayúsculas**. **npm** es el gestor de paquetes de Node.js.
- **WildFly** (servidor de aplicaciones) y **TomEE** (Tomcat + Jakarta EE). **Portainer**: web para gestionar Docker.
- **Michael Widenius** creó MySQL y MariaDB. **Quicksort** es de ordenación.

### Niveles de aislamiento

| Nivel | Lectura sucia | No repetible | Fantasma |
|---|---|---|---|
| Lectura **no comprometida** | Posible | Posible | Posible |
| Lectura **comprometida** | No | Posible | Posible |
| Lectura **repetible** | No | No | **Posible** |
| **Serializable** | No | No | No |

## 5. Bloque IV: sistemas y redes

- **Hipervisor**: tipo 1 = ***bare metal***; tipo 2 = ***hosted***.
- **PaaS**: entorno para **desarrollar y desplegar**. IaaS = máquinas; SaaS = aplicación lista.
- **Encaminar** = capa **3**. Cables, voltajes y bocas = capa **1**. **OSI** 7 capas; **TCP/IP**, 4.
- **Dominios**: el switch **separa colisiones** pero mantiene un solo dominio de **difusión**; el router **separa los dos**.
- ***Cut-through***: reenvía en cuanto lee la MAC de destino. ***Store and forward***: espera la trama **entera** y comprueba errores.
- ***Jitter***: **variación** del retardo.
- **Diafonía**: interferencia entre pares. Un cable **sin trenzar** actúa como una **antena**.
- **PoE**: alimentación por el cable de red. Un ***splitter*** la separa para aparatos que no la admiten.
- **Espectro expandido**: **Hedy Lamarr** y **George Antheil**.
- ***Juice jacking***: robo de datos por un puerto **USB de carga**. ***Whaling***: *phishing* contra directivos.
- **HDMI, DVI, DisplayPort**: vídeo. RS-232 y FireWire, no.

> [!warning] Preguntas que conviene matizar
> - **España Digital 2026**: el test dice «10 ejes». Según tu nota son **10 ejes estratégicos + 2 transversales (PERTE y RETECH) = 12**. Lee bien el enunciado.
> - **boolean en Java**: representa 1 bit de información, pero la especificación **no fija** cuánto ocupa.
> - «Una máquina virtual conteneriza un sistema operativo»: es una forma de hablar. Lo correcto es que **virtualiza hardware**.
> - **Kubernetes** está escrito en **Go**, igual que Docker.

## 🔑 Resumen ultra-rápido

- Capítulo II **vincula**; Capítulo III **informa**. Defensor del Pueblo: ley orgánica.
- **17.3** solo se suspende en **sitio**. Sitio = Congreso, mayoría absoluta.
- Inelegibles: altos cargos **menos** los miembros del Gobierno. Diputación Permanente ≥ 21.
- Menores: 14 en España, nunca menos de 13 en la UE.
- GiB = 1.024; GB = 1.000. SSI = un sistema; SSO = un acceso.
- Lectura repetible → aún hay **fantasmas**.
- Switch divide colisiones; router, colisiones y difusión. *Jitter* = retardo variable.

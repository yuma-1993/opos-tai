<!-- Repaso por bloques: garantías, transparencia, DHCP, DNS, discos e IPv6 | Los cuatro bloques -->
> [!abstract] Qué vas a leer
> Otro simulacro de 80 preguntas, **ordenadas por bloque**. Predominan las listas cerradas: canales, códigos, operaciones del álgebra relacional, rangos de puertos, direcciones IPv6.

> [!note] De dónde sale cada cosa
> Los datos del Bloque I están comprobados con las leyes del BOE o con tus notas. El resto es **conocimiento general** de Claude.

## 1. Bloque I: Constitución y Gobierno

- **Capítulo III** del Título I: «De los **principios rectores** de la política social y económica». Solo se pueden alegar ante la jurisdicción **ordinaria** según las leyes que los desarrollen (art. 53.3).
- **Iniciativa popular** (art. 87.3): al menos **500.000 firmas**. Excluidas: materias de **ley orgánica, tributarias, internacionales** y la **prerrogativa de gracia**.
- **Decreto-ley** (art. 86): **extraordinaria y urgente necesidad**. **No** puede afectar a las **instituciones básicas**, los derechos del **Título I**, el régimen de las **CCAA** ni el derecho **electoral general**. El Congreso lo convalida o deroga en **30 días**.
- **Gobierno**: según la **Ley del Gobierno** (art. 1), Presidente, Vicepresidente o Vicepresidentes en su caso y **Ministros**. La **Constitución** (art. 98) añade «y los demás miembros que establezca la ley».

## 2. Bloque I: lo demás

| Tema | Dato |
|---|---|
| **Violación de seguridad** (art. 33 RGPD) | Notificar a la AEPD **sin dilación indebida** y, de ser posible, en **72 horas** |
| **Publicidad activa** (art. 3 Ley 19/2013) | Privadas con **más de 100.000 €** en ayudas, o con el **40 %** de ingresos si llegan al menos a **5.000 €** |
| **Portal de la Transparencia** (art. 11) | **Accesibilidad, interoperabilidad y reutilización**. «Seguridad» no está |
| **Empleados públicos** | Carrera, interinos, laborales y **eventuales**. No existe el «funcionario fijo» |
| **Pérdida de la condición** de funcionario | Renuncia, pérdida de la nacionalidad, jubilación total, separación del servicio e inhabilitación con carácter **firme** (no «preliminar») |
| **Asistencia electrónica** | Para los **no obligados**: las personas jurídicas **sí** están obligadas |
| **Cl@ve Identificación** | Autentica a los ciudadanos. Cl@ve **Firma** es para firmar |
| **DNI** | De **5 a 30** años: **5** años de validez, no 10 |

## 3. Bloque II: hardware

### Los tiempos de un disco duro

- **Búsqueda**: llegar a la **pista**.
- **Latencia**: esperar al **sector**; **media vuelta**.
- **Acceso** = búsqueda + latencia.

En la RAM, el **tiempo de ciclo** es el que pasa entre una orden y la siguiente.

### Flynn

| | Un flujo de datos | Varios |
|---|---|---|
| **Una instrucción** | **SISD**: Von Neumann | **SIMD**: **vectoriales y matriciales**, GPU |
| **Varias** | **MISD**: casi teórico | **MIMD**: multiprocesadores, clústeres |

### Conectores y discos

- **M.2** y **U.2** pueden usar **NVMe**. **U.2** admite **cambio en caliente**; M.2, no.
- **SAS** es **dúplex completo**; SATA, semidúplex.
- **USB Power Delivery**: la 1.0 llega a **100 W** (20 V × 5 A); la 3.1, a **240 W** (48 V × 5 A).
- **Ficheros**: organización **secuencial**, **directa** e **indexada**.
- **Núcleos**: UNIX y **Linux** son **monolíticos** (Linux, con módulos). Windows NT y macOS, híbridos.

## 4. Bloque III: datos y código

### Álgebra relacional

| Básicas | Derivadas |
|---|---|
| **Unión, diferencia, producto cartesiano, selección, proyección** | **Intersección, división, reunión natural** (*join*), agrupación |

> [!tip] Por qué son derivadas
> Se construyen con las otras: **A ∩ B = A − (A − B)**; el *join* = **producto + selección**.

- **Cohesión**, de menos a más: coincidental, lógica, temporal, procedimental, comunicación, secuencial, **funcional**.
- **ORM**: **Hibernate** (Java), **Doctrine** (PHP). **Serializar**: convertir un objeto en texto o bytes.
- **Java y Python** son mixtos: se compilan a *bytecode* y lo ejecuta una máquina virtual (**JVM, PVM**).
- **Java, acceso sin modificador**: solo el mismo **paquete**.
- **C#**: los métodos van dentro de una clase (los programas con *top-level statements* los envuelve el compilador).
- **JavaScript**: cliente y servidor (**Node.js**).
- **HTML5** empieza con **`<!DOCTYPE html>`**. **Jakarta Faces**: interfaces por componentes.
- **SOAP** usa solo **XML**; **REST**, normalmente **JSON**.
- **Programación imperativa** (cómo) frente a **declarativa** (qué).

> [!warning] Etiquetas autocerradas
> El test dice que `<br/>` solo se permite en **XML**. En **HTML5** también es válido escribir `<br/>`: la barra se **ignora** en los elementos vacíos. Lo que no existe en HTML es autocerrar un elemento **normal**, como `<div/>`.

## 5. Bloque IV: redes

### DHCP

| Asignación | ¿Caduca? | ¿Se puede liberar? |
|---|---|---|
| **Manual o estática** | No | **No** |
| **Automática** (permanente) | No | Sí |
| **Dinámica** | **Sí** | Sí |

Sin servidor DHCP: **APIPA**, 169.254.0.0/16.

### DNS

- **Recursiva**: «dame la respuesta **final**». El servidor hace todo el trabajo.
- **Iterativa**: «dame **lo que sepas**». Responde con el siguiente servidor al que preguntar.
- **Inversa**: de IP a nombre (registro **PTR**).
- **BIND** = *Berkeley Internet Name **Domain***.

### Códigos

En **HTTP**: 1 información, 2 éxito, 3 redirección, 4 cliente, 5 servidor. En **FTP y SMTP**: 3 = **intermedia** (faltan datos), 4 = fallo **temporal**, 5 = **permanente**.

### Puertos

| Rango | Nombre |
|---|---|
| **0 – 1023** | Bien conocidos |
| **1024 – 49151** | Registrados |
| **49152 – 65535** | Dinámicos o privados |

Kerberos **88**, BGP **179**, IMAP3 **220**, IPP **631**, MongoDB **27017**.

### Direcciones

| IPv6 | Uso |
|---|---|
| **2000::/3** | Globales |
| **FC00::/7** | **Locales únicas** (como las privadas) |
| **FE80::/10** | **Enlace local** |
| **FF00::/8** | Multicast |
| **::FFFF:1.2.3.4/96** | IPv4 mapeada |

IPv4: el campo **versión** ocupa **4 bits**. Clases: A empieza por **0**, B por **10**, C por **110**. Una red A tiene 2²⁴ = **16.777.216** direcciones (hosts: dos menos). Para crear subredes se toman bits **de la parte de host**.

### Otros

- **Efectos en una WLAN**: **reflexión, refracción, difracción y dispersión**.
- **Dividendos digitales**: primero **790-862 MHz**; segundo **694-790 MHz**.
- **Primitivas OSI**: ***request, indication, response, confirm***.
- **CRC** = *Cyclic Redundancy Check*. **CAS** = *Central Authentication Service*.
- **10 puntos con cifrado simétrico**: 10 × 9 / 2 = **45** claves.
- En voz y vídeo, peor que el retardo fijo es el ***jitter***, que es irregular.

## 🔑 Resumen ultra-rápido

- ILP: 500.000. Decreto-ley: no toca Título I, instituciones, CCAA ni electoral general. Brecha de datos: 72 h.
- Transparencia: 100.000 €, o 40 % con mínimo 5.000 €. Portal: accesibilidad, interoperabilidad, reutilización.
- Álgebra básica: unión, diferencia, producto, selección, proyección.
- SIMD = vectoriales. U.2 en caliente; M.2, no. PD 3.1 = 240 W.
- DHCP manual: ni caduca ni se libera. DNS recursiva: respuesta final.
- Puertos: 1023 / 49151 / 65535. FC00 local única, FE80 enlace, FF00 multicast, 2000 global.
- Dividendos: 790-862 y 694-790 MHz.

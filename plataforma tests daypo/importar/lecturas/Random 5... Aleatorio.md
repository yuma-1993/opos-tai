<!-- Puertos, DMZ, TIER, Cassandra, rootkits, ordenación y modelos | B4-T7, B2-T5 y B3-T1.2 -->
> [!abstract] Qué vas a leer
> Test muy variado. Los bloques grandes son **escaneo de puertos**, **cortafuegos y DMZ**, **TIER**, **Cassandra**, **rootkits** y el paso del modelo **conceptual al físico**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Saludo TCP y escaneo

Saludo: **SYN → SYN/ACK → ACK**.

| Estado | Respuesta a un SYN |
|---|---|
| **Abierto** | **SYN/ACK** |
| **Cerrado** | **RST** |
| **Filtrado** | **Nada**: lo bloquea un cortafuegos |

El ***SYN scan*** es más sigiloso porque **no envía el ACK final**: la conexión no se completa y muchas aplicaciones no la registran.

## 2. Cortafuegos y DMZ

| Zona | Confianza |
|---|---|
| **Externa** | Ninguna: Internet |
| **DMZ** | Intermedia: servicios **públicos** (web, correo) |
| **Interna** | Alta |

Si cae el servidor web, el atacante queda **en la DMZ**. En una casa no hace falta. **Bastión**: servidor **endurecido**, expuesto a propósito. Las **ACL** de un router no filtran el tráfico que **genera el propio router**.

**Suricata**: código abierto, IPv6, analiza el contenido. **Pasivo** (IDS) avisa; **activo** (IPS) bloquea. No cifra tráfico.

## 3. TIER

| TIER | Disponibilidad | Parada al año |
|---|---|---|
| I | 99,671 % | 28,82 h |
| **II** | **99,741 %** | 22,68 h |
| III | 99,982 % | 1,57 h |
| IV | 99,995 % | 26,28 **min** |

> [!warning] Clave corregida
> El test daba 99,741 % como TIER III. Es **TIER II**.

## 4. Bases de datos NoSQL

| | Cassandra | MongoDB | Redis |
|---|---|---|---|
| Tipo | **Columnas** | **Documentos** | **Clave-valor** en memoria |
| Pista | Tiempo real, **disponibilidad**, CQL | JSON/BSON flexible | Sesiones, microsegundos |

Cassandra nació en **Facebook** y **no** necesita Hadoop. **CQL** se parece a SQL, pero sigue siendo NoSQL. **BaseX** es una base XML, no relacional.

## 5. Rootkits

| Tipo | Dónde vive | Detalle |
|---|---|---|
| **Firmware** | El hardware | Sobrevive a reinstalar |
| **Cargador** (*bootkit*) | Antes del sistema operativo | Se activa al arrancar |
| **Memoria** | La RAM | **Desaparece** al reiniciar |
| **Aplicación** | Programas | El usuario no lo nota; el antivirus, sí |
| **Kernel** | El núcleo | Muy peligroso |
| **Virtual** | **Debajo** del sistema operativo | No toca el núcleo |

**Stuxnet**: centrifugadoras de Irán, atribuido a EE. UU. e Israel. **Flame**: espionaje. **ZeroAccess**: suma equipos a una *botnet*.

## 6. Diseño de bases de datos

- **Conceptual**: qué quiero. **Lógico**: cómo se organiza, sin tecnología. **Físico**: con un SGBD concreto.
- Es **iterativo**. Una **entidad débil** se transforma incorporando la clave de la fuerte.
- Los identificadores alternativos se recogen con **`UNIQUE`**.
- Dependencias **parciales** → **2FN**.

## 7. Programación

- Objeto = **identidad, estado y comportamiento**. Dos objetos con los mismos valores siguen siendo **distintos**.
- C++: en `class` todo es **privado** por defecto; en `struct`, **público**. `cout <<` y `cin >>`. `::a` es la global.
- `double` de Java: **64 bits**. **Radix sort** usa **urnas**, dígito a dígito.

## 8. Sueltas

- **Art. 12 de la Ley 39/2015**: un **funcionario habilitado** firma por quien no tiene medios, con su **consentimiento expreso**.
- **SPF**: registro **TXT** con los servidores autorizados.
- **CentOS** era RHEL recompilado; **CentOS Stream** va **por delante** de RHEL.
- **Transporte** segmenta. **Rufus** crea USB de arranque.

> [!note] Sistema de ficheros en Linux
> El test responde **ext3** porque es el único de Linux entre las opciones. Hoy el habitual es **ext4**, y XFS en Red Hat.

## 🔑 Resumen ultra-rápido

- Abierto SYN/ACK; cerrado RST; filtrado, silencio.
- DMZ: servicios públicos. Bastión: endurecido.
- TIER: 28,82 h · 22,68 h · 1,57 h · 26 min.
- Cassandra columnas; MongoDB documentos; Redis memoria.
- Rootkit de memoria: se va al reiniciar.
- Identidad, estado y comportamiento.

<!-- Examen oficial de TAI: la teoría de sus preguntas, por bloques | Los cuatro bloques -->
> [!abstract] Qué vas a leer
> Es un **examen oficial de TAI**, así que muestra cómo pregunta el INAP: definiciones de la ley, «señale la incorrecta» y datos muy concretos. Aquí están sus preguntas agrupadas por bloque, con la explicación que permite acertar también la pregunta vecina.

> [!note] De dónde sale cada cosa
> Los datos legales están comprobados con el BOE cuando la norma está en tu colección de leyes. El resto es **conocimiento general** de Claude. Lo que ha cambiado desde el examen está avisado.

## 1. Bloque I: Constitución y Administración

- **Cese del Gobierno** (art. 101): elecciones generales, **pérdida de la confianza** parlamentaria, dimisión o fallecimiento del Presidente. **Presentar** una moción de censura no lo cesa: tiene que **aprobarse**.
- **Refrendo** (art. 64): los actos del Rey los refrendan el Presidente del Gobierno y, en su caso, los Ministros. La propuesta y nombramiento del **Presidente** y la disolución del **art. 99**, el **Presidente del Congreso**. Responde quien refrenda.
- **Ley orgánica** (art. 81): **mayoría absoluta del Congreso**, en una votación **final sobre el conjunto**.
- **Tratado contrario a la Constitución** (art. 95): exige **revisión constitucional previa**.
- **Potestad reglamentaria** (art. 106): la controlan los **Tribunales**.
- **Altos cargos** (art. 55 Ley 40/2015): el **Subdirector general no lo es**. Sí Ministro, Secretario de Estado, Subsecretario, Secretario General, Secretario General Técnico y Director General.
- **Empleados públicos**: funcionarios de carrera, interinos, personal laboral (fijo, indefinido o temporal) y **eventual**.
- **Composición equilibrada** (LO 3/2007): cada sexo, entre el **40 %** y el **60 %**.
- **Dependencia** (Ley 39/2006): estado **permanente**, por edad, enfermedad o discapacidad, que exige ayuda para las actividades **básicas** de la vida diaria.
- **Agenda 2030**: aprobada en **2015**.

## 2. Bloque I: administración electrónica y datos

| Tema | Dato |
|---|---|
| Personas físicas no obligadas (art. 14.1 Ley 39/2015) | Eligen **en todo momento** y **pueden cambiar** el medio cuando quieran |
| Firma obligatoria (art. 11.2) | Solicitudes, declaraciones responsables o comunicaciones, recursos, desistir, renunciar. **Consultar** no |
| Notificaciones (art. 43) | Comparecencia en **sede**, **DEHú** o ambas |
| **ENI** | **Criterios y recomendaciones** para la interoperabilidad. El **ENS** es la política de **seguridad** |
| **DIR3** | Inventario común de **unidades y oficinas** |
| **STORK** | Interoperabilidad europea de la **identidad** |
| Transparencia (art. 11) | Accesibilidad, interoperabilidad, reutilización |
| RGPD | **Portabilidad**: recibir los datos en formato estructurado. **Ya no se inscriben** ficheros |
| **DPD** obligatorio (art. 34 LO 3/2018) | Colegios profesionales, centros docentes, entidades de crédito… **No** los sanitarios a título **individual** |

**Firma AdES**, de menos a más: BES/EPES → **T** (sello de tiempo) → **C** (referencias) → **X** → **XL** (guarda los **certificados y la información de revocación**) → **A** (archivo, con resellado).

> [!note] Ha cambiado
> **Control de la publicidad activa**: lo hace el **Consejo de Transparencia y Buen Gobierno**. **Accesibilidad**: la norma **EN 301 549** sigue siendo la referencia, con versiones posteriores a la de 2019.

## 3. Bloque II: hardware, datos y sistemas

**Puertas lógicas**

| a | b | AND | OR | XOR | NAND | NOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | **0** | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

- **JPEG**: compresión **con** pérdida y **ajustable**; sin transparencia. **Profundidad de color**: *n* bits → **2ⁿ** colores.
- **SSD**: SATA, SAS o PCIe. DVI es vídeo. **Thunderbolt 3**: **40 Gb/s**. **USB 3.2**: 20 Gb/s. **FireWire**: cámaras y discos.
- **Velocidad**: registros > caché > RAM > disco.
- **Árboles**: preorden (R-I-D), **inorden (I-R-D)**, postorden (I-D-R). Grado de un árbol = máximo de hijos: binario = **2**.
- **Grafos**: grado de un nodo = **aristas** que inciden en él.
- **Quicksort** usa **pivote**. Los vectores **sí** son contiguos en memoria.
- **Planificadores**: **corto plazo** (quién entra en la **CPU**), medio (intercambio con disco), largo (quién entra en el sistema).
- **Linux**: `tar tfv` **lista** (`x` extrae, `c` crea); `tail` últimas líneas; `/boot` arranque; `lsb_release -a` versión; `getfacl` permisos y propietario.
- **Android 9** = **Pie**. **APFS** sucede a HFS+ (Apple). **NoSQL**: Redis, Riak, DynamoDB. **Aurora** es **relacional**.

## 4. Bloque III: desarrollo y bases de datos

- **DFD**: el **diagrama de contexto** es el nivel más alto. Las **entidades externas no se descomponen**. Un almacén **puede repetirse**. Todo flujo pasa por un **proceso**.
- **E/R extendido en Métrica 3**: solapada = **O** (*overlap*); disjunta = **D**.
- **SQL**: DDL (`CREATE`, `DROP`), DML, **DCL** (`GRANT`, `REVOKE`), TCL. `GRANT` admite `SELECT`, `UPDATE`, `EXECUTE`, `REFERENCES`… no «RESOURCES».
- **Oracle**: *tablespace* = unidad **lógica**; un *datafile* es de **un solo** tablespace.
- **UML, estructura**: clases, objetos, componentes, despliegue, **paquetes**, estructura compuesta, perfiles.
- **Patrones**: creacional = **Singleton**; estructurales = Composite, Proxy; comportamiento = Iterator, **Strategy** (elige el algoritmo en **ejecución**).
- **Servicios web**: **WSDL** describe; **SOAP** transporta (Envelope, Header, Body); **UDDI** publica. *One-way* = recibe y no responde. **JAX-RS** = REST en Java. REST **sí** admite XML.
- **.NET**: unidad de despliegue y ejecución = **assembly**. ADO.NET: Connection, Command, DataReader, DataAdapter.
- **PHP**: `===` compara **valor y tipo**. **Python**: `"Java"*4 + "Linux"` repite y concatena. **Java**: `==` es **relacional**.
- **WCAG**: evitar **convulsiones** es del principio **Operable**, no del Perceptible.
- **Pruebas de integración**: los componentes **entre sí**. **SonarQube**: análisis **estático**. **git tag**: lista etiquetas.

> [!example] El bucle en C
> `s=1; n=5; for (i=1; i<=n; i++) s = s*i;` → **s = 120** (5!) e **i = 6**: el bucle termina cuando `i` **deja de cumplir** la condición.

> [!note] Ha cambiado
> **Xamarin** terminó en mayo de 2024; lo sustituye **.NET MAUI**. **Team Foundation Server** se llama **Azure DevOps Server**.

## 5. Bloque IV: sistemas

- **Active Directory**: **bosque → árbol → dominio → unidad organizativa**.
- **PowerShell Core**: código abierto, también en Linux y macOS. Alias: **`Set-Alias`**. **WSUS**: actualizaciones de Microsoft.
- **`net user pepe *`**: cambia la contraseña y la pide sin mostrarla.
- **Hipervisor tipo 2**: un programa más **sobre** el sistema operativo. **PowerVM**: IBM.
- **VDI no persistente**: al cerrar la sesión **se pierde** lo personalizado.
- **RAID**: el 0 **no** tolera fallos; el **2** usa **Hamming**.
- **Correo**: SMTP entre servidores. En **POP3**, **`STAT`** da número y tamaño; `RETR` descarga. **ActiveSync**: HTTP y **XML**.
- **SNMP**: avisos no solicitados = ***trap***.

## 6. Bloque IV: redes y seguridad

| Tema | Dato |
|---|---|
| **RARP** | De MAC a IP |
| **RIPng** | Rutas para **IPv6**, UDP **521** |
| **IPv4** | **No** orientado a conexión, no fiable |
| **IPv6, clase de tráfico** | **8 bits** |
| **OSI** | Presentación = **formato**; **RPC** = sesión |
| **STP** | Usa **BPDU** para evitar bucles |
| **1000BASE-SX** | Solo fibra **multimodo** |
| **Fibra monomodo** | **1310 y 1550 nm** |
| **Bluetooth** | Banda de **2,4 GHz** |
| **Segundo dividendo digital** | **700 MHz** |
| **HTTP/2** | **Binario**. h2 = con TLS; h2c = sin él |
| **TLS 1.3** | Empieza el **cliente** (ClientHello). **HelloRequest** ya no existe |
| **Telefonía IP** | H.323, SIP, RTP |
| **MARTA** | Análisis de ficheros **maliciosos** (CCN-CERT) |
| **Cortafuegos** | *Stateful* guarda el **estado**; **DPI** mira el **contenido** |

- ***Clickjacking***: secuestra los **clics** con una capa invisible.
- **Confidencialidad** = **cifrado**. Ni firma ni hash la dan.
- **VPN**: **L2TP** = *Layer 2 Tunneling Protocol*; ESP = *Encapsulating Security Payload*; IKE = *Internet Key Exchange*. OpenVPN **no es compatible** con IPsec.

> [!example] Paridad impar
> Se cuentan los unos y se añade el bit que haga **impar** el total. A = 0111011 tiene **5** → bit **0**. B = 0011100 tiene **3** → bit **0**.

> [!example] Dos hosts en redes distintas
> 213.45.**128**.8 y 213.45.**126**.74 son clase C: cambia el tercer octeto, redes distintas ✅. 190.11.255.255 es de **difusión**. 19.24… y 19.132… son clase A: **misma** red. 246… es clase E.

## 🔑 Resumen ultra-rápido

- El Gobierno cesa si **prospera** la censura, no al presentarse. Ley orgánica: mayoría absoluta, votación final.
- Persona física: elige medio y **lo cambia cuando quiera**. Subdirector general: no es alto cargo.
- NOR solo da 1 con 0-0. *n* bits = 2ⁿ colores. Inorden = I-R-D.
- Corto plazo → CPU. `tar t` lista. Aurora es relacional.
- Contexto = nivel superior del DFD. Strategy = en ejecución. WSDL describe.
- Bosque, árbol, dominio, OU. *Trap* = aviso. POP3 `STAT`.
- Monomodo 1310/1550. BPDU = STP. Clase de tráfico = 8 bits. TLS 1.3 lo inicia el cliente.

> [!abstract] Qué vas a leer
> El **CCN** (Centro Criptológico Nacional, dentro del CNI) desarrolla un catálogo de herramientas de ciberseguridad para el sector público, casi todas con **nombre de mujer**: de ahí «las chicas del CCN-CERT». El test te da la descripción y tú escribes el nombre. Esta lectura las agrupa **por para qué sirven**, que es la forma de no mezclarlas, y explica los conceptos que hay detrás (SIEM, sandbox, EPP/EDR/XDR, APT). Al final, CERT frente a CSIRT y los dos CERT españoles.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. La tabla completa de herramientas ya está en tu nota **B4-T5 Seguridad SI y CPD** (§2), y el CCN-CERT y los CSIRT en **B1-T8** (ENS). Lo que faltaba (MARGA, EMMA-VAR, EPP/EDR/XDR, AMPARO frente a INES, GLORIA frente a MÓNICA, INCIBE-CERT y el 017) se ha añadido en B4-T5 como complemento naranja.

## 1. Quién es quién

| Organismo | Qué es |
|---|---|
| **CCN** (Centro Criptológico Nacional) | Organismo adscrito al **CNI**. Responsable de la seguridad de las TIC de la Administración y de la criptografía. Publica las guías **CCN-STIC** |
| **CCN-CERT** | La **capacidad de respuesta a incidentes** del CCN: el CERT **gubernamental** español. Atiende al **sector público** |
| **INCIBE-CERT** | El CERT del **INCIBE** (Instituto Nacional de Ciberseguridad, en León). Atiende a **ciudadanos y empresas privadas**. Su línea de ayuda gratuita es el **017** |

El **ENS** (Esquema Nacional de Seguridad) es la norma que obliga al sector público a proteger sus sistemas; muchas de estas herramientas existen para **cumplirlo, medirlo o auditarlo**.

## 2. Las herramientas, por familias

### Cumplir el ENS: gobernanza y auditoría

| Herramienta | Para qué | Cómo distinguirla |
|---|---|---|
| **AMPARO** | **Implantar** el ENS: asistente que evalúa la conformidad y orienta hacia la certificación | Es el **arranque** (gobernanza inicial). Amparo te **ampara** cuando empiezas |
| **INES** | **Informe Nacional del Estado de Seguridad**: cada organismo carga sus datos durante todo el año y ve su nivel de cumplimiento y su evolución | Es el **seguimiento continuo**, el día a día |
| **MARGA** | Dentro del Portal de Gobernanza, elabora la **documentación** para pedir la **acreditación** de sistemas con **información clasificada** | Lo único de la lista sobre información **clasificada** |
| **CLARA** | Analiza las características de seguridad técnicas del ENS en **equipos finales Windows y GNU/Linux** con plantillas | **Autoevaluación de categoría BÁSICA**: en la básica no se exige auditoría externa (sí en media y alta) |
| **ANA** | **A**utomatización y **N**ormalización de **A**uditorías: auditoría **continua**, detección de vulnerabilidades y superficie de exposición | Versiones *On Premise* y *Central* |
| **ELSA** | **E**xposición **L**ocal y **S**uperficie de **A**taque: vigila a nivel nacional los activos de la Administración **conectados a Internet** | Mira **desde fuera** lo que un atacante vería |
| **ROCÍO** | Auditoría de configuración de **dispositivos de red** | — |
| **PILAR** | **Análisis y gestión de riesgos** con la metodología **MAGERIT** | Versiones: **PILAR Basic** (pymes y Administración local) y **µPILAR** (la mínima) |

> [!tip] AMPARO frente a INES
> **AMPARO empieza, INES sigue.** La primera te ayuda a implantar el ENS; la segunda mide cada año cómo vas.

### Detectar y analizar amenazas

| Herramienta | Para qué |
|---|---|
| **CARMEN** | Detecta el compromiso de la red por **APT** (amenazas persistentes avanzadas). Analiza el **tráfico de red**; primera capacidad española con tecnología nacional |
| **CLAUDIA** | Su complemento **en el endpoint** (los equipos): sensores que detectan malware complejo y **movimiento lateral** |
| **microCLAUDIA** | **Vacunas contra el ransomware**: un agente ligero para Windows las despliega en los equipos |
| **ADA** | Plataforma de **análisis avanzado de malware** que integra **MARIA** (estático) y **MARTA** (dinámico) en una sola interfaz |
| **MARIA** | Análisis **estático**: multiantivirus |
| **MARTA** | Análisis **dinámico**: **multisandboxing** automatizado. Sigue existiendo también por separado |

**APT** (*Advanced Persistent Threat*): un atacante con muchos recursos, a menudo patrocinado por un Estado, que entra en la red y **se queda escondido mucho tiempo**, moviéndose de equipo en equipo (**movimiento lateral**) en vez de dar un golpe rápido.

### Estático, dinámico, EPP, EDR y XDR

| | Qué hace | Tipo de producto | En el CCN |
|---|---|---|---|
| **Análisis estático** | Mira el **código sin ejecutarlo** y busca **firmas** (trozos de código de virus conocidos) | **EPP** (*Endpoint Protection Platform*): el antivirus clásico | **MARIA** |
| **Análisis dinámico** | **Ejecuta** el fichero en una **sandbox** (una máquina virtual aislada) y observa su comportamiento | **EDR** (*Endpoint Detection and Response*): detecta comportamientos y responde | **MARTA** |

Un **EDR** con funciones extendidas (no solo los equipos, también la **red, servidores, nube y SIEM**) se llama **XDR** (*eXtended Detection and Response*).

> [!important] Por qué hace falta el dinámico
> El estático solo reconoce lo que ya conoce: un malware nuevo, o uno que cambia su código, no tiene firma. El dinámico lo pilla por **lo que hace** (cifrar ficheros, conectarse a un servidor raro), aunque nunca se haya visto antes.

### SIEM y logs

Un **SIEM** (*Security Information and Event Management*) es la **centralita de seguridad**: recoge en un único sitio los registros y eventos de toda la organización y los **correlaciona** para detectar ataques.

| Herramienta | Qué es |
|---|---|
| **GLORIA** | El SIEM **antiguo** del CCN. Fue sustituido por MÓNICA y hoy es solo un **gestor de logs** |
| **MÓNICA** | El SIEM actual, de **nueva generación** (**NG SIEM**): no solo reacciona, intenta **adelantarse** a los ataques |

### Gestión de incidentes e información de amenazas

| Herramienta | Para qué |
|---|---|
| **LUCÍA** | **Gestión de ciberincidentes** de las entidades del ENS: sistema de **tickets** federado con el CCN-CERT (**L**istado **U**nificado de **C**oordinación de **I**ncidentes y **A**menazas) |
| **REYES** | Portal para **analizar ciberincidentes y compartir información** de ciberamenazas, investigaciones e informes |
| **IRIS** | **Mapa en tiempo real** del estado de la ciberseguridad del sector público |
| **EMMA-VAR** | **V**igilancia en los **A**ccesos **R**emotos: comprueba la seguridad del equipo que se conecta por **VPN** y no lo deja entrar si no es seguro. Es lo que queda de **EMMA**, ya discontinuada |

### Proteger los datos

| Herramienta | Para qué |
|---|---|
| **OLVIDO** | **Borrado seguro** de ficheros, discos y clústeres (Windows). *Olvidar* datos |
| **metaOLVIDO** | **Limpia los metadatos** e información oculta de los ficheros ofimáticos para evitar **fugas de información**. *Olvidar* los metadatos |
| **LORETO** | **Almacenamiento en la nube**, al estilo de Google Drive |
| **CARLA** | Protección y trazabilidad del dato |

### Formación

| Herramienta | Para qué |
|---|---|
| **ÁNGELES** | **Portal de formación** y cultura de ciberseguridad (no es una solución de seguridad) |
| **ATENEA** | **Retos** de seguridad tipo CTF: criptografía, esteganografía, *exploiting*, forense, análisis de tráfico, *reversing* |
| **ELENA** | **Simulador de cibervigilancia**: entornos autocontenidos (sandbox) para practicar como analista o investigador |
| **VANESA** | **Retransmisión de sesiones formativas** en directo y en diferido, al estilo de Zoom |

> [!tip] Asociaciones para no mezclarlas
> - **OLVIDO / metaOLVIDO**: el nombre lo dice, olvidar datos / olvidar metadatos.
> - **ATENEA**, diosa de la sabiduría y la estrategia: **retos**. **ÁNGELES** te enseñan: **formación**. **VANESA**, **V** de **v**ídeo.
> - **MARIA** y **MARTA** van juntas dentro de **ADA**: la **I** de MARIA, **I**nmóvil (estático); la **T** de MARTA, **T**rabajando (dinámico).
> - **CARMEN** en la red y **CLAUDIA** en el equipo: las dos van a por las **APT**.
> - **GLORIA** es el pasado (*gloria pasada*); **MÓNICA**, el SIEM de ahora.
> - **ELSA** = su propio acrónimo: **E**xposición **L**ocal y **S**uperficie de **A**taque.

## 3. CERT y CSIRT

| | Siglas | Ámbito | Analogía del test |
|---|---|---|---|
| **CSIRT** | *Computer Security Incident Response Team* | El equipo de respuesta a incidentes **de una organización** (un ministerio, un organismo) | El **extintor** |
| **CERT** | *Computer Emergency Response Team* | Equipo **nacional, gubernamental o sectorial**; se le llama cuando el CSIRT local no da abasto | Los **bomberos** |

En España hay dos CERT de referencia: **CCN-CERT** (sector público) e **INCIBE-CERT** (ciudadanos y empresas). Según tu nota B1-T8, también está **ESPDEF-CERT** para el ámbito militar.

## 4. Preguntas del test que conviene matizar

| Pregunta | Qué dice el test | Matiz |
|---|---|---|
| Nombre del INCIBE | «Instituto de Ciberseguridad Español» | El nombre oficial es **Instituto Nacional de Ciberseguridad** |
| Siglas CSIRT y CERT | Da por buenas «*Reaction Team*» además de «*Response Team*» | La forma correcta es solo **Response**. Si sale en un test oficial, quédate con *Response* |
| CERT frente a CSIRT | Los presenta como dos niveles distintos | Es una forma útil de recordarlo, pero en la práctica los dos términos **se usan casi como sinónimos** («CERT» es una marca registrada de la Universidad Carnegie Mellon); CCN-CERT e INCIBE-CERT también son CSIRT |
| Las herramientas en general | — | El CCN **renombra, fusiona y retira** herramientas a menudo (EMMA ya no existe; GLORIA dejó de ser SIEM; MARIA y MARTA pasaron a ADA). Si una pregunta oficial no cuadra con esto, manda la fecha del examen |

## 🔑 Resumen ultra-rápido

- CCN (en el CNI) → **CCN-CERT** = sector público. **INCIBE-CERT** (León) = ciudadanos y empresas; teléfono **017**.
- CSIRT = equipo de **una organización** (extintor); CERT = **nacional** (bomberos).
- **ENS**: AMPARO (**empezar**), INES (**seguir** todo el año), CLARA (autoevaluación de categoría **básica**, Windows y Linux), ANA (auditoría continua), ELSA (superficie expuesta a Internet), ROCÍO (dispositivos de red), MARGA (acreditar sistemas con información **clasificada**).
- **Riesgos**: PILAR (MAGERIT); PILAR Basic (pymes y Administración local); µPILAR (mínima).
- **APT**: CARMEN (red) + CLAUDIA (endpoint); microCLAUDIA = vacunas contra ransomware.
- **Malware**: ADA = MARIA (**estático**, firmas, EPP) + MARTA (**dinámico**, sandbox, EDR). EDR extendido = **XDR**.
- **SIEM**: GLORIA (antiguo, hoy solo logs) → **MÓNICA** (NG SIEM).
- **Incidentes**: LUCÍA (tickets), REYES (compartir amenazas), IRIS (mapa en tiempo real), EMMA-VAR (VPN).
- **Datos**: OLVIDO (borrado seguro), metaOLVIDO (metadatos), LORETO (nube), CARLA (trazabilidad).
- **Formación**: ÁNGELES (portal), ATENEA (retos), ELENA (simulador de cibervigilancia), VANESA (vídeo).

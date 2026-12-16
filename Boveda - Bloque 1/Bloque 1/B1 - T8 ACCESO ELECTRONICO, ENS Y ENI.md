---
tags:
  - bloque1
  - tema8
  - ens
  - eni
  - seguridad-de-la-informacion
  - firma-electronica
  - administracion-electronica
bloque: 1
tema: 8
titulo: Acceso electrónico, Esquema Nacional de Seguridad (ENS) y Esquema Nacional de Interoperabilidad (ENI)
estado: por-repasar
importancia: 3
preguntas_examen: 2.85
---

# 🔥🔥🔥 Tema 8 · Bloque 1 — Acceso electrónico, ENS y ENI

> [!abstract] De qué va este tema
> El Esquema Nacional de Seguridad (ENS, RD 311/2022) regula cómo las Administraciones Públicas protegen la información y los servicios; el Esquema Nacional de Interoperabilidad (ENI, RD 4/2010) regula cómo esas mismas Administraciones consiguen que sus sistemas puedan compartir información entre sí. Ambos se completan con las notificaciones electrónicas a los ciudadanos, algunos registros y mecanismos de la Ley 39/2015, y los formatos y estándares de firma electrónica (CAdES, XAdES, PAdES, perfiles BES/EPES/T/C/X/XL/A) que dan soporte técnico a los dos esquemas.

---

## Esquema Nacional de Seguridad (ENS)

### Qué es y marco normativo

Determina la **política de seguridad** que se ha de aplicar en la utilización de los medios electrónicos. **El ENS será aplicado por las AAPP.** Está constituido por los **principios básicos y requisitos mínimos** necesarios para una protección adecuada.

Se pretende proteger la **información** y los **servicios**, asegurando el **acceso, confidencialidad, integridad, trazabilidad, autenticidad, disponibilidad y conservación** de datos y servicios.

Los pliegos de prescripciones administrativas o técnicas de los contratos que celebren las entidades del Sector público contemplarán todos los requisitos necesarios para asegurar la **conformidad con el ENS** (Declaraciones o Certificaciones de Conformidad).

> [!important] Regulación
> **Real Decreto 311/2022**, del ENS (también Ley 40/2015). También aplica a sistemas de información de **entidades privadas** cuando presten servicios a entidades públicas.

> [!complemento] Letra de la ley · art. 156.2 Ley 40/2015 (BOE consolidado)
> «El Esquema Nacional de Seguridad tiene por objeto **establecer la política de seguridad** en la utilización de medios electrónicos en el ámbito de la presente Ley, y está constituido por los **principios básicos y requisitos mínimos** que garanticen adecuadamente la seguridad de la información tratada.»
>
> Su gemelo, el ENI, está en el art. 156.1 (ver más abajo, «Qué es y ámbito de aplicación» del ENI).

> [!note] Ver también [[B1 - T6.1 SOCIEDAD DE LA INFORMACION#Marco normativo de la Administración Electrónica|Tema 6.1, "Marco normativo de la Administración Electrónica"]], donde la tabla de jerarquía de normas señala que es el **artículo 156 de la Ley 40/2015** el que crea tanto el ENI como el ENS como los dos instrumentos gemelos de la Administración Electrónica.

### Principios básicos (7)

| Principio | En qué consiste |
|---|---|
| Seguridad como proceso integral | Máxima atención a concienciar a las personas que intervienen en el proceso y a los responsables jerárquicos, para evitar que la ignorancia, la falta de organización y de coordinación o de instrucciones adecuadas constituyan fuentes de riesgo. |
| Gestión de la seguridad basada en los riesgos | El análisis y la gestión de riesgos es esencial en el proceso de seguridad. |
| Prevención, detección, respuesta y conservación | Para que las amenazas no se materialicen o no afecten gravemente a datos o servicios. |
| Existencia de líneas de defensa | Estrategia de protección constituida por múltiples capas de seguridad, que permite reducir la probabilidad de que el sistema sea comprometido en su conjunto y minimizar el impacto final. |
| Vigilancia continua | Permite la detección de actividades o comportamientos anómalos y su oportuna respuesta. |
| Reevaluación periódica | Permite medir la evolución del sistema, detectando vulnerabilidades e identificando deficiencias de configuración. |
| Diferenciación de responsabilidades | Responsable de la información, responsable del servicio, responsable de la seguridad y responsable del sistema. La responsabilidad de la seguridad de los sistemas estará diferenciada de la responsabilidad sobre los recursos. |

> [!note] Ampliación (conocimiento general, no viene del PDF)
> La "existencia de líneas de defensa" es el principio de **defensa en profundidad**: como un castillo con varias murallas concéntricas, si un atacante supera una capa (por ejemplo el perímetro de red) todavía se encuentra con más capas (control de acceso, cifrado, monitorización...), en vez de que todo dependa de un único punto de fallo.

### Política de seguridad y requisitos mínimos

**Política de seguridad**: conjunto de directrices que rigen la forma en que una organización gestiona y protege la información que trata y los servicios que presta. Deberá incluir como mínimo:

- Los objetivos de la organización.
- El marco regulatorio en el que se desarrollarán las actividades.
- Los roles o funciones de seguridad, definiendo deberes y responsabilidades, así como el procedimiento para su designación y renovación.
- La estructura y composición del comité para la gestión y coordinación de la seguridad, detallando responsabilidades y relaciones.
- Las directrices para la estructuración de la documentación de seguridad del sistema, su gestión y acceso.
- Los riesgos que se derivan del tratamiento de los datos personales.

La política de seguridad se establecerá de acuerdo con los principios básicos y se desarrollará aplicando los siguientes **requisitos mínimos**:

1. Organización e implantación del proceso de seguridad.
2. Análisis y gestión de los riesgos.
3. Gestión de personal.
4. Profesionalidad.
5. Autorización y control de los accesos.
6. Protección de las instalaciones.
7. Adquisición de productos de seguridad y contratación de servicios.
8. Mínimo privilegio.
9. Integridad y actualización del sistema.
10. Protección de la información almacenada y en tránsito.
11. Prevención ante otros sistemas de información interconectados.
12. Registro de la actividad y detección de código dañino.
13. Incidentes de seguridad.
14. Continuidad de la actividad.
15. Mejora continua del proceso de seguridad.

### Organización e implantación del proceso de seguridad

Base legal: **art. 13 RD 311/2022** (y principio de diferenciación de responsabilidades, art. 11).

| Responsable | Función |
|---|---|
| Responsable de la información | Determina los requisitos de la información tratada. |
| Responsable del servicio | Determina los requisitos de los servicios prestados. |
| Responsable de la seguridad | Determina las decisiones para satisfacer los requisitos de seguridad de información y servicios, y las supervisa. |
| Responsable del sistema | Implementa la seguridad en el sistema y supervisa la operación diaria del mismo. |

> [!important] El responsable de la seguridad debe ser **distinto** del responsable del sistema — no debe existir dependencia jerárquica entre ambos.

> [!complemento] Letra de la ley · art. 13.2 y 13.3 RD 311/2022 (BOE consolidado)
> a) «El **responsable de la información** determinará los requisitos de la información tratada».
> b) «El **responsable del servicio** determinará los requisitos de los servicios prestados».
> c) «El **responsable de la seguridad** determinará las decisiones para satisfacer los requisitos de seguridad de la información y de los servicios, supervisará la implantación de las medidas necesarias para garantizar que se satisfacen los requisitos y reportará sobre estas cuestiones».
> d) «El **responsable del sistema**, **por sí o a través de recursos propios o contratados**, se encargará de desarrollar la forma concreta de implementar la seguridad en el sistema y de la supervisión de la operación diaria del mismo, pudiendo delegar en administradores u operadores bajo su responsabilidad».
>
> 13.3: «El responsable de la seguridad será distinto del responsable del sistema, no debiendo existir dependencia jerárquica entre ambos». Si por falta justificada de recursos coinciden, «deberán aplicarse **medidas compensatorias**».
>
> Pregunta INAP 2025: «¿a quién le corresponde, por sí o a través de recursos propios o contratados, desarrollar la forma concreta de implementar la seguridad?» → **al responsable del sistema**.

En servicios externalizados, el prestatario designará un **[[POC (Punto de Contacto)|POC]]** (Punto o Persona de Contacto), Responsable de Seguridad de la organización.

Desarrollo de otros requisitos mínimos:

- **Análisis y gestión de riesgos**: cada organización realizará su propia gestión de riesgos.
- **Gestión de personal**: el personal propio o ajeno será formado e informado de deberes, obligaciones y responsabilidades en materia de seguridad.
- **Profesionalidad**: la seguridad estará atendida y será revisada y auditada por personal cualificado.
- **Autorización y control de los accesos**: acceso controlado a los sistemas de información.
- **Protección de instalaciones**: los sistemas de información estarán en áreas controladas, con mecanismos de acceso adecuados al análisis de riesgos.
- **Mínimo privilegio**: los sistemas de información deben diseñarse y configurarse otorgando los mínimos privilegios necesarios.
- **Integridad y actualización del sistema**: incluir un elemento físico o lógico en el sistema requerirá autorización formal previa.
- **Protección de la información almacenada y en tránsito**: la información deberá estar encriptada cuando sale de las instalaciones.
- **Registro de actividad y detección de código dañino**.
- **Incidentes de seguridad**: procedimientos de gestión de incidentes de seguridad y de comunicación a las partes interesadas.
- **Continuidad de la actividad**: los sistemas dispondrán de copias de seguridad y mecanismos para garantizar la continuidad de las operaciones.
- **Mejora continua del proceso de seguridad**: el proceso integral de seguridad implantado deberá ser actualizado y mejorado de forma continua.

### Cumplimiento de los requisitos mínimos

Las entidades adoptarán las medidas y refuerzos de seguridad correspondientes, teniendo en cuenta:

- Los **activos**.
- La **categoría** del sistema.
- Las **decisiones** para gestionar los riesgos identificados.

**Infraestructuras y servicios comunes**: el uso de infraestructuras y servicios comunes de las AAPP facilitará el cumplimiento del ENS.

**[[Perfil de cumplimiento específico|Perfiles de cumplimiento específicos]] y acreditación de entidades de implementación de configuraciones seguras**: conjunto de medidas de seguridad idóneas para una concreta categoría de seguridad. El **CCN** validará y publicará los perfiles de cumplimiento específicos.

### Auditoría de la seguridad

> [!important] Auditoría
> Al menos cada **dos años**. Podrá extenderse durante **tres meses**. De forma extraordinaria si hay cambios sustanciales en los sistemas de información que afecten a las medidas de seguridad. El resultado se presenta al **responsable del sistema** y al **de seguridad**. La auditoría la analiza el responsable de seguridad y presenta sus conclusiones al responsable del sistema para que adopte las medidas adecuadas.
>
> En el caso de los sistemas de **categoría ALTA**, si hay deficiencias graves, el **responsable del sistema** podrá suspender temporalmente el tratamiento de informaciones, la prestación de servicios o la total operación del sistema, hasta su adecuada subsanación o mitigación.

**Informe del estado de la seguridad**: la Comisión Sectorial de Administración Electrónica recogerá la información del estado de las principales variables de la seguridad en los sistemas de información para elaborar un perfil general del estado de la seguridad.

### Capacidad de respuesta a incidentes: CCN-CERT y CSIRT

El **CCN** articulará la respuesta a los incidentes de seguridad en torno a la estructura denominada **[[CCN-CERT]]** (Computer Emergency Response Team). Los **[[CSIRT]]** (Computer Security Incident Response Team) se coordinarán con el Ministerio del Interior, a través de su Oficina de Coordinación de Ciberseguridad.

Funciones del CSIRT:
- Responder urgente y coordinadamente a ataques.
- Detener el impacto de ataques en curso.
- Coordinar acciones legales.
- Facilitar indicaciones sobre la seguridad a corto y medio plazo.

**Prestación de servicios de respuesta a incidentes de seguridad a las entidades del sector público**:
- Soporte y coordinación para el tratamiento de vulnerabilidades y la resolución de incidentes de seguridad.
- Investigación y divulgación de las mejores prácticas sobre seguridad de la información. Documentos **[[CCN-STIC]]**.
- Formación destinada al personal del sector público especialista en el campo de la seguridad de las tecnologías de la información.
- Información sobre vulnerabilidades, alertas y avisos de nuevas amenazas a los sistemas de información.

**Administración digital**: el CCN es el órgano competente para garantizar la debida interoperabilidad en materia de ciberseguridad y criptografía.
**Ciclo de vida de servicios y sistemas**: las especificaciones de seguridad se incluirán en el ciclo de vida de los servicios y sistemas, para garantizar de forma real y efectiva el cumplimiento del ENS.
**Mecanismos de control**: actualización permanente.
**Formación**: el CCN y el Instituto Nacional de Administración Pública desarrollarán programas de formación.

> [!complemento] Letra de la ley · Anexo IV (Glosario) RD 311/2022 (BOE consolidado)
> | Término | Definición literal |
> |---|---|
> | **Incidente de seguridad** (ciberincidente o incidente) | «suceso inesperado o no deseado con consecuencias en detrimento de la seguridad de las redes y sistemas de información». |
> | **Ciberincidente** | «Incidente relacionado con la seguridad de las tecnologías de la información y las comunicaciones que se produce en el ciberespacio». |
> | **Ciberataque** | «cualquier conducta **dolosa** de individuos u organizaciones, conocidos o no, desarrollada a través del ciberespacio contra sistemas de información, con el propósito de sustraer, alterar, abusar, desestabilizar, inutilizar, destruir o eliminar activos». |
> | **Compromiso de la seguridad** | «incidente de seguridad en el que, debido a una **violación de las medidas técnicas u organizativas** de seguridad, una información o un servicio quedan **expuestos, o potencialmente expuestos, a un acceso no autorizado**». |
>
> Pregunta INAP 2025 (LI y PI): la definición de la última fila se preguntó tal cual, con «Ciberincidente», «Ciberataque» y «Categoría de seguridad de un sistema» como distractores → **compromiso de la seguridad**.

### Procedimientos de determinación de la conformidad

Los sistemas de información serán objeto de un proceso para determinar su **conformidad con el ENS**.

| Categoría del sistema | Procedimiento de conformidad |
|---|---|
| MEDIA o ALTA | Auditoría para la **certificación** de su conformidad. |
| BÁSICA | **Autoevaluación** para su declaración de la conformidad. |

Las entidades certificadoras son las que otorgan el certificado de conformidad (Media, Alta) o la declaración de conformidad (Básica). La **[[ENAC]]** es quien autoriza a las entidades certificadoras a certificar la conformidad con el ENS.

### Categorías de seguridad

**Categorías de seguridad**: equilibrio entre la importancia de la información que maneja y servicios que presta, y el esfuerzo de seguridad requerido, en función de los riesgos a los que está expuesto. Se determina en función de la valoración del impacto sobre el **[[CITAD]]**.

**Fundamentos para la determinación de la categoría de seguridad de un sistema de información**: se basará en la valoración del impacto que tendría sobre la organización un incidente que afectase a la seguridad de la información tratada o de los servicios prestados para:

- Alcanzar sus objetivos.
- Proteger los activos a su cargo.
- Garantizar la conformidad con el ordenamiento jurídico.

Anualmente, o si se producen modificaciones significativas, deberá **re-evaluarse** la categoría de seguridad de los sistemas de información.

**Dimensiones de la seguridad** (para determinar el impacto de un incidente y así establecer la categoría de seguridad del sistema):

| Dimensión | Sigla |
|---|---|
| Confidencialidad | C |
| Integridad | I |
| Trazabilidad | T |
| Autenticidad | A |
| Disponibilidad | D |

**Determinación del nivel de seguridad requerido en una dimensión** (será el mayor para cada función, activo o individuo afectado):

| Nivel | Consecuencias de un incidente |
|---|---|
| BAJO | Perjuicio **limitado** sobre las funciones, activos o individuos afectados. |
| MEDIO | Perjuicio **grave** sobre las funciones, activos o individuos afectados. |
| ALTO | Perjuicio **muy grave** sobre las funciones, activos o individuos afectados. |

**Determinación de la categoría de seguridad de un sistema de información**:

| Categoría | Condición |
|---|---|
| BÁSICA | Alguna dimensión alcanza el nivel BAJO, y ninguna alcanza un nivel superior. |
| MEDIA | Alguna dimensión alcanza el nivel MEDIO, y ninguna alcanza un nivel superior. |
| ALTA | Alguna dimensión alcanza el nivel ALTO. |

Las guías **CCN-STIC** precisarán los criterios de categorización (secuencia de actuaciones para determinar la categoría de seguridad de un sistema).

### Medidas de seguridad

Se aplicarán a las dimensiones de seguridad y la categoría de seguridad del sistema. Se dividen en tres grupos:

| Marco | Descripción | Nº de medidas |
|---|---|---|
| Marco organizativo [org] | Conjunto de medidas relacionadas con la organización global de la seguridad. | 4 |
| Marco operacional [op] | Medidas a tomar para proteger la operación del sistema. | 33 |
| Medidas de protección [mp] | Se centran en proteger activos concretos. | 36 |

> [!important] Total: **73 medidas de seguridad** (4 + 33 + 36).

> [!complemento] Letra de la ley · Anexo II RD 311/2022, tabla de medidas por dimensión (BOE consolidado)
> El INAP pregunta «¿qué medida afecta a la dimensión X?». Medidas cuya columna de dimensiones es **solo** esa dimensión o la incluye de forma característica:
>
> | Dimensión | Medidas (código y nombre literal) |
> |---|---|
> | **D** Disponibilidad | op.pl.4 Dimensionamiento/gestión de la capacidad · **op.cont.1 Análisis de impacto** · op.cont.2 Plan de continuidad · op.cont.3 Pruebas periódicas · op.cont.4 Medios alternativos · mp.if.4 Energía eléctrica · mp.if.5 Protección frente a incendios · mp.if.6 Protección frente a inundaciones · mp.info.6 Copias de seguridad · mp.s.4 Protección frente a denegación de servicio |
> | **T** Trazabilidad | op.exp.8 **Registro de la actividad** (solo T) · mp.info.4 **Sellos de tiempo** (solo T) · op.acc.1 Identificación (T, A) |
> | **A** Autenticidad | mp.eq.2 **Bloqueo de puesto de trabajo** (solo A) · op.acc.1 Identificación (T, A) |
> | **I** Integridad (con A) | mp.com.3 Protección de la integridad y de la autenticidad · mp.info.3 Firma electrónica (I, A) |
> | **C** Confidencialidad | mp.com.2 Protección de la confidencialidad · mp.si.1 Marcado de soportes · mp.si.5 Borrado y destrucción · mp.info.2 Calificación de la información · mp.info.5 Limpieza de documentos · mp.si.2 **Criptografía** (C, I) · mp.eq.4 Otros dispositivos conectados a la red |
> | **C, I, T, A** a la vez | op.acc.2 Requisitos de acceso · op.acc.3 Segregación de funciones y tareas · op.acc.4 Proceso de gestión de derechos de acceso · op.acc.5 y op.acc.6 Mecanismos de autenticación |
>
> Preguntas INAP: Trazabilidad → **Sellos de tiempo** (2019); Disponibilidad → **Análisis de impacto** (2025), con «Registro de la actividad» (T), «Requisitos de acceso» (CITA) y «Bloqueo de puesto de trabajo» (A) como distractores; la de **Criptografía** (2022) es de confidencialidad.

### Desarrollo, certificación y herramientas del ENS

**Desarrollo del ENS**: los Secretarios de Estado firman los Reales Decretos. La Secretaría de Estado de Digitalización e IA del MAETD aprobará las **[[NTI e ITS (desarrollo normativo del ENI y del ENS)|Instrucciones Técnicas de Seguridad (ITS)]]**. El CCN elaborará y difundirá guías **CCN-STIC**, particularmente de la serie 800.

> [!note] Simetría ENS / ENI
> Si el **ENI** se desarrolla con **NTI** (Normas Técnicas de Interoperabilidad), el **ENS** se desarrolla con **ITS** (Instrucciones Técnicas de Seguridad).

Herramientas: guías **CCN-STIC-8xx** + herramientas **INES** (estado de cumplimiento del ENS) y **CLARA** (auditoría).

Reglamento (UE) **2019/881** relativo a **ENISA** (Agencia de la Unión Europea para la Ciberseguridad) y a la certificación de la ciberseguridad.

### Metodología del ENS

Ciclo (cíclico, vuelve al primer paso tras "Mejorar la seguridad"):

1. **Preparar y aprobar la política de seguridad** — CCN-STIC-805.
2. **Definir roles y asignar personas** — CCN-STIC-801.
3. **Valorar/categorizar el sistema** (información/servicios) — CCN-STIC-803.
4. **Realizar análisis de riesgos** — herramientas [[Magerit, PILAR y µPILAR|Magerit, Pilar, µPILAR]].
5. **Preparar y aprobar la declaración de aplicabilidad** — CCN-STIC-804.
6. **Implantar, operar y monitorizar el sistema** — CCN-STIC-806, 807, 811, 812, 813, 814...
7. **Auditar cada dos años (A/M)** — CCN-STIC-802, CCN-STIC-808. Sistemas básicos: autoevaluación. Guías de bajo nivel, concretas.
8. **Mejorar la seguridad** — CCN-STIC-809, CCN-STIC-815 → vuelve al paso 1.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> **Magerit** es la metodología de análisis y gestión de riesgos de los sistemas de información promovida por las Administraciones Públicas españolas; **PILAR** y **µPILAR** son las herramientas software (desarrolladas con el CCN) que la implementan — µPILAR es la versión simplificada, pensada para organizaciones pequeñas o análisis rápidos.

Detalle de algunas guías:

| Guía | Contenido |
|---|---|
| CCN-STIC-801 | Responsable de seguridad (delegados), Responsable del Sistema/Información/Servicio, Administrador de seguridad. |
| CCN-STIC-803 | Por cada activo se pide la valoración de su nivel (bajo, medio o alto) en cada dimensión de seguridad: Servicios → Disponibilidad (D); Información → C (Confidencialidad), I (Integridad), T (Trazabilidad) y A (Autenticidad). |
| CCN-STIC-807 | Mecanismos criptográficos autorizados por el ENS. |
| CCN-STIC-808 | Itinerario de auditoría para la evaluación de la conformidad con el ENS. |
| CCN-STIC-883B | Perfil de Cumplimiento Específico para Ayuntamientos < 20.000 habitantes. |

**Perfil de cumplimiento específico**: conjunto de medidas de seguridad que, como consecuencia del preceptivo análisis de riesgos, resulten de aplicación a una entidad o sector de actividad concreta y para una determinada categoría de seguridad.

### Guías CCN-STIC de la serie 800

> [!complemento] Conocimiento general de Claude · apartado nuevo por la convocatoria 2026 (programa I.8: «Guías CCN-STIC 800»)
> La **serie 800** son las guías del **CCN** que desarrollan el **ENS** (RD 311/2022). El programa de 2026 las nombra expresamente. La tabla recoge solo las guías cuyo número y título se han podido contrastar el 02-12-2026 en las páginas del CCN y del CCN-CERT y en otros listados públicos, junto con la plantilla oficial del INAP para la 836. La web del CCN-CERT no permitió descargar el catálogo completo. **No están comprobadas** las demás (812 a 816, 818 a 822, 824 y siguientes).
>
> | Guía | Título | Paso del ciclo del ENS (arriba) |
> |---|---|---|
> | **800** | **Glosario** de términos y abreviaturas del ENS | — |
> | **801** | **Responsabilidades y funciones** en el ENS | 2. Roles |
> | **802** | **Auditoría** del ENS | 7. Auditar |
> | **803** | **Valoración** de los sistemas en el ENS (la versión nueva distingue servicios finalistas e instrumentales) | 3. Categorizar |
> | **804** | Guía de **implantación** del ENS (medidas de seguridad) | 5. Declaración de aplicabilidad |
> | **805** | **Política de seguridad** de la información | 1. Política |
> | **806** | **Plan de adecuación** al ENS | 6. Implantar |
> | **807** | **Criptología** de empleo en el ENS | 6. Implantar |
> | **808** | **Verificación del cumplimiento** del ENS | 7. Auditar |
> | **809** | **Declaración y certificación de conformidad** con el ENS (distintivos) | 8. Mejorar / conformidad |
> | **810** | Creación de un **CERT/[[CSIRT]]** | Respuesta a incidentes |
> | **811** | **Interconexión** en el ENS | 6. Implantar |
> | **817** | **Gestión de ciberincidentes** (clasificación, peligrosidad y notificación al CCN-CERT) | Respuesta a incidentes |
> | **823** | **Cloud computing** (servicios en la nube) en el ENS | Ver [[B4 - T3.2.1 VIRTUALIZACION|B4-T3.2.1 §6]] |
> | **825** | ENS y certificación **ISO/IEC 27001** | Conformidad |
> | **836** | Seguridad en **redes privadas virtuales (VPN)** | Ver [[B4 - T9 SEGURIDAD EN REDES Y VPN|B4-T9]] |
> | **883B** | Perfil de cumplimiento específico para ayuntamientos de menos de 20 000 habitantes (ya en la tabla de arriba) | — |
>
> - **Pregunta real 2022 PI, n.º 49**: «¿Qué guía CCN-STIC trata sobre la "Seguridad en Redes Privadas Virtuales"?»: **836** (los distractores eran 837, 814 y 812).
> - **Truco**: las del **principio** de la serie siguen el **ciclo del ENS**: glosario (800) → quién (801) → auditoría (802) → valorar (803) → implantar (804) → política (805) → plan de adecuación (806). De la **810 en adelante** son guías temáticas (interconexión, incidentes, nube, VPN…), y las **88x** son perfiles de cumplimiento.

> [!note] Tabla de valoración de activos (fuente)
> El PDF incluye una plantilla ilustrativa de tabla de valoración con columnas "Denominación del activo esencial", "Tipo", C, I, T, A, D, y una fila de "Valor máximo del nivel registrado en las dimensiones de seguridad", sin datos rellenados — se referencia aquí su estructura, sin inventar valores.

### Adecuación de sistemas preexistentes

Los sistemas preexistentes tendrán **24 meses** para adecuarse al ENS. Se obtendrá el **Distintivo de Conformidad**. Para los sistemas que ya tuviesen el Distintivo de Conformidad, podrán mantener su vigencia procediendo a su renovación de conformidad.

### Ejemplos de medidas de seguridad

| Medida | Por categoría o dimensión | BAJO / BÁSICA | MEDIO / MEDIA | ALTO / ALTA |
|---|---|---|---|---|
| org — Marco organizativo | — | Todos los `org` aplican a todas las categorías | | |
| org.1 Política de seguridad | Categoría | aplica | aplica | aplica |
| op — Marco operacional | — | | | |
| op.nub Servicios en la nube | — | | | |
| op.nub.1 Protección de servicios en la nube | Categoría | aplica | + R1 | + R1 + R2 |
| op.exp.8 Registro de actividad | T | aplica | + R1+R2+R3+R4 | + R1+R2+R3+R4+R5 |
| mp — Medidas de protección | — | | | |
| mp.com Protección de las comunicaciones | — | | | |
| mp.com.1 Perímetro seguro | Categoría | aplica | aplica | aplica |
| mp.com.2 Protección de la confidencialidad | C | aplica | + R1 | + R1+R2+R3 |
| mp.si Protección de los soportes de información | — | | | |
| mp.si.5 Borrado y destrucción | C | aplica | + R1 | + R1 |
| mp.info Protección de la información | — | | | |
| mp.info.1 Datos personales | Categoría | aplica | aplica | aplica |
| mp.s Protección de los servicios | — | | | |
| mp.s.1 Protección del correo electrónico | Categoría | aplica | aplica | aplica |
| mp.s.2 Protección de servicios y aplicaciones web | Categoría | + [R1 o R2] | + [R1 o R2] | + R2+R3 |

> [!note] "R1", "R2"... son **refuerzos** — ver más abajo, en los cambios del ENS 2022, el nuevo sistema de referencias que divide las medidas entre requisitos generales y refuerzos.

### ENS 2010 → ENS 2022: principales cambios

**Cambios en el número de medidas** (tal y como aparecen en el diagrama comparativo de la fuente):

| Bloque | RD 2010 | Detalle 2010 | Nuevo RD (2022) | Detalle 2022 |
|---|---|---|---|---|
| Marco organizativo | 4 | (1) Política de seguridad, (1) Normativa de seguridad, (1) Procedimiento de seguridad, (1) Proceso de autorización | 4 | (1) Política de seguridad, (1) Normativa de seguridad, (1) Procedimiento de seguridad, (1) Proceso de autorización |
| Marco operacional | 31 | (5) Planificación, (7) Control de acceso, (10) Explotación, (3) Servicios externos, (4) Continuidad del servicio, (2) Monitorización del sistema | 33 | (5) Planificación, (6) Control de acceso, (4) Explotación, (4) Servicio en la nube, (3) Servicios externos, (4) Continuidad del servicio, (2) Monitorización del sistema |
| Medidas de protección | 40 | (8) Instalaciones e infraestructuras, (5) Gestión del personal, (4) Protección de los equipos, (4) Protección de las comunicaciones, (5) Protección de los soportes de información, (2) Protección de aplicaciones informáticas, (7) Protección de la información, (4) Protección de los servicios | 36 | (7) Instalaciones e infraestructuras, (4) Gestión del personal, (4) Protección de los equipos, (4) Protección de las comunicaciones, (5) Protección de los soportes de información, (2) Protección de aplicaciones informáticas, (6) Protección de la información, (4) Protección de los servicios |

> [!note] Estos desgloses son la transcripción literal del diagrama de la fuente; sus subtotales no siempre cuadran de forma exacta con el total indicado (31/33/40/36) en la propia imagen — se mantiene tal cual figura en el documento original, sin corregir ni inventar la discrepancia.

**Cambios en principios básicos**: ENS 2010 tenía "Prevención, reacción y recuperación" → ENS 2022 lo cambia a "**Prevención, detección, respuesta y conservación**". Se introduce el principio básico de **Vigilancia continua**.

**Cambios en requisitos mínimos**: ENS 2010 tenía "Seguridad por defecto" → ENS 2022 lo renombra a "**Mínimo privilegio**" (modificación de terminología).

**Resumen de modificaciones a las medidas de seguridad**:
- Aumentan considerablemente su nivel de exigencia (9): Identificación, Configuración de seguridad, Gestión de la configuración de seguridad, Protección frente a código dañino, Registro de actividad, Gestión de la capacidad, Detección de intrusión, Sistema de métricas, Aceptación y puesta en servicio.
- Nuevas medidas (6): Servicios en la nube, Interconexión de sistemas, Protección de la cadena de suministro, Medios alternativos, Vigilancia, Otros dispositivos conectados a la red.

**Otros cambios recogidos por el ENS 2022** (texto de la fuente):
- **Ámbito de aplicación**: se detalla el ámbito de aplicación de la norma, haciendo mención expresa a los sistemas de información clasificada y las entidades privadas que presten servicios a las Administraciones Públicas para el ejercicio de sus competencias y potestades.
- **Diferenciación de responsabilidades**: además del responsable de la información, del servicio y de la seguridad, también habrá que designar un **responsable del sistema**. En el artículo 13 se recogen las obligaciones de cada uno de los responsables.
- **Política de seguridad**: se amplía el contenido mínimo, debiendo incluir los riesgos que derivan del tratamiento de los datos personales.
- **Persona de contacto**: las entidades jurídicas privadas que presten servicios dentro del alcance del ENS deberán nombrar a una **Persona de Contacto (POC)**, responsable de la seguridad de la organización contratada.
- **Comunicaciones electrónicas**: se elimina el Capítulo IV, relativo a comunicaciones electrónicas, en el que se regulaban aspectos como la firma electrónica o los requerimientos técnicos de notificaciones y publicaciones electrónicas.
- **Perfiles de cumplimiento**: para agilizar la implementación del ENS, se promoverá la implementación de perfiles de cumplimiento — conjunto de medidas de seguridad destinadas a una concreta categoría de seguridad (ámbito), que permitirán una adaptación al ENS más eficaz y eficiente.
- **Respuesta a incidentes de seguridad**: se regula más en profundidad las obligaciones en relación a la notificación de incidentes de seguridad, así como las actuaciones a llevar a cabo por parte del CCN-CERT. Se recoge la obligación de las organizaciones privadas (relacionadas con el ámbito de la Administración) de notificar al **INCIBE-CERT**. Para temas militares está el **ESPDEF-CERT**.
- **Categoría del sistema**: obligación de reevaluar de forma **anual** la categoría del sistema.
- **Medidas de seguridad**: de forma general, el rango de alcance de las medidas ha sido ampliado y son sustancialmente más estrictas. La principal novedad es el **nuevo sistema de referencias**, dividiendo las medidas de seguridad entre **requisitos generales** y **refuerzos**. En función del nivel de exigencia, estos refuerzos podrán resultar tanto obligatorios como preceptivos.

---

## Notificaciones electrónicas

Base legal: **arts. 40 a 46 Ley 39/2015** (notificación) y **arts. 41 a 45 RD 203/2021** (cómo se practican las electrónicas). La letra de los artículos que más se preguntan está en los callouts naranjas de este apartado.

Preferentemente por medios electrónicos. Serán válidas siempre que permitan tener constancia de su **envío**, **recepción** por interesado o representante, **fechas y horas**, **contenido íntegro** e **identidad fidedigna** del remitente y destinatario. La acreditación se incorporará al expediente.

**Práctica de las notificaciones a través de medios electrónicos**: comparecencia en la sede electrónica es el acceso por interesado o representante al contenido de la notificación.

> [!important] Notificación rechazada
> Se considera **rechazada** cuando pasen **10 días naturales** desde la puesta a disposición sin que se acceda a su contenido. Podrá accederse a las notificaciones desde la sede electrónica del organismo, el **PAG** y la **DEHú**.

**[[DEHú|Dirección Electrónica Habilitada única (DEHú)]]**: buzón seguro asociado a una DEHú, en la que se pueden recibir comunicaciones y notificaciones electrónicas administrativas. Requiere certificado digital o DNIe. Vigencia indefinida. Se podrá inhabilitar si pasan **3 años** sin notificaciones.

**Notificación mediante recepción en dirección de correo electrónico**: si genera automáticamente acuse de recibo en el momento del acceso.

**Notificación por comparecencia electrónica**: para que la comparecencia electrónica produzca los efectos de notificación debe cumplir:
- Con carácter previo al acceso a su contenido, el interesado deberá visualizar un aviso del carácter de dicho acceso.
- El sistema de información correspondiente dejará constancia de dicho acceso con indicación de fecha y hora.

> [!complemento] Letra de la ley · arts. 40 a 44 Ley 39/2015 (BOE consolidado)
> | Art. | Lo que dice (literal en lo que se pregunta) |
> |---|---|
> | **40.2** | «Toda notificación deberá ser cursada dentro del plazo de **diez días** a partir de la fecha en que el acto haya sido dictado, y deberá contener el **texto íntegro** de la resolución, con indicación de si pone fin o no a la vía administrativa, la expresión de los recursos que procedan…, el órgano ante el que hubieran de presentarse y el plazo para interponerlos». |
> | **41.1** | «Las notificaciones se practicarán **preferentemente por medios electrónicos** y, en todo caso, cuando el interesado resulte obligado a recibirlas por esta vía». Excepciones en papel: a) comparecencia espontánea en las oficinas de asistencia en materia de registro pidiendo la notificación en ese momento; b) entrega directa por un empleado público cuando sea necesario para la eficacia de la actuación. |
> | **41.1** (avisos) | El interesado puede identificar un dispositivo y/o un correo electrónico «que servirán para el envío de los **avisos** regulados en este artículo, pero **no para la práctica de notificaciones**». |
> | **41.2** | «En ningún caso se efectuarán por medios electrónicos»: a) cuando el acto vaya acompañado de elementos **no susceptibles de conversión** en formato electrónico; b) las que contengan **medios de pago** a favor de los obligados, tales como **cheques**. |
> | **41.6** | Se envía aviso al dispositivo o correo comunicado. «La falta de práctica de este aviso **no impedirá** que la notificación sea considerada plenamente válida». |
> | **41.7** | Notificado por distintos cauces → fecha de notificación = **la que se hubiera producido en primer lugar**. |
> | **42.2** | En papel, en el domicilio: si no está el interesado, puede hacerse cargo «cualquier persona **mayor de catorce años** que se encuentre en el domicilio y haga constar su identidad». Si nadie la recoge, el intento «se repetirá **por una sola vez** y en una hora distinta dentro de los **tres días siguientes**»; si el primero fue antes de las **quince horas**, el segundo será después, y viceversa, con al menos **tres horas** de diferencia. |
> | **43.1** | «Las notificaciones por medios electrónicos se practicarán mediante **comparecencia en la sede electrónica** de la Administración u Organismo actuante, a través de la **dirección electrónica habilitada única** o mediante **ambos sistemas**, según disponga cada Administración u Organismo». |
> | **43.2** | Se entienden practicadas «en el momento en que se produzca el **acceso a su contenido**». Si es obligatoria o elegida: «se entenderá **rechazada** cuando hayan transcurrido **diez días naturales** desde la puesta a disposición… sin que se acceda a su contenido». |
> | **43.4** | Se puede acceder a las notificaciones desde el **Punto de Acceso General** electrónico, «que funcionará como un portal de acceso». |
> | **44** | «Cuando los interesados en un procedimiento sean **desconocidos**, se **ignore el lugar** de la notificación o bien, intentada ésta, **no se hubiese podido practicar**, la notificación se hará por medio de un anuncio publicado en el **"Boletín Oficial del Estado"**». Antes, de forma **facultativa**, puede publicarse en el boletín de la CA o de la provincia, en el tablón de edictos del Ayuntamiento del último domicilio o en el Consulado. |
>
> Pregunta INAP 2024 (LI y PI): los distractores cambiaban «diez días» por **quince**, «preferentemente por medios electrónicos» por **en papel** y «mayor de catorce años» por **dieciséis**. La correcta era la del art. 44 (anuncio en el BOE).

> [!warning] Corrección a la nota (art. 41.1 Ley 39/2015)
> La línea de arriba «Notificación mediante recepción en dirección de correo electrónico» no encaja con la ley vigente: el correo electrónico y el móvil que da el interesado sirven **solo para avisos**, «pero no para la práctica de notificaciones». Las electrónicas se practican **solo** por comparecencia en sede o por la DEHú (art. 43.1). Pregunta INAP 2018: «La práctica de las notificaciones por medios electrónicos se realizará…» → mediante comparecencia en sede, DEHú o ambos; las opciones con móvil o correo eran falsas.

> [!complemento] Letra de la ley · arts. 42 a 45 RD 203/2021 (BOE consolidado)
> - **Acuse (art. 42.3)**: la comparecencia en sede y la DEHú «conlleva la puesta a disposición del interesado de un **acuse de recibo**»; contiene como mínimo «la identificación del acto notificado y la persona destinataria, la fecha y hora en la que se produjo la puesta a disposición y la fecha y hora del acceso a su contenido o del rechazo».
> - **Ámbito estatal (art. 42.5)**: toda notificación de un emisor estatal «se pondrá a disposición del interesado a través de la **Dirección Electrónica Habilitada única**»; la sede propia es **complementaria**.
> - **DEHú (art. 44.1-2)**: es «el sistema de información para la notificación electrónica cuya gestión corresponde al Ministerio de Asuntos Económicos y Transformación Digital en colaboración con el Ministerio de Política Territorial y Función Pública», y «se aloja en la **sede electrónica del PAGe** de la Administración General del Estado».
> - **Aviso previo al acceso (arts. 44.5 y 45.1)**: antes de abrir la notificación se informa de que el acceso, el rechazo expreso «o bien la presunción de rechazo por haber transcurrido el plazo de **diez días naturales**… dará por efectuado el trámite de notificación y se continuará el procedimiento».

**NOTIFIC@**: sistema de gestión de notificaciones que concentra peticiones de emisión de notificaciones a ciudadanos y empresas. Actúa de intermediario.

> [!note] Ver también [[B1 - T9.2 SERVICIOS COMUNES#Comunicaciones y notificaciones al ciudadano|Tema 9.2, "Comunicaciones y notificaciones al ciudadano"]], donde la Dirección Electrónica Habilitada única y "Notifica" (el mismo servicio que aquí aparece como NOTIFIC@) se catalogan junto con SIM, el servicio de avisos por SMS/correo.

---

## Esquema Nacional de Interoperabilidad (ENI)

### Qué es y ámbito de aplicación

Regulado en el **RD 4/2010** y la **Ley 40/2015**. El objetivo del ENI es poder **compartir información**. Formato y Semántica.

**Ámbito de aplicación**: AGE, CCAA, EELL y Sector Público Institucional.

> [!complemento] Letra de la ley · art. 156.1 Ley 40/2015 y art. 6 RD 4/2010 (BOE consolidado)
> **Art. 156.1 Ley 40/2015**: «El Esquema Nacional de Interoperabilidad comprende el **conjunto de criterios y recomendaciones en materia de seguridad, conservación y normalización de la información, de los formatos y de las aplicaciones** que deberán ser tenidos en cuenta por las Administraciones Públicas para la toma de decisiones tecnológicas que garanticen la interoperabilidad».
>
> **Art. 6 RD 4/2010**: «La interoperabilidad se entenderá contemplando sus dimensiones **organizativa, semántica y técnica**»… «Todo ello sin olvidar la **dimensión temporal** que ha de garantizar el acceso a la información a lo largo del tiempo».
>
> Trampa INAP 2018: el distractor «conjunto de principios básicos y requisitos mínimos… política de seguridad» es la definición del **ENS** (art. 156.2), no la del ENI. Clave: ENI = **criterios y recomendaciones**; ENS = **principios básicos y requisitos mínimos**.

> [!note] Al igual que el ENS (ver más arriba), el ENI nace del **artículo 156 de la Ley 40/2015** — ver [[B1 - T6.1 SOCIEDAD DE LA INFORMACION#Marco normativo de la Administración Electrónica|Tema 6.1, "Marco normativo de la Administración Electrónica"]].

> [!important] ENS vs ENI
> El **ENS** protege la información y los servicios (confidencialidad, integridad, disponibilidad...). El **ENI** existe para que esa información se pueda **compartir** entre sistemas de distintas Administraciones (formato y semántica comunes). Son complementarios, no alternativos: uno protege, el otro hace interoperable.

### Principios básicos

- La **interoperabilidad como cualidad integral**.
- Enfoque de **soluciones multilaterales**. Multiplataforma. Escalado. Reutilización.
- **Carácter multidimensional** de la interoperabilidad. Tres dimensiones:

| Dimensión | Contenido |
|---|---|
| Organizativa | Convenios, condiciones de acceso, etc. Inventarios de información administrativa (SIA, DIR3). |
| Semántica | Modelos de datos. El **CISE** (Centro de Interoperabilidad Semántica) es quien define los modelos de datos. |
| Técnica | Estándares abiertos. Relacionado con el **Catálogo de Estándares**. |

> [!note] Ver también [[B1 - T9.2 SERVICIOS COMUNES#Sistemas de información transversales|Tema 9.2, "Sistemas de información transversales"]] (SIA y DIR3 como servicios concretos) y [[B1 - T9.2 SERVICIOS COMUNES#Reutilización|Tema 9.2, "Reutilización"]] (CISE, en el catálogo de servicios comunes de la SGAD).

**Catálogo de Estándares**: no es completo ni existe procedimiento de homologación formal. Debe revisarse al menos **1 vez al año**. Son abiertos y de uso generalizado. Contenido: Autenticación, Codificación, Formatos de ficheros, Cifrado, Integridad, Protocolos, Métricas, Semántica, etc.

### Documento electrónico

**Documento electrónico**: agrupación lógica, un contenedor. XSD. **INSIDE**: gestión de documentos y expedientes electrónicos que cumple con el ENI.

Estructura de un documento (que forma parte de un expediente):

- **Contenido**: Datos XML (CDATA) / Valor Binario / Referencia. Nombre Formato (según Catálogo de Estándares). Identificador (opcional).
- **Metadatos**:
  - Versión NTI.
  - Identificador normalizado, con estructura determinada: `ES-<DIR3>-<YYYY>-<ID>`.
  - Órgano: código DIR3.
  - Fecha de la captura.
  - Origen: 0 = Ciudadano, 1 = Administración.
  - Estado de elaboración: Original, Copia auténtica con cambio de formato, Copia auténtica de documento en papel, Copia parcial auténtica.
  - Tipo documental: Resolución, Acuerdo, Contrato, Alegación, Notificación, Recurso, Acta, etc.
- **Firma**:
  - Tipo de firma:
    - **CSV**: solo usable por la Administración. Cada organismo debe publicar su algoritmo de generación del CSV. Ver [[B1 - T9.1 INSTRUMENTOS DE ACCESO#3.5 Sistemas de código seguro de verificación (CSV)|Tema 9.1, apartado 3.5]] para su regulación legal completa (Ley 40/2015: unicidad, vinculación al documento y al firmante, verificación en sede).
    - Firmas avanzadas: **[[CAdES, XAdES y PAdES (formatos de firma avanzada)|XAdES, PAdES, CAdES]]**.
  - Contenido de la firma.

### Expediente electrónico

**Expediente electrónico**: agrupa documentos. Un expediente puede tener subexpedientes. La información que tal está en el documento.

Contenido de un expediente electrónico:

- **Documentos**: pueden ser independientes, dentro de una carpeta o dentro de un subexpediente.
- **Índice**: estructura que gobierna los documentos del expediente y su fecha de incorporación. Contiene el ID del documento, la **huella del documento (hash)** y la fecha de incorporación.
- **Firma del índice**: lo que se firma del expediente es su índice.
- **Metadatos**: versión NTI, Identificador, Órgano (DIR3), Fecha de apertura, Clasificación (SIA), Estado (Abierto, Cerrado, Índice para remisión cerrado), Interesado (NIF, NIE, DIR3).

**Ciclo de vida de un expediente electrónico**:

1. **Apertura**.
2. **Tramitación**: existe el cierre lógico, no real, no administrativo. Se puede reactivar.
3. **Conservación y Selección**: finalizado su periodo de validez administrativa. Puede mandarse a ARCHIVE.

> [!note] Ver también [[B1 - T9.2 SERVICIOS COMUNES#Expediente, documento y archivo electrónico|Tema 9.2, "Expediente, documento y archivo electrónico"]], donde INSIDE (aquí, gestor de documentos/expedientes conforme al ENI) y ARCHIVE aparecen como servicios comunes concretos de la SGAD: **InSiDe** (genera y custodia), **G-InSiDe** (genera, no almacena) y **Archive** (archivo definitivo de expedientes cerrados).

### Normas técnicas de interoperabilidad

Base legal: **disposición adicional primera del RD 4/2010** (lista cerrada de NTI «de obligado cumplimiento por parte de las Administraciones Públicas»).

> [!complemento] Letra de la ley · DA 1ª.1 RD 4/2010 — las 23 NTI (letras a–v, con ñ) (BOE consolidado)
> | Letra | Norma Técnica de… |
> |---|---|
> | a | **Catálogo de estándares** |
> | b | **Documento electrónico** |
> | c | **Digitalización de documentos** |
> | d | **Expediente electrónico** |
> | e | **Política de firma electrónica y de certificados de la Administración** |
> | f | **Protocolos de intermediación de datos** |
> | g | **Relación de modelos de datos** que tengan el carácter de comunes en la Administración… |
> | h | **Política de gestión de documentos electrónicos** |
> | i | **Requisitos de conexión a la Red de comunicaciones** de las Administraciones Públicas españolas |
> | j | **Procedimientos de copiado auténtico y conversión** entre documentos electrónicos, así como desde papel… |
> | k | **Modelo de Datos para el intercambio de asientos entre las Entidades Registrales** |
> | l | **Reutilización de recursos de información** |
> | m | **Inventario y codificación de objetos administrativos** |
> | n | **Transferencia e Ingreso** de documentos y expedientes electrónicos |
> | ñ | **Valoración y Eliminación** de documentos y expedientes electrónicos |
> | o | **Preservación de documentación electrónica** |
> | p | **Tratamiento y preservación de bases de datos** |
> | q | **Plan de Direccionamiento** (direccionamiento IP de la Red de las AAPP) |
> | r | **Reutilización de activos en modo producto y en modo servicio** |
> | s | **Modelo de datos… de los registros de funcionarios habilitados** |
> | t | **Modelo de datos… de los registros electrónicos de apoderamientos** |
> | u | **Sistema de Referencia de documentos y repositorios de confianza** |
> | v | **Política de firma electrónica y de certificados en el ámbito estatal** |
>
> Las aprueba el Ministerio para la Transformación Digital y de la Función Pública, a propuesta de la Comisión Sectorial de Administración Electrónica, y se publican por Resolución de la Secretaría de Estado de Función Pública (DA 1ª.2). En ciberseguridad y criptografía es competente el **Centro Criptológico Nacional** (DA 1ª.3).
>
> Distractores INAP que **no** son NTI: «Plan de Seguridad para gestión de ciberataques» (2025), «Protocolo de gestión de recursos de la Administración» (2019), «Política de Reutilización de Formatos utilizados por Gestores Documentales» (2018). Todos suenan bien, pero no están en esta lista.

**Digitalización de documentos**:
- Requisitos de la imagen: en b/n, color o grises, y con una resolución mínima de **200 ppp**.
- Formatos admitidos: Catálogo de Estándares.

**Política de firma** (basada en certificados):
- Identificación: PDF con el nombre del documento, versión, identificador (OID: Object ID), URI, fecha de expedición y ámbito de aplicación.
- Usos: Transmisiones y Contenido.
- Formatos de firma: **XAdES** (XML), **PAdES** (PDF), **CAdES** (Binario).
- Certificados reconocidos: Reglamento **[[Reglamento eIDAS (UE) 910-2014|eIDAS (910/2014)]]**. Nodo eIDAS utilizado en la plataforma **Cl@ve**.
  - De firma: persona física.
  - De sello: persona jurídica.
  - De autenticación web.
  - No cualificado.

> [!example] Firma avanzada pero no cualificada
> Si firmo un documento con un certificado cualificado (DNIe, FNMT) pero lo hago con un dispositivo o software no cualificado, tendríamos una firma **avanzada pero no cualificada**.

> [!important] AdES-EPES
> AdES-EPES es un AdES-BES al que se le añade el identificador de la política de firma (OID) que se ha utilizado. **No añade seguridad criptográfica**, pero sí **seguridad jurídico-administrativa**. En la Administración **no se admite una firma BES**: el mínimo es EPES.

> [!note] Un sello es una firma con marca de tiempos que hace una **TSA** (Time Stamping Authority). Ver [[B1 - T9.2 SERVICIOS COMUNES#Hora oficial|Tema 9.2, "Hora oficial"]] (la TS@, Autoridad de Sellado de Tiempo, dando fe de la hora oficial en un documento) y [[B1 - T6.1 SOCIEDAD DE LA INFORMACION#Sistemas de firma e identificación de la Administración|Tema 6.1]] (la fila "TSA", donde se detalla que la FNMT pide la hora al ROA y genera la firma con el hash del documento).

> [!note] Ampliación (conocimiento general, no viene del PDF)
> **eIDAS** (Reglamento UE 910/2014) es la norma europea que da **reconocimiento legal transfronterizo** a la identificación electrónica y a los servicios de confianza (firma, sello, sellado de tiempo...): un certificado cualificado emitido en España tiene el mismo valor jurídico en cualquier otro Estado miembro de la UE, lo que evita que cada país tenga que reconocer certificados extranjeros caso a caso.
>
> Desarrollo legal completo (Ley 6/2020, tipos de servicios cualificados, niveles de seguridad de identificación qaa/LoA, tipos de firma eIDAS) en [[B1 - T6.1 SOCIEDAD DE LA INFORMACION#Ley 6/2020, de servicios electrónicos de confianza|Tema 6.1]].

**Protocolos de Intermediación de datos**: App Web + WS SOAP. Pregunta INAP 2022 sobre esta NTI: «Los intercambios de información **se podrán implementar a través de servicios web**» (correcta).
- **Plataforma de Intermediación de Datos (PID-SVD)**: servicios de verificación y consulta. Residencia, desempleo, títulos oficiales, TGSS, AEAT, etc.
- **SCSP**: Sustitución de Certificados en Soporte Papel. Es un envoltorio común: Formato XML común + Formato XML específico. Conjunto de especificaciones orientadas al intercambio de datos.

> [!note] Ver también [[B1 - T9.2 SERVICIOS COMUNES#Intercambio de información entre Administraciones Públicas|Tema 9.2, "Intercambio de información entre Administraciones Públicas"]], donde PID y Portfolio SCSPv3 (los mismos PID-SVD y SCSP de aquí) aparecen junto a Corinto, el servicio de comunicaciones electrónicas seguras con anexos.
- **Modelos de datos**: XSD publicadas a través de **CISE**.
- **Política de gestión de documentos**: metadatos **e-EMGDE** (Esquema de Metadatos para la Gestión de Documentos Electrónicos). Son más metadatos de negocio normalizados. e-EMGDE define Agentes (Quién), Actividades (Cómo), Documentos (Qué) y Regulaciones (Por qué). Los XSD son comunes para todos los organismos: todos deben usar los mismos XSD.
- **Modelo de datos para intercambio de asientos registrales**: **SICRES v4.0** (XML).
- **Reutilización de recursos de información**: datos.gob.es. **[[DCAT (Data Catalog Vocabulary)|DCAT]]** proporciona un vocabulario **RDF** (conjunto de clases y propiedades) para describir el contenido de los datos en la web (añade información semántica a la información). **[[RISP (Reutilización de la información del sector público)|RISP]]**: uso por personas físicas o jurídicas, de datos generados y custodiados por organismos del sector público, con fines comerciales o no.

### Auditoría sobre la conformidad del ENI

Marco **organizativo** [org], marco **operacional** [op] y **medidas técnicas** [tec].

---

## Ley 39/2015 — mecanismos de identificación y registro

Ley 39/2015, del Procedimiento Administrativo Común de las Administraciones Públicas:

| Mecanismo | Definición |
|---|---|
| **REA** | Registro Electrónico de Apoderamientos a terceros para actuar en su nombre ante la AGE y OOPP. Validez máxima de **5 años**. Implementado por el servicio **Apodera** — ver [[B1 - T9.2 SERVICIOS COMUNES#Registros y representación del ciudadano ante las AAPP\|Tema 9.2]]. |
| **RFH** | Registro de Funcionarios Habilitados a prestar un servicio de asistencia a ciudadanos sin medios para relacionarse con las AAPP. Implementado por el servicio **Habilita** — ver [[B1 - T9.2 SERVICIOS COMUNES#Registros y representación del ciudadano ante las AAPP\|Tema 9.2]]. |
| **PAG** | Punto de Acceso General. Portal de la AGE (administracion.gob.es). Punto único de acceso a todas las AAPP: AGE, CCAA, EELL y UE. Desarrollo legal completo (titularidad, dominios, canales) en [[B1 - T9.1 INSTRUMENTOS DE ACCESO#9. Punto de Acceso General de la AGE (PAG)\|Tema 9.1, apartado 9]]. |
| **Archivo Único Electrónico** | Permite almacenar por medios electrónicos todos los documentos utilizados en las actuaciones administrativas. |
| **Registro Electrónico Común** | Registro genérico donde presentar cualquier solicitud, escrito y comunicación dirigida a la AGE y OOPP. |

> [!complemento] Letra de la ley · art. 11.2 Ley 39/2015 — cuándo se exige firma (BOE consolidado)
> 11.1: «será suficiente con que los interesados acrediten previamente su **identidad**» para cualquier actuación del procedimiento.
> 11.2: «Las Administraciones Públicas **sólo** requerirán a los interesados el uso obligatorio de **firma** para:
> a) Formular **solicitudes**.
> b) Presentar **declaraciones responsables o comunicaciones**.
> c) Interponer **recursos**.
> d) **Desistir** de acciones.
> e) **Renunciar** a derechos.»
>
> Lista cerrada de 5. Distractores INAP que **no** exigen firma: «Conocer el estado de la tramitación» (2024), «Consultar datos fiscales» (2018), «Acceso a notificaciones» (2019).

> [!complemento] Letra de la ley · art. 14 Ley 39/2015 — derecho y obligación de relacionarse electrónicamente (BOE consolidado)
> 14.1: «Las **personas físicas podrán elegir en todo momento** si se comunican con las Administraciones Públicas… a través de medios electrónicos o no, salvo que estén obligadas… El medio elegido… **podrá ser modificado por aquella en cualquier momento**».
> 14.2: «En todo caso, **estarán obligados**… al menos, los siguientes sujetos:
> a) Las **personas jurídicas**.
> b) Las **entidades sin personalidad jurídica**.
> c) Quienes ejerzan una actividad profesional para la que se requiera **colegiación obligatoria**… (incluidos **notarios y registradores** de la propiedad y mercantiles).
> d) Quienes **representen** a un interesado que esté obligado…
> e) Los **empleados de las Administraciones Públicas** para los trámites… por razón de su condición de empleado público.»
> 14.3: por **reglamento** se puede obligar a ciertos colectivos de personas físicas que, por capacidad económica, técnica, dedicación profesional u otros motivos, tengan acceso a los medios electrónicos.
>
> Trampa INAP 2018: «podrán elegir **al principio** del procedimiento y la opción se mantendrá hasta el final» es falso: se elige **en todo momento** y se puede cambiar **en cualquier momento**.

> [!complemento] Letra de la ley · arts. 30 y 31 Ley 39/2015 — plazos y registro electrónico (BOE consolidado)
> - **Horas (30.1)**: son **hábiles** («todas las horas del día que formen parte de un día hábil»); se cuentan de hora en hora y de minuto en minuto y **no pueden superar veinticuatro horas** (si no, se expresan en días).
> - **Días (30.2)**: «se entiende que éstos son **hábiles**, excluyéndose del cómputo los **sábados, los domingos y los declarados festivos**». Si una ley o el Derecho de la UE los fija en días naturales, se hará constar en las notificaciones.
> - **Desde cuándo (30.3)**: «a partir del **día siguiente** a aquel en que tenga lugar la notificación o publicación del acto», o desde el siguiente a la estimación o desestimación por silencio.
> - **Meses o años (30.4)**: también desde el día siguiente; concluyen «el **mismo día** en que se produjo la notificación… en el mes o el año de vencimiento»; si no hay día equivalente, «el **último día del mes**».
> - **Último día inhábil (30.5)**: «se entenderá prorrogado al **primer día hábil siguiente**».
> - **Hábil en un sitio e inhábil en otro (30.6)**: «se considerará **inhábil en todo caso**».
> - **Registro electrónico (31.2.a)**: «Permitirá la presentación de documentos **todos los días del año durante las veinticuatro horas**». Presentar en día inhábil = presentado «en la **primera hora del primer día hábil siguiente**» (31.2.b). Rige la **fecha y hora oficial de la sede electrónica** de acceso.
>
> Pregunta INAP 2019 (art. 30): días **hábiles**, contados **desde el día siguiente**. La de 2025 PI sobre el antiguo RD 209/2003 (registros telemáticos «durante las 24 horas de todos los días del año») tiene hoy su equivalente en el art. 31.2.a.

---

## Firma electrónica

### Fundamentos criptográficos: hash y cifrado asimétrico

Proceso de la **firma "básica"**:

```
Documento (xml o binario) → Hash → residuo/message digest (01001...110110)
                                   → Cifrado asimétrico con la clave privada (X.509 v3)
                                   → Firma "básica" (0011100110001100...)
```

- Algoritmos de **[[Función hash criptográfica|hash]]**: SHA-256/384/512, SHA-1 (160 bits), MD5 (128 bits).
- Algoritmos de **cifrado asimétrico**: El-Gamal, RSA / DSA / DH / EC — el mismo mecanismo de par de claves pública/privada que se explica en detalle (con el ejemplo de SSH) en [[Criptografía asimétrica (clave pública y privada)]].

**Cl@ve** ha facilitado la firma en la nube mediante la generación y custodia de certificados [[Certificado TLS-SSL (X.509)|X.509]].

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Una función **hash** criptográfica es determinista (el mismo documento siempre produce el mismo resumen), no reversible (no se puede reconstruir el documento a partir del resumen) y sensible a cualquier cambio mínimo (cambiar un solo carácter del documento produce un resumen completamente distinto — "efecto avalancha"). Por eso sirve para comprobar la **integridad**: si el documento se altera después de firmarlo, su hash ya no coincide con el que se firmó.

### Firma electrónica avanzada (AdES) y sus perfiles

**Firma avanzada** (AdES: Advanced digital Electronic Signature) = Firma "básica" + Metadatos (certificado firmante, fecha y hora de la firma, resultado de la revocación, etc.).

Versiones en función de los metadatos: **[[Perfiles de firma AdES (BES a A)|BES, T, C, X, XL y A]]**. (XAdES: XML — CAdES: Binario — PAdES: PDF).

| Perfil | Añade |
|---|---|
| **AdES-BES** | Firma Básica. Formato básico para satisfacer los requisitos de la firma electrónica avanzada. |
| **AdES-EPES** | Firma Básica BES + política de firma explícita. Mínimo perfil admitido por la Administración. |
| **AdES-T** | Sellado de tiempo (T de *TimeStamp*), para situar en el tiempo el instante en que se firma un documento. |
| **AdES-C** | Referencias a los certificados de la cadena de certificación y su estado, como base para una verificación longeva (C: Cadena). |
| **AdES-X** | Sellos de tiempo a las referencias creadas en el paso anterior (X: eXtendida). Asegura que fue así en ese momento del tiempo. |
| **AdES-XL** | Los certificados y la información de revocación de los mismos, para su validación a largo plazo (XL: eXtendido Largo plazo). |
| **AdES-A** | Sellos de tiempo periódicos para garantizar la integridad de la firma archivada para futuras verificaciones (A: Archivo). |

> [!tip] Cada perfil se construye sobre el anterior
> Sobre la firma anterior se añade algo nuevo. Ejemplo: sobre un XAdES-BES se añade un sello de tiempo y se obtiene un **XAdES-T**. La secuencia completa es BES → T → C → X → XL → A, cada uno añadiendo la pieza del anterior más la suya propia.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> El sentido práctico de ir subiendo de perfil es la **validación a largo plazo**: un certificado tiene fecha de caducidad y puede ser revocado, pero un documento firmado puede necesitar tener validez legal muchos años después. Los sellos de tiempo (T) y la información de revocación embebida (C, X, XL, A) permiten demostrar, años más tarde, que en el momento de la firma el certificado era válido — sin depender de que ese certificado siga existiendo o siendo consultable entonces.

### Formatos de firma: CAdES, XAdES, PAdES, OOXML, ODF

| Formato | Nombre completo | Cuándo usarlo |
|---|---|---|
| **CAdES** | CMS Avanzado | Evolución del primer formato de firma estandarizado. Apropiado para firmar ficheros grandes, especialmente si la firma contiene el documento original, porque optimiza el espacio de la información. Tras firmar, no se puede ver la información firmada porque se guarda de forma **binaria**. |
| **XAdES** | XML Avanzado | El resultado es un fichero de texto **XML**, similar al HTML, que utiliza etiquetas. Los documentos obtenidos suelen ser más grandes que en CAdES, por lo que no es adecuado si el fichero original es muy grande. Aplicaciones como eCoFirma del Ministerio de Industria y Comercio solo firman en XAdES. |
| **PAdES** | PDF Avanzado | El formato más adecuado cuando el documento original es un **PDF**. El destinatario puede comprobar fácilmente la firma y el documento firmado; con los otros formatos esto no es posible sin herramientas externas. |
| **OOXML / ODF** | — | Formatos de firma que utilizan Microsoft Office y Open Office, respectivamente. |

### Firma XML (XMLDSIG)

Estándar **[[XMLDSIG]]** de la W3C. Es el precursor de XAdES (es una extensión). Tiene **3 versiones**: Enveloping, Enveloped y Detached.

Aunque su formato es XML, se puede firmar cualquier tipo de documento. Se usó mucho en la cabecera SOAP para firmar las peticiones (**WS-Security**).

Datos / etiquetas básicas:
- `<DigestValue>` + `<DigestMethod>` → MD5, SHA1, etc.
- `<SignatureValue>` + `<SignatureMethod>`
- `<X509Certificate>` → RSA, DSA, DH, etc.

| Versión | Estructura |
|---|---|
| Enveloping signature | La firma envuelve al documento firmado (*signed data* contiene *document* + *signature*). |
| Enveloped signature | El documento contiene sus datos y la firma dentro de sí mismo. |
| Detached signature | El documento y la firma van en ficheros/elementos separados. |

### Certificados X.509: estructura y codificaciones

Los certificados **[[Certificado TLS-SSL (X.509)|X.509]]** definen su estructura de datos apoyándose en **ASN.1**. Esa estructura de datos se [[Codificaciones de certificados X.509 (PEM, DER, PKCS7, PKCS12)|codifica de dos formas posibles]]:

| Codificación | Tipo | Extensiones |
|---|---|---|
| Base64/ASCII | PEM | `.pem`, `.crt`, `.cer`, `.key` |
| Base64/ASCII | PKCS#7 | `.p7b`, `.p7c` |
| Binario | DER | `.der`, `.cer` |
| Binario | PKCS#12 | `.pfx`, `.p12` |

> [!note] `.p12`/`.pfx` **incluyen la clave privada** del certificado (por eso son ficheros sensibles a proteger), mientras que `.cer`/`.der` son solo la parte pública, compartible sin riesgo — ver [[p12-pfx vs cer (certificado con-sin clave privada)]] para el detalle de esta distinción, aplicable a cualquier certificado X.509 (incluido el del DNIe, ver [[B1 - T6.1 SOCIEDAD DE LA INFORMACION#Custodia de las claves privadas y PIN|Tema 6.1]]).

---

## 🧩 Ampliación (10-12-2026)

> [!complemento] ITS frente a guías CCN-STIC · letra de la ley (disposición adicional 2.ª del RD 311/2022, redacción del RD 1125/2024)
> | | **Instrucciones técnicas de seguridad (ITS)** | **Guías CCN-STIC** |
> |---|---|---|
> | Fuerza | «de **obligado cumplimiento**» | Orientan; «se incorporarán al conjunto documental utilizado para la realización de las **auditorías** de seguridad» |
> | Quién | Las aprueba el **Ministerio** para la Transformación Digital y de la Función Pública, a propuesta de la **Comisión Sectorial de Administración Electrónica** y a iniciativa del **CCN** | Las **elabora y difunde** el **CCN**, «particularmente de la **serie 800**» |
> | Publicación | Resolución de la **Secretaría de Estado de Función Pública** | Web del CCN |
>
> **ITS publicadas en el BOE**: Informe del Estado de la Seguridad (2016), Conformidad con el ENS (2016), Auditoría (2018) y Notificación de Incidentes (2018).

> [!complemento] Más guías y qué herramienta va en cada fase · temario de oposicionesgratis.com (contrastado en parte; el CCN no deja ver el catálogo completo)
> | Guía | Para qué |
> |---|---|
> | **815** | **Métricas e indicadores** del ENS |
> | **824** | **Informe del Estado de Seguridad** (los datos que pide INES) |
> | **883 A–E** | Perfiles de **Entidades Locales**: A < 5.000 hab., B < 20.000, C 20.000–75.000, D > 75.000, E diputaciones y cabildos |
> | **890** | Perfil de **Requisitos Fundamentales de Seguridad** |
> | **122** (¡no es de la serie 800!) | Reconocimiento de los **Órganos de Auditoría Técnica** (OAT) |
>
> | Fase del ENS | Guías | Herramienta del CCN |
> |---|---|---|
> | **Adecuación** (política, roles, categorizar, aplicabilidad) | 805, 801, 803, 806 | **INES**; análisis de riesgos con **PILAR** |
> | **Implantación** | 804 | CLARA (comprueba la configuración) |
> | **Conformidad, categoría BÁSICA** | 808, 809 | Autoevaluación → **Declaración** de Conformidad |
> | **Conformidad, MEDIA o ALTA** | 802, 808, 809 | Auditoría con **AMPARO** → **Certificación** de Conformidad |
> | **Incidentes** | 817 | **LUCIA** |
>
> > [!important] Quién acredita a quién
> > Certifica una **entidad de certificación** acreditada por **ENAC** (UNE-EN ISO/IEC 17065) o, en el sector público, un **OAT** reconocido por el **CCN** (no por ENAC).

---

## 🔑 Resumen ultra-rápido

- 🧩 ITS = obligatorias (las aprueba el Ministerio, a propuesta de la Comisión Sectorial e iniciativa del CCN; BOE). Guías CCN-STIC = las hace el CCN, orientan y se usan en las auditorías.
- 🧩 815 métricas, 824 informe de estado (INES), 883 A–E entidades locales, 890 requisitos fundamentales; la 122 (OAT) no es de la serie 800. INES adecuación · PILAR riesgos · AMPARO auditoría · LUCIA incidentes.
- **ENS** (RD 311/2022, Ley 40/2015): protege información y servicios de las AAPP. Aplica también a privadas que dan servicio a AAPP. Se desarrolla con ITS.
- Principios ENS (7): proceso integral, gestión basada en riesgos, prevención/detección/respuesta/conservación, líneas de defensa, vigilancia continua (nuevo en 2022), reevaluación periódica, diferenciación de responsabilidades.
- Requisitos mínimos ENS: 15, entre ellos mínimo privilegio (antes "seguridad por defecto" en 2010).
- 4 responsables ENS: información, servicio, seguridad, sistema — seguridad y sistema no pueden coincidir.
- Auditoría ENS: cada 2 años (+3 meses), certificación (MEDIA/ALTA) o autoevaluación (BÁSICA); ENAC autoriza a las certificadoras.
- CCN-CERT coordina la respuesta a incidentes; CSIRT se coordina con Interior; INCIBE-CERT para privadas relacionadas con AAPP; ESPDEF-CERT para lo militar.
- Categoría de seguridad = mayor nivel (BAJO/MEDIO/ALTO) entre las dimensiones CITAD (Confidencialidad, Integridad, Trazabilidad, Autenticidad, Disponibilidad).
- Medidas de seguridad ENS: 73 = 4 org + 33 op + 36 mp. Sistemas preexistentes: 24 meses para adecuarse (Distintivo de Conformidad).
- Metodología ENS cíclica: política → roles → categorizar → análisis de riesgos (Magerit/Pilar) → declaración de aplicabilidad → implantar/operar/monitorizar → auditar → mejorar.
- Notificaciones electrónicas: rechazadas a los 10 días naturales sin acceso. DEHú: buzón único, vigencia indefinida, se inhabilita a los 3 años sin uso. PAG y DEHú dan acceso.
- **ENI** (RD 4/2010, Ley 40/2015): objetivo = compartir información (formato + semántica). Se desarrolla con NTI. Ámbito: AGE, CCAA, EELL, Sector Público Institucional.
- 3 dimensiones ENI: organizativa (SIA, DIR3), semántica (CISE), técnica (Catálogo de Estándares, revisión anual).
- Documento electrónico ENI: contenido + metadatos (identificador ES-DIR3-YYYY-ID) + firma (CSV solo AAPP, o avanzadas XAdES/PAdES/CAdES).
- Expediente electrónico: documentos + índice (con hash) + firma del índice + metadatos. Ciclo: apertura → tramitación (cierre lógico, reactivable) → conservación/selección (ARCHIVE).
- Digitalización ENI: mínimo 200 ppp. Política de firma: eIDAS (910/2014), mínimo EPES (BES no se admite en la Administración).
- Intermediación de datos: PID-SVD, SCSP; gestión documental e-EMGDE; intercambio de asientos SICRES v4.0; reutilización vía datos.gob.es (DCAT/RDF, RISP).
- Ley 39/2015: REA (apoderamientos, 5 años), RFH (funcionarios habilitados), PAG (punto único de acceso), Archivo Único Electrónico, Registro Electrónico Común.
- Firma electrónica: hash (SHA-256/384/512, SHA-1, MD5) + cifrado asimétrico con clave privada (RSA/DSA/DH/EC/El-Gamal) = firma básica.
- Perfiles AdES (se construyen unos sobre otros): BES → EPES (+política de firma, mínimo admitido en AAPP) → T (+sellado de tiempo) → C (+referencias a cadena de certificación) → X (+sellos de tiempo sobre esas referencias) → XL (+certificados y revocación) → A (+sellos de tiempo periódicos).
- Formatos de firma: CAdES (binario, ficheros grandes), XAdES (XML, eCoFirma), PAdES (PDF, verificable sin herramientas externas), OOXML/ODF (Office).
- XMLDSIG (W3C): precursor de XAdES, 3 versiones (Enveloping, Enveloped, Detached), muy usado en cabeceras SOAP (WS-Security).
- X.509 + ASN.1: codificación Base64/ASCII → PEM (.pem/.crt/.cer/.key) o PKCS#7 (.p7b/.p7c); codificación binaria → DER (.der/.cer) o PKCS#12 (.pfx/.p12).
- 🧩 Art. 156 Ley 40/2015: ENI = «criterios y recomendaciones» (seguridad, conservación y normalización de la información, formatos y aplicaciones); ENS = «principios básicos y requisitos mínimos» + política de seguridad.
- 🧩 Art. 13 RD 311/2022: responsable del sistema = implementa la seguridad «por sí o a través de recursos propios o contratados» y supervisa la operación diaria.
- 🧩 Glosario ENS: compromiso de la seguridad = violación de medidas → información o servicio expuestos (o potencialmente) a acceso no autorizado; ciberataque = conducta dolosa.
- 🧩 Anexo II ENS: D → análisis de impacto, continuidad, copias, DoS; T → registro de la actividad, sellos de tiempo; A → bloqueo de puesto; C → criptografía, borrado, marcado.
- 🧩 23 NTI (DA 1ª RD 4/2010, letras a–v con ñ). No existen: «plan de seguridad para ciberataques», «protocolo de gestión de recursos», «reutilización de formatos de gestores documentales».
- 🧩 Notificaciones (Ley 39/2015): cursar en 10 días (40.2); preferentemente electrónicas (41.1); correo/móvil solo para avisos; nunca electrónicas si hay cheques o elementos no convertibles (41.2); papel: mayor de 14 años, 2º intento en 3 días con 3 h de diferencia y al otro lado de las 15 h (42.2); electrónicas por sede, DEHú o ambas (43.1); rechazo a los 10 días naturales (43.2); infructuosa → anuncio en el BOE (44).
- 🧩 Firma obligatoria solo para 5 cosas (art. 11.2): solicitudes, declaraciones responsables/comunicaciones, recursos, desistir, renunciar.
- 🧩 Art. 14: personas físicas eligen y cambian en todo momento; obligadas: jurídicas, entidades sin personalidad, colegiados (notarios, registradores), sus representantes y empleados públicos.
- 🧩 Plazos (art. 30): días hábiles (sin sábados, domingos ni festivos), desde el día siguiente; meses: mismo día del mes de vencimiento; último día inhábil → siguiente hábil. Registro electrónico: 24 h, 365 días (31.2.a).
- 🧩 Serie CCN-STIC 800 = guías del CCN para el ENS: 800 glosario, 801 responsabilidades, 802 auditoría, 803 valoración, 804 implantación, 805 política, 806 plan de adecuación, 807 criptología, 808 verificación, 809 conformidad, 811 interconexión, 817 ciberincidentes, 823 cloud, 825 ISO 27001, **836 VPN** (2022 PI).

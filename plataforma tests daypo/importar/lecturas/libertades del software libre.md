> [!abstract] Qué vas a leer
> Todo lo que pregunta el test, explicado de cero y ordenado: qué hace que un programa sea **libre** (las cuatro libertades), de dónde viene la idea (Stallman, GNU, FSF y, después, Linux), en qué se diferencia de *open source*, de *gratis* y de *privativo*, qué tipos de **licencias** hay (GPL, LGPL, MIT…), qué es una **EULA** y la cláusula **«tal cual»**, cómo se gana dinero con software libre y, lo que más puede caer en el examen, **qué dice la ley española** (ENI y Ley 40/2015). Al final, la parte del test que no trata de software libre: *endpoint*, extremo a extremo, E2EE y Diffie-Hellman.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**: no viene del temario. Lo único que tiene fuente oficial es el apartado 8, citado del **texto consolidado del BOE**. Lo importante para el examen está también en tus notas, como complemento naranja: **B2-T4.3 Linux** (§1) y **B1-T9.2 Servicios comunes** («Reutilización»).

## 1. La idea en una frase

El software libre es el que **te deja hacer con él lo que quieras**: usarlo, abrirlo para ver cómo funciona, cambiarlo y pasárselo a otros, con o sin cambios. No va de precio, va de **control**: con el software libre manda el usuario; con el privativo manda el fabricante.

> [!important] «Free» = libre, no gratis
> En inglés *free* significa a la vez «libre» y «gratis», y de ahí sale casi toda la confusión. La frase clásica de la FSF: ***free as in free speech, not as in free beer*** («libre como en libertad de expresión, no como en cerveza gratis»). Un programa libre puede **venderse**, y un programa gratis puede ser **privativo** (eso es el *freeware*).

## 2. Las cuatro libertades

Un programa es software libre si da al usuario **las cuatro** a la vez. Basta con que falte una para que deje de serlo.

| Libertad | Qué te permite | ¿Hace falta el código fuente? |
|---|---|---|
| **0** | **Ejecutar** el programa como quieras y **para lo que quieras** (uso personal, comercial, en la Administración…), sin pedir permiso | No |
| **1** | **Estudiar** cómo funciona y **cambiarlo** para que haga lo que tú necesitas | **Sí** |
| **2** | **Redistribuir copias** tal cual las recibiste, para ayudar a otros | No |
| **3** | **Distribuir tus versiones modificadas**, para que toda la comunidad se beneficie de tus mejoras | **Sí** |

### Por qué la 1 y la 3 necesitan el código

Un programa compilado (un `.exe`, un binario) es lo que entiende la máquina, no una persona. Para **estudiar** cómo funciona o **cambiarlo** necesitas el **código fuente**, el texto que escribió el programador. La 0 y la 2 se pueden ejercer con el binario: para ejecutarlo o copiarlo no hace falta saber cómo está hecho. Por eso, en el test, las libertades que exigen el código son la **1 y la 3**.

> [!tip] Truco para recordar el orden: «U-E-C-M» (usar, estudiar, copiar, mejorar)
> **0 Usar** → **1 Estudiar** → **2 Copiar** → **3 Mejorar y compartir**. Las impares (**1 y 3**) son las que tocan el código: estudiarlo y repartir lo que has cambiado.

> [!note] ¿Por qué empiezan en 0?
> La libertad de **ejecutar** el programa se añadió a la definición **más tarde**, cuando las otras ya estaban numeradas. Como es la más básica de todas, se le dio el **0** para ponerla delante sin renumerar las demás. También es un guiño de programador: en informática los índices empiezan en cero.

## 3. De dónde viene: Stallman, GNU, FSF y Linux

| Año | Qué pasó | Quién |
|---|---|---|
| **1983** | Se anuncia el **proyecto GNU**: crear un sistema operativo completo de tipo UNIX y totalmente libre. GNU es un acrónimo recursivo: ***GNU's Not Unix*** («GNU no es Unix») | **Richard Stallman** |
| **1985** | Se funda la **FSF** (*Free Software Foundation*), la organización que defiende el software libre y financia GNU | Richard Stallman |
| **1989** | Primera versión de la **GPL**, la licencia que garantiza legalmente las cuatro libertades | FSF |
| **1991** | Aparece el **kernel Linux**. GNU ya tenía casi todo (compilador GCC, shell, utilidades…), pero le faltaba el núcleo, y Linux lo completó. Linux se publica con licencia **GPLv2** | **Linus Torvalds** |
| **1998** | Se funda la **OSI** (*Open Source Initiative*) y se acuña el término ***open source*** | Eric S. Raymond y Bruce Perens |

Por eso la FSF insiste en llamarlo **GNU/Linux**: Linux es solo el **kernel**, y el resto del sistema que usas (shell, comandos básicos, compilador) viene en gran parte de GNU.

> [!important] Lo que pregunta el test
> - Las cuatro libertades **proceden de la FSF y del proyecto GNU** (las dos respuestas son correctas). Ojo con el distractor «FSF = *Free Software **Firmware***»: es *Foundation*.
> - **Stallman** creó **GNU y la FSF**. **Torvalds** creó **Linux** (y también **Git**, como tienes en B3-T9).

## 4. Libre, open source, gratis y privativo: no son lo mismo

| Término | Qué significa | ¿Da el código? | ¿Es libre? |
|---|---|---|---|
| **Software libre** (FSF) | Da las **cuatro libertades**. Enfoque **ético**: es una cuestión de **derechos** del usuario | Sí | Sí |
| **Open source** / código abierto (OSI) | Cumple la ***Open Source Definition*** (10 criterios: libre redistribución, código disponible, se permiten obras derivadas, no discrimina personas ni usos…). Enfoque **práctico**: con el código a la vista el software sale **mejor** (más calidad, más seguridad, más colaboración) | Sí | En la práctica casi siempre |
| **Freeware** | **Gratis**, pero **sin código** ni permiso para modificarlo (p. ej., muchos lectores de PDF o reproductores) | No | **No** |
| **Shareware** | Lo pruebas gratis durante un tiempo o con funciones recortadas, y luego pagas | No | No |
| **Privativo / propietario** | El fabricante conserva el control y tú solo recibes una **licencia de uso** con restricciones (Windows, Office…) | No | No |

### Libre frente a open source, en detalle

Los dos movimientos aprueban **casi las mismas licencias**, así que en la práctica un programa libre suele ser también open source y al revés. La diferencia está en **el porqué**:

- **Software libre**: «el usuario **tiene derecho** a controlar el software que usa; el software privativo es injusto».
- **Open source**: «abrir el código es **la mejor forma de desarrollar**: más ojos encuentran más errores».

Por eso se usan siglas que juntan las dos cosas, **FOSS** (*Free and Open Source Software*) y **FLOSS** (*Free/Libre and Open Source Software*). FOSS sale en tu nota de B3-T9, al hablar de las forjas como GitHub o GitLab.

> [!warning] Cuidado con una frase del test
> Las explicaciones de las preguntas 2 a 5 del test dicen «acceso al código fuente = open source». Tener el código es **condición necesaria, pero no suficiente**: un programa puede enseñar su código y prohibir modificarlo o redistribuirlo (se llama *source available*), y entonces **no** es ni libre ni open source.

## 5. Las licencias: de la más protectora a la más permisiva

El software libre **no** es software sin dueño: tiene autor y tiene **licencia**. La licencia es la que te concede las libertades, y cada una fija **qué condiciones tienes que cumplir si lo redistribuyes**.

### El copyleft

El ***copyleft*** es un juego de palabras con *copyright*. Usa la propia ley de propiedad intelectual para **obligar a que el software siga siendo libre**: si distribuyes el programa, o una versión modificada, tienes que hacerlo **con la misma licencia y dando el código**. Nadie puede coger un programa copyleft, mejorarlo y **cerrarlo**.

| Tipo | Regla al redistribuir | Licencias | Para qué se usa |
|---|---|---|---|
| **Copyleft fuerte** | Todo el programa derivado sigue con la misma licencia y con el código | **GPL** (*GNU **General Public** License*; v2 1991, v3 2007) | Linux (GPLv2), Git, WordPress, MySQL Community |
| | Lo mismo, pero también si el programa se ofrece **por red** (aunque no «lo distribuyas», si la gente lo usa vía web) | **AGPL** (*Affero GPL*) | Servicios web (SaaS): evita que se cierren usándolo solo en el servidor |
| **Copyleft débil** | El copyleft afecta solo a la **librería** (o al **archivo**); el programa que la usa puede tener otra licencia, incluso privativa | **LGPL** (*GNU **Lesser** GPL*), **MPL** (Mozilla, por archivo) | Librerías que quieres que use todo el mundo (p. ej., la librería C de GNU, `glibc`) |
| **Permisiva** | Puedes hacer casi lo que quieras, **incluso cerrarlo y venderlo**, con tal de **mantener el aviso de autoría y de licencia** | **MIT**, **BSD**, **Apache 2.0** (que además concede las **patentes**) | React, Node.js (MIT); FreeBSD (BSD); Kubernetes, Android (Apache) |
| **Dominio público** | Sin condiciones | CC0, *Unlicense* | — |

> [!question] «¿Cuál es la licencia más libre?»: depende de para quién
> - Si piensas en **el usuario final**, la **GPL**: garantiza que el programa y todas sus versiones **seguirán siendo libres siempre**. Es la que responde el test, y la postura de la FSF.
> - Si piensas en **el desarrollador que lo reutiliza**, la **MIT**: le impone menos condiciones (incluso puede cerrarlo).
>
> En el test la respuesta es **GPL**. Ojo al distractor «**LPGL**»: la sigla real es **LGPL** (*Lesser GPL*).

### Qué te pide la GPL, resumido

Puedes **usar, estudiar, modificar y redistribuir**, también con **fines comerciales** (puedes cobrar). Pero si distribuyes el programa o una obra derivada:

1. tienes que **dar también el código fuente** (o una forma válida de obtenerlo);
2. tienes que **mantener los avisos** de copyright y de licencia;
3. tu versión tiene que ir **con la misma GPL**: no puedes cerrarla ni añadirle restricciones.

> [!important] El distractor de la pregunta 20
> La GPL **sí** permite el uso **comercial**. Lo que prohíbe es **quitar las libertades** a los demás. «Libre» nunca significa «no comercial».

## 6. La EULA y la cláusula «tal cual» (*as is*)

### EULA

**EULA** = ***End User License Agreement*** = «**Acuerdo de Licencia de Usuario Final**». Es el contrato que aceptas al instalar software privativo (el famoso «He leído y acepto»). La idea clave está en una frase que sale en la de Windows: ***THE SOFTWARE IS LICENSED, NOT SOLD*** («el software se licencia, no se vende»). **No compras el programa**: compras **permiso para usarlo** en unas condiciones (en cuántos equipos, sin desensamblarlo, sin revenderlo…).

### «Tal cual» (*as is*)

«*The software is provided **AS IS** and **WITH ALL FAULTS**, without warranty of any kind*» quiere decir: **te lo damos como está, con sus defectos y sin garantía**. El proveedor **no promete** que funcione, que sirva para un propósito concreto ni que no tenga errores, y **limita su responsabilidad** si te causa daños.

> [!warning] Matiz importante, que el propio test mezcla
> La respuesta del test dice «básicamente no puedes modificar nada». Eso **no** lo dice la cláusula *as is*: la cláusula va sobre **garantía y responsabilidad**, no sobre modificar. Que no puedas modificar Windows sale **de otras cláusulas de la EULA** y de que no tienes el código. Prueba de ello es que **la GPL y la MIT también llevan cláusula *as is*** («*WITHOUT WARRANTY OF ANY KIND*») y en cambio te dejan modificar todo. Además, en la UE la ley de consumidores limita lo que pueden excluir estas cláusulas frente a un consumidor.

## 7. ¿Se puede ganar dinero con software libre?

Sí. Software libre **no significa gratis**, aunque **normalmente** se pueda conseguir sin pagar. Lo que cambia es **por qué pagas**: no pagas por la licencia de uso, pagas por **servicio**.

| Modelo | Cómo funciona | Ejemplo |
|---|---|---|
| **Suscripción** | Pagas por **soporte técnico profesional, mantenimiento, actualizaciones certificadas, funciones empresariales y herramientas de gestión**. El software en sí es libre | Red Hat Enterprise Linux, SUSE |
| ***Open core*** | Una edición ***Community*** libre y **gratuita** más una edición ***Enterprise* / profesional de pago** con funciones avanzadas | GitLab CE/EE, MySQL Community/Enterprise |
| **Doble licencia** | El mismo programa con **GPL** (gratis, pero con copyleft) **o** con una licencia **propietaria** de pago (para quien no quiere publicar su código) | MySQL: **«GPL o propietaria»**, como tienes en B4-T2.1 |
| **Servicios** | Formación, consultoría, desarrollo a medida, alojamiento (SaaS) | Muchas consultoras y nubes |

> [!tip] Cómo no fallar las preguntas 7 y 9
> Se paga la versión **profesional** (con funciones avanzadas); la de la **comunidad** es la gratuita. Y las actualizaciones que se pagan son las **certificadas**: el distractor dice «no certificadas».

## 8. El software libre en la Administración española (lo que puede caer)

Esto **sí** es materia del examen: es Bloque I (ENI y Ley 40/2015) y lo tienes como complemento en **B1-T9.2**. Las citas son literales del BOE.

### Ley 40/2015, de Régimen Jurídico del Sector Público

| Artículo | Idea |
|---|---|
| **Art. 157**: Reutilización de sistemas y aplicaciones de propiedad de la Administración | Las AAPP ponen sus aplicaciones **a disposición de cualquier otra que lo solicite** (pueden acordar repercutir el coste). Las aplicaciones «podrán ser declaradas como de **fuentes abiertas**» cuando eso dé **más transparencia** o fomente la incorporación de los ciudadanos a la Sociedad de la información. **Antes** de adquirir, desarrollar o mantener una aplicación hay que **consultar el directorio general de aplicaciones** de la AGE. Si hay una solución reutilizable, es **obligatorio usarla**, salvo que no hacerlo se justifique en términos de **eficiencia** |
| **Art. 158**: Transferencia de tecnología entre Administraciones | Las AAPP mantienen **directorios actualizados de aplicaciones para su libre reutilización**, interoperables con el **directorio general de la AGE** |

### ENI (RD 4/2010), capítulo VIII «Reutilización y transferencia de tecnología»

**Art. 16.2 ENI**: para lo declarado **de fuentes abiertas**, las AAPP usarán licencias que aseguren que los programas:

- a) **pueden ejecutarse para cualquier propósito** → libertad **0**;
- b) **permiten conocer su código fuente** → requisito de la libertad **1**;
- c) **pueden modificarse o mejorarse** → libertad **1**;
- d) **pueden redistribuirse a otros usuarios con o sin cambios siempre que la obra derivada mantenga estas cuatro garantías** → libertades **2 y 3**, más el **copyleft**.

> [!important] Las «cuatro garantías» del ENI son las cuatro libertades
> El ENI no dice «libertades 0-3», sino «**cuatro garantías**», y el apartado d) incluye la idea de **copyleft** («que la obra derivada mantenga estas cuatro garantías»).

**Art. 16.3 ENI**: «se procurará la aplicación de la **Licencia Pública de la Unión Europea**» (**EUPL**, *European Union Public Licence*), sin perjuicio de otras licencias que garanticen los mismos derechos. La EUPL es una licencia **copyleft** creada por la Comisión Europea, con valor legal en todas las lenguas de la UE y compatible con la GPL y otras licencias (esto último es conocimiento general).

**Art. 16.1 ENI**: cualquier licencia de una aplicación pública tendrá en cuenta:

- que el fin es el **aprovechamiento y la reutilización** de recursos públicos;
- la **protección completa contra su apropiación exclusiva o parcial por terceros**;
- la **exención de responsabilidad del cedente** por el mal uso del cesionario y por errores o mal funcionamiento (es la cláusula «tal cual» del apartado 6, en versión administrativa);
- que **no hay obligación de asistencia técnica ni de mantenimiento**;
- que, **por defecto, se cede sin contraprestación y sin convenio**.

**Art. 16.4 ENI**: en los contratos de desarrollo, la Administración debe **adquirir los derechos completos de propiedad intelectual**.

**Art. 17 ENI**: la AGE mantiene el **Directorio general de aplicaciones** para su libre reutilización **a través del CTT** (Centro de Transferencia de Tecnología). Las aplicaciones se publican con su código fuente (si son de fuentes abiertas), su documentación, sus condiciones de licenciamiento y sus costes.

## 9. La otra mitad del test: endpoint, extremo a extremo y E2EE

Las preguntas 12 a 16 ya no son de software libre, sino de **redes y seguridad**.

| Concepto | Qué es |
|---|---|
| ***Endpoint*** (en redes) | Un **dispositivo final**, en el **extremo** de la red, que **origina o recibe** la comunicación: PC, portátil, móvil, impresora, servidor, sensor IoT. Equivale a **host** o **equipo terminal** |
| **Comunicación extremo a extremo** (*end-to-end*) | Los **dos endpoints** son los que de verdad conversan; switches, routers y NAT solo **transportan** los paquetes (son meros intermediarios). En TCP/IP es el papel de la **capa de transporte** (B4-T7.1: «transporte *host-to-host*, conexión de extremo a extremo») |
| **E2EE** (***End-to-End Encryption***, cifrado de extremo a extremo) | El mensaje se **cifra en tu dispositivo** y solo se **descifra en el del destinatario**. Los intermediarios (la app, la nube, el proveedor de Internet) pueden ver **metadatos** (quién habla con quién, cuándo, cuánto ocupa), pero **no el contenido**, porque **no tienen las claves** |
| **Cifrado en tránsito** (TLS) | Cifra **cada tramo** (tú ↔ servidor). El servidor **sí** ve el contenido en claro cuando le llega. **No** es lo mismo que E2EE |

> [!warning] Dos sentidos de «endpoint»
> En **redes**, un endpoint es un **equipo final**. En **servicios web y APIs** (tus notas de B3-T6 y B3-T5.1), un endpoint es la **URL** de un servicio (p. ej., `GET /api/usuarios`). Fíjate en el contexto de la pregunta.

### Diffie-Hellman frente a AES

Para cifrar de extremo a extremo, los dos endpoints necesitan **una clave compartida** sin haberse visto nunca y hablando por un canal que otros pueden escuchar.

- **Diffie-Hellman** (1976) es el **protocolo asimétrico** que lo resuelve: cada parte combina un valor secreto propio con uno público; se intercambian solo los valores públicos, y **los dos llegan a la misma clave sin que viaje nunca por la red**. **No cifra mensajes**: sirve para **acordar la clave**.
- **AES** es un algoritmo **simétrico**: **cifra los datos** con esa clave ya acordada. Por eso es el distractor de la pregunta 16.

Lo tienes en tus notas: la nota **Diffie-Hellman** (B1-T6.1, claves del DNIe), **B4-T8** (`ECDHE` en las *cipher suites* de TLS, PKCS#3) y **B4-T9** (IKE en IPSec).

## 🔑 Resumen para el examen

- **4 libertades** (FSF): **0** ejecutar con cualquier propósito · **1** estudiar y modificar (**necesita el código**) · **2** redistribuir copias · **3** distribuir versiones modificadas (**necesita el código**).
- **Stallman** → **GNU (1983)** y **FSF (1985)**. **Torvalds** → **Linux (1991, GPLv2)**. Sistema completo = **GNU/Linux**.
- **Libre ≠ gratis** (*free speech, not free beer*). **Freeware** = gratis pero **no libre**. **Open source** (OSI, 1998) = casi las mismas licencias, enfoque **práctico**; libre = enfoque **ético**.
- **Copyleft**: lo derivado sigue con la misma licencia. Fuerte: **GPL** (*General Public License*), **AGPL** (también por red). Débil: **LGPL** (*Lesser*), MPL. Permisivas: **MIT**, **BSD**, **Apache 2.0**. «La más libre» según el test: **GPL**.
- La GPL **permite el uso comercial**; lo que impide es cerrar el código.
- **EULA** = *End User License Agreement* = Acuerdo de Licencia de Usuario Final. «*Licensed, not sold*».
- ***As is*** = **sin garantía** y con responsabilidad limitada. La llevan también la GPL y la MIT.
- **Negocio**: **suscripción** (soporte, mantenimiento, actualizaciones **certificadas**), ***open core*** (Community gratis + Enterprise de pago), **doble licencia** (MySQL).
- **Ley 40/2015**: **art. 157** (consultar antes el directorio general; si hay una solución, **uso obligatorio** salvo por eficiencia; se puede declarar «de fuentes abiertas») y **art. 158** (directorios interoperables).
- **ENI art. 16.2**: **4 garantías** = ejecutar, conocer el código, modificar y redistribuir **manteniendo las garantías**. **Art. 16.3**: **EUPL**. **Art. 17**: Directorio general vía **CTT**.
- **Endpoint** = equipo final. **E2EE** = solo los extremos descifran (≠ TLS en tránsito). **Diffie-Hellman** = acordar la clave (asimétrico); **AES** = cifrar los datos (simétrico).

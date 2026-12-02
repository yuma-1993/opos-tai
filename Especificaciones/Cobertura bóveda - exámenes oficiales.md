---
tags:
  - auditoria
fecha: 2026-12-02
---

# Cobertura de la bóveda frente a los exámenes oficiales

> [!abstract] Qué es
> Se comprobó por código, en las 787 preguntas oficiales de 2018–2025 ya clasificadas por tema, si la respuesta correcta aparece en la nota del tema o en otra nota de la bóveda. El script está en el scratchpad de la sesión (`cobertura.py`). **Es una medida aproximada**: en una muestra de 20 «posibles huecos» revisada a mano, unos 9 eran huecos de verdad. El resto eran falsos avisos por redacción distinta, palabras partidas por el OCR o nombres inventados de los supuestos.

| Bloque | Preguntas | En la nota del tema | En otra nota | Concepto sí, dato dudoso | Posible hueco | Sin nota o no evaluable |
|---|---|---|---|---|---|---|
| I | 156 | 121 | 11 | 9 | 8 | 7 |
| II | 127 | 53 | 26 | 16 | 28 | 4 |
| III | 306 | 135 | 26 | 43 | 72 | 30 (17 de III.2, sin nota) |
| IV | 198 | 72 | 50 | 20 | 45 | 11 |

## Posibles huecos, por tema (por revisar)

Cada línea: examen y número · enunciado → respuesta correcta · términos que no aparecen en la bóveda.

### B1-T5 (2)
- 2019PI P1 9 · En relación a la Ley Orgánica 3/2007, para la igua ldad efectiva de mujeres y hombres. En el caso de l as empresas, ¿cuándo se debe elaborar y aplicar un plan de igualdad? → **En el caso de las empresas de cincuenta o más trabajado res o, adicionalmente, cuando así se establezca en el convenio colectivo que sea de aplicación en los té** · `igua, ldad, trabaja, adicionalmen`
- 2024PI P1 8 · Según el artículo 45 de la Ley 4/2023, de 28 de febrero, para la igualdad real y efectiva de las personas trans y para la garantía de los derechos de las personas LGTBI, la autoridad competente para la tramitación del pr → **La persona encargada de la Oficina del Registro Civil en la que se hubiera presentado la solicitud.** · `febre, tramitaci, menci, hubie`

### B1-T6.2 (2)
- 2025LI P1R 1 · En relación con la Agenda España Digital 2026, indique la respuesta correcta: → **Una de las prioridades de la Estrategia de Tecnologías Cuánticas de España es demostrar el impacto de la sensórica y metrología cuánticas.** · `prioridad, cuantic, demostr, sensori, metrolog`
- 2025PI P1R 1 · En relación con la Agenda España Digital 2026, indique la respuesta correcta: → **Una de las prioridades de la Estrategia de Tecnologías Cuánticas de España es demostrar el impacto de la sensórica y metrología cuánticas.** · `prioridad, cuantic, demostr, sensori, metrolog`

### B1-T1 (1)
- 2019LI P1 1 · En relación a los derechos y deberes de los ciudad anos, el artículo 30 de la Constitución Española indica que: → **Mediante ley podrán regularse los deberes de los ciudada nos en los casos de grave riesgo, catástrofe o calamidad pública.** · `ciuda, ciuda, calamid`

### B1-T6.1 (1)
- 2019LI P1 14 · En relación al DNIe v3.0, indique la respuesta cor recta: → **Actualmente, los certificados electrónicos de Autentic ación y de Firma Electrónica que contiene tienen un plazo de validez de 24 meses.** · `recta, autent, acion`

### B1-T9.2 (1)
- 2019LI P1 23 · Dentro de los servicios horizontales de Administra ción Electrónica, indique la afirmación correcta re specto a la funcionalidad principal del producto eVisor: → **Es una aplicación web de generación de copia auténtica en papel de documentos con firma electrónica y de justificantes de firma electrónica.** · `administ, cion, spect, justificant`

### B1-T9.1 (1)
- 2024LI P1 11 · Tal y como se recoge en la Resolución de 14 de diciembre de 2015, de la Dirección de Tecnologías de la Información y las Comunicaciones, por la que se establecen las prescripciones técnicas necesarias para el desarrollo  → **Permitirá también el acceso a servicios de firma electrónica, en particular, a servicios de firma de documentos electrónicos mediante certificados electrónicos ** · `prescripcion, centralizad`

### B2-T3 (9)
- 2018LI P1 22 · En cuanto a las características del formato de imagen JPEG original, señale la opción correcta: → **Ofrece flexibilidad para ajustar el grado de compresión de la imagen.** · `flexibilid`
- 2019LI S1 7 · En su Subdirección van a usar JSON para realizar i ntercambio de datos, y le preguntan, de entre los s iguientes, cuál sería un fichero JSON válido. → **{"nombre": "Juana", "apellido": "Ruiz"}** · `subdirecci, ntercamb, iguient, juana, apelli`
- 2022LI P1 30 · Con respecto a los estándares PDF, señale que afirmación NO es correcta: → **PDF/I proporciona especificaciones para crear, ver e imprimir páginas finales listas para imprimir o listas para la prensa.** · `imprim, conservarl, ingenier`
- 2022PI P1 14 · Cuál de las siguientes afirmaciones NO es correcta: → **En una lista simple enlazada el primer y el último nodo están unidos juntos.** · `doblemen`
- 2022PI P1 15 · OpenDocument V.1.0 (ODF) fue aprobado por las organizaciones ISO e IEC como estándar internacional: → **ISO/IEC 26300:2006** · `opendocume`
- 2022PI P1 16 · Con respecto a los estándares PDF, señale qué afirmación NO es correcta: → **PDF/I proporciona especificaciones para crear, ver e imprimir páginas finales listas para imprimir o listas para la prensa.** · `imprim, conservarl, ingenier`
- 2024LI P1 24 · Señale la respuesta correcta referente al tipo abstracto de datos (TAD) Cola: → **Se pude implementar usando una estructura dinámica.** · `pude`
- 2025LI P1 29 · En el formato de ficheros CSV, descrito en RFC 4180, ¿qué regla es correcta? → **Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos de línea deben ir con comillas dobles.** · `crlf, conteng, comill`
- 2025PI P1 13 · En el formato de ficheros CSV, descrito en RFC 4180, ¿qué regla es correcta? → **Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos de línea deben ir con comillas dobles.** · `crlf, conteng, comill`

### B2-T1 (5)
- 2019LI P1 25 · ¿Qué es la arquitectura ARM? → **Una arquitectura avanzada para microprocesadores RISC.** · `microprocesador`
- 2019PI P1 11 · ¿Cuál de los siguientes es un tipo de almacenamien to de datos volátil? → **Memoria de acceso aleatorio dinámico.** · `almacenami`
- 2024LI P1 19 · ¿Qué es la taxonomía de Flynn? → **Una clasificación para las computadoras con arquitectura paralela atendiendo al flujo de datos e instrucciones en un sistema.** · `flynn, atendien`
- 2024PI P1 11 · ¿Qué es la taxonomía de Flynn? → **Una clasificación para las computadoras con arquitectura paralela atendiendo al flujo de datos e instrucciones en un sistema.** · `flynn, atendien`
- 2024PI P1 38 · En sistemas operativos, cuando hablamos de Registro de Instrucción, ¿a qué nos estamos refiriendo? → **Al registro que contiene la última instrucción leída.** · `hablam, refirien, leida`

### B2-T4.2 (4)
- 2018LI P1 34 · Seleccione la respuesta adecuada respecto al uso de Bitlocker en Windows: → **Característica de protección de la información que ayuda a mitigar el acceso no autorizado a datos mejorando las protecciones de archivo y de sistema.** · `mitig, autoriza, mejoran, proteccion`
- 2022LI P1 32 · Cuál de las siguientes afirmaciones NO es correcta: → **En Windows de 64 bits se admiten llamadas a procedimientos remotos (RPC) entre procesos de 64 y 32 bits solo en el mismo equipo.** · `bibliote, vincul, procedi, entos`
- 2022LI P1R 2 · Dentro de los dispositivos Android, es posible encontrar un gran número de capas de personalización. Señale cuál NO es una de ellas: → **PenPoint OS** · `encontr, personalizaci, miui`
- 2025LI P1 32 · En el contexto de iOS, ¿cómo se denomina la técnica que garantiza que las aplicaciones solo accedan a sus propios recursos y datos, mejorando la seguridad del sistema? → **Sandboxing.** · `mejoran, sandboxi`

### B2-T2 (4)
- 2019LI P1 28 · En relación con el almacenamiento, ¿qué es un SSD? → **Solid State Drive. Es un dispositivo de almacenamien to de datos que utiliza memoria no volátil.** · `almacenami`
- 2022LI P1 21 · ¿Cuál de los siguientes es el nombre de un conector usado para carga y datos creado por el fabricante Apple? → **Lightning** · `lightni`
- 2024LI P1R 1 · Señale cuál es una resolución válida para una pantalla: → **WQHD - 2560 x 1440 píxeles.** · `wqhd`
- 2024LI P1R 2 · ¿Cuál es un tipo de panel de una pantalla LCD? → **IPS (In-Plane Switching).** · `plane, switchi`

### B2-T4.3 (3)
- 2019LI P1 32 · En los sistemas Linux, si se ejecuta el comando ch mod 640 para modificar los permisos de un archivo, ¿qué permisos estoy asignando? → **Acceso de lectura y escritura al propietario, acceso de le ctura al grupo, y ningún acceso al resto de usuarios.** · `estoy, asignan, ctura`
- 2019PI P1 15 · ¿En Linux, qué tipo de proceso se corresponde con la característica de que, habiendo concluido, aún está presente en la tabla de procesos? → **Proceso zombie.** · `habien, conclui, zombi`
- 2019PI P1 16 · En un entorno UNIX, tenemos los permisos "rwxr-x-r –" sobre un determinado fichero. ¿Qué acción o accion es puede hacer un usuario del grupo del propietario del fichero? → **Sólo leer y ejecutar.** · `rwxr`

### B2-T5 (3)
- 2019LI P1 34 · ¿Cuál de las siguientes opciones NO se corresponde con una de las 12 Reglas de Codd? → **Dependencia de la distribución. Que la base de datos se almacene o gestione de forma distribuida en varios servidores afecta al uso de la misma y a la programac** · `codd, subversi, nterf, subvert, sorte`
- 2022LI P1R 3 · Señale qué paquete R en SQL Server Machine Learning Services permite realizar transformaciones y manipulaciones de datos, resúmenes estadísticos, visualizaciones y muchas formas de modelado: → **Revoscaler** · `transformacion, manipulacion, resumen, visualizacion, modela`
- 2024LI P1 28 · ¿Cuál es la característica diferenciadora de las claves foráneas en una base de datos relacional? → **Un atributo que referencia la clave primaria de otra tabla.** · `diferenciado, forane`

### B3-T3 (12)
- 2018LI P1 49 · En relación a las sentencias utilizadas en SQL y su tipología, indique la afirmación INCORRECTA: → **Las sentencias de tipo DCL permiten la definición de estructuras de datos mediante CREATE TABLE o DROP TABLE.** · `tipolog`
- 2018LI P1 50 · Dado un procedimiento almacenado en SQL Server con la cabecera CREATE PROCEDURE getEmployees @LastName varchar(50), @FirstName nvarchar(50) ¿Cuál NO sería una instrucción válida para ejecutar dicho procedimiento? → **EXEC getEmployees @LastName = N'Rojas', N'Pilar';** · `getemploye, lastna, firstna, pilar, rojas`
- 2018PI P1 26 · En el estándar ANSI SQL, la cláusula HAVING: → **Permite incluir condiciones en las consultas a los grupos definidos.** · `clausu`
- 2019LI P1 42 · Teniendo una base de datos relacional, con una tab la "Empleados" con campos {Id, Nombre, Puesto, Salari o,....}, indique cuál sería una forma válida de comenzar la creación de un Trigger en ANSI SQL, si lo que se quiere → **CREATE TRIGGER Validar_salario BEFORE UPDATE OF Sal ario ON Empleados** · `salar, comenz, salar, ario`
- 2019PI P1 23 · En SQL, ¿cuál es la sentencia correcta para actual izar la columna 'City' de la tabla 'Customers' con el valor 'PARIS'? → **UPDATE Customers SET City='PARIS'** · `izar, city, custome, paris`
- 2022LI P1 42 · Señale la respuesta INCORRECTA. Los tipos más corrientes de anomalías de base de datos son: → **Lecturas hundidas.** · `corrient, anomali, hundid`
- 2022PI P1 21 · Señale la respuesta INCORRECTA. Los tipos más corrientes de anomalías de base de datos son: → **Lecturas hundidas.** · `corrient, anomali, hundid`
- 2024LI P1 39 · Señale la respuesta INCORRECTA referente a los disparadores o triggers de una base de datos: → **Un error durante la ejecución de cualquier trigger no cancela automáticamente la oper ación que lo disparó, la cancelación hay que programarla.** · `cance, oper, acion, cancelaci, programar`
- 2024LI S1 3 · ¿Qué sentencia habría que ejecutar si se quiere añadir un nuevo registro a la tabla “CuerpoBecado”? → **INSERT INTO CuerpoBecado (Codigo, Denominacion) VALUES ('TAI', 'Técnico Auxiliar de Informática');** · `habri, cuerpobeca, auxili`
- 2024LI S1 13 · Se desea añadir una tabla “Subsanacion” con las columnas numéricas IdSubsanacion e IdSolicitudBeca y la columna alfanumérica de 2000 caracteres TextoFundamento. ¿Cuál de las siguientes sentencias sería la correcta? → **CREATE TABLE Subsanacion (IdSubsanacion bigint, IdSolicitudBeca bigint, TextoFundamento varchar(2000));** · `subsanaci, numeric, idsubsanaci, idsolicitudbe, alfanumeri`
- 2024LI S1R 3 · Para resolver una incidencia, necesita saber qué ficheros adjuntos de la solicitud del interesado con DNI 00000000T para el año 2024 no son PDF. ¿Cómo los obtendría? → **SELECT * FROM FicheroAdjunto WHERE Denominacion NOT LIKE '%.pdf' AND IdSolicitudBeca = (SELECT IdSolicitudBeca FROM SolicitudBeca WHERE AñoConvocatoria = 2024 A** · `incidenc, adjunt, 0000000, obtendr, ficheroadjun`
- 2024PI P1 28 · Señale la respuesta INCORRECTA referente a los eventos en SQL: → **Una vez que el evento se ha ejecutado hay que eliminarlo manualmente.** · `eliminar, manualmen`

### B3-T9 (9)
- 2018LI P1 42 · Señale la INCORRECTA con respecto a la comprobación de la consistencia de un DFD resultado de una explosión: → **Las entidades externas deben descomponerse en cada explosión del DFD al igual que el resto de los elementos.** · `comprobaci, consistenc, explosi, descomponer`
- 2018PI P1 19 · Respecto a la descomposición en niveles de un DFD podemos decir que: → **El diagrama de contexto es el nivel más alto y delimita la frontera entre el sistema y el mundo exterior.** · `descomposici, delimi`
- 2019LI P1 56 · En el software para control de versiones GIT, hace r un 'commit' es: → **La acción de almacenar una nueva instantánea (snapshot ) del estado del proyecto en el historial de GIT.** · `instantan, snapsh`
- 2022LI S1 13 · En el equipo de desarrollo se ha decidido usar Selenium WebDriver para: → **Automatizar la ejecución de pruebas en el navegador.** · `webdriv, automatiz`
- 2025LI P1 56 · ¿Cuál de los siguientes NO es un producto orientado a las pruebas de software? → **OneTrust.** · `avoca, cucumb, testli`
- 2025LI P1 57 · En el contexto de una plataforma de desarrollo colaborativo, ¿qué describe mejor una “pull request”? → **Una propuesta para fusionar un conjunto de cambios de una rama en otra.** · `colaborati, fusion`
- 2025LI P1 58 · Señala la respuesta correcta acerca de las pruebas de software: → **Las pruebas de regresión comprueban que los cambios sobre un componente de un sistema de información no introducen un comportamiento no deseado o errores adicio** · `comprueb, introduc`
- 2025LI S1 19 · Se ha incorporado un nuevo miembro al equipo y en la preparación de su entorno de desarrollo local, después de clonar el repositorio, ha ejecutado el comando git fetch. ¿Qué hace este comando? → **Descarga objetos y referencias del remoto y actualiza las ramas de seguimiento remoto, registrando lo obtenido en.git/FETCH_HEAD, sin integrar cambios en la ram** · `incorpora, clona, registran`
- 2025PI P1 28 · ¿Cuál de los siguientes NO es un producto orientado a las pruebas de software? → **OneTrust.** · `avoca, cucumb, testli`

### B3-T6 (7)
- 2018LI P1 60 · En cuanto a la tecnología REST utilizada para la construcción de sistemas con arquitectura orientada a servicios, indique la opción INCORRECTA: → **A pesar de la gran variedad de tipos de datos que podemos mandar con REST, no es posible utilizar el formato XML.** · `pesar, varied`
- 2019LI P1 49 · ¿Cuál NO es una característica de los servicios RE ST? → **Usa la especificación UDDI para publicar y encontrar in formación sobre los servicios web expuestos.** · `explici, rmaci, trans, misio`
- 2019PI P1 30 · ¿Cuál de los siguientes protocolos está asociado a l descubrimiento de servicios web? → **UDDI (Universal Description Discovery and Integration).** · `descubrimien, discove, integrati`
- 2022LI P1 51 · Señale cuál es un estándar OASIS que define los mecanismos para establecer y compartir contextos de seguridad, y para obtener claves de contextos de seguridad: → **WS-SecureConversation** · `context, secureconversati`
- 2022LI P1 52 · Señale la afirmación correcta con respecto a WSIL: → **Es un método alternativo al descubrimiento de servicios Web.** · `wsil, descubrimien`
- 2022PI P1 27 · En una arquitectura cliente/servidor, cuál de las siguientes afirmaciones es INCORRECTA en el ámbito de las arquitecturas multinivel: → **Menor coste de comunicaciones ya que consumen menos ancho de banda.** · `multiniv`
- 2022PI P1 28 · Señale la afirmación correcta con respecto a WSIL: → **Es un método alternativo al descubrimiento de servicios Web.** · `wsil, descubrimien`

### B3-T7.1 (7)
- 2018LI P1 64 · Considerando como premisa la existencia del archivo foto.jpg en la misma ubicación que el archivo que contiene el código HTML indicado a continuación, ¿qué mostraría en pantalla el siguiente código? <a href="https://www. → **Mostraría la imagen foto.jpg siendo esta un hipervínculo a la página https://www.boe.es** · `consideran, premi, indica, mostrar, hipervincu`
- 2019LI S1 2 · Le indican que debe presentar también una lista de opositores con las notas correspondientes a los do s primeros ejercicios. Las notas se representarán como una lista anidada para cada opositor, debiendo ser el resultado → **<ul><li>Opositor<ul><li>Nota 1</li><li>Nota 2</li> </ul></li></ul>** · `opositor, ejercici, representar, anida, debien`
- 2019LI S1R 4 · Se ha realizado un vídeo explicativo para los opos itores y se ha publicado en una página web. ¿Qué mo strará el siguiente fragmento de código en un navegador que soporte HTML5?: <video width="320" height="240" controls> → **Se mostrará el vídeo "movie.mp4" si el navegador sop orta el formato mp4.** · `explicati, opos, itore, publica, strar`
- 2022PI P1 30 · Cuál es una de las restricciones básicas que introduce XHTML referente a la sintaxis de sus etiquetas: → **Para elementos vacíos, se requieren etiquetas finales.** · `introdu, xhtml`
- 2024LI P1 48 · ¿Cuál de las siguientes es una diferencia entre HTML y XHTML? → **En XHTML es obligatoria la presencia del elemento <head>.** · `xhtml, presenc`
- 2024LI S1 1 · ¿Qué elemento HTML utilizaría para impedir que el e-mail exceda los 100 caracteres cuando el interesado lo cumplimente? → **<input type=''email'' id=''email'' name=''email'' maxlength=''100''>** · `imped, mail, exced, cumplimen`
- 2025LI S1 10 · El equipo técnico necesita definir una estructura HTML5 válida que incluya un contenedor para mostrar el listado de alumnos, cumpliendo el estándar HTML5 W3C y asegurando compatibilidad con navegadores modernos utilizado → **<!DOCTYPE html><html><head><title>EducaData</title></head><body><div id="alumnos"></div></body></html>** · `cumplien, aseguran, educada`

### B3-T8 (7)
- 2019LI P1 54 · Según las Pautas de Accesibilidad para el Contenid o Web (WCAG) 2.1, ¿cuál es el objetivo de que un co ntenido sea Distinguible? → **Facilitar a los usuarios ver y oír el contenido, inclu yendo la separación entre el primer plano y el fondo.** · `nteni, yendo`
- 2019PI P1 33 · Las siglas UI y UX hacen referencia a: → **Interfaz de usuario (User Interface) y experiencia de usuario (User eXperience).** · `experienc`
- 2022LI P1 56 · Para detectar, eliminar y/o mitigar las debilidades de una aplicación se pueden realizar diferentes análisis de seguridad durante el ciclo de vida del desarrollo de software, entre los que NO se encuentra: → **S-SDLC (Secure Software Development Liability Control).** · `debilidad, dynam, compositi, analys`
- 2022LI P1 57 · El principio de la accesibilidad web que exige que los componentes y la navegación de la interfaz de usuario se puedan utilizar por cualquier persona usuaria es: → **La operabilidad.** · `operabilid`
- 2024LI P1 50 · Con respecto a las solicitudes de información accesible y quejas, el Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público establece → **Recibidas las solicitudes de información accesible y quejas, la entidad obligada deberá responder a la persona interesada en el plazo de veinte días hábiles.** · `recibid, veint, habil`
- 2025LI S1 17 · Se debe implementar correctamente la estructura del contenido principal del aplicativo, garantizando accesibilidad a usuarios que utilizan tecnologías de asistencia como lectores de pantalla. ¿Qué actuación se recomienda → **Utilizar etiquetas semánticas HTML5 como <main>, <section> y <header> para estructurar el contenido.** · `aplicati, garantizan, secti`
- 2025LI S1 20 · ¿Cuál de estas opciones recomienda OWASP para prevenir ataques XSS en la aplicación? → **Validar y escapar correctamente los datos antes de mostrarlos en el navegador.** · `preven, mostrarl`

### B3-T7.4 (5)
- 2018LI P1 45 · Señale cuál NO es una opción a la hora de desarrollar una aplicación móvil: → **Desarrollo de aplicaciones web graduales.** · `progresiv, hibrid`
- 2019LI P1R 5 · Indique cuál de las siguientes característica de J avaScript es INCORRECTA: → **Proporciona funciones de segunda clase.** · `avascri`
- 2019LI S1R 1 · Dentro del código de la página web a la que accede n los opositores, se encuentra el siguiente código HTML: <html><body><h1 id="titulo">Primer ejercicio TAI</h1 ></body></html> ¿Cuál es el código javascript para obtener  → **var titulo = document.getElementById("titulo").firstC hild.nodeValue;** · `opositor, cade, hild`
- 2019LI S1R 2 · El equipo de proyecto está estudiando varios frame work para valorar su utilización. ¿Cuál es el propósito principal del framework de javascript Jest? → **Testeado de código.** · `work, testea`
- 2025LI S1 15 · Se requiere mejorar la experiencia del usuario permitiendo interacción dinámica en EDUCA -DATA 2030. ¿Qué lenguaje permite implementar esta funcionalidad, de forma que los navegadores Google Chrome, Microsoft Edge y Mozi → **JavaScript ECMAScript 2022** · `experienc, educa, mozil`

### B3-T7.3 (5)
- 2019LI P1 52 · En el lenguaje XML, ¿cuál de las siguientes senten cias sería correcta para añadir comentarios? → **<!-- Aquí va el comentario -->** · `sente, cias`
- 2019LI S1 6 · Se han detectado varios errores en la exportación a XML de los diferentes listados de notas y le solicitan su ayuda. Sin tener en cuenta si la información está bien representada, ¿cuál de los siguientes XML está bien for → **<Opositor>Winston Churchill<Nota1/>95<Nota2/>65</O positor>** · `detecta, listad, representa, winst, churchi`
- 2022LI P1 54 · ¿Qué término está relacionado con XML-binary Optimized Packaging (XOP)? → **XOP Package** · `packagi, reconstitut, infos`
- 2025LI S1 11 · Se debe garantizar que los documentos XML generados estén bien formados conforme a la especificación XML 1.0 para permitir su procesamiento correcto por sistemas externos. ¿Cuál de los siguientes fragmentos XML está bien → **<?xml version="1.0" encoding="UTF-8"?><alumno><id_alumno>10</id_alumno><nombre>Juan Pérez</nombre></alumno>** · `formad, fragment, juan, perez`
- 2025LI S1 12 · También se le pide incluir un atributo id_alumno en el elemento <alumno>, garantizando que el documento XML sea válido. ¿Cuál de los siguientes fragmentos XML lo implementaría correctamente? → **<?xml version="1.0" encoding="UTF-8"?><alumno id_alumno="10"><nombre>Juan Pérez</nombre></alumno>** · `garantizan, fragment, implementar, juan, perez`

### B3-T1.2 (4)
- 2018LI P1 43 · En la teoría de normalización cuando una relación puede ser reconstruida sin pérdida de información a partir de una combinación de algunas de sus proyecciones se dice que tiene una: → **Dependencia de reunión.** · `reconstrui, proyeccion`
- 2019PI P1 17 · Entre las restricciones aplicables al modelo relac ional de datos, "la integridad de la entidad" hace referencia a que: → **Una clave primaria no puede ser nula, ni ninguno de los atributos que la componen.** · `aplicabl, relac, ional, compon`
- 2024LI S1 17 · Según “Técnicas y Practicas” de Métrica v3, si se quisiera optimizar el modelo físico de datos para reducir o simplificar el número de accesos a la base de datos, ¿cuál de las siguientes acciones se aplicaría? → **Introducir elementos redundantes.** · `quisie, simplific, aplicar, introduc, redundant`
- 2025LI P1 37 · En el modelo de datos dimensional de Kimball, una dimensión outrigger es: → **Una tabla de dimensión enlazada en otra tabla de dimensión.** · `kimba, outrigg`

### B3-T4.1 (3)
- 2018LI P1 53 · ¿Cuál de los siguientes NO es una de las características del modelo orientado a objetos? → **Durabilidad** · `modularid, reusabilid`
- 2022PI P1 23 · ¿Cuál de las siguientes características NO se corresponde con el modelo orientado a objetos? → **Durabilidad.** · `modularid, encapsulamien`
- 2025PI P1 25 · En el contexto de la relación entre clases y objetos, ¿cuál es la definición técnica más precisa de una instancia? → **Es un ejemplar concreto e individualizado de una clase que posee su propio estado.** · `individualiza, posee`

### B3-T5.1 (3)
- 2019LI P1 40 · En Java, una clase declarada como 'abstract ': → **Puede no estar implementada o estarlo de manera incom pleta.** · `declara, implementa, incom, pleta`
- 2019LI S1 14 · Para cumplir el cometido que le ha sido asignado v a a tener que definir arrays. ¿Cuál es la forma correcta de definir un array de enteros en C#? → **int[] arrayEnteros = new[] {1, 2, 3};** · `cometi, arrayenter`
- 2025LI S1 6 · El equipo técnico implementa la siguiente clase Java para comparar el identificador de un alumno con un valor específico recibido desde un servicio REST: public class Alumno { private int idAlumno; public boolean esAlumn → **Se producirá error de compilación porque el tipo int no tiene método equals().** · `recibi, esalum, ocurri, produci`

### B3-T4.2 (3)
- 2022LI S1 1 · En el diagrama de clases la relación existente entre “Solicitud Representación” y “Trámite”, ¿qué multiplicidades serían compatibles con los requisitos planteados en el enunciado? → **‘0..N’ en el recuadro “SR>T” y ‘1’ en el recuadro “T>SR”.** · `trami, multiplicidad, plantead, enuncia, recuad`
- 2024LI P1 41 · Señale la respuesta INCORRECTA respecto al Lenguaje de Modelado Unificado (UML): → **Muestra únicamente el modelado estático de un sistema software, que puede utilizarse en las diferentes fases de su ciclo de desarrollo.** · `modela, unifica`
- 2024PI P1 29 · Señale la respuesta INCORRECTA respecto al Lenguaje de Modelado Unificado (UML): → **Muestra únicamente el modelado estático de un sistema software, que puede utilizarse en las diferentes fases de su ciclo de desarrollo.** · `modela, unifica`

### B3-T7.5 (2)
- 2018LI P1 62 · En Python 3.7, indique qué resultado se obtiene al ejecutar print("Java"*4+"Linux") → **JavaJavaJavaJavaLinux** · `javajavajavajavalin`
- 2019LI P1 51 · En una sentencia "if" en el lenguaje de programaci ón Python, ¿cómo se identifica el bloque de código a ejecutar si la condición se cumple? → **Cada línea del bloque debe estar precedida por el mi smo número de espacios en blanco, con la misma sangría.** · `programa, precedi, sangr`

### B3-T5.3 (2)
- 2019LI S1 13 · En C# debe crear un objeto de tipo SqlConnection y que se llame al método Dispose, para así liberar recursos al final del bloque de código que aparece entre llaves. ¿Qué instrucción debemos utilizar? → **using (SqlConnection conn = new SqlConnection(connStri ng)) {conn.Open();}** · `llame, llave, debem, connst`
- 2025LI S1 8 · En una primera fase de pruebas se detecta un comportamiento erróneo en la aplicación de.NET y se toma la decisión de incluir trazas en ella. ¿Cuál de las siguientes opciones sería la forma correcta de hacerlo? → **logger.LogInformation(“Ejecución del método finalizada correctamente.”);** · `erron, traza, finaliza`

### B3-T5.2 (1)
- 2019LI P1R 3 · En JAVA podemos utilizar el interface PreparedStat ement para: → **Permitir ejecutar muchas veces una sentencia SQL.** · `preparedst, ement`

### B3-T7.2 (1)
- 2019LI S1 5 · Un compañero le consulta la forma de aplicar el mo delo de Diseño de Caja Flexible (o Flexbox) a un elemento div con id="principal". De entre los siguientes, ¿cuál es el código CSS correcto que debería proponer? → **div#principal {display: flex;}** · `compane, delo, propon`

### B3-T1.1 (1)
- 2024LI S1 4 · ¿Qué tipo de correspondencia hay entre las tablas “SolicitudBeca” y “FicheroAdjunto”? → **Un registro de SolicitudBeca puede tener N registros de FicheroAdjunto.** · `solicitudbe, ficheroadjun`

### B4-T10 (9)
- 2019LI P1 70 · Sobre redes inalámbricas, indique cuál de las sigu ientes afirmaciones es INCORRECTA: → **La seguridad del protocolo WEP es superior a la del pr otocolo WPA2.** · `inalambric, sigu, iente, otoco, wpa2`
- 2019LI P1 79 · ¿Qué es una red Scatternet? → **Es un grupo de Piconets.** · `scattern, picone`
- 2019PI P1 44 · Sobre redes inalámbricas, indique cuál de las sigu ientes afirmaciones es INCORRECTA: → **La seguridad del protocolo WEP es superior a la del pr otocolo WPA2.** · `inalambric, sigu, iente, otoco, wpa2`
- 2022LI P1 71 · ¿Cuál de estos equipos de interconexión trabaja a nivel de red (nivel 3 del modelo OSI)? → **Enrutadores (Routers).** · `enrutador`
- 2022LI P1 77 · ¿Qué es un portal cautivo? → **Una página web que gestiona el acceso de los usuarios a una red, generalmente inalámbrica.** · `cauti, generalmen`
- 2022PI P1 43 · ¿Qué es una red POLAN? → **Es un tipo de red que utiliza fibra óptica pasiva para transportar señales de datos entre el equipamiento central y los dispositivos de usuario, eliminando la n** · `polan, transport, equipamien, eliminan`
- 2022PI P1R 1 · Señale la respuesta INCORRECTA con respecto al ataque KRACK: → **Distinta clave de cifrado es utilizada con valores NONCE que ya han sido utilizados en pasado.** · `krack, nonce`
- 2025LI P1 79 · ¿Cuál es una función de los terminadores en una topología física de bus? → **Absorber la energía de la señal al final de la transmisión y evitar interferencias causadas por la reflexión de la señal.** · `terminador, absorb, interferenci, causad, reflexi`
- 2025LI P1 80 · El estándar IEEE 802.1Q es un estándar internacional para el etiquetado de VLANs (Virtual LANs) en redes Ethernet. ¿Qué campo de la cabecera 802.1Q (VLAN) permite definir 8 niveles de prioridad de tráfico (Class of Servi → **PCP (Priority Code Point).** · `vlans, lans, priori`

### B4-T7.1 (7)
- 2018LI P1 92 · De entre las siguientes opciones de direcciones IPv4, ¿cuáles son dos direcciones asignables a dos host en distintas redes? → **213.45.128.8 y 213.45.126.74** · `asignabl`
- 2018PI P1 47 · Indique cuál de las siguientes direcciones IPv4 es una dirección IP clase B asignable: → **183.45.33.12** · `asignab`
- 2019LI P1 80 · En relación a TCP y UDP indique cuál de las siguie ntes características NO es correcta: → **UDP obliga al nivel de red a verificar que el envío es correcto.** · `sigui, ntes`
- 2022LI P1 74 · Seleccione la respuesta correcta sobre los niveles y servicios del modelo OSI: → **Un servicio confirmado utiliza las 4 primitivas de comunicación entre capas: Request, Indication, Response, Confirm.** · `confirma, primitiv, indicati`
- 2024LI P1 76 · Indique la respuesta correcta sobre el IETF (Internet Engineering Task Force): → **Es un organismo creador de estándares en Internet.** · `engineeri, task, force`
- 2025LI P1 74 · Según establece la RFC 8200, ¿cuál es el propósito del campo "Hop Limit" en la cabecera fija de IPv6? → **Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.** · `descarta`
- 2025PI P1 46 · Según establece la RFC 8200, ¿cuál es el propósito del campo "Hop Limit" en la cabecera fija de IPv6? → **Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.** · `descarta`

### B4-T5 (7)
- 2019LI P1 67 · Indique cuál de las siguientes opciones se corresp onde con el concepto de ITIL: → **Es una colección de mejores prácticas de gestión de servi cios de tecnologías de la información.** · `onde, cios`
- 2019LI P1 76 · ¿Qué modalidad de gestión de dispositivos móviles se basa en permitir al usuario usar su propio dispositivo personal para tareas profesionales o educativas? → **BYOD** · `modalid, educativ, byod`
- 2019LI P1R 4 · Para valorar el nivel de disponibilidad y segurida d de un CPD, el estándar ANSI EIA/TIA 942 estableció: → **Cuatro niveles, siendo TIER I el de menor disponibilid ad y TIER IV el de mayor.** · `seguri, disponibil`
- 2024PI P1 42 · Indique la respuesta correcta sobre el instrumento para medir la eficiencia de los CPD, conocido como variable PUE (Power Usage Effectiveness): → **Sirve para comparar el total de energía consumida por el CPD con la cantidad de energía que realmente consume el equipamiento de TI (tecnologías de la informaci** · `instrumen, medir, conoci, cantid, equipamien`
- 2025LI P1 70 · Según el estándar ANSI/TIA 942-B, la zona de un Centro de Procesamiento de Datos donde se ubican elementos finales, como un servidor o un mainframe, se denomina: → **EDA (Equipment Distribution Area).** · `ubica, mainfra, equipme, distributi`
- 2025PI P1 41 · Según el estándar ANSI/TIA 942-B, la zona de un Centro de Procesamiento de Datos donde se ubican elementos finales, como un servidor o un mainframe, se denomina: → **EDA (Equipment Distribution Area).** · `ubica, mainfra, equipme, distributi`
- 2025PI P1 49 · En el contexto de la seguridad del puesto de trabajo, ¿en qué consiste el principio de mínimo privilegio que debe aplicarse a los usuarios de un sistema informático según el Esquema Nacional de Seguridad (ENS) regulado e → **En conceder a cada usuario únicamente los permisos estrictamente necesarios para el desempeño de sus funciones.** · `privileg, aplicar, mayo, conced, estrictamen`

### B4-T9 (4)
- 2018LI P1 96 · Señale cuál de las siguientes descripciones se corresponde con la amenaza denominada "Clickjacking": → **Un usuario malicioso secuestra las pulsaciones de ratón dirigidas a un sitio aparentemente inocente y las redirige a otro sitio, engañando a usuarios de Interne** · `descripcion, amena, denomina, clickjacki, malicio`
- 2022PI P1 41 · Los protocolos AAA se descomponen en tres procesos entrelazados. Señale la respuesta correcta: → **Autenticación, Autorización, Contabilización.** · `descompon, entrelazad`
- 2024LI P1 78 · ¿Cuál de los siguientes ataques consiste en suplantar a una entidad legítima por medio de llamadas telefónicas? → **Vishing.** · `suplant, telefonic, vishi`
- 2024PI P1 33 · ¿Cuál de los siguientes ataques consiste en suplantar a una entidad legítima por medio de llamadas telefónicas? → **Vishing.** · `suplant, telefonic, vishi`

### B4-T4 (3)
- 2018LI P1 73 · Señale la respuesta que refleja, de forma ordenada, la estructura jerárquica del Directorio Activo de Microsoft. → **Bosque, árbol, dominio, unidad organizativa.** · `refle, bosqu`
- 2022LI P1 68 · ¿Cuál es el comando usado por el administrador SNMP que se utiliza para recuperar datos voluminosos de una tabla MIB grande? → **GET BULK** · `voluminos, bulk`
- 2025LI P1 67 · Dentro de la administración de seguridad en switches, ¿en qué consiste una dirección MAC de tipo "sticky"? → **Es una dirección aprendida dinámicamente que se convierte en parte de la configuración en ejecución y puede guardarse de forma permanente.** · `switch, stick, aprendi, dinamicamen`

### B4-T8 (3)
- 2018LI P1 94 · De acuerdo al RFC 8446, ¿cuál de las siguientes opciones NO representa uno de los tipos de mensajes mediante los que TLS v 1.3 negocia los parámetros de seguridad de la conexión? → **HelloRequest** · `serverhel, helloretryreque, clienthel`
- 2022PI P1 47 · ¿Qué información NO contiene un certificado SSL/TLS? → **La clave privada.** · `certificado`
- 2025LI P1 75 · ¿Cuál es una de las principales ventajas técnicas de TLS 1.3 respecto a TLS 1.2? → **Permite completar el handshake en un solo viaje de ida y vuelta (1-RTT), reduciendo la latencia.** · `viaje, reducien`

### B4-T7.2 (3)
- 2024PI P1 34 · ¿Qué mecanismo de solución a bucles de enrutamiento consiste en implementar un temporizador para que la distancia al destino deje de ser infinita y, en caso de que expirado el temporizador la distancia siga siendo infini → **Hold down.** · `temporizad, deje, infini, expira, siga`
- 2024PI P1 50 · Sobre el protocolo RSVP, es correcto decir: → **Desarrollado en la RFC 2205, es un protocolo de configuración de reserva de recursos diseñado para servicios integrados de Internet.** · `rsvp, integrad`
- 2025PI P1 47 · Dentro de la arquitectura de servicios de Internet, ¿cuál es la función técnica destacada del servicio DNS? → **Traducir nombres de dominio legibles para humanos en direcciones IP numéricas que las máquinas pueden procesar.** · `destaca, legibl`

### B4-T3.1 (2)
- 2019LI P1 62 · Considerando que tanto en el punto de origen como en el punto de destino disponemos de un ordenador de usuario con un cliente de correo electrónico instalado y un servidor de correo electrónico, ¿qué papel juegan los pro → **SMTP se usa desde el ordenador del usuario de origen al servidor de correo electrónico en el origen, así como desde el servidor de origen al servidor de destino** · `consideran, disponem, juega, enviar`
- 2024LI P1 63 · ¿Cuál es una ventaja del uso del protocolo IMAP en lugar de POP3? → **Permite visualizar los correos directamente en el servidor sin descargarlos.** · `visualiz, descargarl`

### B4-T3.3 (2)
- 2024PI P1 40 · Indique cuál NO es uno de los beneficios de la arquitectura de microservicios: → **El enfoque de diseño único, sin posibilidad de elegir la tecnología.** · `benefici, continu, resistenc, degrad`
- 2025LI P1 65 · De los componentes de Kubernetes que forman el plano de control y que toman decisiones globales sobre el clúster, ¿cuál es responsable de decidir en qué nodo debe ejecutarse un Pod basándose en los recursos disponibles? → **kube-scheduler** · `toman, basando, kube, schedul`

### B4-T2.2 (1)
- 2018LI P1 51 · De entre las siguientes, señale cuál es una ventaja de las instantáneas de Base de Datos (snapshot) en SQLSERVER: → **Permiten crear instantáneas de un momento temporal determinado permitiendo, entre otros, la generación de informes a partir de los datos contenidos en las misma** · `instantane, snapsh, sqlserv`

### B4-T6.1 (1)
- 2018LI P1 82 · Señale la correcta en cuanto a los medios de transmisión: → **En los medios de transmisión no guiados es necesario el uso de dispositivos que emitan o capten la señal.** · `emita, capte`

### B4-T1.1 (1)
- 2024LI P1 56 · El comando sfc /scannow: → **Examina todos los archivos de sistema protegidos y reemplaza los archivos dañados con una copia en caché.** · `scann, exami, reempla, danad`

### B4-T6.2 (1)
- 2024LI P1 71 · Señale cuál de las siguientes tecnologías NO es una tecnología LPWAN: → **Bluetooth LE.** · `lpwan, loraw, sigfo`

### B4-T3.2.1 (1)
- 2025LI P1 63 · En sistemas de almacenamiento virtualizado, ¿cuál de las siguientes es una diferencia entre un snapshot y una copia de seguridad? → **Un snapshot es una captura del estado completo de un sistema o conjunto de datos en un momento específico, mientras que un backup consiste en crear una réplica ** · `virtualiza, snapsh, original, restaurarl, dano`

## Relleno de huecos (02-12-2026)

Se revisó a mano cada candidato con grep. Los huecos reales se escribieron en la nota de su tema, en un callout `[!complemento]` que indica la fuente (conocimiento general de Claude, o la letra del BOE en el caso del RD 1112/2018), con una línea 🧩 en el «🔑 Resumen ultra-rápido».

- **Nota nueva `B3 - T2 LENGUAJES DE PROGRAMACION`** (III.2): estaba sin nota y tiene 17 preguntas reales.
- **Complementos añadidos:**
  - B2: T1, T2, T3, T4.1, T4.2 y T6;
  - B3: T1.2, T3, T6, T7.1, T7.3, T7.4, T7.5, T8, T9 y la nota DFD;
  - B4: T1.1, T3.2.1, T3.3, T4, T5, T6.1, T6.2, T7.1, T7.2, T8 y T10.
- **Al repetir `cobertura.py`:** la «falta real» baja de **153 a 87** (se resuelven 72: 15 en B2, 30 en B3 y 27 en B4). Las 87 que quedan son sobre todo falsos positivos del script (la precisión medida era ~45 %) y preguntas de detalle muy suelto.
- **Notas resincronizadas** en la colección `notas` de la web: 36 documentos, más `opos_meta/notas` con B3-T2.

## Segunda pasada (02-12-2026, tarde)

- **Las 87 que quedaban:** revisadas a mano. Solo 4 eran huecos reales (B3-T4.2 y el art. 30.4 CE en B1-T1); el resto ya estaba en las notas.
- **Supuestos (316 preguntas sin tema):** se miden con `cob_sup.py` (copiado en `examenes/_banco/cobertura/`). El supuesto I se compara con todo B2+B3 y el supuesto II con todo B2+B4.
  - Supuesto I: 23 candidatos y 5 huecos reales (PHP, POA, tailgating, MDM, SFTP/FTPS).
  - Supuesto II: 34 candidatos y 10 huecos reales (comandos de Linux y Windows, AD DS, defacement, APT, deduplicación, SIP con NAT).
- **«Concepto sí» (174):** 7 huecos reales (Copy-Item, SSLSessionCacheTimeout, Fraggle, huella de AutoFirma, SCTP, `ip helper-address`, `repadmin`).
- **Lo que queda sin medir:** 14 preguntas de la primera parte sin tema y lo nuevo del programa de 2026, que no tiene exámenes anteriores con los que compararse.

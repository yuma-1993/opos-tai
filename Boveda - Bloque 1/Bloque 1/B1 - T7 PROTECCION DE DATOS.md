---
tags:
  - bloque1
  - tema7
  - proteccion-datos
  - rgpd
  - lopdgdd
  - derechos-digitales
  - inteligencia-artificial
  - ria
bloque: 1
tema: 7
titulo: Protección de Datos (RGPD y Ley Orgánica 3/2018) y Reglamento europeo de IA
estado: por-repasar
importancia: 2
preguntas_examen: 1.57
---

# 🔥🔥 Tema 7 · Bloque 1 — Protección de Datos

> [!abstract] De qué va este tema
> El marco de protección de datos personales en España se apoya en dos normas que se complementan: el **Reglamento (UE) 2016/679** ([[RGPD y LOPDGDD|RGPD]]), de aplicación directa en toda la UE, y la **Ley Orgánica 3/2018** (LOPDGDD), que lo adapta al ordenamiento español y añade un catálogo propio de "derechos digitales". El tema recorre los principios del tratamiento, los derechos del interesado, las obligaciones del responsable/encargado (incluida la figura del DPO), las multas, los derechos digitales del Título X de la LO 3/2018, la Agencia Española de Protección de Datos, las definiciones clave del art. 4 RGPD y las figuras que intervienen en el tratamiento. Desde la convocatoria de 2026 incluye también el **Reglamento europeo de inteligencia artificial** (Reglamento (UE) 2024/1689, modificado por el Ómnibus 2026/1744) y su adaptación en España (AESIA y entorno de pruebas).

---

## Marco normativo: RGPD y Ley Orgánica 3/2018

Base legal: **arts. 1 a 3 LO 3/2018** (objeto, ámbito y datos de fallecidos) y **arts. 1 a 3 RGPD**.

La LO 3/2018 tiene por objeto **adaptar el ordenamiento jurídico español al Reglamento (UE) 2016/679** y **garantizar los derechos digitales de la ciudadanía conforme al artículo 18 de la Constitución**. Se aplica a cualquier tratamiento total o parcialmente automatizado de datos personales, así como al tratamiento no automatizado de datos personales contenidos o destinados a ser incluidos en un fichero.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Un *Reglamento* de la UE (el 2016/679) es de aplicación directa en todos los Estados miembros desde su entrada en vigor (25/5/2018), sin necesidad de transponerlo mediante una ley nacional — a diferencia de una *Directiva*. Aun así, el propio RGPD deja márgenes de desarrollo a cada Estado (edad de consentimiento del menor, régimen sancionador, figuras como el DPO en el sector público, etc.), y es ahí donde entra la LO 3/2018. Que sea una **Ley Orgánica** y no una ley ordinaria tiene su propia razón constitucional: el derecho que desarrolla ([[Derecho al honor, la intimidad y la propia imagen|art. 18 CE]], dentro de la Sección 1ª del Capítulo II del Título I) exige LO para su desarrollo, tal y como recoge [[B1 - T1 CONSTITUCION]] en el art. 81 CE.

> [!complemento] Letra de la ley · art. 3 LO 3/2018 — datos de las personas fallecidas (BOE consolidado)
> - 3.1: «Las personas vinculadas al fallecido por **razones familiares o de hecho** así como sus **herederos** podrán dirigirse al responsable o encargado del tratamiento al objeto de solicitar el **acceso** a los datos personales de aquella y, en su caso, su **rectificación o supresión**». **Excepción**: no pueden hacerlo «cuando la persona fallecida lo hubiese **prohibido expresamente** o así lo establezca una ley». La prohibición «no afectará al derecho de los herederos a acceder a los datos de **carácter patrimonial** del causante».
> - 3.2: también pueden pedirlo «las personas o instituciones a las que el fallecido hubiese **designado expresamente**», con arreglo a sus instrucciones. Los requisitos los fijará un **real decreto**.
> - 3.3: en caso de fallecimiento de **menores**, también «sus **representantes legales** o, en el marco de sus competencias, el **Ministerio Fiscal**, que podrá actuar de oficio o a instancia de cualquier persona física o jurídica interesada». En el de **personas con discapacidad**, además, quienes tuvieran designadas **funciones de apoyo**.
>
> El art. 96 (testamento digital, más abajo) repite el mismo esquema para los **contenidos** que gestionan los prestadores de servicios de la sociedad de la información.

---

## Principios relativos al tratamiento (RGPD)

### [[Principios del tratamiento (RGPD)|Principios del tratamiento]]

Los datos personales serán:

- Tratados de manera **lícita, leal y transparente** en relación con el interesado.
- Recogidos con fines determinados, explícitos y legítimos, y no tratados ulteriormente de manera incompatible (**limitación de la finalidad**).
- Adecuados, pertinentes y limitados a lo necesario (**minimización de datos**).
- Exactos y, si fuera necesario, actualizados (**exactitud**).
- Mantenidos durante no más tiempo del necesario para los fines del tratamiento (**limitación del plazo de conservación**).
- Tratados de tal manera que se garantice una seguridad adecuada (**integridad y confidencialidad**).

El responsable del tratamiento será responsable del cumplimiento de lo dispuesto y capaz de demostrarlo (**responsabilidad proactiva**).

> [!note] Ampliación (conocimiento general, no viene del PDF)
> "Responsabilidad proactiva" (en inglés *accountability*) es el cambio de enfoque más citado del RGPD frente a la normativa anterior: no basta con cumplir la ley, hay que poder **demostrarlo documentalmente** en cualquier momento (registro de actividades, políticas internas, evaluaciones de impacto, contratos con encargados...). La carga de la prueba del cumplimiento recae sobre el responsable, no sobre quien reclama.

### Licitud del tratamiento

El tratamiento solo será lícito si se cumple **al menos una** de las siguientes condiciones:

- El interesado dio su consentimiento para el tratamiento de sus datos personales para uno o varios fines específicos.
- El tratamiento es necesario para la ejecución de un contrato en el que el interesado es parte.
- El tratamiento es necesario para el cumplimiento de una obligación legal aplicable al responsable del tratamiento.
- El tratamiento es necesario para proteger intereses vitales del interesado o de otra persona física.
- El tratamiento es necesario para el interés público o en el ejercicio de poderes públicos conferidos al responsable del tratamiento.
- El tratamiento es necesario para la satisfacción de intereses del responsable, siempre que no prevalezcan los intereses o los derechos y libertades fundamentales del interesado que requieran la protección de datos personales, en particular cuando el interesado sea un niño.

> [!important] Bases alternativas, no acumulativas
> Basta con **una sola** de las seis bases para que el tratamiento sea lícito; no hace falta que concurran varias a la vez. El consentimiento es solo una de las seis, no la única vía de licitud (error frecuente).

### [[Consentimiento (protección de datos)|Condiciones para el consentimiento]]

El responsable deberá ser capaz de demostrar que el interesado consintió el tratamiento de sus datos personales, de forma inteligible y de fácil acceso y utilizando un lenguaje claro y sencillo. El interesado tendrá derecho a retirar su consentimiento en cualquier momento. La retirada no afectará a la licitud del tratamiento basada en el consentimiento previo. Antes de dar su consentimiento, el interesado será informado de ello.

> [!important] Tan fácil retirar el consentimiento como darlo
> Es literal en la fuente y muy preguntable: el mecanismo para retirar el consentimiento debe tener la misma facilidad que el mecanismo para otorgarlo.

### [[Categorías especiales de datos personales]]

Queda prohibido el tratamiento de datos personales que revelen el origen étnico o racial, opiniones políticas, convicciones religiosas o filosóficas o afiliación sindical, y el tratamiento de datos genéticos y biométricos dirigidos a identificar de manera unívoca a una persona física, los relativos a la salud o relativos a la vida sexual u orientación sexual de una persona física.

A fin de evitar situaciones discriminatorias, el solo consentimiento del afectado **no bastará** para levantar la prohibición del tratamiento de datos cuya finalidad principal sea identificar su ideología, afiliación sindical, religión, orientación sexual, creencias u origen racial o étnico.

No será de aplicación la prohibición cuando concurra una de las circunstancias siguientes:

- El tratamiento es necesario para proteger intereses vitales, si el interesado no está capacitado, física o jurídicamente, para dar consentimiento.
- El tratamiento se refiere a datos personales que el interesado ha hecho manifiestamente públicos.

Los Estados miembros podrán introducir condiciones y limitaciones respecto al tratamiento de datos genéticos, biométricos o relativos a la salud.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Estas "categorías especiales" eran, bajo la antigua LOPD de 1999, los "datos especialmente protegidos", con una clasificación de ficheros por **niveles de seguridad (básico/medio/alto)**. El RGPD y la LOPDGDD sustituyen ese enfoque de niveles fijos por un enfoque **basado en riesgo** (evaluación de impacto, caso por caso), aunque más adelante en este tema aparece la figura de "Responsable de seguridad", que la propia fuente vincula todavía a "ficheros de nivel medio y alto" — un vestigio terminológico del sistema anterior que conviene no confundir con el régimen RGPD vigente.

---

## [[Derechos del interesado (SOPLAR)|Derechos del interesado]]

> [!tip] Mnemotecnia SOPLAR (de la propia fuente)
> **S**upresión · **O**posición · **P**ortabilidad · **L**imitación del tratamiento · **A**cceso · **R**ectificación. Los medios para ejercerlos deben ser fácilmente accesibles y las actuaciones del responsable para atenderlos serán **gratuitas**.

### Información que debe facilitarse al interesado

| Cuando los datos se obtienen del interesado | Cuando los datos NO se han obtenido del interesado |
|---|---|
| Identidad y datos de contacto del responsable y, en su caso, de su representante | Identidad y datos de contacto del responsable y, en su caso, de su representante |
| Datos de contacto del delegado de protección de datos, en su caso | Datos de contacto del delegado de protección de datos, en su caso |
| Fines del tratamiento y base jurídica del tratamiento | Fines del tratamiento y base jurídica del tratamiento |
| Destinatarios o categorías de destinatarios de los datos personales, en su caso | — |
| Intención de transferir datos a un tercer país u OI, garantías y medios para obtener copia | — |

El responsable facilitará al interesado el ejercicio de sus derechos en el plazo de **1 mes** a partir de la recepción de la solicitud, prorrogable **2 meses**. Si la solicitud se presenta por medios electrónicos, la información se facilitará por medios electrónicos salvo que el interesado solicite lo contrario. El procedimiento será gratuito.

### Derecho de acceso del interesado

El interesado tendrá derecho de acceso a los datos personales y a la siguiente información:

- Los fines del tratamiento.
- Las categorías de datos personales de que se trate.
- Los destinatarios o las categorías de destinatarios, en particular en terceros países u OI.
- Plazo previsto de conservación o, de no ser posible, los criterios utilizados para determinarlo.
- La existencia del derecho a solicitar rectificación, supresión, limitación del tratamiento u oposición.
- El derecho a presentar una reclamación ante una autoridad de control.
- Si los datos no se obtuvieron del interesado, cualquier información disponible sobre su origen.
- La existencia de decisiones automatizadas, incluida la [[Elaboración de perfiles]].

### Derecho de rectificación

Sin dilación indebida por parte del responsable del tratamiento.

### Derecho de supresión ([[Derecho al olvido]])

El interesado tendrá derecho a suprimir sin dilación indebida los datos personales cuando:

- Los datos ya no sean necesarios en relación con los fines para los que fueron recogidos o tratados de otro modo.
- El interesado retire el consentimiento en que se basa el tratamiento y este no se base en otro fundamento jurídico.
- El interesado se oponga al tratamiento y no prevalezcan otros motivos legítimos para el tratamiento.
- Los datos hayan sido tratados ilícitamente.
- Los datos deban suprimirse para el cumplimiento de una obligación legal.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> El "derecho al olvido" se popularizó antes de existir el RGPD, a raíz de la sentencia del **Tribunal de Justicia de la UE de 2014 (caso Google Spain / Mario Costeja)**, que obligó a Google a desindexar enlaces sobre una persona a petición suya. El RGPD (2016) y la LO 3/2018 codifican después ese criterio jurisprudencial como derecho expreso, incluida su vertiente específica sobre motores de búsqueda que aparece más abajo en "Derechos digitales".

### Derecho a la limitación del tratamiento

El interesado tendrá derecho a obtener del responsable la limitación del tratamiento cuando:

- Impugne la exactitud de los datos, durante el plazo necesario para que el responsable la verifique.
- El tratamiento sea ilícito y el interesado se oponga a la supresión, solicitando en su lugar la limitación de su uso.
- El responsable ya no necesite los datos, pero el interesado los necesite para la formulación, el ejercicio o la defensa de reclamaciones.
- El interesado se haya opuesto al tratamiento mientras se verifica si los motivos legítimos del responsable prevalecen sobre los del interesado.

### Derecho a la portabilidad de los datos

El interesado tendrá derecho a recibir sus datos personales en un formato estructurado, de uso común y lectura mecánica, y a transmitirlos a otro responsable sin que lo impida el responsable al que se los hubiera facilitado. Tendrá derecho a que los datos se transmitan directamente de responsable a responsable cuando sea técnicamente posible.

### Derecho de oposición

Derecho a oponerse a que sus datos personales sean objeto de tratamiento, incluida la elaboración de perfiles. La legislación podrá limitar, mediante medidas legislativas, estas obligaciones y derechos para salvaguardar ciertos intereses.

---

## [[Responsable y Encargado del tratamiento|Obligaciones generales del responsable y del encargado del tratamiento]]

### Responsabilidad, códigos de conducta y certificación

La adhesión a códigos de conducta aprobados o a un mecanismo de certificación podrá utilizarse como elemento para demostrar el cumplimiento de las obligaciones por parte del responsable del tratamiento.

### El encargado del tratamiento

El encargado del tratamiento no recurrirá a otro encargado sin la autorización del responsable. El tratamiento por el encargado se regirá por un **contrato u acto jurídico** que lo vincule respecto del responsable y establezca: objeto, duración, naturaleza y finalidad del tratamiento, tipo de datos personales y categorías de interesados, y obligaciones y derechos del responsable.

El encargado solo podrá tratar los datos siguiendo instrucciones del responsable, excepto si está obligado por la legislación vigente.

### [[Registro de actividades de tratamiento|Registro de las actividades de tratamiento]]

Cada responsable y su representante llevarán un registro de las actividades de tratamiento con:

- Nombre y datos de contacto del responsable, del representante y del delegado de protección de datos.
- Los fines del tratamiento.
- Descripción de las categorías de interesados y de las categorías de datos personales.
- Categorías de destinatarios a quienes se comunicaron los datos, incluidos terceros países u OI.
- Transferencias de datos a un tercer país u OI, incluida su identificación.

El registro se pondrá a disposición de la autoridad de control que lo solicite.

> [!important] Excepción para empresas pequeñas
> Las obligaciones de registro **no se aplican a empresas u organizaciones de menos de 250 personas**, salvo que el tratamiento entrañe riesgo para los derechos y libertades de los interesados, no sea ocasional, o incluya categorías especiales de datos o datos de condenas e infracciones penales.

### Cooperación con la autoridad de control

El responsable y el encargado del tratamiento cooperarán con la autoridad de control.

> [!complemento] Letra de la ley · art. 32.1 RGPD — seguridad del tratamiento (BOE consolidado)
> El responsable y el encargado aplicarán medidas técnicas y organizativas apropiadas para garantizar un nivel de seguridad adecuado al riesgo, «que en su caso incluya, entre otros:
> a) la **seudonimización y el cifrado** de datos personales;
> b) la capacidad de garantizar la **confidencialidad, integridad, disponibilidad y resiliencia** permanentes de los sistemas y servicios de tratamiento;
> c) la capacidad de **restaurar la disponibilidad y el acceso** a los datos personales de forma rápida en caso de incidente físico o técnico;
> d) un proceso de **verificación, evaluación y valoración regulares** de la eficacia de las medidas…».
>
> Trampa INAP 2024: la b) es **C-I-D + resiliencia**. Los distractores cambiaban resiliencia por **trazabilidad** o integridad por **autenticidad**, que son dimensiones del ENS, no del art. 32 RGPD.

### Notificación y comunicación de violaciones de seguridad

> [!important] Plazo de 72 horas
> En caso de [[Violación de la seguridad de los datos personales]], el responsable la notificará a la autoridad de control competente **sin dilación indebida y, de ser posible, a más tardar 72 horas** después de tener constancia de ella — salvo que sea improbable que la violación constituya un riesgo para los derechos y libertades de las personas físicas.

Si la violación entraña **alto riesgo** para los derechos y libertades del interesado, deberá comunicársele también a él.

### [[Evaluación de Impacto relativa a la Protección de Datos (EIPD)|Evaluación de impacto relativa a la protección de datos (EIPD)]] y consulta previa

Cuando sea probable que un tipo de tratamiento (en particular por usar nuevas tecnologías) entrañe un alto riesgo para los derechos y libertades de las personas físicas, el responsable realizará, **antes del tratamiento**, una evaluación de impacto, recabando el asesoramiento del DPO. Debe incluir como mínimo:

- Descripción de las operaciones de tratamiento, de sus fines y del interés legítimo perseguido.
- Evaluación de la necesidad y proporcionalidad de las operaciones respecto a su finalidad.
- Evaluación de los riesgos para los derechos y libertades de los interesados.
- Medidas previstas para afrontar los riesgos y demostrar la conformidad con el Reglamento (UE).

**Consulta previa**: el responsable consultará a la autoridad de control antes del tratamiento cuando la evaluación de impacto muestre un alto riesgo si no se toman medidas. Si la autoridad considera que el tratamiento previsto podría infringir el Reglamento, deberá, en **8 semanas** desde la solicitud, asesorar por escrito al responsable o encargado, pudiendo utilizar cualquiera de sus poderes.

### [[Delegado de Protección de Datos (DPO)]]

**Cuándo es obligatorio designarlo** — el responsable y el encargado del tratamiento designarán un DPO siempre que:

- El tratamiento lo lleve a cabo una autoridad u organismo público (excepto tribunales en función judicial).
- Las actividades principales consistan en operaciones de tratamiento que, por su naturaleza, alcance o fines, requieran observación habitual y sistemática de interesados a gran escala.
- Las actividades principales consistan en el tratamiento a gran escala de categorías especiales de datos y de datos de condenas e infracciones penales.

Un grupo empresarial podrá nombrar un único DPO, siempre que sea fácilmente accesible desde cada establecimiento. El DPO podrá ser empleado del responsable/encargado o desempeñar sus funciones mediante contrato de servicios. El responsable o encargado publicará los datos de contacto del DPO y los comunicará a la autoridad de control.

> [!complemento] Letra de la ley · art. 34.1 LO 3/2018 — entidades que deben tener DPD «en todo caso» (BOE consolidado)
> Además de los supuestos del art. 37.1 RGPD (los tres de arriba), deberán designar DPD:
> a) Los **colegios profesionales** y sus consejos generales.
> b) Los **centros docentes** de cualquier nivel y las **Universidades** públicas y privadas.
> c) Las entidades que exploten redes y presten servicios de **comunicaciones electrónicas**, cuando traten habitual y sistemáticamente datos a gran escala.
> d) Los **prestadores de servicios de la sociedad de la información** cuando elaboren a gran escala **perfiles** de los usuarios.
> e) Las **entidades de crédito** (art. 1 Ley 10/2014).
> f) Los **establecimientos financieros de crédito**.
> g) Las entidades **aseguradoras y reaseguradoras**.
> h) Las **empresas de servicios de inversión**.
> i) Los distribuidores y comercializadores de **energía eléctrica y gas natural**.
> j) Las responsables de **ficheros comunes de solvencia** patrimonial y crédito, de prevención del **fraude** y de prevención del **blanqueo** de capitales.
> k) Las de **publicidad y prospección comercial** que traten preferencias o elaboren perfiles.
> l) Los **centros sanitarios** obligados a mantener historias clínicas. **Se exceptúan los profesionales de la salud** que, aun estando obligados, **ejerzan su actividad a título individual**.
> m) Las de emisión de **informes comerciales** sobre personas físicas.
> n) Los operadores de **juego** por canales electrónicos.
> ñ) Las empresas de **seguridad privada**.
> o) Las **federaciones deportivas** cuando traten datos de menores.
>
> 34.2: los demás pueden designarlo **voluntariamente**. 34.3: designaciones, nombramientos y ceses se comunican «en el plazo de **diez días**» a la AEPD o a la autoridad autonómica, «tanto en los supuestos en que se encuentren obligadas… como en el caso en que sea voluntaria».
>
> Pregunta INAP 2018: ¿quién **no** está obligado? → «Los profesionales de la salud que ejerzan su actividad a título individual».

**Designación y comunicación**: los responsables y encargados comunicarán en el plazo de **diez días** a la [[AEPD (Agencia Española de Protección de Datos)|AEPD]] (o autoridad autonómica) las designaciones, nombramientos y ceses de los DPO. La AEPD mantendrá una lista actualizada de DPO accesible por medios electrónicos.

**Funciones**:

- Informar y asesorar al responsable/encargado y a los empleados que traten datos sobre sus obligaciones.
- Supervisar el cumplimiento de la legalidad, asignar responsabilidades, concienciar y formar al personal, y las auditorías correspondientes.
- Ofrecer asesoramiento sobre la evaluación de impacto y supervisar su aplicación.
- Cooperar y actuar como punto de contacto con la autoridad de control.
- Vigilar los riesgos asociados a las operaciones de tratamiento.

**Cualificación**: titulación universitaria con conocimientos en el derecho y práctica de protección de datos.

**Posición**: interlocutor del responsable/encargado ante la AEPD y las autoridades autonómicas. El responsable y encargado le darán recursos, autonomía e inviolabilidad en sus funciones. No podrá ser removido ni sancionado por desempeñar sus funciones si es persona física integrada en la organización. Los interesados podrán contactar con él directamente.

**Intervención en reclamaciones**: el DPO comunicará al afectado la decisión adoptada en un máximo de **2 meses** desde la recepción de la reclamación. Si la reclamación se presenta ante la AEPD o autoridades autonómicas, estas podrán remitirla al DPO para que responda en **1 mes**.

### Códigos de conducta y certificación

**Códigos de conducta**: vinculantes para quienes se adhieran. Podrán dotarse de mecanismos de resolución extrajudicial de conflictos. Serán aprobados por la AEPD o la autoridad autonómica competente; por real decreto se establecerá el contenido del registro y las especialidades del procedimiento de aprobación. Su cumplimiento podrá ser supervisado por un organismo acreditado.

**Acreditación de instituciones de certificación**: puede hacerla la **Entidad Nacional de Acreditación (ENAC)**, que comunicará a la AEPD y a las autoridades autonómicas las concesiones, denegaciones o revocaciones de acreditaciones, con su motivación.

**Certificación**: expedida por organismos de certificación o por la autoridad de control competente, con vigencia de **3 años, renovable**. Si los criterios son aprobados por el Comité Europeo de Protección de Datos, puede dar lugar a una certificación común: el **Sello Europeo de Protección de Datos**. La acreditación de un organismo de certificación se expedirá por un período máximo de **cinco años**, pudiendo ser renovada.

### Reclamaciones y tutela judicial

- Derecho a presentar una reclamación ante una autoridad de control.
- Derecho a la [[Tutela judicial efectiva]] contra una autoridad de control por una decisión jurídicamente vinculante.
- Derecho a la [[Tutela judicial efectiva]] contra un responsable o encargado del tratamiento.
- Representación de los interesados: derecho a dar mandato a una entidad, organización o asociación sin ánimo de lucro.
- Derecho a indemnización y responsabilidad.

### [[Multas administrativas (RGPD)|Multas administrativas]]

Las multas administrativas serán efectivas, proporcionadas y disuasorias.

| Tramo | Cuantía | Ejemplos de incumplimiento |
|---|---|---|
| Primer tramo | Máximo **10.000.000 €**, o el **2%** del volumen de negocio anual si es empresa (se opta por la de mayor cuantía) | Incumplimiento de las obligaciones del responsable y del encargado, o de los organismos de certificación, o de la autoridad de control |
| Segundo tramo | Máximo **20.000.000 €**, o el **4%** del volumen de negocio anual si es empresa (se opta por la de mayor cuantía) | Incumplimiento de los principios básicos del tratamiento, de los derechos de los interesados, de la transferencia de datos a un tercer país, de cualquier obligación del derecho de la UE, o de las resoluciones de la autoridad de control |

> [!complemento] Letra de la ley · arts. 72 a 74 y 78 LO 3/2018 — prescripción (BOE consolidado)
> **Infracciones** (las cuentas se hacen por gravedad):
>
> | Gravedad | Prescriben | Ejemplo literal de la lista |
> |---|---|---|
> | Muy graves (art. 72) | a los **tres años** | «El tratamiento de datos personales vulnerando los principios y garantías establecidos en el artículo 5» RGPD |
> | Graves (art. 73) | a los **dos años** | «El tratamiento de datos personales de un menor de edad sin recabar su consentimiento…» |
> | Leves (art. 74) | **al año** | infracciones «de carácter meramente formal», p. ej. no facilitar toda la información de los arts. 13 y 14 RGPD |
>
> **Sanciones** (art. 78.1; aquí las cuentas se hacen **por importe**):
> a) «Las sanciones por importe **igual o inferior a 40.000 euros**, prescriben en el plazo de **un año**».
> b) «… entre **40.001 y 300.000** euros prescriben a los **dos años**».
> c) «… **superior a 300.000** euros prescriben a los **tres años**».
>
> El plazo de las sanciones empieza a contar desde el día siguiente a aquel en que sea **ejecutable** la resolución o haya transcurrido el plazo para recurrirla (78.2).
>
> Pregunta INAP 2019 (LI y PI): ≤ 40.000 € → **un año**.

---

## Tratamientos y bases específicas (LO 3/2018)

### Consentimiento del afectado

Se entiende por consentimiento toda manifestación de voluntad libre, específica, informada e inequívoca por la que el afectado acepta el tratamiento de sus datos. Si el tratamiento se funda en el consentimiento para varias finalidades, deberá constar de manera específica e inequívoca que se otorga para todas ellas.

> [!important] Consentimiento de menores
> El tratamiento de datos de un menor de edad únicamente podrá fundarse en su propio consentimiento **cuando sea mayor de 14 años**.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> El RGPD fija por defecto los 16 años para que un menor pueda consentir por sí mismo, pero permite a cada Estado miembro rebajar ese umbral hasta un mínimo de 13. España, con la LO 3/2018, fijó **14 años** — una cifra distinta de la mayoría de edad civil (18) y también distinta de otros umbrales que ya conoces de [[B1 - T1 CONSTITUCION]] (16 años para trabajar o presentarse a pruebas de acceso a la Función Pública).

### Tratamiento por obligación legal, interés público o ejercicio de poderes públicos

Procede si así lo prevé una norma de Derecho de la UE o una norma con rango de ley, que determine las condiciones del tratamiento y los tipos de datos.

### Tratamiento de datos de naturaleza penal

El registro completo de datos de condenas e infracciones penales, así como procedimientos y medidas cautelares y de seguridad, podrá realizarse conforme a lo establecido en la regulación del Sistema de registros administrativos de apoyo a la Administración de Justicia.

### Transparencia e información al afectado

Se hayan obtenido o no los datos del afectado, el responsable indicará una dirección electrónica u otro medio que permita acceder de forma sencilla e inmediata a la restante información.

### [[Sistemas de información crediticia]]

Salvo prueba en contrario, se presumirá lícito el tratamiento de datos personales relativos al incumplimiento de obligaciones dinerarias, financieras o de crédito por sistemas comunes de información crediticia. Los datos se mantendrán mientras persista el incumplimiento, con un límite máximo de **5 años** desde la fecha de vencimiento de la obligación.

### [[Videovigilancia (LOPDGDD)|Tratamientos con fines de videovigilancia]]

Personas físicas o jurídicas, públicas o privadas, podrán tratar imágenes mediante cámaras o videocámaras para preservar la seguridad de personas y bienes, así como de sus instalaciones. Se suprimirán como máximo en **1 mes** desde su captación, salvo que deban conservarse para acreditar la comisión de un acto.

El deber de información se entiende cumplido colocando un dispositivo informativo en lugar visible que identifique al menos: la existencia del tratamiento, la identidad del responsable y la posibilidad de ejercer los derechos del Reglamento (UE) 2016/679 (puede incluir un código o dirección de internet con esa información).

> [!important] Videovigilancia en el ámbito laboral
> Si se capta un acto ilícito de los trabajadores, se entiende cumplido el deber de informar con el mismo dispositivo informativo visible. En **ningún caso** se admite la instalación de sistemas de grabación de sonidos ni videovigilancia en lugares destinados al descanso o esparcimiento de trabajadores o empleados públicos: vestuarios, aseos, comedores y análogos.

### Sistemas de exclusión publicitaria

Es lícito el tratamiento para evitar el envío de comunicaciones comerciales a quienes hayan expresado su rechazo a recibirlas. Quienes quieran hacer comunicaciones de mercadotecnia directa deberán consultar antes los sistemas de exclusión publicitaria.

### Sistemas de información de denuncias internas

Será lícita la creación de sistemas de información para notificar actos contrarios a la normativa.

### [[Bloqueo de los datos]]

El responsable estará obligado a bloquear los datos cuando proceda a su rectificación o supresión. El bloqueo consiste en la identificación y reserva de los datos, impidiendo su tratamiento, excepto para su puesta a disposición de jueces y tribunales, el Ministerio Fiscal o las Administraciones Públicas competentes, para la exigencia de posibles responsabilidades derivadas del tratamiento, y solo por el plazo de prescripción de las mismas. Transcurrido ese plazo, se destruirán los datos.

---

## Derechos digitales (Título X, LO 3/2018)

Base legal: **arts. 79 a 97 LO 3/2018** (Título X, «Garantía de los derechos digitales»). La numeración literal está en el callout de debajo de la lista.

Garantía de los derechos digitales — catálogo completo de la fuente:

- Los derechos en la Era digital.
- Derecho a la neutralidad de Internet.
- Derecho de acceso universal a Internet.
- Derecho a la seguridad digital.
- Derecho a la educación digital.
- Protección de los menores en Internet.
- Derecho de rectificación en Internet.
- Derechos digitales en la negociación colectiva.
- [[Protección de datos de los menores en Internet]].
- Derecho al olvido en búsquedas de Internet.
- [[Derecho al testamento digital]].
- Políticas de impulso de los derechos digitales.
- Derecho a la actualización de informaciones en medios de comunicación digitales.
- Derecho a la intimidad y uso de dispositivos digitales en el ámbito laboral.
- [[Derecho a la desconexión digital en el ámbito laboral]].
- Derecho a la intimidad frente al uso de dispositivos de videovigilancia y de grabación de sonidos en el lugar de trabajo.
- Derecho a la intimidad ante la utilización de sistemas de geolocalización en el ámbito laboral.
- Derecho al olvido en servicios de redes sociales y servicios equivalentes.
- Derecho de portabilidad en servicios de redes sociales y servicios equivalentes.

> [!complemento] Letra de la ley · arts. 79 a 97 LO 3/2018 — títulos literales con su número (BOE consolidado)
> 79 Los derechos en la Era digital · 80 Neutralidad de Internet · 81 Acceso universal a Internet · 82 Seguridad digital · 83 Educación digital · 84 Protección de los menores en Internet · 85 Rectificación en Internet · 86 Actualización de informaciones en medios de comunicación digitales · 87 Intimidad y uso de dispositivos digitales en el ámbito laboral · 88 Desconexión digital en el ámbito laboral · 89 Intimidad frente a videovigilancia y grabación de sonidos en el lugar de trabajo · 90 Intimidad ante sistemas de geolocalización en el ámbito laboral · 91 Derechos digitales en la negociación colectiva · 92 Protección de datos de los menores en Internet · 93 Olvido en búsquedas de Internet · 94 Olvido en redes sociales y servicios equivalentes · 95 Portabilidad en redes sociales y servicios equivalentes · **96 Testamento digital** · 97 Políticas de impulso de los derechos digitales.
>
> **Art. 79**: «Los derechos y libertades consagrados en la Constitución y en los Tratados y Convenios Internacionales en que España sea parte son **plenamente aplicables en Internet**. Los **prestadores de servicios de la sociedad de la información** y los proveedores de servicios de Internet **contribuirán a garantizar su aplicación**».
>
> Trampa INAP 2022 (LI y PI): «Derecho a la **igualdad y a la no discriminación en el entorno digital**» **no** está en el Título X. Suena a derecho digital, pero no figura en la lista.

De estos, la fuente desarrolla con más detalle:

**Protección de datos de los menores en Internet**: los centros educativos y las personas físicas o jurídicas que desarrollen actividades con menores garantizarán la protección de su interés superior y sus derechos fundamentales, especialmente el derecho a la protección de datos, en la publicación o difusión de sus datos a través de servicios de la sociedad de la información. Si la publicación o difusión es en RRSS o equivalentes, deberá contarse con el consentimiento del menor o sus representantes legales.

**Derecho al olvido en búsquedas de Internet**: toda persona tiene derecho a que los motores de búsqueda eliminen de las listas de resultados obtenidas a partir de su nombre los enlaces publicados con información relativa a ella cuando sean inadecuados, inexactos, no pertinentes, no actualizados o excesivos, o hayan devenido como tales por el transcurso del tiempo — teniendo en cuenta los fines para los que se recogieron o trataron, el tiempo transcurrido y la naturaleza e interés público de la información.

**Derecho al olvido en servicios de redes sociales y servicios equivalentes**: derecho a que los datos sean suprimidos, a simple solicitud.

**Derecho de portabilidad en servicios de redes sociales y servicios equivalentes**.

**Derecho al testamento digital**: mediante real decreto se establecerán los requisitos y condiciones para acreditar la validez y vigencia.

> [!complemento] Letra de la ley · art. 96 LO 3/2018 — testamento digital (BOE consolidado)
> 96.1: «El **acceso a contenidos gestionados por prestadores de servicios de la sociedad de la información sobre personas fallecidas** se regirá por las siguientes reglas:
> a) Las personas vinculadas al fallecido por **razones familiares o de hecho**, así como sus **herederos** podrán dirigirse a los prestadores… al objeto de acceder a dichos contenidos e impartirles las instrucciones que estimen oportunas sobre su **utilización, destino o supresión**». Excepción: si el fallecido lo **prohibió expresamente** o lo establece una ley, salvo el derecho de los herederos a los contenidos que formen parte del **caudal relicto**.
> b) «El **albacea testamentario** así como aquella persona o institución a la que el fallecido hubiese **designado expresamente** para ello también podrá solicitar, con arreglo a las instrucciones recibidas, el acceso…».
> c) «En caso de personas fallecidas **menores de edad**, estas facultades podrán ejercerse también por sus **representantes legales** o… por el **Ministerio Fiscal**…».
> d) En caso de fallecimiento de **personas con discapacidad**, también quienes tuvieran designadas **funciones de apoyo**.
>
> 96.2: esas personas pueden decidir el **mantenimiento o eliminación de los perfiles** en redes sociales, salvo que el fallecido decidiera otra cosa. Si se pide eliminar el perfil, el responsable del servicio «deberá proceder **sin dilación**».
>
> Preguntas INAP: 2025 → el testamento digital es «el **acceso a contenidos** gestionados por prestadores de servicios de la sociedad de la información sobre personas fallecidas». 2024 → la falsa era «personas fallecidas **mayores** de edad… representantes legales o Ministerio Fiscal»: la ley dice **menores**.

**Derecho a la desconexión digital en el ámbito laboral**: los trabajadores y empleados públicos tendrán derecho a la desconexión digital para garantizar, fuera del tiempo de trabajo legal o convencionalmente establecido, el respeto de su tiempo de descanso, permisos y vacaciones, así como de su intimidad personal y familiar. Se preserva este derecho también en el trabajo a distancia, total o parcial, y en el domicilio del empleado vinculado al uso de herramientas tecnológicas con fines laborales.

**Derecho a la intimidad ante la utilización de sistemas de geolocalización en el ámbito laboral**.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> Este Título X de "derechos digitales" es una particularidad española: no tiene equivalente directo como bloque unificado en el RGPD, que es fundamentalmente una norma de protección de datos. La LO 3/2018 aprovechó la necesidad de adaptar España al RGPD para incorporar, en el mismo texto, un catálogo de derechos de nueva generación (neutralidad de la red, desconexión digital, testamento digital...) que exceden estrictamente la protección de datos personales y se acercan más a derechos de la personalidad en el entorno digital.

---

## Agencia Española de Protección de Datos (AEPD)

Autoridad estatal de control independiente encargada de velar por el cumplimiento de la normativa sobre protección de datos. Garantiza y tutela el derecho fundamental a la protección de datos de carácter personal de los ciudadanos. Es un **Ente de Derecho Público**, con personalidad jurídica propia y plena capacidad pública y privada, que actúa con plena independencia de las Administraciones Públicas. Se relaciona con el Gobierno a través del **Ministerio de Justicia**.

El Presidente de la AEPD tiene un mandato de **5 años**, renovable **una vez**.

> [!note] Ampliación (conocimiento general, no viene del PDF)
> La AEPD encaja en el mismo patrón institucional que otras autoridades administrativas independientes del Estado español: actúan con autonomía funcional respecto del Gobierno aunque se "relacionen" formalmente con un Ministerio a efectos presupuestarios y de coordinación, precisamente para blindar su imparcialidad. Es un diseño distinto pero comparable, dentro de la lógica de "controlar al poder", al del [[Defensor del Pueblo]] (alto comisionado de las Cortes) que ya conoces del Bloque 1.

---

## Definiciones clave (Reglamento (UE) 2016/679, artículo 4)

| Término | Definición |
|---|---|
| Datos personales | Toda información sobre una persona física identificada o identificable (el interesado). |
| Tratamiento | Operación o conjunto de operaciones sobre datos personales, automatizadas o no: recogida, registro, organización, estructuración, conservación, adaptación o modificación, extracción, consulta, utilización, comunicación por transmisión, difusión o cualquier otra forma de habilitación de acceso, cotejo o interconexión, limitación, supresión o destrucción. |
| Limitación del tratamiento | El marcado de los datos conservados con el fin de limitar su tratamiento en el futuro. |
| Elaboración de perfiles | Usar datos personales para evaluar aspectos personales de una persona física, en particular para analizar o predecir rendimiento profesional, economía, salud, preferencias, intereses, fiabilidad, comportamiento o ubicación. |
| [[Seudonimización]] | Tratar datos personales de manera que ya no puedan atribuirse a un interesado sin utilizar información adicional, siempre que esa información adicional figure por separado y esté sujeta a medidas técnicas y organizativas que garanticen que los datos no se atribuyan a una persona identificada o identificable. |
| Fichero | Conjunto estructurado de datos personales, accesibles, centralizado o descentralizado o repartido de forma funcional o geográfica. |
| Responsable del tratamiento | Persona física o jurídica, autoridad pública, servicio u otro organismo que, solo o junto con otros, determina los fines y medios del tratamiento. |
| Encargado del tratamiento | Persona física o jurídica, autoridad pública, servicio u otro organismo que trata datos personales por cuenta del responsable. |
| Destinatario | Persona física o jurídica, autoridad pública, servicio u otro al que se comunican datos personales, sea o no un tercero. |
| Tercero | Persona física o jurídica, autoridad pública, servicio u organismo distinto del interesado, del responsable, del encargado y de las personas autorizadas para tratar los datos bajo autoridad directa del responsable o encargado. |
| Consentimiento del interesado | Toda manifestación de voluntad libre, específica, informada e inequívoca por la que el interesado acepta, mediante declaración o clara acción afirmativa, el tratamiento de datos que le conciernen. |
| Violación de la seguridad de los datos personales | Toda violación de la seguridad que ocasione la destrucción, pérdida o alteración accidental o ilícita de datos, o la comunicación o acceso no autorizados a ellos. |
| Datos genéticos | Datos relativos a las características genéticas heredadas o adquiridas de una persona que proporcionen información única sobre su fisiología o salud, obtenidos en particular del análisis de una muestra biológica. |
| Datos biométricos | Datos obtenidos de un tratamiento técnico específico relativo a características físicas, fisiológicas o conductuales de una persona que permitan su identificación única (p. ej. imágenes faciales o datos dactiloscópicos). |
| Datos relativos a la salud | Relativos a la salud física o mental de una persona, incluida la prestación de servicios de atención sanitaria, que revelen información sobre su estado de salud. |
| Representante | Persona física o jurídica establecida en la Unión, designada por escrito por el responsable o encargado, que los representa en lo relativo a sus obligaciones bajo el Reglamento. |
| Empresa | Persona física o jurídica dedicada a una actividad económica, independientemente de su forma jurídica. |
| Grupo empresarial | Grupo constituido por una empresa que ejerce el control y sus empresas controladas. |
| Normas corporativas vinculantes | Políticas de protección de datos asumidas por un responsable o encargado establecido en un Estado miembro para transferencias de datos a un responsable o encargado en uno o más países terceros, dentro de un grupo empresarial o unión de empresas con actividad económica conjunta. |
| Autoridad de control | Autoridad pública independiente establecida por un Estado miembro. |
| Autoridad de control interesada | Autoridad de control afectada porque el responsable/encargado está establecido en su territorio, porque interesados de su territorio se ven sustancialmente afectados, o porque se ha presentado ante ella una reclamación. |
| Tratamiento transfronterizo | Tratamiento en el contexto de establecimientos en más de un Estado miembro, o tratamiento de un único establecimiento que afecta o podría afectar sustancialmente a interesados en más de un Estado miembro. |
| Objeción pertinente y motivada | Objeción a una propuesta de decisión sobre infracción del Reglamento que demuestre la importancia de los riesgos para los derechos y libertades de los interesados y la libre circulación de datos en la Unión. |
| Servicio de la sociedad de la información | Servicio prestado normalmente a título oneroso, por vía electrónica y a petición del destinatario (también servicios no remunerados si constituyen actividad económica para el prestador). |
| Organización internacional | Organización creada mediante un acuerdo entre dos o más países. |

> [!note] Ampliación (conocimiento general, no viene del PDF)
> No confundir **seudonimización** con **anonimización**: la seudonimización (la única que define el RGPD) sigue siendo dato personal, porque existe una clave o información adicional que permite revertirla — por eso el Reglamento le sigue aplicando. La anonimización real, en cambio, elimina toda posibilidad de reidentificación y saca el dato del ámbito de aplicación del RGPD por completo; el propio Reglamento no la define porque, técnicamente, deja de tratarse de "datos personales".

---

## Figuras que intervienen en la protección de datos

| Figura | Descripción / obligaciones |
|---|---|
| **Responsable del fichero o del tratamiento** | Persona física o jurídica, pública o privada, que decide sola o junto con otros la finalidad y el uso de los datos. Obligaciones: inscribir los ficheros ante el Registro General de Protección de Datos, adoptar las medidas de seguridad necesarias, informar y obtener consentimiento para la recogida de datos. |
| **Encargado de tratamiento** | Persona física o jurídica, autoridad pública o servicio que trata datos por cuenta del responsable, sola o conjuntamente con otros, mediante una relación jurídica que lo vincula con él. |
| **Delegado de Protección de Datos (DPO)** | Responsable de garantizar que se cumple la normativa dentro de la empresa u organización. Informa y asesora al encargado y a los empleados, supervisa el cumplimiento, asesora sobre el impacto en protección de datos y actúa como representante ante la AEPD. Se suprime la obligación de designar un DPO solo por tener más de 250 trabajadores (el criterio es el de los tres supuestos vistos arriba, no el tamaño de plantilla). |
| **Corresponsable de tratamiento** | Entra en juego cuando se determinan los fines y/o los medios del tratamiento "junto con otros". |
| **Responsable de seguridad** | Persona o personas a las que el responsable del fichero ha asignado formalmente la función de coordinar y controlar las medidas de seguridad aplicables por la empresa u organización. Solo obligatoria si existen ficheros de nivel medio y alto. |
| **Usuarios** | Empleados que usan los ficheros de datos personales para introducir nuevos datos, realizar consultas o redactar informes. |
| **Afectado o titular de los datos** | Persona física titular de los datos tratados. Dispone de derechos como conocer la identidad del responsable y la finalidad del tratamiento. |

> [!warning] Parte de esta tabla es del régimen anterior al RGPD
> «Inscribir los ficheros ante el Registro General de Protección de Datos» y el «Responsable de seguridad… solo obligatorio si existen ficheros de nivel medio y alto» vienen de la LO 15/1999 y del RD 1720/2007. Con el RGPD **ya no se inscriben ficheros**: lo que se exige es el **registro de actividades de tratamiento** (art. 30 RGPD, arriba), y tampoco existen los «niveles» básico, medio y alto. Pregunta INAP 2018: «¿sigue siendo obligatoria la inscripción de ficheros a la AEPD?» → **No**.

---

## Reglamento europeo de inteligencia artificial (RIA) y su adaptación en España

> [!complemento] Apartado nuevo · convocatoria TAI 2026 (programa B1-T7), desde la letra de la ley
> El programa de 2026 añade al tema 7 el «Reglamento europeo de inteligencia artificial y su adaptación al ordenamiento jurídico español». La fuente de todo el apartado es el texto oficial:
> - **Reglamento (UE) 2024/1689**, de 13 de junio de 2024 (**[[RIA (Reglamento europeo de inteligencia artificial)|RIA]]**, en inglés *AI Act*), DOUE del 12-07-2024, en vigor desde el **1-08-2024**;
> - **modificado por el Reglamento (UE) 2026/1744** («**[[Ómnibus digital sobre IA (Reglamento (UE) 2026-1744)|Ómnibus digital sobre IA]]**»), DOUE del 24-07-2026, en vigor desde el **27-07-2026**;
> - **RD 729/2023** (Estatuto de la [[AESIA (Agencia Española de Supervisión de Inteligencia Artificial)|AESIA]]) y **RD 817/2023** ([[Entorno controlado de pruebas de IA (sandbox, RD 817-2023)|entorno controlado de pruebas]]);
> - otras normas españolas sobre algoritmos en las Administraciones: **Ley 15/2022**, art. 23, y **Ley 40/2015**, art. 41.
>
> Textos en `examenes/_banco/leyes/` (`RIA`, `OMNIBUSIA`, `AESIA`, `SANDBOXIA`, `LITND`, `LRJSP`). Ojo: el RIA es un **[[Instrumentos jurídicos de la Unión Europea (Reglamento, Directiva, Decisión, Recomendación)|reglamento]]**, igual que el [[RGPD y LOPDGDD|RGPD]]: se aplica directamente en todos los Estados miembros (art. 113) y no hay que transponerlo.

### El enfoque basado en el riesgo

> [!complemento] Conocimiento general de Claude: la «pirámide de riesgo» (no es una expresión del Reglamento)
> El RIA no regula la IA como tecnología, sino sus **usos**, según el riesgo que suponen. Los manuales lo resumen en cuatro niveles; los artículos son los del Reglamento:
>
> | Nivel | Qué pasa | Dónde |
> |---|---|---|
> | Riesgo **inaceptable** | **[[Prácticas de IA prohibidas (art. 5 RIA)\|Prohibido]]** | art. 5 |
> | **[[Sistemas de IA de alto riesgo (RIA)\|Alto]]** riesgo | Permitido con requisitos (gestión de riesgos, datos, documentación técnica, registros, supervisión humana, evaluación de la conformidad…) | arts. 6 a 49, anexos I y III |
> | Riesgo **limitado** | Obligaciones de **transparencia** | art. 50 |
> | Riesgo **mínimo** | Sin obligaciones específicas (códigos de conducta voluntarios) | art. 95 |
>
> Aparte van los **[[Modelo de IA de uso general y riesgo sistémico (RIA)|modelos de IA de uso general]]** (arts. 51 a 56), con un régimen propio y más exigente si tienen **riesgo sistémico**.

### Objeto y ámbito de aplicación (arts. 1 y 2)

> [!complemento] Letra de la ley · arts. 1 y 2 RIA (DOUE) + Ómnibus (art. 1.1 a 1.3)
> **Objeto (art. 1.1)**: «mejorar el funcionamiento del **mercado interior** y promover la adopción de una inteligencia artificial (IA) **centrada en el ser humano y fiable**, garantizando al mismo tiempo un elevado nivel de protección de la **salud, la seguridad y los derechos fundamentales** consagrados en la Carta, incluidos la **democracia, el Estado de Derecho y la protección del medio ambiente**… así como prestar **apoyo a la innovación**».
>
> **Qué establece (art. 1.2)**: a) normas armonizadas para introducir en el mercado, poner en servicio y utilizar sistemas de IA; b) **prohibiciones** de determinadas prácticas; c) **requisitos** para los sistemas de alto riesgo y obligaciones para sus operadores; d) normas de **transparencia**; e) normas para los **modelos de IA de uso general**; f) seguimiento y **vigilancia del mercado**, **gobernanza** y garantía del cumplimiento; g) medidas de **apoyo a la innovación**, con especial atención a las **pymes** y empresas emergentes (el Ómnibus añade a las «**pequeñas empresas de mediana capitalización**»).
>
> **A quién se aplica (art. 2.1)**:
> - a los **proveedores** que introduzcan en el mercado o pongan en servicio sistemas de IA, o modelos de uso general, en la Unión, «con independencia de si dichos proveedores están establecidos o ubicados en la Unión o en un **tercer país**»;
> - a los **responsables del despliegue** establecidos o ubicados en la Unión;
> - a los proveedores y responsables del despliegue de terceros países «cuando los **resultados de salida** generados por el sistema de IA **se utilicen en la Unión**»;
> - a los **importadores y distribuidores**, a los **fabricantes de productos** que lo integren con su nombre o marca y a los **representantes autorizados** de proveedores de fuera de la UE;
> - a las **personas afectadas** ubicadas en la Unión.
>
> **A qué NO se aplica**:
>
> | Exclusión | Art. |
> |---|---|
> | Ámbitos fuera del Derecho de la Unión; no afecta a las competencias de los Estados en **seguridad nacional** | 2.3 |
> | Sistemas usados «**exclusivamente** con fines **militares, de defensa o de seguridad nacional**», sea cual sea la entidad que lo haga | 2.3 |
> | Autoridades de **terceros países** y **organizaciones internacionales** que usen IA en cooperación policial y judicial con la UE, con garantías suficientes | 2.4 |
> | Sistemas o modelos desarrollados y puestos en servicio con la **investigación y el desarrollo científicos como única finalidad** | 2.6 |
> | Investigación, prueba o desarrollo **antes** de introducirlos en el mercado. **Las pruebas en condiciones reales sí están cubiertas** | 2.8 |
> | Responsables del despliegue **personas físicas** en una «actividad **puramente personal de carácter no profesional**» | 2.10 |
> | Sistemas con **licencias libres y de código abierto**, **salvo** que sean de alto riesgo o entren en el art. 5 (prohibidos) o el art. 50 (transparencia) | 2.12 |
>
> Además, el RIA **no afecta** al RGPD ni a las Directivas 2002/58/CE y 2016/680 (2.7; con el Ómnibus, «sin perjuicio de sus artículos **4 bis** y 59») y deja que la UE y los Estados mantengan o introduzcan normas **más favorables a los trabajadores** sobre el uso de IA por los empleadores (2.11).

### Definiciones clave (art. 3)

> [!complemento] Letra de la ley · art. 3 RIA — definiciones (DOUE)
> | Término | Definición literal (resumida solo donde pone «…») |
> |---|---|
> | **Sistema de IA** (3.1) | «un sistema **basado en una máquina** que está diseñado para funcionar con **distintos niveles de autonomía** y que puede mostrar **capacidad de adaptación** tras el despliegue, y que, para objetivos explícitos o implícitos, **infiere** de la información de entrada que recibe la manera de generar resultados de salida, como **predicciones, contenidos, recomendaciones o decisiones**, que pueden influir en entornos físicos o virtuales» |
> | **[[Proveedor vs responsable del despliegue (RIA)\|Proveedor]]** (3.3) | quien «desarrolle un sistema de IA o un modelo de IA de uso general o para el que se desarrolle… y lo introduzca en el mercado o ponga en servicio… **con su propio nombre o marca**, previo pago o gratuitamente» |
> | **Responsable del despliegue** (3.4) | quien «utilice un sistema de IA **bajo su propia autoridad**, salvo cuando su uso se enmarque en una **actividad personal de carácter no profesional**» (el «usuario profesional»; p. ej. una Administración que usa un sistema de IA) |
> | **[[Alfabetización en IA (art. 4 RIA)\|Alfabetización en materia de IA]]** (3.56) | «las capacidades, los conocimientos y la comprensión que permiten a los proveedores, responsables del despliegue y demás personas afectadas… llevar a cabo un **despliegue informado** de los sistemas de IA y tomar conciencia de las oportunidades y los riesgos…» |
> | **Modelo de IA de uso general** (3.63) | modelo «que presenta un **grado considerable de generalidad** y es capaz de realizar de manera competente una gran variedad de tareas distintas… y que puede integrarse en diversos sistemas o aplicaciones posteriores», salvo los usados solo para investigación, desarrollo o prototipos antes de comercializarse |
> | **Sistema de IA de uso general** (3.66) | «un sistema de IA basado en un modelo de IA de uso general y que puede servir para diversos fines» |
>
> Trampa típica: el RIA no habla de «usuario» sino de **responsable del despliegue**, y el que «desarrolla y comercializa con su nombre» es el **proveedor**.

### Alfabetización en IA (art. 4)

> [!complemento] Letra de la ley · art. 4 RIA en la redacción del Ómnibus (Reglamento 2026/1744, art. 1.5)
> - **Texto original (2024)**: proveedores y responsables del despliegue adoptarán medidas «para **garantizar** que, en la mayor medida posible, su personal… tengan un **nivel suficiente** de alfabetización en materia de IA».
> - **Texto vigente (desde el 27-07-2026)**: «adoptarán medidas para **apoyar la promoción** de la alfabetización en materia de IA de su personal…». Y añade: «Esta obligación **no exige** que… garanticen un **nivel específico** de alfabetización en materia de IA de ninguna persona en particular».
> - 4.2: la Comisión y los Estados miembros apoyarán ese esfuerzo, «en particular de las **pymes**»; 4.3: el **[[Oficina de IA y Consejo Europeo de IA|Consejo de IA]]** adoptará recomendaciones.
>
> Si te preguntan por el «nivel suficiente», es la redacción **antigua**. La ley aplicable es la vigente el día del examen (norma común 11.1 de la convocatoria).

### Prácticas de IA prohibidas (art. 5)

> [!complemento] Letra de la ley · art. 5.1 RIA (DOUE) + letras añadidas por el Ómnibus
> «Quedan **prohibidas** las siguientes prácticas de IA» (introducir en el mercado, poner en servicio o utilizar):
>
> | Letra | Qué se prohíbe | Excepción o matiz literal |
> |---|---|---|
> | a) | **Técnicas subliminales** o deliberadamente **manipuladoras o engañosas** que alteren sustancialmente el comportamiento y provoquen «perjuicios considerables» | — |
> | b) | Explotar **vulnerabilidades** derivadas de la «**edad o discapacidad**, o de una situación social o económica específica» | — |
> | **b bis)** *(Ómnibus)* | Generar o manipular imágenes, vídeos o audios realistas de las **partes íntimas** de una persona identificable o de esa persona en **actividades sexualmente explícitas** sin su consentimiento | Aplicable desde el **2-12-2026** |
> | **b ter)** *(Ómnibus)* | Generar o manipular **material de abuso sexual infantil** (Directiva 2011/93/UE) | Aplicable desde el **2-12-2026** |
> | c) | **Puntuación ciudadana** (*social scoring*): evaluar o clasificar a personas por su comportamiento social o rasgos de personalidad con trato perjudicial injustificado o en contextos ajenos | — |
> | d) | Predecir el riesgo de que alguien **cometa un delito** «basándose **únicamente** en la elaboración del perfil» o en rasgos de su personalidad | No se aplica si apoya una valoración humana basada en «hechos objetivos y verificables» |
> | e) | Crear o ampliar bases de datos de **reconocimiento facial** mediante la «**extracción no selectiva** de imágenes faciales de internet o de circuitos cerrados de televisión» | — |
> | f) | **Inferir emociones** en los **lugares de trabajo** y en los **centros educativos** | Salvo «por motivos **médicos o de seguridad**» |
> | g) | **Categorización biométrica** para deducir **raza, opiniones políticas, afiliación sindical, convicciones religiosas o filosóficas, vida sexual u orientación sexual** | No incluye el etiquetado o filtrado de conjuntos de datos lícitos ni el ámbito de la garantía del cumplimiento del Derecho |
> | h) | **Identificación biométrica remota «en tiempo real»** en espacios de acceso público con fines policiales | Solo si es estrictamente necesaria para: i) buscar **víctimas** de secuestro, trata o explotación sexual y **personas desaparecidas**; ii) prevenir una amenaza inminente para la vida o un **atentado terrorista**; iii) localizar a un sospechoso de los delitos del anexo II castigados con pena máxima de **al menos cuatro años** |
>
> Las prohibiciones (capítulos I y II) se aplican desde el **2 de febrero de 2025** (art. 113.a).

### Sistemas de IA de alto riesgo (art. 6 y anexo III)

> [!complemento] Letra de la ley · art. 6 y anexo III RIA (DOUE)
> **Dos vías** para ser de alto riesgo:
> 1. **Art. 6.1 (productos)**: el sistema es **componente de seguridad** de un producto regulado por la legislación de armonización del **anexo I** (máquinas, juguetes, productos sanitarios…), o es él mismo ese producto, **y** ese producto necesita una **evaluación de la conformidad de terceros**.
> 2. **Art. 6.2 (usos)**: los sistemas del **anexo III**. Hay **8 ámbitos**:
>
> | Anexo III | Ámbito |
> |---|---|
> | 1 | **Biometría** (identificación biométrica remota, categorización biométrica, reconocimiento de emociones) |
> | 2 | **Infraestructuras críticas** (componentes de seguridad de infraestructuras digitales críticas, tráfico rodado, agua, gas, calefacción, electricidad) |
> | 3 | **Educación y formación profesional** (admisión, evaluación, vigilancia en exámenes) |
> | 4 | **Empleo**, gestión de los trabajadores y acceso al autoempleo (contratación y selección; decisiones sobre la **promoción o rescisión** de relaciones laborales; supervisar el rendimiento) |
> | 5 | Acceso a **servicios privados esenciales** y a **servicios y prestaciones públicos esenciales** (admisibilidad para **prestaciones públicas**, **solvencia** y calificación crediticia, seguros de vida y salud, clasificación de **llamadas de emergencia**) |
> | 6 | **Garantía del cumplimiento del Derecho** (uso policial) |
> | 7 | **Migración, asilo y control fronterizo** |
> | 8 | **Administración de justicia y procesos democráticos** |
>
> **Excepción (6.3)**: un sistema del anexo III **no** es de alto riesgo si no plantea un riesgo importante, por ejemplo cuando hace «una **tarea de procedimiento limitada**», mejora una actividad humana ya realizada, detecta patrones sin sustituir la valoración humana o hace una **tarea preparatoria**. **Pero** es **siempre** de alto riesgo si hace **elaboración de perfiles** de personas físicas.
>
> **[[Evaluación de impacto relativa a los derechos fundamentales (art. 27 RIA)|Evaluación de impacto relativa a los derechos fundamentales]] (art. 27)**: antes de desplegar un sistema de alto riesgo del art. 6.2 (salvo los de infraestructuras críticas), la hacen los responsables del despliegue que sean **organismos de Derecho público** o **entidades privadas que prestan servicios públicos**, y los que evalúen la solvencia o fijen precios de seguros de vida y salud (anexo III, 5.b y 5.c). Si ya se hizo una **EIPD** del RGPD (art. 35), se puede remitir a ella (art. 27.4, redacción del Ómnibus). No confundir con la [[Evaluación de Impacto relativa a la Protección de Datos (EIPD)|EIPD]].

### Requisitos de los sistemas de alto riesgo (arts. 8 a 15)

> [!complemento] Letra de la ley · capítulo III, sección 2 RIA (DOUE) + Ómnibus (art. 1.9 y 1.10)
> Los sistemas de alto riesgo «cumplirán los requisitos establecidos en la presente sección, teniendo en cuenta sus finalidades previstas, así como el **estado actual de la técnica** generalmente reconocido» (art. 8.1). Los requisitos son los de los arts. 9 a 15:
>
> | Art. | Requisito | Lo que dice la ley |
> |---|---|---|
> | 9 | **Sistema de gestión de riesgos** | «proceso **iterativo continuo** planificado y ejecutado durante **todo el ciclo de vida**». Etapas: a) determinar y analizar los riesgos conocidos y previsibles; b) estimarlos y evaluarlos, también ante un «**uso indebido razonablemente previsible**»; c) evaluar otros riesgos con los datos de la **vigilancia poscomercialización** (art. 72); d) adoptar medidas. Hay que fijarse en si afecta a **menores de dieciocho años** y otros colectivos vulnerables (9.9) |
> | 10 | **Datos y gobernanza de datos** | Los conjuntos de **entrenamiento, validación y prueba** serán «pertinentes, suficientemente **representativos** y, en la mayor medida posible, **carecerán de errores** y estarán **completos**» (10.3), y se examinarán y corregirán los **sesgos** (10.2 f y g). El tratamiento de categorías especiales de datos para corregir sesgos estaba en el 10.5: el Ómnibus **suprime el 10.5** y lo pasa al **art. 4 bis** |
> | 11 | **Documentación técnica** | Se elabora **antes** de la introducción en el mercado o puesta en servicio y se mantiene actualizada; como mínimo, lo del **anexo IV**. Las pymes y, con el Ómnibus, las pequeñas empresas de mediana capitalización pueden usar un **formulario simplificado** |
> | 12 | **Conservación de registros** | Permitirán técnicamente el «**registro automático de acontecimientos**» («**archivos de registro**») a lo largo de todo el ciclo de vida, para la **trazabilidad** |
> | 13 | **Transparencia** y comunicación de información a los responsables del despliegue | Transparencia suficiente para que el responsable del despliegue «**interprete y use correctamente** sus resultados de salida»; van acompañados de **instrucciones de uso** |
> | 14 | **Supervisión humana** | Podrán «ser vigilados de manera efectiva por **personas físicas**», con herramientas de **interfaz humano-máquina**. La persona debe poder: entender sus capacidades y limitaciones; ser consciente del «**sesgo de automatización**» (confiar en exceso en los resultados); interpretarlos; **decidir no usarlo** o descartar o revertir sus resultados; e **interrumpirlo** «pulsando un **botón de parada**» (14.4) |
> | 15 | **Precisión, solidez y ciberseguridad** | Nivel adecuado durante todo el ciclo de vida. Solidez con **redundancia técnica** («copias de seguridad o planes de prevención contra fallos»); si siguen aprendiendo, evitar los **bucles de retroalimentación**; ciberseguridad frente al «**envenenamiento de datos**», el «**envenenamiento de modelos**», los «**ejemplos adversarios**» o «evasión de modelos» y los ataques a la confidencialidad (15.5) |
>
> **Identificación biométrica remota** (anexo III, 1.a): no se toma ninguna decisión basada en la identificación «salvo si **al menos dos personas físicas**… han verificado y confirmado por separado dicha identificación» (14.5). No se exige en policía, migración, control fronterizo o asilo si el Derecho lo considera desproporcionado.

> [!tip] Truco (de Claude) para los 7 requisitos, en el orden de la vida del sistema
> **Antes de construirlo**: riesgos (9) y datos (10) · **El papeleo**: documentación (11) y registros (12) · **Al usarlo**: transparencia (13) y supervisión humana (14) · **Cómo funciona**: precisión, solidez y ciberseguridad (15).
> Trampa: la supervisión humana (art. 14) es un **requisito del sistema** que diseña el proveedor; el **responsable del despliegue** es quien la encarga a personas con «competencia, formación y autoridad» (art. 26.2).

### Obligaciones de los proveedores y de los responsables del despliegue (arts. 16, 26, 43 a 49, 71 y 73)

> [!complemento] Letra de la ley · capítulo III, secciones 3 y 5, y arts. 71 y 73 RIA (DOUE)
> **Proveedor de un sistema de alto riesgo (art. 16)**: cumplir los requisitos de la sección 2; poner en el sistema su **nombre, marca y dirección de contacto**; tener un **sistema de gestión de la calidad** (art. 17); conservar la documentación (art. 18) y los archivos de registro que controle (art. 19); someterlo a la **evaluación de la conformidad** (art. 43) **antes** de introducirlo en el mercado; redactar la **declaración UE de conformidad** (art. 47); poner el **marcado CE** (art. 48); **registrarlo** (art. 49.1); adoptar medidas correctoras; demostrar la conformidad si lo pide la autoridad; y cumplir los requisitos de **accesibilidad** (Directivas 2016/2102 y 2019/882).
>
> **Responsable del despliegue de un sistema de alto riesgo (art. 26)**:
>
> | Obligación | Apdo. |
> |---|---|
> | Usarlo **con arreglo a las instrucciones de uso** | 26.1 |
> | Encargar la **supervisión humana** a personas físicas con «la **competencia, la formación y la autoridad** necesarias» | 26.2 |
> | Que los **datos de entrada** sean pertinentes y suficientemente representativos, si los controla | 26.4 |
> | Vigilar su funcionamiento; si presenta un riesgo, informar al proveedor y a la autoridad de vigilancia del mercado y **suspender su uso**; los **incidentes graves**, primero al proveedor | 26.5 |
> | Conservar los archivos de registro que controle «de **al menos seis meses**» | 26.6 |
> | Si es **empleador**: informar a los **representantes de los trabajadores** y a los trabajadores afectados **antes** de usarlo en el lugar de trabajo | 26.7 |
> | Si es **autoridad pública**: registrarse (art. 49) y **no usar** un sistema que no esté en la **base de datos de la UE**, informando al proveedor o distribuidor | 26.8 |
> | Identificación biométrica remota **en diferido** (búsqueda de un sospechoso): pedir autorización a una autoridad **judicial o administrativa** antes o, como mucho, en **cuarenta y ocho horas** | 26.10 |
> | Si toma o ayuda a tomar **decisiones sobre personas físicas** (anexo III): **informarles** de que están expuestas a un sistema de alto riesgo | 26.11 |
>
> **Evaluación de la conformidad (art. 43)**:
> - **Anexo III, punto 1 (biometría)**: si el proveedor aplicó las normas armonizadas o especificaciones comunes, elige entre **control interno (anexo VI)** o evaluación con **organismo notificado (anexo VII)**; si no las aplicó, **anexo VII** obligatorio.
> - **Anexo III, puntos 2 a 8**: «control interno a que se refiere el **anexo VI**, que **no contempla la participación de un organismo notificado**».
> - **Anexo I, sección A** (productos): el procedimiento de su propia legislación de producto, que incluye los requisitos del RIA.
> - Toda **modificación sustancial** obliga a una evaluación nueva (43.4); los cambios ya previstos por el proveedor en la evaluación inicial no lo son.
>
> **Certificados (art. 44.2)**: validez máxima de **cinco años** (anexo I) o **cuatro años** (anexo III), prorrogables por los mismos periodos tras una nueva evaluación.
> **Declaración UE de conformidad (art. 47)**: por escrito, **legible por máquina**, con firma **electrónica o manuscrita**, una por sistema, a disposición de las autoridades **diez años**. Con ella el proveedor «asumirá la responsabilidad» del cumplimiento.
> **Marcado CE (art. 48)**: «visible, legible e indeleble»; si el sistema se proporciona digitalmente, **marcado CE digital**; si interviene un organismo notificado, va seguido de su **número de identificación**.
>
> **Registro (art. 49) y base de datos de la UE (art. 71)**:
> - El **proveedor** registra el sistema y a sí mismo **antes** de introducir en el mercado un sistema del **anexo III**, salvo los del **punto 2** (infraestructuras críticas), que se registran **a nivel nacional** (49.1 y 49.5). También registra los que él mismo ha concluido que **no son de alto riesgo** por el art. 6.3 (49.2).
> - Los responsables del despliegue que sean **autoridades públicas** se registran y registran su **utilización** (49.3).
> - Policía, migración, asilo y fronteras (anexo III, puntos 1, 6 y 7): en una «**sección segura no pública**» (49.4).
> - La base de datos la crea y mantiene la **Comisión** con los Estados; lo registrado según el art. 49 es **público**, fácil de consultar y **legible por máquina** (71.1 y 71.4), salvo la sección no pública.
>
> **Incidentes graves (art. 73)**: el **proveedor** los notifica a la **autoridad de vigilancia del mercado** del Estado donde se produjo:
>
> | Caso | Plazo máximo desde que se conoce |
> |---|---|
> | General | **15 días** |
> | Infracción generalizada o alteración grave e irreversible de **infraestructuras críticas** (art. 3.49.b) | **2 días** |
> | **Fallecimiento** de una persona | **10 días** |
>
> Se puede enviar primero una notificación incompleta y después la completa (73.5).

### Transparencia (art. 50) y modelos de uso general (arts. 51 a 56)

> [!complemento] Letra de la ley · arts. 50 y 51 RIA (DOUE)
> **Art. 50 (riesgo «limitado»)**:
> - 50.1: el **proveedor** garantiza que las personas sepan que **están interactuando con un sistema de IA** (p. ej. un chatbot), salvo que resulte evidente.
> - 50.2: los resultados de IA que generan **contenido sintético** de audio, imagen, vídeo o texto deben ir **marcados en un formato legible por máquina** para detectar que son artificiales. El Ómnibus da de plazo hasta el **2-12-2026** a los sistemas que ya estaban en el mercado antes del 2-08-2026 (art. 111.4).
> - 50.3: quien despliega un sistema de **reconocimiento de emociones** o de **categorización biométrica** informa a las personas expuestas.
> - 50.4: quien despliega un sistema que genera una **ultrasuplantación** (*deepfake*) hace público que el contenido es artificial (en obras manifiestamente creativas, satíricas o de ficción, basta con indicar que existe).
>
> **Art. 51 (riesgo sistémico)**: se **presume** que un modelo de uso general tiene «capacidades de gran impacto» cuando el cálculo usado para entrenarlo es «superior a **10^25**» operaciones de coma flotante (**FLOP**). La Comisión puede cambiar el umbral mediante actos delegados.

> [!complemento] Letra de la ley · arts. 53 a 56 y 101 RIA (DOUE) + Ómnibus (art. 1.21)
> **Todos los proveedores de modelos de uso general (art. 53.1)**:
> - a) **documentación técnica** del modelo (entrenamiento, pruebas y resultados; **anexo XI**) para la **Oficina de IA** y las autoridades nacionales;
> - b) información y documentación para los **proveedores que integren el modelo** en sus sistemas (**anexo XII**);
> - c) directrices para cumplir los **derechos de autor**, incluida la **reserva de derechos** de la Directiva 2019/790;
> - d) un **resumen público** «suficientemente detallado» del **contenido usado para el entrenamiento**, con el modelo de la Oficina de IA.
>
> **Código abierto (53.2)**: si el modelo tiene licencia libre y de código abierto y publica sus parámetros (incluidos los **pesos**), queda exento de las letras **a) y b)**, pero **no** de c) y d). La excepción **no vale** para los modelos **con riesgo sistémico**.
>
> **Proveedores de fuera de la UE (art. 54)**: nombran por mandato escrito un **representante autorizado** establecido en la Unión, que conserva la documentación **diez años**.
>
> **Además, con riesgo sistémico (art. 55.1)**: a) evaluar el modelo, con **pruebas de simulación de adversarios**; b) evaluar y mitigar los riesgos sistémicos a escala de la Unión; c) comunicar **incidentes graves** a la **Oficina de IA**; d) un nivel adecuado de **ciberseguridad** del modelo y de su infraestructura física.
>
> **Códigos de buenas prácticas (art. 56)**: los fomenta la **Oficina de IA**. Sirven para **demostrar** que se cumplen los arts. 53 y 55 «hasta que se publique una **norma armonizada**» (53.4 y 55.2). La Comisión evalúa si son adecuados, teniendo en cuenta el dictamen del Consejo de IA (56.6, redacción del Ómnibus).
>
> **Multas a los proveedores de modelos de uso general (art. 101)**: las impone la **Comisión**, hasta el **3 %** del volumen de negocios mundial o **15 000 000 €**, «si esta cifra es **superior**».

### Derechos de las personas afectadas (arts. 85 a 87)

> [!complemento] Letra de la ley · arts. 85, 86 y 87 RIA (DOUE)
> | Derecho | Quién y ante quién | Art. |
> |---|---|---|
> | **Reclamación** | «toda persona física o jurídica» que crea que se ha infringido el RIA, ante la **autoridad de vigilancia del mercado** | 85 |
> | **Explicación** de decisiones individuales | Quien se vea afectado por una decisión del **responsable del despliegue** basada en un sistema de alto riesgo del **anexo III** (salvo el punto 2), que produzca **efectos jurídicos** o le afecte considerablemente y perjudique su salud, seguridad o derechos fundamentales. Tiene derecho a «explicaciones **claras y significativas** acerca del **papel que el sistema de IA ha tenido** en el proceso de toma de decisiones y los **principales elementos de la decisión** adoptada» | 86 |
> | Protección de los **denunciantes** | Se aplica la **Directiva (UE) 2019/1937** | 87 |
>
> No confundir con el **art. 22 RGPD**: este da derecho a **no ser objeto** de una decisión basada **únicamente** en el tratamiento automatizado (con excepciones: contrato, ley o **consentimiento explícito**) y, en esos casos, como mínimo a obtener **intervención humana**, expresar el punto de vista e impugnar la decisión. El art. 86 RIA no prohíbe la decisión: da derecho a que **te la expliquen**.

### Gobernanza, sanciones y calendario

> [!complemento] Letra de la ley · arts. 64, 65, 70, 99 y 113 RIA (DOUE) + Ómnibus
> **Gobernanza:**
>
> | Órgano | Qué es | Dónde |
> |---|---|---|
> | **Oficina de IA** | De la **Comisión**: a través de ella la Comisión «desarrollará los conocimientos especializados y las capacidades de la Unión en el ámbito de la IA» | art. 64 |
> | **Consejo Europeo de IA** («Consejo de IA») | **Un representante por Estado miembro**, designado por **3 años renovable una vez**; el **Supervisor Europeo de Protección de Datos** es **observador**; la Oficina de IA asiste sin voto | art. 65 |
> | **Autoridades nacionales competentes** | Cada Estado designa al menos una **autoridad notificante** y una **autoridad de vigilancia del mercado**; esta última es el **punto de contacto único** | art. 70 |
>
> **Multas** (art. 99; en empresas, la cuantía mayor de las dos):
>
> | Infracción | Hasta | O, si es empresa, hasta |
> |---|---|---|
> | Prácticas **prohibidas** (art. 5) | **35 000 000 €** | **7 %** del volumen de negocios mundial anual |
> | Otras obligaciones de operadores y organismos notificados | **15 000 000 €** | **3 %** |
> | Información **inexacta, incompleta o engañosa** a organismos notificados o autoridades | **7 500 000 €** | **1 %** |
>
> En las **pymes** se aplica la **menor** de las dos cuantías (art. 99.6). El Ómnibus extiende lo mismo a las «**pequeñas empresas de mediana capitalización**» (99.6 bis).
>
> **Calendario** (art. 113, con el Ómnibus):
>
> | Fecha | Qué |
> |---|---|
> | 1-08-2024 | Entrada en vigor («a los **veinte días** de su publicación») |
> | **2-02-2025** | Capítulos I y II: disposiciones generales (alfabetización) y **prácticas prohibidas** |
> | 2-08-2025 | Cap. III sección 4 (autoridades notificantes y organismos notificados), cap. V (**modelos de uso general**), cap. VII (**gobernanza**) y cap. XII (**sanciones**, salvo el art. 101) |
> | 2-08-2026 | Aplicación general (p. ej. transparencia del art. 50) |
> | 2-12-2026 | Nuevas prohibiciones b bis) y b ter); marcado del art. 50.2 para sistemas anteriores |
> | **2-12-2027** | Alto riesgo del **anexo III** (antes del Ómnibus: 2-08-2026) |
> | **2-08-2028** | Alto riesgo del **art. 6.1 / anexo I** (antes del Ómnibus: 2-08-2027) |
> | 2-08-2030 | Sistemas de alto riesgo de **autoridades públicas** ya en el mercado (art. 111.2) |

### Adaptación al ordenamiento español

> [!complemento] Letra de la ley · RD 729/2023 (Estatuto de la AESIA) y RD 817/2023 (BOE)
> **AESIA** (Agencia Española de Supervisión de Inteligencia Artificial), RD 729/2023, de 22 de agosto:
> - **Naturaleza** (art. 1): «entidad de derecho público» regulada en los arts. **108 bis a 108 sexies de la Ley 40/2015**, es decir, una **Agencia Estatal**, con personalidad jurídica pública, patrimonio propio y autonomía de gestión. El texto la adscribe al entonces «Ministerio de Asuntos Económicos y Transformación Digital, a través de la **Secretaría de Estado de Digitalización e Inteligencia Artificial**».
> - **Sede** (art. 2): **A Coruña** (edificio La Terraza).
> - **Fines** (art. 4): **supervisión, asesoramiento, concienciación y formación** para aplicar bien la normativa de IA y, «más concretamente, de los **algoritmos**», además de **inspección, comprobación y sanción**, sin perjuicio de las competencias de Sanidad, la AEMPS, Trabajo y la Inspección de Trabajo.
>
> **Entorno controlado de pruebas** (*sandbox*), RD 817/2023, de 8 de noviembre: se ensaya el cumplimiento de requisitos por sistemas de IA de riesgo, y regula cómo se eligen los sistemas y las entidades participantes (art. 1). El RIA obliga a que cada Estado tenga **al menos uno** a escala nacional (art. 57.1); el Ómnibus retrasa la fecha a más tardar el **2-08-2027**.

> [!complemento] Letra de la ley · otras normas españolas vigentes sobre IA y algoritmos en las Administraciones (BOE)
> **Ley 15/2022, integral para la igualdad de trato y la no discriminación, art. 23 «Inteligencia Artificial y mecanismos de toma de decisión automatizados»**:
> 1. «En el marco de la **Estrategia Nacional de Inteligencia Artificial**, de la **Carta de Derechos Digitales** y de las iniciativas europeas», las Administraciones públicas **favorecerán** mecanismos para que los algoritmos que usen para tomar decisiones tengan en cuenta «criterios de **minimización de sesgos, transparencia y rendición de cuentas**, siempre que sea factible técnicamente». Estos mecanismos incluyen su **diseño y datos de entrenamiento** y abordan su **potencial impacto discriminatorio**; para ello se promoverán **evaluaciones de impacto** del posible sesgo discriminatorio.
> 2. En los algoritmos de toma de decisiones, las Administraciones «**priorizarán la transparencia** en el diseño y la implementación y la **capacidad de interpretación** de las decisiones».
> 3. Las Administraciones públicas **y las empresas** promoverán una IA «**ética, confiable y respetuosa con los derechos fundamentales**», siguiendo las recomendaciones de la UE.
> 4. «Se promoverá un **sello de calidad de los algoritmos**».
>
> **Ley 40/2015 (LRJSP), art. 41 «[[Actuación administrativa automatizada]]»**: es «cualquier acto o actuación realizada **íntegramente a través de medios electrónicos** por una Administración Pública en el marco de un procedimiento administrativo y en la que **no haya intervenido de forma directa un empleado público**». Antes hay que fijar el órgano competente para las especificaciones, programación, mantenimiento, supervisión, control de calidad y, en su caso, **auditoría del sistema y de su código fuente**, y el órgano **responsable a efectos de impugnación**. Ver también [[B1 - T9.1 INSTRUMENTOS DE ACCESO|B1-T9.1]] (sello electrónico y CSV).
>
> Trampa: la Ley 15/2022 usa verbos de **fomento** («favorecerán», «priorizarán», «promoverán»), no de obligación; las obligaciones exigibles de los sistemas de IA están en el RIA.

> [!complemento] Conocimiento general de Claude: no hay ley española de IA, el proyecto caducó (comprobado en la ficha del Congreso el 08-12-2026)
> El **Proyecto de Ley Orgánica para el buen uso y la gobernanza de la inteligencia artificial** (expediente **121/000096**, del Gobierno) se presentó el 28-05-2026 y se publicó en el BOCG el **12-06-2026**. Regulaba el **régimen sancionador** español del RIA, los espacios controlados de pruebas y el uso de la IA en el sector público estatal (p. ej. un inventario de sistemas de IA usados en procedimientos administrativos). Se quedó en la fase de enmiendas: la ficha oficial dice «**Concluido - (Caducado)**» desde el **06-10-2026** (caducidad publicada en el BOCG D-610 del 04-11-2026). La ficha no dice el motivo. Por tanto, **no hay ley española general de IA**: la adaptación vigente es el RIA (aplicación directa) más los RD 729/2023 y 817/2023. Si se presenta y aprueba una ley nueva antes del examen, hay que añadirla, porque cuenta la ley vigente el día del examen.
>
> Además, las Administraciones deben tener en cuenta el ENS ([[B1 - T8 ACCESO ELECTRONICO, ENS Y ENI|B1-T8]]) y la protección de datos al usar IA: el RIA no desplaza al RGPD (art. 2.7). El Ómnibus añade el **art. 4 bis**, que permite tratar **categorías especiales de datos** solo si es «estrictamente necesario» para **detectar y corregir sesgos**, y con garantías.

---

## 🔑 Resumen ultra-rápido

- Marco normativo: RGPD 2016/679 (aplicación directa UE) + LO 3/2018 (adapta a España, art. 18 CE, añade derechos digitales).
- Principios del tratamiento: licitud/lealtad/transparencia, limitación de la finalidad, minimización, exactitud, limitación del plazo de conservación, integridad/confidencialidad, responsabilidad proactiva.
- Licitud: basta 1 de 6 condiciones (consentimiento, contrato, obligación legal, intereses vitales, interés público, interés legítimo del responsable).
- Categorías especiales (origen étnico/racial, ideología, religión, sindicación, salud, vida sexual, datos genéticos/biométricos): prohibidas salvo excepciones tasadas; el solo consentimiento no basta si la finalidad principal es identificar esos rasgos.
- Derechos (SOPLAR): Supresión, Oposición, Portabilidad, Limitación, Acceso, Rectificación. Plazo general de respuesta: 1 mes, prorrogable 2, gratuito.
- Responsable: cumple y demuestra cumplimiento. Encargado: actúa por contrato y solo por instrucciones del responsable (salvo obligación legal).
- Registro de actividades de tratamiento: obligatorio salvo empresas <250 empleados sin riesgo/no ocasional/categorías especiales/datos penales.
- Violación de seguridad: notificar a la autoridad de control en máx. 72 h; comunicar al interesado si hay alto riesgo.
- EIPD obligatoria si hay alto riesgo; consulta previa a la autoridad si persiste el riesgo (respuesta en 8 semanas).
- DPO obligatorio: autoridad pública, observación sistemática a gran escala, o categorías especiales/datos penales a gran escala. Comunicación a AEPD en 10 días. Independencia e inviolabilidad en sus funciones.
- Multas: 10 M€ / 2% (obligaciones responsable-encargado-certificación-autoridad) o 20 M€ / 4% (principios, derechos, transferencias internacionales) — se aplica la mayor cuantía.
- Consentimiento del menor: válido a partir de los 14 años (LO 3/2018; el RGPD por defecto marca 16, pero permite bajar hasta 13).
- Videovigilancia: supresión en 1 mes salvo prueba de un ilícito; prohibida en vestuarios, aseos, comedores.
- Sistemas de información crediticia: máximo 5 años desde el vencimiento del incumplimiento.
- Derechos digitales (Título X LO 3/2018): neutralidad de Internet, acceso universal, educación digital, protección de menores, olvido en buscadores y RRSS, testamento digital, desconexión digital laboral, geolocalización laboral, entre otros.
- AEPD: autoridad independiente, Ente de Derecho Público, relación con el Gobierno vía Ministerio de Justicia, Presidente con mandato de 5 años renovable una vez.
- Figuras: Responsable, Encargado, DPO, Corresponsable, Responsable de seguridad, Usuarios, Afectado.
- 🧩 Fallecidos (art. 3 LOPDGDD): familiares o de hecho y herederos piden acceso, rectificación o supresión, salvo prohibición expresa (los herederos conservan lo patrimonial); designados expresamente; menores → representantes legales o Ministerio Fiscal; discapacidad → quienes presten apoyo.
- 🧩 Testamento digital (art. 96) = acceso a contenidos de prestadores de servicios de la sociedad de la información sobre fallecidos; mismo esquema + albacea testamentario; perfiles en redes: mantener o eliminar sin dilación.
- 🧩 Art. 79: los derechos de la CE y de los tratados son plenamente aplicables en Internet; los prestadores contribuyen a garantizarlos. Título X = arts. 79–97 (no incluye «igualdad y no discriminación en el entorno digital»).
- 🧩 Art. 32.1 RGPD: seudonimización y cifrado; confidencialidad, integridad, disponibilidad y **resiliencia**; restaurar el acceso; verificación periódica.
- 🧩 DPD obligatorio también en la lista del art. 34 LOPDGDD (colegios profesionales, centros docentes y universidades, banca, seguros, energía, centros sanitarios —no el profesional sanitario individual—, juego online, seguridad privada, federaciones con menores…). Comunicación en 10 días.
- 🧩 Prescripción: infracciones muy graves 3 años, graves 2, leves 1 (arts. 72–74); sanciones ≤ 40.000 € 1 año, 40.001–300.000 € 2 años, > 300.000 € 3 años (art. 78).
- 🧩 Ya no se inscriben ficheros en la AEPD (régimen LO 15/1999): ahora hay registro de actividades de tratamiento.
- 🧩 RIA = Reglamento (UE) 2024/1689, aplicación directa; modificado por el Ómnibus 2026/1744 (en vigor 27-07-2026). Regula usos según el riesgo: prohibidos (art. 5), alto riesgo (art. 6, anexos I y III), transparencia (art. 50), mínimo.
- 🧩 Sistema de IA (art. 3.1): basado en una máquina, con distintos niveles de autonomía, que **infiere** cómo generar predicciones, contenidos, recomendaciones o decisiones. Proveedor = desarrolla y comercializa con su nombre; responsable del despliegue = lo usa bajo su autoridad (no uso personal).
- 🧩 Alfabetización (art. 4): hoy «apoyar la promoción», sin exigir un nivel concreto («nivel suficiente» era la redacción de 2024).
- 🧩 Prohibidos (art. 5): subliminales/manipuladoras, explotar vulnerabilidades, deepfakes sexuales y abuso infantil (b bis/b ter, Ómnibus), puntuación ciudadana, predicción de delitos solo por perfil, scraping facial no selectivo, emociones en trabajo y educación (salvo médico/seguridad), categorización biométrica sensible, identificación biométrica remota en tiempo real policial (salvo víctimas/desaparecidos, amenaza o terrorismo, sospechosos de delitos con ≥ 4 años).
- 🧩 Alto riesgo: anexo I (componente de seguridad + evaluación de terceros) o anexo III (8 ámbitos: biometría, infraestructuras críticas, educación, empleo, servicios esenciales, policía, migración, justicia y procesos democráticos); siempre alto riesgo si hace perfiles. Evaluación de impacto en derechos fundamentales (art. 27): organismos públicos y privados con servicios públicos.
- 🧩 Riesgo sistémico: > 10^25 FLOP de entrenamiento (art. 51.2). Transparencia: avisar de que hablas con una IA, marcar contenido sintético, avisar de deepfakes.
- 🧩 Multas RIA: 35 M€ / 7 % (prohibidas), 15 M€ / 3 % (otras), 7,5 M€ / 1 % (información inexacta); pymes, la menor. Consejo de IA: un representante por Estado, 3 años renovable una vez; Oficina de IA en la Comisión.
- 🧩 Fechas: prohibiciones 2-02-2025; uso general y gobernanza 2-08-2025; general 2-08-2026; alto riesgo anexo III 2-12-2027 y anexo I 2-08-2028 (Ómnibus).
- 🧩 Ámbito (art. 2): proveedores aunque estén fuera de la UE, y terceros países si el resultado se usa en la UE. No se aplica a: fines exclusivamente militares, de defensa o de seguridad nacional; I+D científica como única finalidad; investigación previa al mercado (las pruebas en condiciones reales sí entran); uso personal no profesional; código abierto, salvo alto riesgo, art. 5 o art. 50.
- 🧩 Requisitos de alto riesgo (arts. 9-15): gestión de riesgos (iterativa, todo el ciclo de vida), datos (representativos, sin errores, completos, sin sesgos), documentación técnica (anexo IV, antes del mercado), registros automáticos (logs), transparencia e instrucciones de uso, supervisión humana (sesgo de automatización, botón de parada; biometría: 2 personas verifican), precisión, solidez y ciberseguridad (envenenamiento de datos y modelos, ejemplos adversarios).
- 🧩 Proveedor (art. 16): gestión de la calidad, evaluación de la conformidad, declaración UE (10 años, legible por máquina), marcado CE, registro en la base de datos de la UE. Conformidad (art. 43): anexo III 2-8 = control interno (anexo VI), sin organismo notificado; biometría puede requerir anexo VII. Certificados: 5 años (anexo I), 4 años (anexo III).
- 🧩 Responsable del despliegue (art. 26): seguir las instrucciones, supervisión humana con competencia, formación y autoridad, logs al menos 6 meses, avisar a los trabajadores antes de usarlo, informar a las personas afectadas (anexo III), autoridades públicas: registrarse y no usar sistemas sin registrar. Biometría en diferido: autorización en 48 h.
- 🧩 Incidentes graves (art. 73): 15 días; 2 días (infraestructuras críticas o infracción generalizada); 10 días (fallecimiento).
- 🧩 Uso general (art. 53): documentación técnica, información a integradores, derechos de autor, resumen público del entrenamiento; código abierto exento solo de documentación e información, salvo riesgo sistémico. Riesgo sistémico (art. 55): simulación de adversarios, mitigar riesgos, incidentes a la Oficina de IA, ciberseguridad. Multas de la Comisión: 3 % o 15 M€, la mayor (art. 101).
- 🧩 Derechos: reclamación ante la autoridad de vigilancia del mercado (art. 85); explicación clara y significativa del papel de la IA en la decisión (art. 86, alto riesgo del anexo III); denunciantes, Directiva 2019/1937 (art. 87). Art. 22 RGPD = derecho a no ser objeto de decisiones solo automatizadas.
- 🧩 España: AESIA (RD 729/2023), Agencia Estatal con sede en A Coruña, adscrita vía Secretaría de Estado de Digitalización e IA; sandbox (RD 817/2023). No hay ley española general de IA: el proyecto de ley orgánica (121/000096) caducó el 06-10-2026. Ley 15/2022 art. 23: algoritmos públicos con minimización de sesgos, transparencia y rendición de cuentas, evaluaciones de impacto y sello de calidad de los algoritmos. Ley 40/2015 art. 41: actuación administrativa automatizada (sin intervención directa de un empleado público; órgano responsable a efectos de impugnación).

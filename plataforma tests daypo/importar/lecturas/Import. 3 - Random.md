<!-- Leyes, hash, Codd, arquitectura, puertos y patrones | los cuatro bloques -->
> [!abstract] Qué vas a leer
> Un test mezclado de los **cuatro bloques**. Primero los datos legales, donde manda la cifra exacta, y después arquitectura, web, bases de datos y redes.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Datos legales

| Cuestión | Respuesta |
|---|---|
| Recurso de inconstitucionalidad | **3 meses** |
| Prestador de confianza que cesa | Avisa con **2 meses** (Ley 6/2020) |
| Estatuto del Consejo de Transparencia | **RD 615/2024** |
| Primer periodo de sesiones | **Septiembre a diciembre** |
| Mesa del Senado | Presidente, **2** Vicepresidentes y **4** Secretarios |
| Grupo territorial del Senado | Mínimo **3** senadores |
| Veto del Senado | Mayoría **absoluta**; enmiendas, simple |
| Censura | **1/10** de los diputados |
| TC | 12; 4 a propuesta del Congreso por **3/5** |
| Textos refundidos | Delegación por **ley ordinaria**; texto articulado, por ley de **bases** |
| Ejes de España Digital 2025 | **10** |
| Certificados del DNIe | **24 meses** |

**Protección de datos**, prescripción de las **sanciones**: hasta 40.000 € al **año**; hasta 300.000 €, **dos**; más, **tres**.

**Dependencia** (art. 26): grado I **moderada**, II **severa**, III **gran dependencia**. No hay IV.

> [!important] Embarazo y maternidad
> Todo trato desfavorable es discriminación **directa** por razón de sexo (art. 8 de la LO 3/2007).

> [!note] Firma avanzada y cualificada
> El test las iguala. Con el Reglamento eIDAS, solo la **cualificada** equivale a la manuscrita. La Administración **admite** también la avanzada en ciertos casos, que es otra cosa.

## 2. Arquitectura

| | Von Neumann | Harvard |
|---|---|---|
| Memoria | **Una** para todo | **Separadas** |
| Acceso | Uno detrás de otro: cuello de botella | **Simultáneo** |
| Diseño | Simple | Complejo |

| | ARM | x86 |
|---|---|---|
| Tipo | **RISC** | **CISC** |
| Dónde | **Móviles** | Ordenadores |
| Negocio | ARM **licencia** el diseño | Intel y AMD **fabrican o venden** chips |

**IR**: la instrucción que se **ejecuta**. **Clúster**: equipos en red local que actúan como uno.

## 3. Tablas hash y árboles

*Hashing* **abierto** = listas. *Hashing* **cerrado** = sondeo lineal, cuadrático o doble. **Preorden** = raíz, izquierda, derecha.

## 4. Web y desarrollo

- Comentario JSP: `<%-- … --%>`. REST en Java: **JAX-RS**. Recurso no encontrado: **404**.
- **Drupal**: CMS con GPL. **Bitbucket** se integra con **Bamboo**. **Babel** traduce JavaScript moderno; **Gulp** automatiza tareas.
- **App híbrida**: web dentro de un **WebView**.
- **SPARQL** consulta RDF; **OWL** define ontologías.
- Orientados a objetos: **Simula** (el primero), Smalltalk, Java, C#. No: C, Pascal, Fortran.

| Patrón de **arquitectura** | Patrón de **diseño** |
|---|---|
| Sistema completo: MVC, **microservicios** | Problema concreto: Singleton, Adapter |

**MVC** separa datos, presentación y eventos. Quien accede a los datos es el **modelo**, no el controlador.

## 5. Bases de datos

| Motor | Fecha actual |
|---|---|
| Oracle | `SELECT SYSTIMESTAMP FROM DUAL` |
| MySQL | `SELECT SYSDATE()` |
| PostgreSQL | `SELECT NOW()` |

**Codd**: 0 fundamental · 1 información · 2 acceso garantizado · 3 nulos · 4 catálogo · 5 sublenguaje · 6 vistas · 7 inserción, actualización y borrado de alto nivel · 8 independencia física · 9 lógica · 10 de integridad · 11 de **distribución** · 12 no subversión.

«**Dependencia** de la distribución» es la trampa: la regla 11 pide **independencia**. ORM: Hibernate, NHibernate y Entity Framework; «Ruby Hibernation» no existe.

## 6. Redes y seguridad

| Puertos | Nombre |
|---|---|
| 0 - 1023 | Conocidos |
| 1024 - 49151 | Registrados |
| 49152 - 65535 | Dinámicos |

- Puerto **UDP** cerrado: responde **ICMP *Port Unreachable***.
- **CAS**: entrada única. **Suricata** activo bloquea; pasivo solo vigila.
- *Walkie-talkie*: ***half*-duplex**.
- **AH**: integridad y autenticación, **sin** cifrado.
- Wi-Fi 7: 2,4, 5 y 6 GHz; **4K-QAM**, 12 bits por símbolo (Wi-Fi 6: 10).
- Espectro expandido: **Hedy Lamarr** y George Antheil.
- En el ENS, los **sellos de tiempo** sirven a la **trazabilidad**.

## 7. Linux y Administración electrónica

`/etc` configuración; *root* tiene **UID 0**; `chmod 640` = `rw-r-----`; *daemon* = segundo plano. **NEDAES**: nómina. **eVisor**: copias auténticas en papel. **Facilita**: tratamientos de **escaso riesgo**. **Carpeta Ciudadana**: tu área personal.

## 🔑 Resumen ultra-rápido

- Inconstitucionalidad 3 meses; cese del prestador 2; sanciones 1, 2 y 3 años.
- Mesa del Senado: 1 + 2 + 4. Dependencia: tres grados.
- Harvard separa; Von Neumann comparte. ARM RISC.
- Codd 11: independencia de distribución.
- El modelo accede a los datos, no el controlador.

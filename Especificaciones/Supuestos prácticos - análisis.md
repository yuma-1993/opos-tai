# Supuestos prácticos — análisis de exámenes anteriores y cobertura de la bóveda

> [!abstract] Qué es este documento
> Análisis de **todas las preguntas de supuesto práctico** de los exámenes de TAI (acceso libre 2018, 2019, 2022, 2024 y 2025, y promoción interna 2018–2025), comparadas una a una con las notas de las 4 bóvedas. El análisis es a fondo para el **Supuesto I (Bloque III, Desarrollo)**, que es el elegido, y por encima para el Supuesto II. Termina con las lagunas, si compensa estudiarlas y una propuesta de cómo preparar la 2ª parte.
> Fecha: 30-11-2026. Fuentes: `examenes/_banco/texto/*.txt`, `examenes/_banco/plantillas_oficiales.json`, bases (BOE 22-12-2025) y criterios de la CPS (18-05-2026).

## 1. Por qué el supuesto decide la plaza (comprobado en las bases)

| Dato | Fuente | Consecuencia |
|---|---|---|
| 1.030 plazas (844 de sistema general y 186 de discapacidad) | Bases, apartado 1 | — |
| 1ª parte: es apta con una directa ≥ 50 % de la máxima. Si no llegan 2.532 + 558 aspirantes, el corte puede bajar hasta el 30 % | Criterios CPS, punto 4 | La 1ª parte es un **filtro**: deja pasar a unas 3 personas por plaza |
| 2ª parte: aptas las **mejores directas hasta completar 844 + 186**, con un mínimo del 30 % | Criterios CPS, punto 5 | Superar el supuesto ≈ **tener plaza**. El corte se fija por **ranking** entre los que pasaron la 1ª parte |
| Nota final = 1ª parte (0–50) + 2ª parte (0–50) | Bases 2.3 | La suma solo **ordena** a los que ya tienen plaza (elección de destino) |
| Empate: decide primero la directa de la 2ª parte | Bases 2.3.3 | El supuesto también manda en el desempate |
| 20 preguntas en la 2ª parte frente a 80 en la 1ª, cada una en una escala 0–50 | Bases 2.3 | Por encima del corte, **una pregunta del supuesto vale aproximadamente lo que 4 de la 1ª parte** |

> [!important] Conclusión
> El foro tiene razón: la 1ª parte hay que **aprobarla con margen**, y la plaza se gana en el supuesto, compitiendo con unas 3 personas por plaza que también han aprobado la 1ª. Matiz: la 1ª parte no es un trámite. Si el corte queda en el 50 %, son 40 netas de 80.

## 2. Material analizado

| Examen | Supuesto I | Supuesto II | Notas |
|---|---|---|---|
| 2025 LI | 20 + 5 | 20 + 5 | Formato actual. Stack muy concreto (Oracle 19c, JDK 17, Spring Boot 3.2, Maven, Tomcat, C# 14 / .NET 10, Python 3.11 + TensorFlow, Git, Jenkins) |
| 2024 LI | 20 + 5 | 20 + 5 | Becas, frontend JS y backend .NET o Java, GitHub, gestor documental, PID y GEISER |
| 2022 LI | 20 + 5 | 20 + 5 | Representación, Cl@ve PIN, notificaciones push, Java SE 17 |
| 2019 LI | 20 + 5 | 20 + 5 | Procesos selectivos con Java, C#, Python y ANSI SQL, con diagrama de clases |
| 2018 LI | 30 + 5 | 30 + 5 | Formato antiguo (2º ejercicio aparte). Stack PHP/Laravel + MySQL + .NET/Java, con E/R |
| PI 2018–2025 | 12 + 3 | 12 + 3 | **Casi siempre repiten preguntas del LI del mismo año**. Solo se han contado las preguntas que no estaban en el LI |

Se han clasificado 178 preguntas del Supuesto I: 135 de LI y unas 43 de PI que no estaban en el LI. Del Supuesto II se han revisado los enunciados de LI 2019–2025.

> [!note] El «Supuesto I» de PI 2024 es en realidad de sistemas (subredes, Cisco, CPD, correo). Se cuenta con el Supuesto II.

## 3. Cómo ha cambiado el Supuesto I

| Año | Estilo dominante | Ejemplos |
|---|---|---|
| 2018 | Sintaxis de front (HTML5, CSS) + PHP/Laravel + SQL MySQL + cultura .NET/Java | `autofocus`, `list-style-type`, Eloquent, `str_shuffle`, `LOAD DATA INFILE`, PostSharp |
| 2019 | Sintaxis pura (HTML, CSS, JSON, JS, Python, Java, C#, ANSI SQL) | `<th>`, `li>a`, `display:flex`, `HAVING`, `CASE WHEN`, `StringBuilder`, `using` |
| 2022 | Más teoría y nombres (UML, patrones, Jakarta, normativa, herramientas) | UML 2.5, Adapter, MicroProfile, RD 1112/2018, SonarQube, Material Design, CSRF |
| 2024 | Arquitectura y herramientas del ecosistema, con preguntas «¿cuál NO…?» | ORM por plataforma, CXF, JAXB, RAML, QualWeb, SSR, niveles de aislamiento, WS-Security, Métrica v3 |
| **2025** | **Código anclado al stack del enunciado**: casi todas las preguntas son «¿cuál es la implementación/sentencia/comando correcto?» | Oracle `UNIQUE`, `@RestController`, `assertThrows`, `mvn spring-boot:run`, `LogInformation`, `async Task`, `fetch`, `import tensorflow as tf`, `git fetch` |

> [!important] Tendencia
> Con cada convocatoria el supuesto se parece más a un **examen de programador**: cuatro fragmentos de código casi iguales y solo uno compila o hace lo pedido. Lo que más se repite es **SQL sobre el modelo de datos del enunciado** (2–4 preguntas todos los años), **HTML/XML/JS**, **Java** (y desde 2025 **Spring Boot**), **C#/.NET**, **Git** y **accesibilidad o seguridad web**.

### Reparto por temas (Supuesto I, LI 2019–2025, 80 preguntas sin reservas)

| Tema de la bóveda | Preguntas | % |
|---|---|---|
| B3-T3 SQL | 12 | 15 % |
| B3-T9 Metodologías y versionado (Git, CI, calidad, Scrum, Métrica) | 8 | 10 % |
| B3-T5.1 Java | 7 | 9 % |
| B3-T8 Accesibilidad (y seguridad en el desarrollo) | 7 | 9 % |
| B3-T5.2 Arquitectura JEE (Spring, JPA, JAXB…) | 6 | 8 % |
| B3-T5.3 .NET / C# | 6 | 8 % |
| B3-T7.1 HTML · T7.4 JS · T7.2 CSS · T7.3 XML · T7.5 back (Python/PHP) | 19 | 24 % |
| B3-T6 Servicios web (REST, SOAP) | 4 | 5 % |
| B3-T4.2 UML · T4.1 patrones · T1.x modelado | 7 | 9 % |
| Otros (B2-T3 algoritmos, B4-T8 TLS, B1-T9.2) | 3 | 4 % |

## 4. Cobertura pregunta a pregunta (Supuesto I)

Leyenda: ✅ la nota permite contestarla · 🟡 el concepto está, pero falta la sintaxis o el dato exacto que se pregunta · ❌ no está en la bóveda · ⛔ pregunta anulada.

### 2025 LI — EDUCA-DATA 2030

| # | Qué se pregunta | Cobertura | Dónde / qué falta |
|---|---|---|---|
| 1 | `ALTER TABLE … ADD CONSTRAINT … UNIQUE` frente a índice, vista o PK | ✅ | B3-T3, constraints |
| 2 | `INNER JOIN … ON` | ✅ | B3-T3, Parte IV.4 |
| 3 | `GROUP BY` + `COUNT(*)` | ✅ | B3-T3 |
| 4 | `@RestController` + `@GetMapping` (Spring Boot) | ❌ | Ni una anotación de Spring MVC |
| 5 | JUnit: `assertThrows(Ex.class, () -> …)` | ❌ | Solo «JUnit + Mockito» como herramienta |
| 6 | `int` primitivo no tiene `.equals()` → error de compilación | 🟡 | Primitivos frente a referencias sí; `equals` frente a `==` y los *wrappers*, no |
| 7 | `mvn spring-boot:run` | ❌ | Maven solo como herramienta (`pom.xml`) |
| 8 | .NET `ILogger.LogInformation` | ❌ | — |
| 9 | C# `async Task` | ❌ | — |
| 10 | `<!DOCTYPE html>` + estructura mínima | ✅ | B3-T7.1 |
| 11 | XML bien formado | ✅ | B3-T7.3 §3 y §9 |
| 12 | Atributo XML entre comillas | ✅ | B3-T7.3 |
| 13 | `fetch(url).then(r => r.json())` | ✅ | B3-T7.4 |
| 14 | `import tensorflow as tf` | ❌ | No hay sintaxis de Python ni librerías de ML |
| 15 | JavaScript se ejecuta de forma nativa en el navegador | ✅ | Obvia |
| 16 | REST: **201 Created** al crear un recurso | ✅ | B4-T8, tabla de códigos de estado («201 Created: se ha creado un nuevo recurso»). B3-T6 no la enlazaba |
| 17 | WCAG: etiquetas semánticas `<main>`, `<section>`… | ✅ | B3-T7.1 / T8 |
| 18 | `aria-expanded="true"` | ✅ | B3-T8 |
| 19 | `git fetch`: actualiza las ramas remotas y `FETCH_HEAD` sin integrar | 🟡 | B3-T9 lo trae, **pero con una inexactitud** (ver §6) |
| 20 | OWASP contra XSS: validar y escapar la salida | 🟡 | B4-T5 define XSS y CSP, pero no la defensa por *output encoding* |
| R1 | GitHub Actions: `.github/workflows/*.yml` | ❌ | — |
| R2 | Tomcat `LifecycleListener` en `server.xml` | ⛔ | Anulada; Tomcat no está en la bóveda |
| R3 | Modelo de datos de Git: objects, references, index, reflogs | 🟡 | Git sí; su modelo interno, no |
| R4 | Algoritmo voraz | ✅ | B2-T3, tabla de técnicas, y la nota «Algoritmos voraces (Greedy)» |
| R5 | Oracle `CREATE USER … IDENTIFIED BY` | ✅ | B4-T2.1 / T2.3 |

**Resultado: 13 ✅ · 4 🟡 · 7 ❌ · 1 ⛔**

### 2024 LI — Becas

| # | Qué se pregunta | Cobertura | Dónde / qué falta |
|---|---|---|---|
| 1 | `maxlength` | ✅ | B3-T7.1 |
| 2 | Entity Framework (.NET) / Hibernate (Java) | ✅ | B3-T5.3, T5.1 |
| 3 | `INSERT INTO … VALUES ('…')` | ✅ | B3-T3 |
| 4 | Cardinalidad 1:N | ✅ | B3-T1.1 |
| 5 | **QualWeb** como validador automático de accesibilidad | ❌ | B3-T8 solo nombra TAW |
| 6 | **Server Side Rendering** | ❌ | No hay SSR, CSR, SSG ni SPA |
| 7 | Diagrama de secuencia para un flujo | ✅ | B3-T4.2 |
| 8 | Apache **CXF** para clientes de servicios web | ✅ | B3-T6 |
| 9 | **JAXB** (XML ↔ clases) | ✅ | B3-T7.3 |
| 10 | Mercurial NO es de calidad de código | ✅ | B3-T9 |
| 11 | `LocalDateTime` | 🟡 | B3-T5.1 nombra `java.time` y `LocalDate`, pero no `LocalDateTime` |
| 12 | REST NO es un lenguaje para documentar APIs (RAML, WSDL y OpenAPI sí) | ✅ | B3-T6 |
| 13 | `CREATE TABLE` | ✅ | B3-T3 |
| 14 | Repeatable Read (sin lecturas sucias ni no repetibles, pero con fantasmas) | ✅ | B3-T3 + nota de niveles de aislamiento |
| 15 | WS-Security para firmar SOAP (GEISER) | ✅ | B3-T6 |
| 16 | `dotnet add package` | ✅ | B3-T5.3 |
| 17 | Métrica v3: introducir redundancia para optimizar el modelo físico | 🟡 | La desnormalización está, la técnica de Métrica no |
| 18 | Sprint Retrospective | ✅ | B3-T9 |
| 19 | SOA: servicio, proveedor, consumidor y **registro** | ✅ | B3-T6 (UDDI) |
| 20 | C# `int?` (tipo anulable) | ❌ | — |
| R1 | Especificidad de `input:required` (0-1-1) | ✅ | B3-T7.2 |
| R2 | `aria-live` | ✅ | B3-T8 |
| R3 | Subconsultas anidadas + `NOT LIKE '%.pdf'` | ✅ | B3-T3 (por lógica) |
| R4 | CORS | ✅ | B3-T7.1, B4-T8 |
| R5 | `README.md` | ❌ | Fácil por cultura general |

**Resultado: 19 ✅ · 2 🟡 · 4 ❌**

### 2022 LI — Representación con Cl@ve PIN

| # | Qué se pregunta | Cobertura | Dónde / qué falta |
|---|---|---|---|
| 1 | Multiplicidades UML a partir del enunciado | ✅ | B3-T4.2 |
| 2 | Atributos `public` en Java | ✅ | B3-T5.1 |
| 3 | `Set` no admite duplicados | ✅ | B3-T5.1 §9 |
| 4 | `CREATE TABLE` | ✅ | B3-T3 |
| 5 | PL/SQL | ✅ | B3-T3 + nota de PL/SQL |
| 6 | Patrón Adapter | ✅ | B3-T4.1 |
| 7 | UML 2.5 | ✅ | B3-T4.2 |
| 8 | Diagrama de componentes | ✅ | Nota «Diagrama de componentes (UML)» |
| 9 | .NET MAUI | ✅ | B3-T5.3 |
| 10 | RD 1112/2018 | ✅ | B3-T8 |
| 11 | `javax.naming` + `javax.sql` (JNDI y DataSource) | ✅ | B3-T5.1 / T5.2 |
| 12 | MicroProfile | ✅ | B3-T5.2 |
| 13 | Selenium WebDriver | ✅ | B3-T9 |
| 14 | SonarQube | ✅ | B3-T9 |
| 15 | TLS | ⛔ | Anulada |
| 16 | Notificaciones *mobile push* | 🟡 | Se deduce, pero no está explicado |
| 17 | CSS | ✅ | Obvia |
| 18 | **Material Design** (Google) | ❌ | — |
| 19 | **CSRF** = Cross Site Request Forgery | ❌ | — |
| 20 | Jenkins y *pipelines* | ✅ | B3-T9 |
| R1 | `4 * 3 ** 2` | ⛔ | Anulada |
| R2 | Cookie **SameSite** | ❌ | No hay atributos de cookies |
| R3 | PHP `$_SESSION` | ✅ | B3-T7.5 |
| R4 | Bootstrap | ✅ | B3-T7.2 |
| R5 | `JSON.parse()` | ✅ | B3-T7.4 |

**Resultado: 19 ✅ · 1 🟡 · 3 ❌ · 2 ⛔**

### 2019 LI — Procesos selectivos

| # | Qué se pregunta | Cobertura | Dónde / qué falta |
|---|---|---|---|
| 1 | `<th>` | ✅ | B3-T7.1 |
| 2 | Listas `<ul><li>` anidadas | ✅ | B3-T7.1 |
| 3 | Atributo `required` | ✅ | B3-T7.1 |
| 4 | Selector `li>a` | ✅ | B3-T7.2 |
| 5 | `display: flex` | ✅ | B3-T7.2 |
| 6 | XML bien formado | ✅ | B3-T7.3 |
| 7 | JSON válido (comillas dobles) | ✅ | B3-T7.5 |
| 8 | Traza de un bucle `while` en JS | ✅ | Es razonamiento |
| 9 | Python: `opositor['notas'][1]` | ❌ | No hay sintaxis de Python |
| 10 | **Keras** como librería de ML | ❌ | — |
| 11 | `StringBuilder` | ✅ | B3-T5.1 |
| 12 | `final class` | ✅ | B3-T5.1 |
| 13 | C# `using (…)` → `Dispose` | ✅ | B3-T5.3 |
| 14 | C# `int[] a = new[] {1,2,3}` | ❌ | — |
| 15 | Teléfonos «916…;917…» en un campo → no está en 1FN | ✅ | B3-T1.2 |
| 16 | `CASE … WHEN … THEN … END` | 🟡 | B3-T3 solo lo nombra («IF / CASE») dentro de los procedimientos |
| 17 | `HAVING COUNT(…) > 1` | ✅ | B3-T3 |
| 18 | `UPDATE … SET Duracion = Duracion * 1.1` | ✅ | B3-T3 |
| 19 | `LIKE '3%'` | 🟡 | `LIKE` sale en un ejemplo de CHECK; faltan los comodines `%` y `_` |
| 20 | `git log` | ✅ | B3-T9 |
| R1 | `getElementById(…).firstChild.nodeValue` | ✅ | B3-T7.4 |
| R2 | Jest | ✅ | B3-T7.4 |
| R3 | Django | ✅ | B3-T7.5 |
| R4 | `<video>` con varios `<source>` | ✅ | B3-T7.1 |
| R5 | SQL injection (`100 OR 1=1`) | ✅ | B4-T5 |

**Resultado: 20 ✅ · 2 🟡 · 3 ❌**

### 2018 LI — Bloque III (formato antiguo, 30 + 5)

| Grupo de preguntas | Cobertura |
|---|---|
| HTML5/CSS: `autofocus`, `type="color"`, `onchange`, `<audio controls autoplay>`, `list-style-type`, novedades semánticas, patrón regex con *lookahead* (R4) | ✅ 6 · ❌ 1 (regex) · ⛔ 1 |
| Modelado: jerarquía E/R → tablas con FK por subtipo | ✅ (B3-T1.2) |
| SQL: `LEFT JOIN … IS NULL` (antijoin), `CREATE TABLE` con PK/FK, `GROUP BY`, `SAVEPOINT` | ✅ 3 · 🟡 1 (antijoin) |
| MySQL `LOAD DATA LOCAL INFILE` | ❌ |
| PHP/Laravel: Eloquent, `str_shuffle`/`substr`, `count()`, concatenación con `.`, clase *Gender*, Symfony, `composer create-project` | ✅ 2 · 🟡 2 · ❌ 3 |
| Java: log4j, `Throwable`, recursión (Fibonacci), `Object` | ✅ 4 |
| .NET: `MySqlCommand`, *namespaces*, `Parse`, Visual Studio, F# | ✅ 4 · 🟡 1 |
| POA: *scattered code*, PostSharp | ❌ 2 |
| REST 200, diagrama de secuencia, pruebas de implantación (Métrica), día cero | ✅ 3 · ❌ 1 (día cero) |

**Resultado: 22 ✅ · 4 🟡 · 8 ❌ · 1 ⛔**

### Promoción interna (solo lo que no estaba en el LI)

| Examen | Preguntas propias | ✅ | 🟡 | ❌ | Fallos |
|---|---|---|---|---|---|
| 2018 PI (aparcamiento, SQL Server, Java) | 15 | 12 | 3 | 0 | 🟡 cabecera y `EXECUTE` de un procedimiento de SQL Server con `@param`; URL `jdbc:sqlserver://` |
| 2019 PI | 7 | 6 | 0 | 1 | ❌ *list comprehension* de Python `[a*a for a in … if …]` |
| 2022 PI | 8 | 7 | 0 | 1 | ❌ cookie **HttpOnly** |
| 2025 PI | 3 | 1 | 1 | 1 | 🟡 `CREATE SEQUENCE … START WITH 1 INCREMENT BY 1` (el objeto está; la sintaxis, no) · ❌ JUnit `assertEquals` |

## 5. Resumen de cobertura

| Examen | ✅ | 🟡 | ❌ | ⛔ | % que se contesta con la bóveda (✅) |
|---|---|---|---|---|---|
| 2018 LI | 22 | 4 | 8 | 1 | 65 % |
| 2019 LI | 20 | 2 | 3 | 0 | 80 % |
| 2022 LI | 19 | 1 | 3 | 2 | 83 % |
| 2024 LI | 19 | 2 | 4 | 0 | 76 % |
| **2025 LI** | **13** | **4** | **7** | **1** | **52 %** |

> [!important] La lectura importante
> La bóveda va **bien en teoría y en nombres** (2019–2024: 76–83 %), pero **flojea justo en el estilo nuevo**. En 2025 solo el 52 % se contesta con las notas. Lo que falla no es el concepto: es la **sintaxis concreta del stack** (anotaciones de Spring, Maven, JUnit, C# moderno, Python y Git de verdad). Si 2026 sigue la línea de 2025, eso es lo que separa un 12/20 de un 17/20.

## 6. Un error en una nota

> [!warning] B3-T9, tabla de comandos Git: `git fetch`
> La nota dice: «Solo hace el fetch de la rama en la que te encuentras». **Es incorrecto.** `git fetch` sin argumentos descarga **todas las ramas del remoto por defecto** (`origin`) y actualiza las ramas de seguimiento (`origin/*`) y `.git/FETCH_HEAD`, sin tocar tu rama. `git fetch --all` no significa «todas las ramas»: significa **todos los remotos**. La pregunta 19 de 2025 iba justo de esto. Hay que corregirlo (conocimiento general, no del PDF).

## 7. Lo que no tienes: ¿hay que estudiarlo?

Criterios: veces que ha salido, tendencia (¿va a más?) y coste de aprenderlo. Si se complementa, irá en callouts `> [!complemento]` dentro de la nota de tema correspondiente, marcado como conocimiento general de Claude, según la convención de `CLAUDE.md`.

### 🔴 Prioridad alta: sí, complementar

| # | Laguna | Ha salido | Nota destino | Contenido propuesto |
|---|---|---|---|---|
| 1 | **Spring Boot + Maven + JUnit 5 + JPA en la práctica** | 2025 (4 + PI), 2024 (ORM), 2018 PI (JPA) | B3-T5.2 (Spring/JPA), B3-T5.1 (JUnit, Maven) | Estereotipos (`@SpringBootApplication`, `@RestController` frente a `@Controller`, `@Service`, `@Repository`), *mappings* (`@GetMapping`/`@PostMapping`/`@PutMapping`/`@DeleteMapping`, `@PathVariable`, `@RequestBody`, `ResponseEntity`), Spring Data (`JpaRepository`, `findAll`), JPA (`@Entity`, `@Table`, `@Id`, `@GeneratedValue`, `@Column`, `@OneToMany`…), Maven (ciclo de vida `clean`/`compile`/`test`/`package`/`install`/`deploy`, `mvn spring-boot:run`, coordenadas GAV, *scopes*), JUnit 5/6 (`@Test`, `@BeforeEach`, `assertEquals`/`assertTrue`/`assertThrows`/`assertNull`, Mockito básico) |
| 2 | **C#/.NET moderno** | 2025 (2), 2024 (2), 2019 (2), 2018 | B3-T5.3 | `async`/`await` y `Task`/`Task<T>`, tipos anulables (`int?`, `??`, `?.`), `ILogger` y niveles (`LogTrace`…`LogCritical`), `using` e `IDisposable`, arrays y colecciones (`new[]`, `List<T>`, `Dictionary`), LINQ básico, propiedades `{ get; set; }`, CLI `dotnet new/build/run/test/add package` |
| 3 | **SQL de supuesto (patrones y dialectos)** | Todos los años, 2–4 preguntas | B3-T3 | `CASE WHEN`, antijoin `LEFT JOIN … IS NULL` frente a `NOT EXISTS`, comodines `LIKE` (`%` y `_`), `WHERE` frente a `HAVING` (con los errores típicos de los distractores), `UNIQUE` frente a índice, **Oracle**: `SEQUENCE … START WITH … INCREMENT BY`, `NEXTVAL`, `IDENTITY`, `VARCHAR2`, `NVL`, `FETCH FIRST`/`ROWNUM`, `CREATE USER`/`GRANT`. **SQL Server**: `CREATE PROCEDURE @p int`, `EXEC` con parámetros por nombre o posición. **MySQL**: `AUTO_INCREMENT` |
| 4 | **Seguridad web (OWASP)** | 2025, 2024 R, 2022 (2), 2022 PI, 2019 R, 2018 | B3-T8 (ya tiene «Proyecto OWASP») | OWASP Top 10 2021, XSS (escapar la salida, CSP), CSRF (token, SameSite), SQLi (consultas parametrizadas), cookies (`Secure`, `HttpOnly`, `SameSite`, `Domain`, `Path`), CORS frente a CSP frente a HSTS, día cero |
| 5 | **Git de verdad + CI/CD** | 2025 (1 + 2R), 2024 R, 2022 PI, 2019 | B3-T9 | Corregir `fetch`. `fetch`/`pull`/`merge`/`rebase`/`stash`/`reset`/`revert`/`cherry-pick`/`log`/`diff`, modelo interno (blob, tree, commit, tag; refs; index; reflog), ficheros del repositorio (`README.md`, `.gitignore`, `CODEOWNERS`, `LICENSE`), GitHub Actions (`.github/workflows/*.yml`), `Jenkinsfile` |
| 6 | **Verbos REST y su código de respuesta** | 2025, 2018 | B3-T6 | La tabla de códigos **ya estaba en B4-T8**. Lo que faltaba es qué devuelve cada verbo (POST → 201 + `Location`, DELETE → 204…) y los 4xx de API (405, 409, 415, 422, 429), con un enlace a B4-T8 |

### 🟠 Prioridad media: sí, pero corto

| # | Laguna | Ha salido | Nota destino | Alcance |
|---|---|---|---|---|
| 7 | **Python básico + ecosistema de ML** | 2019 (2 + R), 2019 PI, 2025 | B3-T7.5 | Listas, diccionarios, *slicing*, *list comprehension*, `import x as y`, `def`, indentación, `pip`. Librerías (qué es cada una): NumPy, pandas, scikit-learn, TensorFlow, Keras, PyTorch, Matplotlib; Django, Flask, FastAPI |
| 8 | **Java moderno (JDK 17)** | 2025, 2024 | B3-T5.1 | `java.time` (`LocalDate`, `LocalTime`, `LocalDateTime`, `Instant`, `Duration`, `Period`), `==` frente a `equals`, primitivos frente a *wrappers* y *autoboxing*, `record`, `var`, *switch expressions*, *text blocks*, `sealed`, `Optional` |
| 9 | **Front: renderizado y frameworks** | 2024, 2022 | B3-T7.4 | SSR, CSR, SSG, SPA, hidratación; React, Angular y Vue (qué es cada uno); Material Design frente a Bootstrap |
| 10 | **Herramientas de accesibilidad** | 2024 | B3-T8 | Automáticas: TAW, QualWeb / Access Monitor (Observatorio de Accesibilidad), WAVE, axe, Lighthouse. Más atributos ARIA (`aria-label`, `aria-hidden`, `aria-describedby`, `role`) |
| 11 | **Algoritmo voraz** | 2025 R | B2-T3 | Ya estaba; solo faltaba el matiz «no garantiza el óptimo global» |

### ⚪ Prioridad baja: no recomiendo complementar

| Laguna | Por qué no |
|---|---|
| PHP/Laravel en detalle (`str_shuffle`, clase *Gender*, `LOAD DATA INFILE`) | Salió en 2018, cuando el stack del enunciado era PHP. Desde 2019 solo ha habido una reserva (`$_SESSION`, que ya tienes). Como mucho, 5 líneas de sintaxis PHP básica (concatenación con `.`, `count()`, superglobales) |
| Tomcat por dentro (`LifecycleListener`, Valves) | Una pregunta en 7 años, y la anularon |
| POA (*scattered code*, PostSharp, AspectJ) | Solo 2018. Coste alto para muy poco rendimiento |
| Regex con *lookahead* en `pattern` | Solo 2018 R |

## 8. Supuesto II (repaso rápido, por si te sirve para la 1ª parte)

Temas de 2019–2025: **subnetting** (2–4 preguntas todos los años), comandos **RHEL** (`systemctl enable`, `ip route`/`ip route get`, `ss -tln`, `firewall-cmd`, `tar czf`, `auditd`, `uname -r`, `fsck`, LVM `lvextend`, `sysctl rp_filter`), **Docker** (`stop`, `rm`, `pull`, `ps -a`), **Windows/AD** (`net localgroup`, `net user`, `gpresult`, `Add-ADGroupMember`, `Install-ADDSForest`, `dcdiag`, `robocopy`, `ipconfig /flushdns`, `arp -d`), **Cisco IOS** (VLAN, SVI, `switchport`), puertos de correo, backup 3-2-1, RAID, CPD y seguridad física, WiFi, VoIP/SIP con NAT y herramientas del CCN-CERT.

En la bóveda de B4 están casi todos los conceptos. No están: `tar`, `auditd`, `ip route`, `Install-ADDS*`, `dcdiag`, `arp -d` ni `nc`/`/dev/tcp`. **No los complementaría ahora**: has elegido el Supuesto I, y en la 1ª parte estos comandos salen poco. Si sobra tiempo, una chuleta de comandos de una página.

## 9. Cómo preparar la 2ª parte (propuesta para decidir)

1. **Complementar las lagunas 🔴 1–6** con callouts `[!complemento]` en las notas, y corregir `git fetch`. Después, las 🟠 7–11.
2. **Una chuleta de supuesto por stack** (nota nueva en `notas/`, enlazada a los temas). Sería una tabla de «lo que piden → la forma correcta → los distractores típicos», con los moldes del INAP: palabra clave inventada (`@Rest`, `@WebController`, `mvn launch`), sintaxis de otro lenguaje (`IIF` o `SWITCH` en SQL), cláusula fuera de orden (`WHERE COUNT(*)`) o método que no existe.
3. **Hacer los 5 supuestos reales cronometrados** (pestaña 📝 Exámenes reales → «supuestos»), en unos 25 minutos cada uno, con A − E/3. Así sabes desde dónde partes.
4. **Supuestos nuevos generados** con `/simulacro` (solo Supuesto I, stack estilo 2025), uno a la semana en la fase de afinar.
5. **Objetivo**: ≥ 16 netas de 20. El corte por ranking de los últimos años no está publicado en el banco; conviene buscarlo (por ejemplo, en las notas de corte del INAP de 2024–2025) para fijar la meta con datos.

## 10. Estado (30-11-2026)

> [!note] Correcciones al análisis
> Al volver a buscar sin distinguir mayúsculas y minúsculas salieron dos falsos negativos. El **algoritmo voraz** ya estaba en B2-T3, y el código **201** ya estaba en la tabla de códigos de B4-T8. Las tablas de arriba ya están corregidas. Ningún otro ❌ cambia.

**Integrado el 30-11-2026**: todas las lagunas 🔴 y 🟠, en callouts `[!complemento]` (conocimiento general de Claude), dentro de las notas de tema del epígrafe del programa al que pertenecen. También hay una línea 🧩 en el «Resumen ultra-rápido» de cada nota.

| Laguna | Nota | Dónde |
|---|---|---|
| 1 Spring Boot, Spring Data, JPA, pruebas | B3-T5.2 | Parte VI (§23–27) |
| 1 Maven, JUnit · 8 Java 17 | B3-T5.1 | Parte XII (§12.1–12.5) |
| 2 C# moderno | B3-T5.3 | §9 (9.1–9.5) |
| 3 SQL de supuesto y dialectos | B3-T3 | Parte IX |
| 4 Seguridad web · 10 herramientas de accesibilidad y ARIA | B3-T8 | §8.1–8.4 · callout tras §3.5 |
| 5 Git en la práctica, CI/CD y ficheros del repositorio | B3-T9 | Corrección de `git fetch` tras §5.6 · §5.8 · §6.1 |
| 6 Verbos REST y su código de respuesta | B3-T6 | Callout en §7 (REST) |
| 7 Python | B3-T7.5 | §6 |
| 9 Renderizado y frameworks de front | B3-T7.4 | §10 (y matiz sobre Fetch) |
| 11 Voraz | B2-T3 | Callout tras la tabla de técnicas |

**«Segundo círculo» (30-11-2026):** temas que **aún no han salido**, pero que son probables con el stack de 2025. Se han integrado del mismo modo:

| Tema | Nota | Dónde |
|---|---|---|
| PL/SQL escrito (bloques, cursores, excepciones, funciones y procedimientos, triggers `:NEW`/`:OLD`, paquetes) | B3-T3 | Parte IX §6 |
| JDBC en código · lambdas, *streams* y `Optional` | B3-T5.1 | §12.6 · §12.7 |
| Spring Security, OAuth 2.0, OIDC y JWT | B3-T5.2 | §28 |
| TypeScript básico | B3-T7.4 | §10.3 |
| Docker para desarrolladores (*multi-stage*, caché, Compose) | B4-T3.2.2 | §2.3 |

Pendiente: sincronizar las notas con la web (colección `notas`), la chuleta de supuesto por tecnología y el plan de estudio de la 2ª parte.

## Estimación del Supuesto I con el formato de 2026 (bloques II + III) — 16-12-2026

Las bases no fijan cuántas preguntas salen de cada bloque y no hay precedente del Supuesto I mixto. Es una **estimación**: Bloque III **70 %** (14 de 20) y Bloque II **30 %** (6; margen razonable, de 4 a 8).

- Apoyo del 30 %: en la 1ª parte de 2019–2026 el II es entre el 29 y el 41 % de II + III; en el programa, 6 de 15 temas (40 %); en el Supuesto II de julio de 2026, todavía con el formato antiguo, 7 de 20 (35 %) eran de Windows y Linux. A la baja: en los Supuestos I de 2019–2026 solo 1 de 100 era del II.
- Reparto dentro del III: los 5 Supuestos I de LI (100 preguntas), con más peso para lo reciente (0,5 · 0,75 · 1 · 1,5 · 1,5).
- Reparto dentro del II: criterio de Claude a partir de su peso en la 1ª parte y de lo que encaja en un caso de desarrollo.

| Bloque III | % | Bloque II | % |
|---|---|---|---|
| T7 Web (HTML, CSS, JS, XML, Python/PHP) | 16 | T4 Windows, Linux y móviles | 10 |
| T5 Java, JEE y .NET | 16 | T5 SGBD, NoSQL y big data | 7 |
| T3 SQL | 11 | T3 Estructuras y algoritmos | 6 |
| T8 Accesibilidad y seguridad | 8 | T6 IA, BI, OLTP y OLAP | 5 |
| T9 Git, pruebas, CI y metodologías | 7 | T1 y T2 Hardware y periféricos | 2 |
| T6 Servicios web | 6 | | |
| T4 Patrones y UML | 4 | | |
| T1 y T2 Modelado y lenguajes | 2 | | |

## Estimación de la 1ª parte y del examen completo — 16-12-2026

**1ª parte (80 preguntas).** Datos: exámenes de acceso libre de 2019, 2022, 2024, 2025 y julio de 2026, con pesos 0,5 · 0,75 · 1 · 1,5 · 1,5. B2-T6 es nuevo: lleva 2,5 preguntas **estimadas**, y el resto se reduce en proporción.

**Examen completo.** En nota, cada parte vale 50 puntos, así que es la media de las dos. En preguntas, son 80 + 20. El supuesto es la estimación 70/30 de arriba.

| Bloque | 1ª parte | Supuesto I | Total en nota | Preguntas de 100 |
|---|---|---|---|---|
| I | 24,5 % (≈ 20) | 0 | 12 % | 20 |
| II | 20,4 % (≈ 16) | 30 % | 25 % | 22 |
| III | 28,4 % (≈ 23) | 70 % | 49 % | 37 |
| IV | 26,7 % (≈ 21) | 0 | 13 % | 21 |

| Tema | 1ª parte % | Supuesto % | Total en nota % |
|---|---|---|---|
| B3-T5 Java, JEE, .NET | 3,6 | 16 | 9,8 |
| B3-T7 Web | 3,3 | 16 | 9,6 |
| B2-T4 Sistemas operativos | 4,7 | 10 | 7,4 |
| B3-T3 SQL | 3,5 | 11 | 7,3 |
| B2-T5 NoSQL | 3,9 | 7 | 5,5 |
| B3-T9 Git y metodologías | 3,9 | 7 | 5,4 |
| B3-T8 Accesibilidad y seguridad | 2,8 | 8 | 5,4 |
| B2-T3 Estructuras y algoritmos | 2,7 | 6 | 4,3 |
| B3-T6 Servicios web | 2,5 | 6 | 4,2 |
| B2-T6 IA y BI (nuevo, estimado) | 3,1 | 5 | 4,1 |
| B3-T4 Patrones y UML | 3,2 | 4 | 3,6 |

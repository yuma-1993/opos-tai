<!-- Escalabilidad, CAP, BASE y los cuatro tipos | B2-T5 -->
> [!abstract] Qué vas a leer
> Qué cambia en **NoSQL** frente a SQL: el esquema, la forma de crecer, la consistencia (**CAP**, **BASE**) y los **cuatro tipos** con sus productos.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. SQL frente a NoSQL

| | SQL | NoSQL |
|---|---|---|
| Esquema | **Fijo**, definido antes | **Flexible**, sin definir antes |
| Datos | Estructurados | Semiestructurados o sin estructura |
| Crecimiento típico | Vertical | **Horizontal** |
| Transacciones | **ACID** | Normalmente **BASE** |
| Consultas complejas | Muy potentes | Soporte más limitado |

## 2. Escalabilidad

- **Vertical**: más CPU, RAM o disco en **un** servidor. Tiene techo.
- **Horizontal**: más **nodos**. Da más capacidad y además **resiliencia**: si cae uno, quedan los demás.

> [!tip] Imagen
> Vertical es comprar un camión más grande. Horizontal es comprar más camiones: si uno se avería, el reparto sigue.

## 3. Teorema CAP

Ante un fallo de red, un sistema distribuido no puede garantizar a la vez las tres cosas:

| Letra | Propiedad | Significa |
|---|---|---|
| **C** | Consistencia | Todos los nodos ven los **mismos datos** a la vez |
| **A** | Disponibilidad | Siempre hay **respuesta**, aunque falle un nodo |
| **P** | Tolerancia a particiones | Sigue funcionando aunque los nodos **pierdan la comunicación** |

| Combinación | Sacrifica | Ejemplos habituales |
|---|---|---|
| **CP** | Disponibilidad | MongoDB, HBase, Redis |
| **AP** | Consistencia total | Cassandra, CouchDB, DynamoDB, Riak |
| **CA** | Particiones | Relacionales en un solo servidor |

> [!important] La idea de fondo
> En una red real las particiones ocurren, así que la P no se elige. La decisión es **C o A** mientras dura el corte.

## 4. ACID y BASE

| ACID (relacional) | BASE (NoSQL) |
|---|---|
| **A**tomicidad: todo o nada | **B**asic **A**vailability: disponibilidad básica |
| **C**onsistencia: respeta las reglas | **S**oft state: estado suave, puede cambiar solo |
| **I** (aislamiento): no se interfieren | **E**ventual consistency: consistencia eventual |
| **D**urabilidad: lo confirmado permanece | |

**Consistencia eventual**: los nodos pueden no coincidir durante un rato, pero la escritura se propaga y **acaban** iguales.

> [!warning] Falso amigo
> *Eventual* en inglés es «al final», no «a veces».

## 5. Claves

| Clave | Cómo nace |
|---|---|
| **Sintética** (según el test) | Combina o deriva **campos existentes** del documento |
| **Autogenerada** | La crea el sistema, con un contador o al azar (UUID, ObjectId) |

> [!note] Matiz
> En bases de datos relacionales, «clave sintética» o *surrogate key* suele ser justo la artificial. Aquí sigue la definición del test.

## 6. Los cuatro tipos

| Tipo | Guarda | Productos |
|---|---|---|
| **Clave-valor** | Un valor por clave | Redis, Riak, Voldemort, Dynamo |
| **Documental** | Documentos JSON o BSON | MongoDB, CouchDB, RavenDB, Terrastore |
| **Columnas** | Familias de columnas | Cassandra, HBase |
| **Grafos** | Nodos y aristas | Neo4j |

Los grafos destacan cuando lo importante son las **relaciones**: redes sociales, rutas, fraude. *Cosmos DB* aparece en el test como documental, aunque es multimodelo.

## 🔑 Resumen ultra-rápido

- NoSQL: esquema flexible, crece en **horizontal** y resiste fallos.
- CAP: dos de tres; en la práctica, C o A. CP: MongoDB. AP: Cassandra.
- BASE: disponibilidad básica, estado suave, consistencia **eventual**.
- Clave-valor Redis; documental MongoDB; columnas Cassandra; grafos Neo4j.

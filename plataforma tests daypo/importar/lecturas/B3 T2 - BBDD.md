<!-- Niveles, integridad, claves, Codd y dependencias | B3-T1.2 y B3-T3 -->
> [!abstract] Qué vas a leer
> El vocabulario del **diseño de bases de datos**: en qué modelo cae cada cosa, los dos tipos de **integridad**, las claves, las primeras **reglas de Codd** y las **dependencias**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Los tres modelos

| Modelo | Qué se hace | Palabras |
|---|---|---|
| **Conceptual** | Diagrama **E/R** | Entidad, atributo, interrelación |
| **Lógico** | Tablas y **normalización** | Relación, tupla, clave |
| **Físico** | Índices y almacenamiento | Ficheros, particiones |

> [!tip] Orden
> Primero **dibujo** (conceptual), luego hago **tablas** (lógico) y al final decido **cómo se guardan** (físico).

## 2. Dos «grados» distintos

| Grado de… | Modelo | Cuenta |
|---|---|---|
| La **relación** | Lógico | Sus **atributos** (columnas) |
| La **interrelación** | Conceptual | Las **entidades** que participan |

> [!example] Comparación
> EMPLEADO(id, nombre, salario) tiene grado **3**. La interrelación «trabaja en», entre Empleado y Departamento, tiene grado **2** (binaria). La **cardinalidad** de una relación es otra cosa: su número de **filas**.

## 3. Integridad

| Tipo | Regla |
|---|---|
| **De entidad** (o identidad) | Ningún atributo de la **clave primaria** puede ser nulo. Si es compuesta, **ninguno** de ellos |
| **Referencial** | La **clave ajena** coincide con una primaria existente **o es nula** |

> [!important] ¿Puede ser nula?
> La primaria, **nunca**. La ajena, **sí**.

## 4. Superclave y clave candidata

- **Superclave**: cualquier conjunto que identifica la fila, aunque le **sobren** atributos.
- **Clave candidata**: superclave **mínima**. Si quitas algo, deja de identificar.

Toda candidata es superclave; no toda superclave es candidata.

> [!example] Con un DNI
> {DNI} es candidata. {DNI, nombre} es superclave, pero no candidata: el nombre sobra.

De las candidatas se elige una **primaria**; las demás son **alternativas**.

## 5. Primeras reglas de Codd

| Regla | Nombre | Idea |
|---|---|---|
| **0** | Fundamental | El sistema gestiona la base solo con medios **relacionales** |
| **1** | De la información | Todo está en **tablas**, en el nivel lógico |
| **2** | Acceso garantizado | Se llega a cada dato con tabla + columna + **clave primaria** |
| **3** | Valores nulos | Tratamiento **sistemático** de los nulos |

> [!note] Son 13
> Se llaman «las 12 reglas», pero van de la 0 a la 12.

## 6. Dependencias

| Dependencia | Definición |
|---|---|
| **Funcional** (X → Y) | A cada X le corresponde **un único** Y |
| **Funcional completa** | Depende de **toda** la clave, no de una parte |
| **Transitiva** | Depende a través de **otro** atributo: X → Y → Z |
| **Multivaluada** (X ↠ Y) | A cada X le corresponde un **conjunto** definido de Y |

Cada una lleva a una forma normal: parcial → 2FN, transitiva → 3FN, multivaluada → 4FN.

## 🔑 Resumen ultra-rápido

- E/R = conceptual. Normalización = lógico.
- Grado de relación: columnas. Grado de interrelación: entidades.
- Entidad: primaria nunca nula. Referencial: ajena existente o nula.
- Candidata = superclave mínima.
- Codd 0 fundamental, 1 información, 2 acceso garantizado, 3 nulos.
- Funcional: uno. Multivaluada: un conjunto.

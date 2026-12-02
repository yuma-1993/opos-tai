Son las dos formas típicas del **modelado dimensional** de un [[Data warehouse (definición de Inmon)|data warehouse]]. Parten de dos tipos de tabla: la **tabla de hechos** (las **medidas** numéricas, como importe o unidades, y las claves de las dimensiones) y las **tablas de dimensión** (el **contexto** por el que se analiza: tiempo, producto, cliente, territorio).

- **Esquema en estrella**: una tabla de hechos en el centro y las dimensiones alrededor, **desnormalizadas**. Es el más simple y rápido.
- **Esquema en copo de nieve**: como la estrella, pero las dimensiones están **normalizadas** en varias tablas (producto → categoría → familia). Ocupa menos, pero necesita más JOIN.
- **Constelación** (o galaxia): varias tablas de hechos que comparten dimensiones.

Truco: en el **copo de nieve** las puntas de la estrella se «ramifican» en más tablas porque se normalizan. Que el OLAP esté **desnormalizado** (estrella) es una de las diferencias con el OLTP, que está normalizado.

**Conexiones con otros conceptos TAI:**
- [[OLTP vs OLAP]]: el diseño desnormalizado es propio del OLAP.
- [[Dimensión lentamente cambiante (SCD)]]: cómo se guardan los cambios en una tabla de dimensión.

[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]

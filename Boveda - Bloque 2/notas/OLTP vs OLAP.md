**OLTP** (*On-Line Transaction Processing*, procesamiento de **transacciones** en línea) son los sistemas del **día a día**, que registran operaciones (una venta, una solicitud en una sede electrónica, una nómina). Es la base de la pirámide de sistemas de información (TPS). **OLAP** (*On-Line Analytical Processing*, procesamiento **analítico** en línea) son los sistemas para **analizar** grandes volúmenes de datos históricos desde varias dimensiones.

| | **OLTP** | **OLAP** |
|---|---|---|
| Para qué | **Operar** el negocio | **Analizar** y decidir |
| Usuarios | **Muchos** | **Pocos** (analistas, directivos) |
| Operaciones | **INSERT, UPDATE, DELETE** y lecturas cortas | **SELECT** complejas con agregaciones |
| Datos | **Actuales** y detallados | **Históricos**, agregados |
| Diseño | **Normalizado** (3FN) | **Desnormalizado**: [[Esquema en estrella y copo de nieve\|estrella o copo de nieve]] |
| Prioridad | Integridad y concurrencia (**ACID**) | Velocidad de consulta |
| Tiempo de respuesta | Milisegundos | Segundos o minutos |
| Actualización | Continua | Por **cargas periódicas** (ETL) |
| Dónde vive | Base de datos operacional | [[Data warehouse (definición de Inmon)\|Data warehouse]], data mart, cubo |

La frase que hay que saber: **OLTP registra, OLAP analiza.** Los datos nacen en el OLTP, pasan por el [[ETL vs ELT|ETL]] y llegan al data warehouse, donde los explota el OLAP. Se separan porque las consultas pesadas sobre el OLTP frenarían las operaciones del día a día. Los sistemas **HTAP** hacen las dos cosas sobre los mismos datos.

**Conexiones con otros conceptos TAI:**
- [[ACID (transacciones)]] (Bloque 3): la prioridad del OLTP.
- [[Formas normales (1FN a 6FN)]] (Bloque 3): el OLTP se normaliza; el OLAP se desnormaliza a propósito.

[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]
[[B2 - T1 INFORMATICA BASICA]]

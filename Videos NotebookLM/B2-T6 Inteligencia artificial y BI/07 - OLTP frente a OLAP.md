# OLTP frente a OLAP

> Tema 6 del Bloque II del temario de TAI (Técnico Auxiliar de Informática), Parte II — Inteligencia de negocio, cuadros de mando, OLTP y OLAP. Apartado 7 de 10.


> [!note] Lo que ya tienes en B2-T1
> La **pirámide** TPS → MIS → DSS → EIS, qué es **BI**, la **minería de datos**, los **cubos OLAP** (hechos y dimensiones), sus **variantes** (MOLAP, ROLAP, HOLAP…), **MDX**, las **operaciones** (drill down, roll up, slice, dice, pivot) y el **ETL** (Kettle/PDI, SSIS) están en B2-T1, parte I. Aquí solo se añade lo que falta.



- **OLTP** (*On-Line Transaction Processing*, procesamiento de **transacciones** en línea): los sistemas del **día a día**, que registran operaciones. Es la base de la pirámide (TPS).
- **OLAP** (*On-Line Analytical Processing*, procesamiento **analítico** en línea): los sistemas para **analizar** grandes volúmenes de datos históricos desde varias dimensiones.

| | **OLTP** | **OLAP** |
|---|---|---|
| Para qué | **Operar** el negocio | **Analizar** y decidir |
| Ejemplo | Registrar una venta, una solicitud en una sede electrónica, una nómina | Ventas por provincia y trimestre de los últimos 5 años |
| Usuarios | **Muchos** (empleados, clientes, ciudadanía) | **Pocos** (analistas, directivos) |
| Operaciones | **INSERT, UPDATE, DELETE** y lecturas cortas | **SELECT** complejas con agregaciones (SUM, AVG, GROUP BY) |
| Datos | **Actuales** y detallados | **Históricos**, agregados y resumidos |
| Diseño | **Normalizado** (3FN) para evitar redundancia | **Desnormalizado**: esquema en **estrella** o copo de nieve |
| Cada operación toca | Pocas filas | Millones de filas |
| Tiempo de respuesta | Milisegundos | Segundos o minutos |
| Prioridad | Integridad y concurrencia: transacciones **ACID** | Velocidad de consulta |
| Actualización | Continua, en tiempo real | Por **cargas periódicas** (ETL), p. ej. cada noche |
| Dónde vive | Base de datos operacional | **Data warehouse**, data mart, cubo |

> [!important] La frase que hay que saber
> **OLTP registra, OLAP analiza.** Los datos nacen en el OLTP, pasan por el **ETL** y llegan al **data warehouse**, donde los explota el OLAP. Si se analizara directamente sobre el OLTP, las consultas pesadas frenarían las operaciones del día a día: por eso se separan.

> [!note] HTAP
> Hay sistemas **HTAP** (*Hybrid Transactional/Analytical Processing*) que hacen las dos cosas sobre los mismos datos, normalmente con almacenamiento en memoria y por columnas.

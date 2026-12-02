Un **data warehouse** (DWH, almacén de datos) es el almacén de datos históricos e integrados, orientados al análisis, a diferencia de las bases de datos transaccionales, orientadas a la operación. **Bill Inmon** (el «padre» del data warehouse) lo define como una colección de datos:

- **Orientada a temas**: organizada por asuntos del negocio (clientes, ventas, expedientes), no por aplicaciones.
- **Integrada**: une datos de varias fuentes con formatos, códigos y unidades homogéneos.
- **Variante en el tiempo**: guarda la historia; cada dato tiene su fecha.
- **No volátil**: los datos se cargan y se consultan; no se modifican ni se borran como en un OLTP.

…que sirve de apoyo a la **toma de decisiones**. Mnemotecnia «**TINo**»: **T**emas · **I**ntegrada · **N**o volátil · variante en el tiempo (**o** de «época»).

**Inmon frente a Kimball**: Inmon es *top-down* (se empieza por el data warehouse **corporativo**, normalizado, y de él salen los data marts: visión única y coherente, pero lento y caro); **Kimball** es *bottom-up* (se empieza por los **data marts** de cada área, que se integran entre sí con dimensiones comunes: resultados rápidos, pero riesgo de incoherencias).

**Conexiones con otros conceptos TAI:**
- [[OLTP vs OLAP]]: el DWH es donde vive el OLAP.
- [[ETL vs ELT]]: cómo llegan los datos de los sistemas operacionales al DWH.
- [[Data mart vs Data lake]]: el almacén pequeño de un departamento y el repositorio en bruto.
- [[Esquema en estrella y copo de nieve]]: cómo se modelan sus tablas.

[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]
[[B2 - T1 INFORMATICA BASICA]]

**ETL** (*Extract, Transform and Load*: extraer → **transformar** → cargar) es el proceso con el que el [[Data warehouse (definición de Inmon)|data warehouse]] recibe y consolida los datos de los sistemas operacionales (TPS/OLTP). Los datos se limpian y transforman **antes** de entrar al almacén. Herramientas: **Kettle**, integrado en la suite **Pentaho Data Integration (PDI)** (Java), y **SQL Server Integration Services (SSIS)** (Microsoft).

**ELT** (extraer → cargar → **transformar dentro** del destino) invierte los dos últimos pasos: los datos se cargan en bruto y se transforman ya en el destino. Es habitual en la nube y en los [[Data mart vs Data lake|data lakes]].

Flujo completo de la inteligencia de negocio: **fuentes OLTP → ETL → data warehouse / data marts → OLAP y minería de datos → informes y cuadros de mando**.

[[OLTP vs OLAP]]
[[B2 - T1 INFORMATICA BASICA]]
[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]

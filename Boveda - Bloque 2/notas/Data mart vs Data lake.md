Un **data mart** es un almacén de datos **pequeño y de un solo departamento o tema** (p. ej. solo RR. HH.). En el enfoque de Inmon sale del [[Data warehouse (definición de Inmon)|data warehouse]] corporativo; en el de Kimball, los data marts se construyen primero y, integrados, forman el data warehouse.

Un **data lake** (lago de datos) es un repositorio de datos **en bruto**, de cualquier tipo (estructurados, semiestructurados, imágenes, logs), que se guardan **sin transformar**. La diferencia clave con el data warehouse es cuándo se aplica el esquema: en el data lake, **al leer** (*schema-on-read*); en el data warehouse, **al escribir** (*schema-on-write*).

El **lakehouse** combina los dos: lo barato y flexible del data lake (cualquier dato) con las ventajas del data warehouse (estructura, transacciones).

[[ETL vs ELT]] (en los data lakes es habitual el ELT)
[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]

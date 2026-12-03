# El almacén de datos (data warehouse)

> Tema 6 del Bloque II del temario de TAI (Técnico Auxiliar de Informática), Parte II — Inteligencia de negocio, cuadros de mando, OLTP y OLAP. Apartado 8 de 10.


### 8.1 Definición de Inmon

**Bill Inmon** (el «padre» del data warehouse) lo define como una colección de datos:

| Característica | Significa |
|---|---|
| **Orientada a temas** | Organizada por asuntos del negocio (clientes, ventas, expedientes), no por aplicaciones |
| **Integrada** | Une datos de varias fuentes con formatos, códigos y unidades homogéneos |
| **Variante en el tiempo** | Guarda la historia: cada dato tiene su fecha |
| **No volátil** | Los datos se cargan y se consultan; no se modifican ni se borran como en un OLTP |

…que sirve de apoyo a la **toma de decisiones**.

> [!tip] Mnemotecnia: «TINo»
> **T**emas · **I**ntegrada · **N**o volátil · variante en el tiempo (**o** de «época»).

### 8.2 Inmon frente a Kimball

| | **Inmon** (*top-down*) | **Kimball** (*bottom-up*) |
|---|---|---|
| Se empieza por | El data warehouse **corporativo**, normalizado | Los **data marts** de cada área, dimensionales |
| Los data marts | Salen del data warehouse | Se integran entre sí (bus de datos con dimensiones comunes) y forman el data warehouse |
| Ventaja | Visión única y coherente | Resultados rápidos |
| Inconveniente | Lento y caro de construir | Riesgo de incoherencias entre áreas |

### 8.3 Modelado dimensional

| Concepto | Qué es |
|---|---|
| **Tabla de hechos** | Las **medidas** numéricas (importe, unidades, duración) y las claves de las dimensiones |
| **Tabla de dimensión** | El **contexto** por el que se analiza: tiempo, producto, cliente, territorio |
| **Granularidad** | El nivel de detalle de cada fila de hechos (cada venta, o el total diario) |
| **Esquema en estrella** | Una tabla de hechos en el centro y las dimensiones alrededor, **desnormalizadas**. El más simple y rápido |
| **Esquema en copo de nieve** | Como la estrella, pero las dimensiones están **normalizadas** en varias tablas (producto → categoría → familia). Ocupa menos, pero necesita más JOIN |
| **Constelación** (o galaxia) | Varias tablas de hechos que comparten dimensiones |
| **Dimensión *outrigger*** (Kimball) | **Una tabla de dimensión enlazada desde otra tabla de dimensión**, no desde la de hechos. Por ejemplo, la dimensión Cliente apunta a la dimensión Fecha para su «fecha de alta» (INAP 2025). Distractores: hechos enlazados con hechos, dimensión enlazada con hechos (eso es lo normal) |
| Otras dimensiones de Kimball | **Conformada** (la comparten varios data marts con el mismo significado), **degenerada** (una clave que vive en la tabla de hechos sin tabla propia, como el nº de factura), **basura** o *junk* (agrupa indicadores sueltos), **de rol** o *role-playing* (la misma dimensión con varios papeles: fecha de pedido y fecha de envío) |
| **Dimensión lentamente cambiante** (SCD) | Cómo guardar los cambios de una dimensión (un cliente se muda): **tipo 1** sobrescribe (se pierde la historia), **tipo 2** añade una fila nueva con fechas de vigencia (guarda la historia), **tipo 3** añade una columna con el valor anterior |

### 8.4 Data mart, data lake y ETL/ELT

| Concepto | Qué es |
|---|---|
| **Data mart** | Un almacén **pequeño y de un solo departamento o tema** (p. ej. solo RR. HH.) |
| **Data lake** (lago de datos) | Repositorio de datos **en bruto**, de cualquier tipo (estructurados, semiestructurados, imágenes, logs), que se guardan **sin transformar**. El esquema se aplica al leer (*schema-on-read*); en el data warehouse, al escribir (*schema-on-write*) |
| **Lakehouse** | Combina el data lake (barato, cualquier dato) con las ventajas del data warehouse (estructura, transacciones) |
| **ETL** | Extraer → **transformar** → cargar: los datos se limpian **antes** de entrar al almacén |
| **ELT** | Extraer → cargar → **transformar dentro** del destino (habitual en la nube y en los data lakes) |
| **ODS** (*Operational Data Store*) | Almacén intermedio con datos operativos recientes e integrados, antes del data warehouse |

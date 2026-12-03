# Inteligencia de negocio (BI)

> Tema 6 del Bloque II del temario de TAI (Técnico Auxiliar de Informática), Parte II — Inteligencia de negocio, cuadros de mando, OLTP y OLAP. Apartado 9 de 10.


- **Inteligencia de negocio** (*Business Intelligence*, BI): conjunto de procesos, tecnologías y herramientas que convierten los **datos** en **información** y la información en **conocimiento** para **tomar mejores decisiones** (definición base en B2-T1).
- Cadena completa: **fuentes OLTP → ETL → data warehouse / data marts → OLAP y minería de datos → informes y cuadros de mando**.

| Tipo de análisis | Pregunta | Ejemplo |
|---|---|---|
| **Descriptivo** | ¿Qué ha pasado? | Expedientes resueltos el último mes |
| **Diagnóstico** | ¿Por qué ha pasado? | Por qué se han retrasado en una provincia |
| **Predictivo** | ¿Qué pasará? | Solicitudes previstas en la campaña de renta (aquí entra el aprendizaje automático) |
| **Prescriptivo** | ¿Qué debo hacer? | Cuánto personal asignar a cada oficina |

| Herramienta | Fabricante |
|---|---|
| **Power BI** | Microsoft |
| **Tableau** | Salesforce |
| **Qlik Sense** / QlikView | Qlik |
| **Looker** / Looker Studio | Google |
| **Oracle Analytics** | Oracle |
| **SAP BusinessObjects** | SAP |
| **Pentaho** | Hitachi Vantara (tiene versión libre) |
| **Apache Superset**, **Metabase** | Software libre |
| **SQL Server Analysis Services** (SSAS) | Microsoft: crea y sirve **cubos OLAP** (se consultan con MDX o DAX) |

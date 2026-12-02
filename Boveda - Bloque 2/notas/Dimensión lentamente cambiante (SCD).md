Una **dimensión lentamente cambiante** (*Slowly Changing Dimension*, SCD) es la forma de guardar los cambios en una **tabla de dimensión** de un data warehouse (p. ej. un cliente que se muda). Hay tres tipos:

- **Tipo 1**: **sobrescribe** el valor; se pierde la historia.
- **Tipo 2**: añade una **fila nueva** con fechas de vigencia; guarda la historia.
- **Tipo 3**: añade una **columna** con el valor anterior.

Truco: 1 = una sola versión, 2 = dos filas (o más), 3 = otra columna.

[[Esquema en estrella y copo de nieve]]
[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]

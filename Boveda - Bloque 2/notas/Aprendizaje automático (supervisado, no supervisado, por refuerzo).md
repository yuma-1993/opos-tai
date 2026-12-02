El **aprendizaje automático** (*machine learning*, ML) es la parte de la IA en la que el sistema **aprende de los datos** en lugar de seguir reglas programadas a mano. La relación que hay que tener clara es **IA ⊃ aprendizaje automático ⊃ [[Aprendizaje profundo y redes neuronales|aprendizaje profundo]]**: la IA incluye también la IA simbólica, que no aprende.

Se clasifica según **con qué datos aprende**:
- **Supervisado**: datos **etiquetados** (cada ejemplo trae la respuesta correcta). Tareas: **clasificación** (categoría: spam/no spam) y **regresión** (número: precio de una vivienda). Algoritmos: regresión lineal y logística, árboles de decisión, *random forest*, SVM, k-NN, Naive Bayes.
- **No supervisado**: datos **sin etiquetar**; busca estructura. Tareas: **agrupamiento** (*clustering*), reducción de dimensionalidad, reglas de asociación. Algoritmos: k-means, clustering jerárquico, PCA, Apriori.
- **Por refuerzo**: un **agente** actúa en un entorno y recibe **recompensas** o castigos (juegos, robótica, RLHF). Algoritmo: Q-learning.
- **Semisupervisado**: pocos datos etiquetados y muchos sin etiquetar.
- **Autosupervisado**: saca las etiquetas de los propios datos (p. ej. predecir la palabra siguiente); así se entrenan los [[LLM (gran modelo de lenguaje)|LLM]].

Truco: **supervisado** = hay «profesor» (la etiqueta); **no supervisado** = sin profesor, busca grupos; **refuerzo** = premio o castigo después de actuar.

**Conexiones con otros conceptos TAI:**
- [[Matriz de confusión y métricas (precisión, exhaustividad, F1)]]: cómo se evalúa un modelo de clasificación.
- [[Big Data]]: sin datos de calidad no hay IA; Spark MLlib y Mahout hacen ML sobre Big Data.

[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]

# Aprendizaje automático (machine learning)

> Tema 6 del Bloque II del temario de TAI (Técnico Auxiliar de Informática), Parte I — Inteligencia artificial. Apartado 2 de 10.


### 2.1 Tipos de aprendizaje

| Tipo | Con qué datos aprende | Tareas típicas | Algoritmos típicos |
|---|---|---|---|
| **Supervisado** | Datos **etiquetados** (cada ejemplo trae la respuesta correcta) | **Clasificación** (categoría: spam/no spam) y **regresión** (número: precio de una vivienda) | Regresión lineal y logística, árboles de decisión, *random forest*, SVM (máquinas de vectores de soporte), k-NN (vecinos más cercanos), Naive Bayes |
| **No supervisado** | Datos **sin etiquetar**: busca estructura | **Agrupamiento** (*clustering*), reducción de dimensionalidad, reglas de asociación («quien compra pan compra leche») | k-means, clustering jerárquico, PCA (análisis de componentes principales), Apriori |
| **Por refuerzo** | Un **agente** actúa en un entorno y recibe **recompensas** o castigos | Juegos, robótica, conducción, ajustar chatbots con valoraciones humanas (RLHF) | Q-learning |
| **Semisupervisado** | Pocos datos etiquetados y muchos sin etiquetar | Igual que el supervisado, con menos etiquetas | — |
| **Autosupervisado** | Saca las etiquetas de los propios datos (p. ej. predecir la palabra siguiente) | Entrenar LLM y modelos fundacionales | — |

> [!tip] Truco
> **Supervisado** = hay «profesor» (la etiqueta). **No supervisado** = sin profesor, busca grupos. **Refuerzo** = premio o castigo después de actuar.

### 2.2 Cómo se entrena y se evalúa un modelo

- Los datos se dividen en **entrenamiento** (para aprender), **validación** (para ajustar los hiperparámetros) y **prueba** o test (para medir el resultado final con datos que el modelo no ha visto).
- **Sobreajuste** (*overfitting*): el modelo memoriza los datos de entrenamiento y falla con datos nuevos. **Subajuste** (*underfitting*): el modelo es demasiado simple y falla incluso con los de entrenamiento.
- **Métricas de clasificación**, a partir de la **matriz de confusión** (verdaderos y falsos positivos y negativos):

| Métrica | Qué mide | Fórmula |
|---|---|---|
| **Exactitud** (*accuracy*) | Aciertos sobre el total | (VP + VN) / total |
| **Precisión** | De lo que el modelo dijo «sí», cuánto era «sí» | VP / (VP + FP) |
| **Exhaustividad** o sensibilidad (*recall*) | De todos los «sí» reales, cuántos encontró | VP / (VP + FN) |
| **F1** | Media armónica de precisión y exhaustividad | 2·P·R / (P + R) |

> [!example] Por qué la exactitud engaña
> Si el 99 % de los correos no son fraude, un modelo que siempre dice «no es fraude» tiene un 99 % de exactitud y **no detecta ni un fraude** (exhaustividad 0). En datos desequilibrados se miran precisión, exhaustividad y F1.

- **Minería de datos** (*data mining*): aplicar estas técnicas para encontrar patrones ocultos en grandes volúmenes de datos (ya en B2-T1).

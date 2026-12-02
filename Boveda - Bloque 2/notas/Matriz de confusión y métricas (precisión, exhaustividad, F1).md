Para evaluar un modelo de clasificación se parte de la **matriz de confusión**, que cuenta los **verdaderos positivos** (VP), **verdaderos negativos** (VN), **falsos positivos** (FP) y **falsos negativos** (FN). De ahí salen las métricas:

- **Exactitud** (*accuracy*): aciertos sobre el total → (VP + VN) / total.
- **Precisión**: de lo que el modelo dijo «sí», cuánto era «sí» → **VP / (VP + FP)**.
- **Exhaustividad** o sensibilidad (*recall*): de todos los «sí» reales, cuántos encontró → **VP / (VP + FN)**.
- **F1**: media armónica de precisión y exhaustividad → 2·P·R / (P + R).

**¿Por qué no basta la exactitud?** Si el 99 % de los correos no son fraude, un modelo que siempre dice «no es fraude» tiene un 99 % de exactitud y **no detecta ni un fraude** (exhaustividad 0). En datos desequilibrados se miran precisión, exhaustividad y F1.

Estas métricas se calculan con el conjunto de **prueba** (datos que el modelo no ha visto), no con el de entrenamiento. Así se detecta el **sobreajuste** (el modelo memoriza el entrenamiento y falla con datos nuevos).

[[Aprendizaje automático (supervisado, no supervisado, por refuerzo)]]
[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]

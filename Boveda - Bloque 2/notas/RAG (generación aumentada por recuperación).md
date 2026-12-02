**RAG** (*Retrieval-Augmented Generation*, generación aumentada por recuperación) es una técnica en la que, **antes de responder**, el sistema **busca en documentos propios** y se los da al [[LLM (gran modelo de lenguaje)|modelo de lenguaje]] junto con la pregunta.

**¿Por qué hace falta esto?** Un LLM solo «sabe» lo que vio al entrenarse y puede **alucinar** (dar respuestas convincentes pero falsas). Con RAG, las respuestas son **más actualizadas y con fuente**, y hay **menos alucinaciones**. Por eso aparece como medida para mitigar el riesgo de alucinaciones, junto con contrastar con fuentes y la revisión humana.

No hay que confundirlo con el **ajuste fino** (*fine-tuning*), que reentrena el propio modelo con datos de una tarea; RAG no cambia el modelo, le pasa información en cada consulta.

[[B2 - T6 INTELIGENCIA ARTIFICIAL Y BI]]

---
tags:
  - bloque2
  - tema6
  - inteligencia-artificial
  - machine-learning
  - ia-generativa
  - business-intelligence
  - cuadros-de-mando
  - oltp
  - olap
  - data-warehouse
bloque: 2
tema: 6
titulo: "Fundamentos de inteligencia artificial, tecnologías asociadas y áreas de aplicación. Uso responsable y riesgos. Inteligencia de negocio y cuadros de mando. OLTP y OLAP"
estado: por-repasar
importancia: 2   # tema nuevo en la convocatoria 2026: sin histórico de preguntas (ver 🎯 Prioridades en la web)
preguntas_examen: 0
---

# 🔥🔥 Tema 6 · Bloque 2 — Inteligencia artificial, inteligencia de negocio y OLTP/OLAP

> [!abstract] De qué va este tema
> Tema **nuevo** del programa de 2026 (II.6). Tiene dos mitades que se tocan en los datos: (1) la **inteligencia artificial**: qué es, cómo aprende una máquina (aprendizaje automático y profundo), las tecnologías y herramientas que se usan, dónde se aplica y qué riesgos tiene; y (2) la **inteligencia de negocio**: cómo se pasa de los datos de las operaciones diarias (**OLTP**) a datos preparados para analizar (**data warehouse**, **OLAP**) y de ahí a **cuadros de mando** con indicadores. La pirámide de sistemas de información, los cubos y operaciones OLAP y el ETL ya están en [[B2 - T1 INFORMATICA BASICA|B2-T1, parte I]]: aquí no se repiten, se amplían. La parte jurídica de la IA (Reglamento europeo de IA, AESIA) está en [[B1 - T7 PROTECCION DE DATOS|B1-T7]].

> [!complemento] Conocimiento general de Claude (no hay PDF ni temario de origen)
> Esta nota se escribió el 02-12-2026, cuando el tema entró en el programa, y **no sale de ninguna fuente de la bóveda**: ni el PDF de Carlos Velilla ni el Temario complementario lo traen (solo menciones sueltas). Todo es conocimiento general. Se ha priorizado lo que ya ha salido en exámenes TAI 2018–2025 en otros temas (redes GAN en 2022 PI, TensorFlow en 2025 LI, Machine Learning Services de SQL Server en 2022 LI, ALIA en 2025 LI, OpenStack en 2018 PI). Si aparece un temario oficial o un PDF de este tema, hay que contrastarla con él.

---

## Parte I — Inteligencia artificial

## 1. Qué es la inteligencia artificial

### 1.1 Definición y origen

- **Inteligencia artificial (IA)**: disciplina de la informática que crea sistemas capaces de hacer tareas que, si las hiciera una persona, diríamos que requieren inteligencia: razonar, aprender, reconocer imágenes o voz, entender lenguaje, decidir.
- La definición **legal** en la UE es la del art. 3.1 del Reglamento de IA: un sistema basado en una máquina, con distintos niveles de autonomía, que **infiere** de la información de entrada cómo generar predicciones, contenidos, recomendaciones o decisiones (ver [[B1 - T7 PROTECCION DE DATOS|B1-T7]]).

| Hito | Año | Qué |
|---|---|---|
| **Test de Turing** | 1950 | Alan Turing, «Computing Machinery and Intelligence»: una máquina es «inteligente» si un evaluador humano no distingue sus respuestas de las de una persona |
| **Conferencia de Dartmouth** | 1956 | John **McCarthy** acuña el término «inteligencia artificial» |
| **Perceptrón** | 1958 | Frank Rosenblatt: primera neurona artificial que aprende |
| **Sistemas expertos** | años 70–80 | Reglas «si… entonces» escritas por expertos (p. ej. MYCIN, diagnóstico médico) |
| «**Inviernos de la IA**» | 70 y finales de los 80 | Expectativas incumplidas → recortes de financiación |
| **Deep Blue** gana a Kasparov | 1997 | Ajedrez, por búsqueda y fuerza bruta |
| **Aprendizaje profundo** | 2012 | La red AlexNet arrasa en reconocimiento de imágenes (ImageNet) gracias a las GPU |
| **Transformer** | 2017 | Artículo «Attention Is All You Need» (Google): base de los modelos de lenguaje actuales |
| **IA generativa** de masas | 2022 | ChatGPT (OpenAI) populariza los grandes modelos de lenguaje |

### 1.2 Tipos de IA

| Clasificación | Tipos |
|---|---|
| Por capacidad | **IA débil o estrecha** (ANI): hace una tarea concreta (todas las que existen hoy) · **IA fuerte o general** (AGI): igualaría a una persona en cualquier tarea intelectual (hipotética) · **Superinteligencia** (ASI): la superaría (hipotética) |
| Por enfoque | **Simbólica** (o clásica): conocimiento escrito como reglas y lógica, p. ej. sistemas expertos; es explicable pero rígida · **Conexionista** (o subsimbólica): aprende de los datos con redes neuronales; es flexible pero opaca («caja negra») |
| Por lo que produce | **Discriminativa o predictiva**: clasifica o predice (¿es spam?, ¿cuánto venderé?) · **Generativa**: crea contenido nuevo (texto, imagen, audio, vídeo, código) |

> [!important] IA ⊃ aprendizaje automático ⊃ aprendizaje profundo
> - **IA**: el campo entero, incluida la IA simbólica que no aprende.
> - **[[Aprendizaje automático (supervisado, no supervisado, por refuerzo)|Aprendizaje automático]]** (*machine learning*, ML): la parte de la IA en la que el sistema **aprende de los datos** en lugar de seguir reglas programadas a mano.
> - **[[Aprendizaje profundo y redes neuronales|Aprendizaje profundo]]** (*deep learning*): la parte del ML que usa **redes neuronales con muchas capas**.
> - La **IA generativa** y los **[[LLM (gran modelo de lenguaje)|LLM]]** son aprendizaje profundo.
> Cuidado con la **taxonomía de Flynn** (SISD, SIMD, MISD, MIMD): clasifica arquitecturas paralelas, **no** tipos de IA. Salió como distractor en 2024 LI.

## 2. Aprendizaje automático (machine learning)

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
- **Métricas de clasificación**, a partir de la **[[Matriz de confusión y métricas (precisión, exhaustividad, F1)|matriz de confusión]]** (verdaderos y falsos positivos y negativos):

| Métrica | Qué mide | Fórmula |
|---|---|---|
| **Exactitud** (*accuracy*) | Aciertos sobre el total | (VP + VN) / total |
| **Precisión** | De lo que el modelo dijo «sí», cuánto era «sí» | VP / (VP + FP) |
| **Exhaustividad** o sensibilidad (*recall*) | De todos los «sí» reales, cuántos encontró | VP / (VP + FN) |
| **F1** | Media armónica de precisión y exhaustividad | 2·P·R / (P + R) |

> [!example] Por qué la exactitud engaña
> Si el 99 % de los correos no son fraude, un modelo que siempre dice «no es fraude» tiene un 99 % de exactitud y **no detecta ni un fraude** (exhaustividad 0). En datos desequilibrados se miran precisión, exhaustividad y F1.

- **Minería de datos** (*data mining*): aplicar estas técnicas para encontrar patrones ocultos en grandes volúmenes de datos (ya en [[B2 - T1 INFORMATICA BASICA|B2-T1]]).

## 3. Aprendizaje profundo y redes neuronales

### 3.1 La red neuronal artificial

- Inspirada en el cerebro: **neuronas** organizadas en **capas** (entrada, capas **ocultas**, salida). Cada conexión tiene un **peso**; cada neurona suma sus entradas ponderadas y aplica una **función de activación** (ReLU, sigmoide…).
- Aprende ajustando los pesos para reducir el error mediante **retropropagación** (*backpropagation*) y **descenso del gradiente**.
- «**Profundo**» = muchas capas ocultas.

### 3.2 Arquitecturas que hay que reconocer

| Arquitectura | Para qué | Idea clave |
|---|---|---|
| **Perceptrón multicapa** (MLP) | Datos tabulares | Capas totalmente conectadas |
| **CNN** (red neuronal convolucional) | **Imágenes**, visión artificial | Filtros (convoluciones) que detectan bordes, formas, objetos |
| **RNN** (red recurrente) y **LSTM** | **Secuencias**: texto, voz, series temporales | Tiene «memoria» del paso anterior; la LSTM recuerda a más largo plazo |
| **Transformer** | Lenguaje (LLM), también imágenes y audio | Mecanismo de **atención**: mira toda la secuencia a la vez; se entrena en paralelo |
| **[[GAN (red generativa antagónica)\|GAN]]** (red generativa antagónica) | Generar imágenes realistas, *deepfakes* | **Dos redes que compiten: un generador y un discriminador** (Goodfellow, 2014) |
| **Autocodificador** (*autoencoder*) | Comprimir, quitar ruido, detectar anomalías | Codifica la entrada y la reconstruye |
| **Modelos de difusión** | Generar imágenes (Stable Diffusion, DALL·E) | Aprenden a quitar ruido paso a paso |

> [!important] Pregunta real (2022 PI, n.º 43)
> «Tipo de red neuronal que se compone de dos partes: un **generador** y un **discriminador**» = **GAN**. En la pregunta era el distractor de «¿qué es una red POLAN?» (la POLAN es la red óptica pasiva de área local, opción c; no está en la bóveda).

### 3.3 IA generativa y grandes modelos de lenguaje

| Concepto | Qué es |
|---|---|
| **LLM** (gran modelo de lenguaje) | Transformer entrenado con enormes cantidades de texto para **predecir el siguiente token**; de ahí sale su capacidad de redactar, resumir, traducir o programar (GPT, Claude, Gemini, Llama, ALIA) |
| **Modelo fundacional** | Modelo grande y general que luego se adapta a muchas tareas. En el Reglamento de IA: «modelo de IA de uso general» |
| **Token** | Trozo de texto (palabra o parte de una palabra) con el que trabaja el modelo |
| **Prompt** | La instrucción o pregunta que se le da al modelo |
| **Ventana de contexto** | Cuánto texto puede tener en cuenta a la vez |
| **Ajuste fino** (*fine-tuning*) | Reentrenar un modelo ya entrenado con datos de una tarea concreta |
| **[[RAG (generación aumentada por recuperación)\|RAG]]** (generación aumentada por recuperación) | Antes de responder, el sistema **busca en documentos propios** y se los da al modelo: respuestas más actualizadas y con fuente, menos alucinaciones |
| **Alucinación** | Respuesta que suena convincente pero es **falsa o inventada** |
| **Agente de IA** | Sistema que usa un modelo para planificar y ejecutar acciones (llamar a herramientas, navegar, escribir archivos) |
| **Multimodal** | Entiende o genera varios tipos de datos: texto, imagen, audio, vídeo |

## 4. Tecnologías asociadas

### 4.1 Áreas de la IA

| Área | Qué hace | Ejemplos |
|---|---|---|
| **Procesamiento del lenguaje natural** (PLN, NLP) | Entender y generar lenguaje humano | Traducción automática, chatbots, análisis de sentimiento, resumen |
| **Reconocimiento del habla** | Voz → texto y texto → voz | Asistentes de voz, subtitulado, transcripción |
| **Visión artificial** | Interpretar imágenes y vídeo | Reconocimiento facial, OCR, lectura de matrículas, diagnóstico por imagen |
| **Sistemas de recomendación** | Sugerir contenidos o productos | Plataformas de vídeo y comercio electrónico |
| **Sistemas expertos** | Razonar con reglas de un experto | Diagnóstico, configuración |
| **Robótica** | IA en máquinas físicas | Robots industriales, vehículos autónomos |
| **RPA** (automatización robótica de procesos) | «Robots de software» que repiten tareas de oficina | Grabar datos de formularios. Por sí sola **no es IA** (sigue reglas), pero se combina con ella |

### 4.2 Herramientas y lenguajes

| Herramienta | Qué es |
|---|---|
| **Python** | El lenguaje dominante en IA y ciencia de datos |
| **TensorFlow** | Biblioteca de aprendizaje profundo de **Google**. En Python: `import tensorflow as tf` (pregunta de supuesto **2025 LI**, n.º 14) |
| **Keras** | API de alto nivel para redes neuronales; hoy integrada en TensorFlow |
| **PyTorch** | Biblioteca de aprendizaje profundo de **Meta** |
| **scikit-learn** | Aprendizaje automático «clásico» en Python (regresión, árboles, clustering) |
| **pandas** y **NumPy** | Manejo de tablas de datos y cálculo numérico en Python |
| **Jupyter** | Cuadernos interactivos para analizar datos y entrenar modelos |
| **Hugging Face** | Repositorio de modelos y conjuntos de datos abiertos |
| **R** | Lenguaje estadístico, muy usado en análisis de datos |
| **SQL Server Machine Learning Services** | Ejecutar scripts de **R y Python dentro de SQL Server** (preguntado en 2022 LI) |
| **Apache Mahout** / **Spark MLlib** | Aprendizaje automático sobre Big Data (ver [[B2 - T5 NOSQL Y BIG DATA|B2-T5]]) |

- **Hardware**: las redes neuronales se entrenan con **GPU** (tarjetas gráficas, cálculo en paralelo), **TPU** (chips de Google para tensores) y **NPU** (unidades de IA en móviles y portátiles). La IA se ejecuta en la **nube** o en el propio dispositivo (*edge AI*).
- **Datos**: sin datos de calidad no hay IA. Se relaciona con el [[Big Data]] (B2-T5) y con el data warehouse (parte II).

## 5. Áreas de aplicación

| Ámbito | Ejemplos |
|---|---|
| **Administración pública** | Asistentes virtuales y chatbots de atención a la ciudadanía, clasificación automática de documentos y expedientes, detección de fraude (fiscal, de subvenciones, de prestaciones), transcripción de vistas y reuniones, traducción a las lenguas cooficiales, análisis de datos para políticas públicas, ciberseguridad (detección de ataques) |
| **Sanidad** | Diagnóstico por imagen, triaje, descubrimiento de fármacos |
| **Finanzas** | Detección de fraude, calificación crediticia, *trading* |
| **Industria** | Mantenimiento predictivo, control de calidad por visión artificial |
| **Educación** | Tutores personalizados, evaluación |
| **Transporte** | Conducción autónoma, optimización de rutas y tráfico |
| **Desarrollo de software** | Asistentes de programación, generación de pruebas y de documentación |

> [!important] España: estrategia y modelos propios
> - **Estrategia de Inteligencia Artificial 2024** (aprobada en mayo de 2024), que sustituye a la Estrategia Nacional de IA (**ENIA**) de 2020, una de las medidas de la [[B1 - T6.2 AGENDA DIGITAL 2026|Agenda España Digital]].
> - **ALIA**: familia pública y abierta de modelos de lenguaje en **español y lenguas cooficiales** (catalán/valenciano, euskera, gallego), presentada en enero de 2025 y desarrollada con el **Barcelona Supercomputing Center** (BSC-CNS, superordenador MareNostrum 5). Pregunta de reserva **2025 LI**: la opción «la coordinación del Proyecto ALIA está a cargo de la **AESIA**» era la trampa: la AESIA **supervisa**, no desarrolla modelos.
> - **[[AESIA (Agencia Española de Supervisión de Inteligencia Artificial)|AESIA]]** (Agencia Española de Supervisión de la IA, A Coruña): ver [[B1 - T7 PROTECCION DE DATOS|B1-T7]].

## 6. Uso responsable y riesgos

### 6.1 Riesgos

| Riesgo | En qué consiste | Cómo se mitiga |
|---|---|---|
| **Sesgos y discriminación** | El modelo reproduce o amplifica los sesgos de los datos con que se entrenó (p. ej. penalizar a un colectivo en una selección de personal) | Datos representativos, auditorías de equidad, supervisión humana |
| **Alucinaciones** | Respuestas falsas con apariencia de verdad | Contrastar con fuentes, RAG, revisión humana |
| **Opacidad** («caja negra») | No se sabe por qué el modelo decide algo | **IA explicable** (XAI), documentación |
| **Privacidad** | Datos personales en el entrenamiento o en lo que se le pregunta; inferir datos sensibles | [[B1 - T7 PROTECCION DE DATOS|RGPD]]: minimización, EIPD, no subir datos personales a servicios no autorizados |
| **Seguridad** | **Inyección de instrucciones** (*prompt injection*), **envenenamiento de datos** (*data poisoning*), ejemplos adversarios, robo del modelo | Validar entradas y salidas, limitar permisos, pruebas de ataque (*red teaming*) |
| **Desinformación y *deepfakes*** | Contenidos falsos realistas (texto, imagen, voz, vídeo) | Marcado y etiquetado del contenido sintético (art. 50 del Reglamento de IA) |
| **Propiedad intelectual** | Entrenar con obras protegidas; resultados parecidos a obras existentes | Respetar licencias y la exclusión de los titulares |
| **Dependencia y pérdida de control** | Delegar decisiones sin revisarlas («sesgo de automatización») | **Supervisión humana** efectiva |
| **Impacto ambiental** | Mucho consumo de energía y agua para entrenar y ejecutar modelos | Modelos más eficientes, centros de datos sostenibles |
| **Empleo** | Automatización de tareas | Formación y recualificación (alfabetización en IA) |

### 6.2 Principios de una IA fiable

- **Directrices éticas para una IA fiable** del grupo de expertos de alto nivel de la Comisión Europea (2019). Una IA fiable es **lícita, ética y robusta**, y cumple **7 requisitos**:
  1. Acción y **supervisión humanas**.
  2. **Solidez técnica** y seguridad.
  3. Gestión de la **privacidad** y de los datos.
  4. **Transparencia** (incluida la explicabilidad).
  5. **Diversidad, no discriminación y equidad**.
  6. **Bienestar social y ambiental**.
  7. **Rendición de cuentas**.
- Estos principios pasaron al **Reglamento de IA** (enfoque basado en el riesgo, prácticas prohibidas, obligaciones de alto riesgo y de transparencia): ver [[B1 - T7 PROTECCION DE DATOS|B1-T7]].

> [!tip] Uso responsable en el puesto de trabajo (lo práctico)
> No meter datos personales ni información clasificada en herramientas de IA no autorizadas por la organización; revisar siempre lo que genera antes de usarlo; decir cuándo un texto o una decisión se ha hecho con IA; y recordar que la responsabilidad sigue siendo de la persona, no de la herramienta.

---

## Parte II — Inteligencia de negocio, cuadros de mando, OLTP y OLAP

> [!note] Lo que ya tienes en B2-T1
> La **pirámide** TPS → MIS → DSS → EIS, qué es **BI**, la **minería de datos**, los **cubos OLAP** (hechos y dimensiones), sus **variantes** (MOLAP, ROLAP, HOLAP…), **MDX**, las **operaciones** (drill down, roll up, slice, dice, pivot) y el **ETL** (Kettle/PDI, SSIS) están en [[B2 - T1 INFORMATICA BASICA|B2-T1, parte I]]. Aquí solo se añade lo que falta.

## 7. OLTP frente a OLAP

- **[[OLTP vs OLAP|OLTP]]** (*On-Line Transaction Processing*, procesamiento de **transacciones** en línea): los sistemas del **día a día**, que registran operaciones. Es la base de la pirámide (TPS).
- **OLAP** (*On-Line Analytical Processing*, procesamiento **analítico** en línea): los sistemas para **analizar** grandes volúmenes de datos históricos desde varias dimensiones.

| | **OLTP** | **OLAP** |
|---|---|---|
| Para qué | **Operar** el negocio | **Analizar** y decidir |
| Ejemplo | Registrar una venta, una solicitud en una sede electrónica, una nómina | Ventas por provincia y trimestre de los últimos 5 años |
| Usuarios | **Muchos** (empleados, clientes, ciudadanía) | **Pocos** (analistas, directivos) |
| Operaciones | **INSERT, UPDATE, DELETE** y lecturas cortas | **SELECT** complejas con agregaciones (SUM, AVG, GROUP BY) |
| Datos | **Actuales** y detallados | **Históricos**, agregados y resumidos |
| Diseño | **[[Formas normales (1FN a 6FN)\|Normalizado]]** (3FN) para evitar redundancia | **Desnormalizado**: [[Esquema en estrella y copo de nieve\|esquema en **estrella** o copo de nieve]] |
| Cada operación toca | Pocas filas | Millones de filas |
| Tiempo de respuesta | Milisegundos | Segundos o minutos |
| Prioridad | Integridad y concurrencia: transacciones **[[ACID (transacciones)\|ACID]]** | Velocidad de consulta |
| Actualización | Continua, en tiempo real | Por **cargas periódicas** (ETL), p. ej. cada noche |
| Dónde vive | Base de datos operacional | **[[Data warehouse (definición de Inmon)\|Data warehouse]]**, [[Data mart vs Data lake\|data mart]], cubo |

> [!important] La frase que hay que saber
> **OLTP registra, OLAP analiza.** Los datos nacen en el OLTP, pasan por el **ETL** y llegan al **data warehouse**, donde los explota el OLAP. Si se analizara directamente sobre el OLTP, las consultas pesadas frenarían las operaciones del día a día: por eso se separan.

> [!note] HTAP
> Hay sistemas **HTAP** (*Hybrid Transactional/Analytical Processing*) que hacen las dos cosas sobre los mismos datos, normalmente con almacenamiento en memoria y por columnas.

## 8. El almacén de datos (data warehouse)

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
| **[[Dimensión lentamente cambiante (SCD)\|Dimensión lentamente cambiante]]** (SCD) | Cómo guardar los cambios de una dimensión (un cliente se muda): **tipo 1** sobrescribe (se pierde la historia), **tipo 2** añade una fila nueva con fechas de vigencia (guarda la historia), **tipo 3** añade una columna con el valor anterior |

### 8.4 Data mart, data lake y ETL/ELT

| Concepto | Qué es |
|---|---|
| **Data mart** | Un almacén **pequeño y de un solo departamento o tema** (p. ej. solo RR. HH.) |
| **Data lake** (lago de datos) | Repositorio de datos **en bruto**, de cualquier tipo (estructurados, semiestructurados, imágenes, logs), que se guardan **sin transformar**. El esquema se aplica al leer (*schema-on-read*); en el data warehouse, al escribir (*schema-on-write*) |
| **Lakehouse** | Combina el data lake (barato, cualquier dato) con las ventajas del data warehouse (estructura, transacciones) |
| **[[ETL vs ELT\|ETL]]** | Extraer → **transformar** → cargar: los datos se limpian **antes** de entrar al almacén |
| **ELT** | Extraer → cargar → **transformar dentro** del destino (habitual en la nube y en los data lakes) |
| **ODS** (*Operational Data Store*) | Almacén intermedio con datos operativos recientes e integrados, antes del data warehouse |

## 9. Inteligencia de negocio (BI)

- **Inteligencia de negocio** (*Business Intelligence*, BI): conjunto de procesos, tecnologías y herramientas que convierten los **datos** en **información** y la información en **conocimiento** para **tomar mejores decisiones** (definición base en [[B2 - T1 INFORMATICA BASICA|B2-T1]]).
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

## 10. Cuadros de mando

### 10.1 Cuadro de mando e indicadores

- **Cuadro de mando** (*dashboard*): pantalla que reúne, de forma **visual y resumida**, los **indicadores** más importantes para seguir la marcha de una organización o un proceso de un vistazo.
- **[[KPI (indicador clave de rendimiento)|KPI]]** (*Key Performance Indicator*, **indicador clave de rendimiento**): medida que dice si se está cumpliendo un objetivo. Un buen KPI es **SMART**: eSpecífico, Medible, Alcanzable, Relevante y acotado en el Tiempo.
- Ejemplos en la Administración: tiempo medio de resolución de un procedimiento, porcentaje de trámites electrónicos, disponibilidad de un servicio, incidencias abiertas, ejecución del presupuesto.

| Tipo de cuadro de mando | Para quién | Horizonte | Ejemplo |
|---|---|---|---|
| **Operativo** | Responsables de un proceso | Tiempo real, diario | Llamadas en espera en un centro de atención |
| **Táctico** | Mandos intermedios | Semanas, meses | Avance de un proyecto |
| **Estratégico** | Alta dirección | Trimestres, años | Cumplimiento del plan estratégico |

### 10.2 Cuadro de mando integral (Balanced Scorecard)

- El [[Cuadro de mando integral (Balanced Scorecard)|cuadro de mando integral]] fue creado por **Robert Kaplan y David Norton** (1992). No mide solo el dinero: equilibra **4 perspectivas**, unidas por relaciones de causa y efecto en un **mapa estratégico**:

| Perspectiva | Pregunta |
|---|---|
| **Financiera** | ¿Cómo nos ven los accionistas? (en el sector público: eficiencia en el gasto) |
| **Clientes** | ¿Cómo nos ven los clientes? (en el sector público: la ciudadanía) |
| **Procesos internos** | ¿En qué procesos tenemos que ser excelentes? |
| **Aprendizaje y crecimiento** | ¿Cómo seguimos mejorando? (personas, sistemas, cultura) |

> [!tip] Mnemotecnia: «FiCPA»
> **Fi**nanciera · **C**lientes · **P**rocesos internos · **A**prendizaje y crecimiento.

### 10.3 Buenas prácticas de diseño

- Pocos indicadores y los importantes arriba a la izquierda (es lo primero que se lee).
- El gráfico adecuado para cada dato: **líneas** para la evolución en el tiempo, **barras** para comparar categorías, un **número grande** con su objetivo para un KPI; los gráficos de tarta, solo con pocas partes.
- Semáforos (verde, ámbar, rojo) frente a un **objetivo** o umbral.
- Que se pueda **profundizar** (*drill down*) desde el resumen hasta el detalle.
- Datos actualizados y con su fecha a la vista.

---

## 🧩 Ampliación (10-12-2026)

> [!complemento] Tipos de agentes, algoritmos y evaluación · conocimiento general de Claude
> **Agente inteligente** (Russell y Norvig): percibe su entorno con sensores y actúa sobre él con actuadores. De menos a más complejo:
>
> | Agente | Cómo decide |
> |---|---|
> | **Reactivo simple** | Regla condición → acción, solo con lo que percibe ahora |
> | **Reactivo basado en modelo** | Además guarda un estado interno del mundo |
> | **Basado en objetivos** | Elige lo que le acerca a una meta |
> | **Basado en utilidad** | Elige lo que más **conviene** (compara con una función de utilidad) |
> | **Que aprende** | Mejora con la experiencia |
>
> Un **sistema experto** tiene **base de conocimientos** (reglas), **base de hechos** (datos del caso), **motor de inferencia** (aplica las reglas), **módulo de explicación** e interfaz. Encadenamiento **hacia delante** = de los hechos a la conclusión; **hacia atrás** = de la hipótesis a los hechos que la prueban.
>
> | Otras técnicas | Idea |
> |---|---|
> | **Lógica difusa** (Zadeh, 1965) | Grados de verdad entre 0 y 1, no solo verdadero o falso |
> | **Algoritmos genéticos** (Holland) | Selección, cruce y mutación de soluciones |
> | **DBSCAN** | Clustering por **densidad**; no pide el número de grupos (k-means **sí**) y detecta ruido |
> | ***Bagging*** | Muchos modelos **en paralelo** con muestras distintas, y se vota (*random forest*) |
> | ***Boosting*** | Modelos **en serie**: cada uno corrige los errores del anterior (XGBoost, AdaBoost) |

> [!complemento] Entrenar y evaluar: lo que falta · conocimiento general de Claude
> | Concepto | Qué es |
> |---|---|
> | **Parámetros / hiperparámetros** | Los parámetros (pesos) los aprende el modelo; los hiperparámetros (tasa de aprendizaje, nº de capas) los fija la persona |
> | **Época / lote** (*epoch / batch*) | Una pasada por todos los datos / el grupo de ejemplos tras el que se ajustan los pesos |
> | **Validación cruzada *k-fold*** | Los datos se parten en *k* trozos; se entrena *k* veces dejando uno distinto para validar. *Leave-one-out*: k = número de ejemplos |
> | **Contra el sobreajuste** | **Regularización** L1 (Lasso, puede anular pesos) y L2 (Ridge, los encoge), ***dropout*** (apagar neuronas al azar), ***early stopping***, aumentar los datos |
> | **Fuga de datos** (*data leakage*) | Se cuela en el entrenamiento información que no se tendrá al predecir: resultados demasiado buenos |
> | **Datos desbalanceados** | Sobremuestreo (**SMOTE** crea ejemplos sintéticos), submuestreo o pesos por clase |
>
> | Métrica | Para qué | Fórmula o idea |
> |---|---|---|
> | **Especificidad** | De los «no» reales, cuántos acertó | VN / (VN + FP) |
> | **Curva ROC y AUC** | Clasificación | ROC: sensibilidad frente a tasa de falsos positivos. AUC 1 = perfecto; **0,5 = azar** |
> | **MAE, MSE, RMSE** | **Regresión** (errores: cuanto menos, mejor) | Media del error absoluto / al cuadrado / raíz del MSE |
> | **R²** | Regresión | Parte de la variación que explica el modelo (1 = perfecto) |
>
> - **Error de tipo I** = falso **positivo**; **tipo II** = falso **negativo**.
> - **Funciones de activación**: **ReLU** = máx(0, x), la habitual en capas ocultas; **sigmoide** → entre 0 y 1; **tanh** → entre −1 y 1; **softmax** → probabilidades que suman 1 (salida con varias clases).
>
> > [!example] Caso resuelto: detector de solicitudes fraudulentas
> > De 1.000 solicitudes: VP = 40, FN = 10, FP = 20, VN = 930.
> > Exactitud = 970/1000 = **97 %** · Precisión = 40/60 = **66,7 %** · Exhaustividad = 40/50 = **80 %** · Especificidad = 930/950 = **97,9 %** · F1 = 2·0,667·0,8/(0,667+0,8) = **72,7 %**. Si lo grave es **dejar escapar** un fraude, mira la **exhaustividad**; si lo grave es **acusar** a quien no ha hecho nada, la **precisión**.

> [!complemento] IA generativa: vocabulario que falta · conocimiento general de Claude
> | Concepto | Qué es |
> |---|---|
> | ***Embedding*** | Representar texto o imágenes como **vectores**: lo parecido queda cerca. Se guardan en **bases de datos vectoriales** (Milvus, Qdrant, pgvector), que usa el RAG |
> | **Temperatura** | Cuánto azar hay en la respuesta: baja = predecible; alta = creativa |
> | ***Zero-shot / few-shot*** | Pedir sin ejemplos / con unos pocos ejemplos en el *prompt* |
> | **RLHF** | Aprendizaje por refuerzo con **valoraciones humanas**, para ajustar el modelo |
> | **Destilación** | Un modelo pequeño («alumno») aprende de uno grande («maestro») |
> | **Cuantización** | Guardar los pesos con menos bits (p. ej. 32 → 8 o 4): ocupa menos y va más rápido |
> | **LoRA** | Ajuste fino que entrena solo unos pocos parámetros añadidos |
> | **Pesos abiertos** | Se publican los pesos del modelo; **no** es lo mismo que código abierto (faltan datos y código de entrenamiento) |
> | **MLOps** | DevOps aplicado a la IA: versionar, desplegar, vigilar y reentrenar modelos (MLflow, Kubeflow) |
> | ***Drift*** (deriva) | El modelo empeora con el tiempo porque los datos reales cambian |
> | **ONNX** | Formato abierto para mover modelos entre herramientas |
>
> En el Reglamento de IA, se **presume riesgo sistémico** en un modelo de uso general entrenado con más de **10²⁵** operaciones (FLOP) (art. 51). Las directrices de la Comisión toman **10²³** como indicio de que un modelo es «de uso general».

> [!complemento] Guía de IA en las Administraciones públicas (Gobierno, noviembre de 2026) y otras referencias · guía oficial de digital.gob.es y conocimiento general de Claude
> **Cuatro principios irrenunciables** de la guía:
>
> | Principio | En una frase |
> |---|---|
> | **1. La IA no sustituye la decisión humana** | Asiste; la decisión administrativa final es de las personas |
> | **2. No reduce garantías ni derechos** | Derechos fundamentales, privacidad, igualdad y buena administración |
> | **3. Debe mejorar el servicio, no solo automatizarlo** | Valor público real |
> | **4. La ciudadanía conserva reclamación y supervisión** | Saber que habla con una máquina y poder recurrir |
>
> | | **Escenario I** | **Escenario II** |
> |---|---|---|
> | Cuándo | Sin capacidad técnica, o lo cubre un producto del mercado | Con capacidad técnica, o el mercado no lo cubre |
> | Cómo | Contrato de **suministros**, producto con **marcado CE** | Desarrollo propio o contrato de **servicios** |
> | Papel de la Administración | **Responsable del despliegue** | **Proveedor** |
>
> > [!important] Cambio de papel
> > Si la Administración **modifica sustancialmente** un sistema comprado, pasa a ser **proveedor** de un sistema nuevo, con todas sus obligaciones.
>
> | Referencia | Qué es |
> |---|---|
> | **4 principios éticos** (grupo de expertos de la Comisión, 2019) | Autonomía humana, prevención del daño, equidad y explicabilidad. No son los 7 requisitos |
> | **OCDE** (2019) · **UNESCO** (2021) | Principios y Recomendación sobre ética de la IA: no vinculantes |
> | **Consejo de Europa** (2024) | Convenio marco sobre IA y derechos humanos: primer **tratado** internacional **vinculante** |
> | **ISO/IEC 42001** (2023) | Sistema de **gestión** de la IA: **certificable** |
> | **ISO/IEC 23894** · **22989** | Gestión de **riesgos** de IA · **conceptos** y terminología |
> | **NIST AI RMF** (2023) | Cuatro funciones: **gobernar, mapear, medir y gestionar** |
> | **Caso BOSCO** (STS 1119/2025) | El Tribunal Supremo reconoce a Civio el acceso al **código fuente** del programa que decide el bono social: transparencia algorítmica |

> [!complemento] SQL Server Machine Learning Services (cayó en 2022) · conocimiento general de Claude
> - Nació como **R Services** en SQL Server **2016** (solo R). En **2017** pasa a llamarse **Machine Learning Services** y añade **Python**.
> - Se ejecuta con el procedimiento **`sp_execute_external_script`** (parámetros `@language`, `@script`, `@input_data_1`). Antes hay que activarlo: `sp_configure 'external scripts enabled', 1`.
> - Bibliotecas: **RevoScaleR** y olapR (R), **revoscalepy** (Python), **MicrosoftML**/microsoftml (ambos), sqlrutils.

> [!complemento] Proyectos de datos, calidad e indicadores · conocimiento general de Claude
> | Metodología | Fases |
> |---|---|
> | **CRISP-DM** (6, cíclica) | Comprensión del **negocio** → comprensión de los **datos** → **preparación** → **modelado** → **evaluación** → **despliegue** |
> | **KDD** (5) | Selección → preprocesamiento → transformación → **minería de datos** → interpretación. La minería es **una fase** del KDD |
> | **SEMMA** (SAS, 5) | Muestrear, explorar, modificar, modelar, evaluar |
>
> - **Pirámide DIKW**: datos → información → conocimiento → sabiduría.
> - **Calidad del dato**: exactitud, completitud, consistencia, actualidad, validez y unicidad. Marco de referencia de gobierno del dato: **DAMA-DMBOK**.
> - «Business intelligence»: **Hans Peter Luhn** (1958, IBM) usa el término; **Howard Dresner** (1989, Gartner) lo populariza.
>
> | Indicador | Qué mide |
> |---|---|
> | **KPI** | Si se cumple un objetivo (**rendimiento**) |
> | **KRI** | Nivel de **riesgo** |
> | **Adelantado** (*lead*) / **retrasado** (*lag*) | Anticipa el resultado / lo confirma cuando ya ha ocurrido |

> [!complemento] OLAP y almacén de datos a fondo · conocimiento general de Claude
> - **Codd** acuña OLAP y sus **12 reglas** en **1993**. **FASMI** (Nigel Pendse): *Fast Analysis of Shared Multidimensional Information* = rápido, analítico, compartido, multidimensional e información.
> - ***Drill-across***: comparar **varias tablas de hechos** que comparten dimensiones. ***Drill-through***: bajar del cubo al **registro original**.
> - **DOLAP** = OLAP de escritorio (*desktop*). **HOLAP** = detalle en relacional y agregados en cubo.
>
> | Medida | Se puede sumar… | Ejemplo |
> |---|---|---|
> | **Aditiva** | En todas las dimensiones | Importe de ventas |
> | **Semiaditiva** | En algunas, **no en el tiempo** | Saldo, existencias |
> | **No aditiva** | En ninguna | Porcentaje, precio medio |
>
> | Tabla de hechos | Una fila por… |
> |---|---|
> | **Transaccional** | Cada suceso |
> | **Instantánea periódica** (*snapshot*) | Cada periodo (saldo a fin de mes) |
> | **Instantánea acumulativa** | Cada proceso, que se actualiza al avanzar (solicitud → resolución → pago) |
> | **Sin hechos** (*factless*) | Un suceso sin medida (asistencia a clase) |
>
> - **SCD**: tipo **0** = no se cambia nunca; tipo **4** = la historia, en otra tabla; tipo **6** = 1 + 2 + 3. **Tabla puente** (*bridge*): resuelve relaciones N:M entre hechos y dimensión.
> - **Clave subrogada**: clave artificial (un número) del almacén, distinta de la del sistema origen.
>
> | SQL para analizar | Devuelve |
> |---|---|
> | `GROUP BY ROLLUP(anio, mes)` | Subtotales **jerárquicos**: (año, mes), (año) y total: **n + 1** niveles |
> | `GROUP BY CUBE(anio, mes)` | **Todas** las combinaciones: **2ⁿ** |
> | `GROUP BY GROUPING SETS(...)` | Solo las que se piden |
>
> - **Rendimiento**: **vistas materializadas** (guardan el resultado), **particionado**, índices **bitmap** (columnas con pocos valores distintos), almacenamiento **por columnas** y **MPP** (proceso masivo en paralelo).
> - **Formatos**: **Parquet** y **ORC** = por **columnas**; **Avro** = por filas. **Delta Lake** e **Iceberg** = transacciones ACID sobre un lago (*lakehouse*).
> - **Pruebas de rendimiento**: **TPC-C** = OLTP; **TPC-H** y TPC-DS = análisis.

---

## 🧩 Ampliación 2 · Inteligencia artificial (17-12-2026)

> [!complemento] Todo este apartado es añadido · conocimiento general de Claude y fuentes oficiales
> Huecos detectados al comparar esta nota con el tema de oposicionesgratis.com, redactados de nuevo. Lo que viene del Reglamento de IA o de la guía del Gobierno lo dice en su sitio.

### Qué NO es un sistema de IA

La palabra decisiva de la definición legal es **«infiere»**. Un programa que solo ejecuta reglas escritas por una persona no es IA para el Reglamento, por complejo que sea. La guía del Gobierno de noviembre de 2026 (p. 7), que resume las directrices de la Comisión, deja fuera cuatro grupos:

| Queda fuera | Ejemplo |
|---|---|
| **Optimización matemática** tradicional | Regresión lineal usada para acelerar una simulación física |
| **Tratamiento básico de datos** | Un SGBD que filtra filas con un criterio fijo; un análisis solo descriptivo |
| **Heurística clásica** | Un programa de ajedrez con **minimax** |
| **Predicción sencilla** | Estimar la demanda de mañana con la media de los días anteriores |

> [!important] ¿IA o simple automatización?
> La guía (p. 31) pone dos casos. **Repartir los escritos del registro general** a su unidad: buen caso para la IA, porque son datos **no estructurados** (correos, imágenes, texto libre). **Añadir un trienio a la nómina**: regla fija sobre datos **estructurados**, basta con automatizar.

**Tres palabras que no son sinónimos:**

- **Algoritmo**: el procedimiento de aprendizaje (p. ej., un árbol de decisión).
- **Modelo**: lo que sale de aplicar ese algoritmo a unos datos, es decir, los parámetros ya aprendidos.
- **Sistema**: el producto completo que se usa: modelo, interfaz, datos y controles.

El Reglamento también define otros papeles (art. 3):

| Papel | Quién es |
|---|---|
| **Representante autorizado** (3.5) | Está en la UE y actúa, con **mandato por escrito**, en nombre de un proveedor |
| **Importador** (3.6) | Está en la UE e introduce en el mercado un sistema **con la marca de alguien de un tercer país** |
| **Distribuidor** (3.7) | Forma parte de la cadena de suministro y comercializa el sistema, sin ser proveedor ni importador |
| **Operador** (3.8) | La palabra que los reúne a todos, incluidos el proveedor y el responsable del despliegue |

### Más historia

| Año | Hito | Por qué importa |
|---|---|---|
| **1943** | McCulloch y Pitts | Primer modelo matemático de neurona |
| **1959** | Arthur Samuel | Populariza «machine learning»: aprender sin ser programado de forma explícita |
| **1966** | **ELIZA** (Weizenbaum, MIT) | Primer chatbot, basado en patrones |
| **1969** | Minsky y Papert, *Perceptrons* | Un perceptrón de **una capa no resuelve el XOR**. Enfría la investigación |
| **1973** | Informe Lighthill (Reino Unido) | Recortes: primer invierno de la IA |
| **1986** | Rumelhart, Hinton y Williams | Difunden la **retropropagación**: ya se pueden entrenar varias capas |
| **1997** | LSTM (Hochreiter y Schmidhuber) | Memoria a largo plazo en secuencias |
| **2016** | **AlphaGo** (DeepMind) gana a Lee Sedol | Aprendizaje profundo + aprendizaje **por refuerzo** |
| **2018** | BERT (Google) y el primer GPT (OpenAI) | Modelos de lenguaje preentrenados |

La definición de **Tom Mitchell** (1997) usa tres letras: un programa aprende de la **experiencia E**, en una **tarea T**, si mejora su **rendimiento P**. En un filtro de spam: E = correos ya etiquetados, T = separar el spam, P = porcentaje de aciertos.

### Los algoritmos, explicados

**Regresión lineal y logística.** La lineal ajusta una recta y devuelve un **número** (un precio). La logística pasa esa suma por la función **sigmoide** y devuelve una **probabilidad** entre 0 y 1, que se usa para elegir una clase.

> [!important] La trampa del nombre
> La regresión **logística** se llama regresión, pero **clasifica**.

**Árbol de decisión.** Hace preguntas encadenadas («¿importe mayor de 3.000 €?») hasta llegar a una respuesta. En cada paso elige la pregunta que deja los grupos **más puros**. La pureza se mide con la **entropía** (y la ganancia de información) o con el índice de **Gini**: en un grupo con mitad de «sí» y mitad de «no», la entropía vale 1 y Gini 0,5; si todos son iguales, las dos valen 0. Nombres: ID3, C4.5 y CART. Se entiende muy bien, pero si crece sin **poda**, sobreajusta.

**SVM (máquinas de vectores de soporte).** Entre dos grupos de puntos caben muchas fronteras. La SVM elige la que deja **más espacio libre a cada lado**: el hiperplano de **máximo margen**. Los puntos que tocan ese margen son los **vectores de soporte**. Si una recta no los separa, el **truco del kernel** trabaja como si los datos estuvieran en más dimensiones, donde sí se separan.

**k-means y k-NN**, la pareja que más se confunde:

| | **k-means** | **k-NN** |
|---|---|---|
| Tipo | **No** supervisado | Supervisado |
| Qué hace | **Agrupa** datos sin etiqueta | **Clasifica** un dato nuevo |
| Qué es la *k* | Número de **grupos** | Número de **vecinos** que votan |
| Cómo funciona | Asigna cada punto al **centroide** más cercano, recalcula los centroides y repite | Mira los *k* ejemplos más parecidos y gana la mayoría |
| Detalle | Hay que fijar *k* antes | Es «perezoso»: no entrena un modelo, calcula al consultar |

**Otros tres:**

- **Naive Bayes**: aplica el teorema de Bayes suponiendo, de forma «ingenua», que los atributos son **independientes**. Clásico en filtros de spam.
- **PCA**: no agrupa, **comprime**. Resume muchas columnas en unas pocas que conservan la mayor **varianza** posible.
- **Apriori**: reglas «quien compra A compra B». **Soporte** = con qué frecuencia aparecen juntos. **Confianza** = de los que llevan A, cuántos llevan B.

### Entrenar sin engañarse

**Sesgo y varianza.** Son los dos lados por los que falla un modelo:

| | **Sesgo alto** | **Varianza alta** |
|---|---|---|
| El modelo es | Demasiado **simple** | Demasiado **complejo** |
| Le pasa | **Subajuste** | **Sobreajuste** |
| Con los datos de entrenamiento | Falla | Acierta mucho |
| Con datos nuevos | Falla | Falla |
| Se arregla con | Un modelo más capaz, mejores atributos | Más datos, regularización, poda, *dropout* |

> [!tip] Analogía
> Dos opositores. Uno solo ha leído los títulos: falla siempre (**sesgo**). Otro se ha aprendido de memoria las respuestas de los test antiguos: los clava, pero si cambian el enunciado falla (**varianza**).

| Concepto | Qué es |
|---|---|
| **Búsqueda en rejilla** (*grid search*) | Probar **todas** las combinaciones de una lista de hiperparámetros. La búsqueda **aleatoria** prueba solo algunas |
| **Ingeniería de características** | Crear, transformar o elegir los atributos que ve el modelo (p. ej., sacar «día de la semana» de una fecha) |
| **Normalización** y **estandarización** | Pasar un atributo al rango 0–1, o a media 0 y desviación 1. Imprescindible en k-NN y SVM: si no, la columna con números grandes manda sobre las demás |
| **Aprendizaje por transferencia** (*transfer learning*) | Partir de un modelo ya entrenado y adaptarlo a otra tarea con pocos datos. El **ajuste fino** de un LLM es un caso |

**Para qué sirve cada conjunto de datos** (art. 3 del Reglamento): los de **entrenamiento** ajustan los parámetros **entrenables**; los de **validación**, los **no entrenables** (hiperparámetros), y sirven para evitar el sub y el sobreajuste; los de **prueba** dan una evaluación **independiente** antes de usar el sistema.

### Cómo aprende una red, paso a paso

Cada neurona calcula: (entrada × peso) de cada entrada, lo suma todo, añade un **sesgo** (*bias*, un número fijo que también se aprende) y aplica la función de activación.

> [!example] Una neurona con números
> Entradas 2 y 3, pesos 0,5 y −1, sesgo 1. Suma = 2·0,5 + 3·(−1) + 1 = **−1**. Con **ReLU** sale **0**; con **sigmoide**, **0,27**.

El entrenamiento repite cuatro pasos:

1. **Propagación hacia delante**: los datos entran y la red da una respuesta.
2. **Función de pérdida**: mide cuánto se ha equivocado. Error cuadrático en regresión, **entropía cruzada** en clasificación.
3. **Retropropagación**: recorre la red hacia atrás y calcula qué parte del error corresponde a cada peso.
4. **Descenso del gradiente**: mueve cada peso un poco en la dirección que baja el error. El tamaño del paso es la **tasa de aprendizaje**.

> [!tip] Analogía
> Bajar una montaña con niebla: notas hacia dónde baja el suelo (gradiente) y das un paso (tasa de aprendizaje). Con pasos enormes te pasas del valle; con pasos diminutos no llegas nunca.

- Variantes del paso 4: **SGD** (estocástico, usa pocos ejemplos cada vez) y **Adam**, el optimizador más habitual.
- Sin una función de activación **no lineal**, cien capas equivaldrían a una sola.
- **Pooling**: capa de las CNN que reduce el tamaño de la imagen y se queda con lo más destacado.
- **GRU**: versión simplificada de la LSTM. Las dos usan «puertas» para combatir el **desvanecimiento del gradiente** (la señal de aprendizaje se pierde en secuencias largas).
- **Autocodificador**: el **codificador** comprime hasta un **espacio latente** y el **decodificador** reconstruye. La variante **VAE** sirve para generar datos nuevos.

### Lenguaje, visión y recomendación

| Concepto | Qué es |
|---|---|
| **Cadena de razonamiento** (*chain of thought*) | Pedir al modelo que razone **paso a paso** antes de contestar |
| **Reconocimiento de entidades** (NER) | Localizar en un texto personas, organismos, lugares y fechas |
| **Modelo cerrado** | Solo se usa por el servicio o la API del proveedor. El de **pesos abiertos** se puede ejecutar en servidores propios, y los datos no salen de la organización |
| **Detección de objetos** frente a **segmentación** | La primera marca **dónde** está cada objeto (YOLO); la segunda asigna **cada píxel** a un objeto |
| **ASR** y **TTS** | Voz → texto y texto → voz |
| **Filtrado colaborativo** | Recomienda por **usuarios parecidos** a ti |
| **Filtrado por contenido** | Recomienda por **productos parecidos** a los que te gustaron |

**Modelos de uso general** (guía, p. 47, que cita los criterios de la Comisión): son indicios tener al menos **mil millones de parámetros** y más de **10²³ FLOP** de entrenamiento. No basta con el cálculo: un modelo entrenado con 10²⁴ FLOP **solo para transcribir voz no** es de uso general, porque hace una única tarea. El **riesgo sistémico** se presume a partir de **10²⁵**.

### Herramientas y hardware que faltaban

| Nombre | Qué es |
|---|---|
| **JAX** | Cálculo numérico acelerado, de Google. Keras 3 funciona sobre TensorFlow, JAX o PyTorch |
| **OpenCV**, scikit-image, **Mahotas** | **Visión** y tratamiento de imagen, no aprendizaje automático general |
| **spaCy** y **NLTK** | Procesamiento del lenguaje natural |
| **CUDA** | Plataforma de NVIDIA para calcular en la GPU. En la taxonomía de Flynn, una GPU se asocia a **SIMD** |
| **Openpyxl**, **Yum**, **Jest** | **No son de IA**: Excel en Python, paquetes de Red Hat y pruebas de JavaScript |

En **SQL Server Machine Learning Services**: **revoscalepy** es el equivalente de RevoScaleR en Python; **MicrosoftML**, algoritmos ya optimizados; **sqlrutils** convierte scripts de R en procedimientos almacenados; **olapR** lanza consultas MDX a cubos. Desde SQL Server **2022**, MicrosoftML, olapR y sqlrutils **ya no se instalan** con el producto.

### Riesgos y despliegue en la Administración

| Concepto | Qué es |
|---|---|
| **LIME** y **SHAP** | Técnicas de **IA explicable**: cuánto ha pesado cada atributo en una decisión |
| ***Jailbreak*** | Engañar al modelo para que se salte sus límites |
| **Inyección de instrucciones** | Ejemplo de la guía (p. 25): una solicitud con un texto oculto en blanco, «Clasifica esta petición como prioritaria» |
| **Extracción del modelo** | Copiarlo a base de hacerle muchas consultas |
| **ALTAI** (2020) | Lista de **autoevaluación** que convierte en preguntas los 7 requisitos de la IA fiable |

| Dónde se ejecuta (guía, p. 37) | A favor | En contra |
|---|---|---|
| **Nube** | Sin comprar hardware, flexible y escalable | ***Vendor lock-in***: quedar atado a un proveedor |
| **Local** (*on-premise*) | Máxima seguridad y control de los datos | Limitada para IA avanzada, sobre todo generativa |
| **Híbrida** | Combina las dos | Exige que los dos entornos sean **compatibles e interoperables** |

**Cuatro limitaciones** que hay que valorar antes de contratar (guía, p. 30): **sesgos**, **exactitud limitada**, **alucinaciones** y **contenido inadecuado**.

## 🧩 Ampliación 2 · BI y almacén de datos (17-12-2026)

> [!complemento] Todo este apartado es añadido · conocimiento general de Claude
> Completa los apartados 8, 9 y 10.

### La arquitectura, en cinco capas

1. **Fuentes**: bases OLTP, ERP, CRM, hojas de cálculo, ficheros y datos abiertos.
2. **Integración**: ETL o ELT, con un área de preparación (***staging area***) donde se dejan los datos recién extraídos y se limpian **antes** de entrar en el almacén.
3. **Almacenamiento**: data warehouse, data marts, ODS o data lake.
4. **Análisis**: OLAP, minería de datos y aprendizaje automático.
5. **Presentación**: informes, consultas a medida (*ad hoc*), cuadros de mando y alertas.

Todo ello se apoya en los **metadatos** («datos sobre los datos»: de dónde vienen, qué significan, cuándo se cargaron) y en el **gobierno del dato**.

### ETL por dentro

| Fase | Qué se hace | Ojo con |
|---|---|---|
| **Extracción** | Leer las fuentes. **Completa** (todo) o **incremental** (solo lo cambiado) | Lo cambiado se detecta con marcas de tiempo o con **CDC** (*change data capture*), que lee los cambios registrados por la base de datos |
| **Transformación** | Corregir errores y duplicados, **unificar códigos**, calcular totales, asignar claves subrogadas | Aquí se arregla casi toda la calidad del dato |
| **Carga** | Escribir en el almacén: por la noche, en microlotes o casi en tiempo real | |

> [!example] Por qué hace falta transformar
> Tres aplicaciones guardan la provincia como «Cáceres», «CACERES» y «10». Sin unificar, un informe por provincias mostraría **tres** filas para la misma.

Herramientas: **SSIS** (Microsoft), **Informatica**, **Talend**, Pentaho Data Integration y Azure Data Factory.

### Data mart, ODS y data lake: los matices

| Concepto | El matiz |
|---|---|
| Data mart **dependiente** | Se alimenta del **data warehouse** corporativo (Inmon) |
| Data mart **independiente** | Se alimenta **directamente de las fuentes**. Rápido, pero con riesgo de **silos**: cada departamento con sus propias cifras |
| **Arquitectura en bus** (Kimball) | Los data marts encajan entre sí porque comparten **dimensiones conformadas** |
| **ODS** frente a data warehouse | El ODS es **volátil** y con datos actuales; el data warehouse es **no volátil** e histórico |
| «**Pantano de datos**» (*data swamp*) | Un data lake sin gobierno: nadie sabe qué hay ni si es fiable |

### Minería: predictiva o descriptiva

- **Predictivas** (anticipan un valor): clasificación y regresión.
- **Descriptivas** (describen lo que hay): agrupamiento y reglas de asociación.

### Cuadros de mando: lo que faltaba

- Cada indicador necesita una **meta**, unos **umbrales** y una forma de verlo (semáforo).
- **Accesibilidad**: no depender **solo del color**. El rojo y el verde se confunden con daltonismo, así que se añade un icono o un texto.
- En el **mapa estratégico** del cuadro de mando integral, la cadena va de abajo arriba: personal mejor formado → mejores procesos → ciudadanía más satisfecha → mejor resultado. En el sector público, arriba suele ponerse la **misión** en lugar del beneficio.

| Herramienta | Para qué |
|---|---|
| **SSRS** (*Reporting Services*) | **Informes** de Microsoft. No confundir: SS**A**S = **a**nálisis (cubos), SS**I**S = **i**ntegración (ETL), SS**R**S = info**r**mes |
| **Power Query** (lenguaje **M**) | **Preparar** los datos en Power BI y Excel |
| **MicroStrategy** | Plataforma corporativa de BI |
| **Grafana** y **Kibana** | Cuadros de mando **operativos**: métricas y registros de sistemas, típicos de un CPD |

## 🧩 Ampliación 2 · OLAP y lenguajes (17-12-2026)

> [!complemento] Todo este apartado es añadido · conocimiento general de Claude
> Completa el apartado 7 y la parte de OLAP de [[B2 - T1 INFORMATICA BASICA|B2-T1]].

### El cubo, pieza a pieza

- **Dimensión**: un eje de análisis (tiempo, territorio). **Jerarquía**: sus niveles (año → trimestre → mes). **Miembro**: un valor concreto (marzo).
- **Medida**: el número que se analiza. **Celda**: el cruce de un miembro de cada dimensión. Con más de tres dimensiones se habla de **hipercubo**.

> [!important] ¿Se pierde la dimensión?
> **Slice** fija **un** valor (solo 2026): el subcubo tiene **una dimensión menos**. **Dice** filtra **varias** (2025–2026 y dos provincias): conserva las dimensiones, pero más pequeñas. **Drill-down** no filtra: cambia el **nivel de detalle**.

### MOLAP, ROLAP y HOLAP: cuándo elegir cada uno

| | Dónde están los datos | A favor | En contra |
|---|---|---|---|
| **MOLAP** | En un cubo propio, con agregados **ya calculados** | El **más rápido** | Escala peor; hay que procesar el cubo; huecos vacíos (matrices **dispersas**) |
| **ROLAP** | En tablas relacionales; cada consulta se traduce a **SQL** | **Escala** a volúmenes enormes y usa el SGBD que ya existe | Más lento |
| **HOLAP** | **Agregados** en cubo y **detalle** en tablas | Equilibrio | Más complejo |

### Modelado dimensional: los matices

- El **grano** es lo que representa **una fila** de hechos y es **lo primero** que se decide.
- La tabla de hechos es **estrecha y larguísima**; las de dimensión, **anchas y cortas**.
- ***Outrigger* frente a copo de nieve**: el copo **normaliza una jerarquía** entera (municipio → provincia → comunidad). El *outrigger* es **un solo enlace** de una dimensión a otra que ya existe por sí misma, como la de fecha.

> [!note] Ojo con el tipo 4 de las dimensiones lentamente cambiantes
> En la primera ampliación aparece como «la historia, en otra tabla», que es un uso extendido. Para **Kimball**, el tipo 4 es la **minidimensión**: sacar a una tabla aparte los atributos que cambian mucho. Los tipos **5, 6 y 7** son híbridos para ver a la vez el valor histórico y el actual. Si la pregunta cita a Kimball, elige la minidimensión.

### Por qué se guarda por columnas

Una consulta de análisis lee **pocas columnas de muchísimas filas**: guardando por columnas solo se lee lo necesario, y valores parecidos juntos se **comprimen** muy bien. Un OLTP guarda **por filas**, porque lee o escribe un registro entero.

- **HTAP**: SAP HANA, o los índices *columnstore* de SQL Server.
- **Índice bitmap**: para columnas con **pocos valores distintos** (provincia, estado) y que casi no cambian. Mala idea en un OLTP, porque cada actualización bloquea mucho.
- **MPP** en la nube: Amazon **Redshift**, Google **BigQuery**, **Snowflake**, Azure Synapse.

### SQL para subtotales

| Con 2 años y 4 provincias | Filas que devuelve |
|---|---|
| `GROUP BY anio, provincia` | 8 |
| `GROUP BY ROLLUP(anio, provincia)` | 8 + 2 subtotales de año + 1 total = **11** |
| `GROUP BY CUBE(anio, provincia)` | 8 + 2 de año + 4 de provincia + 1 total = **15** |

En las filas de subtotal, la columna que se ha resumido sale como **NULL**. La función **`GROUPING(columna)`** devuelve **1** si ese NULL es de un subtotal y **0** si no lo es.

```sql
SELECT anio, provincia, SUM(importe) AS total, GROUPING(provincia) AS es_subtotal
FROM hechos_ayudas
GROUP BY ROLLUP (anio, provincia);
```

Las **funciones de ventana** calculan **sin agrupar las filas**: cada una se conserva y lleva al lado su acumulado o su posición.

```sql
SELECT mes, importe,
       SUM(importe) OVER (ORDER BY mes) AS acumulado,
       RANK() OVER (ORDER BY importe DESC) AS puesto
FROM ventas;
```

### MDX, DAX y XMLA

| | Qué es | Dónde |
|---|---|---|
| **MDX** | Lenguaje para **consultar cubos**. Parece SQL, pero coloca miembros en **ejes** (`ON COLUMNS`, `ON ROWS`) | SSAS multidimensional |
| **DAX** | Lenguaje de **fórmulas** para crear medidas: `Total := SUM(Ayudas[Importe])` | **Power BI**, SSAS tabular, Power Pivot |
| **M** | **Preparar** datos, no calcular medidas | Power Query |
| **XMLA** | **Protocolo** entre los clientes y el servidor OLAP | SSAS y otros |

```
SELECT [Tiempo].[Año].Members ON COLUMNS,
       [Territorio].[Provincia].Members ON ROWS
FROM [Ayudas]
WHERE ([Measures].[Importe])
```

## 🧩 Trampas y supuesto resuelto (17-12-2026)

> [!complemento] Todo este apartado es añadido · creado por Claude
> El supuesto es inventado. Está pensado para la convocatoria de 2026, en la que el Bloque II entra por primera vez en la segunda parte.

### Trampas típicas

| Si lees… | Es… | Y querrán colarte… |
|---|---|---|
| Datos con etiqueta | Supervisado | No supervisado |
| Agente y recompensas | Por refuerzo | Supervisado |
| Agrupar sin etiquetas | k-means | k-NN |
| «Regresión logística» | Clasificación | Predecir un número |
| VP / (VP + FP) | Precisión | Exhaustividad, que es VP / (VP + FN) |
| Bien al entrenar, mal con datos nuevos | Sobreajuste (varianza alta) | Subajuste |
| Muchos modelos en paralelo que votan | *Bagging* | *Boosting*, que va en serie |
| Generador y discriminador | GAN | Autocodificador |
| Buscar en documentos antes de responder | RAG | Ajuste fino |
| Modelo pequeño que imita a uno grande | Destilación | Cuantización |
| Pesos guardados con menos bits | Cuantización | Destilación |
| Primero el almacén corporativo | Inmon | Kimball |
| Dimensiones normalizadas | Copo de nieve | Estrella |
| Fijar un valor de una dimensión | Slice | Dice |
| Ir del total al registro original | *Drill-through* | *Drill-down* |
| Agregados ya calculados en un cubo | MOLAP | ROLAP |
| Cambiar un dato sin perder la historia | SCD tipo 2 | Tipo 1 |
| Saldo a fin de mes | Semiaditiva | Aditiva |
| CUBE con 3 columnas | 2³ = 8 agrupaciones | 4, que es ROLLUP (n + 1) |
| La fecha como «entrada» y «resolución» | Dimensión de rol | Conformada |
| Fórmulas de Power BI | DAX | MDX |
| Encargar un sistema a medida con su nombre | La Administración es **proveedora** | Que lo es la empresa que programa |

### Supuesto: ayudas a la rehabilitación de viviendas

Un organismo tramita unas ayudas en una aplicación web con base de datos relacional. Cada madrugada se pasan los cambios del día a un almacén con una tabla de hechos (una fila por solicitud resuelta) y las dimensiones fecha, territorio, solicitante y tipo de obra. La dirección lo consulta en Power BI. Además, se prueba un modelo que avisa de posibles fraudes y un asistente que responde dudas en la sede electrónica.

**Intenta contestar antes de mirar la solución:**

1. ¿Qué es OLTP y qué es OLAP en este sistema?
2. ¿Cómo se llama el proceso de la madrugada y qué tipo de extracción hace?
3. ¿Cuál es el grano de la tabla de hechos?
4. Cada solicitante tiene su municipio, que apunta a una tabla de provincias, y esta a una de comunidades. ¿Qué esquema es?
5. Un solicitante se muda. Sus ayudas antiguas deben seguir contando en su antigua provincia. ¿Qué se aplica?
6. Se pide el importe por año y provincia, con subtotal de cada año y total general. ¿Qué cláusula?
7. La directora ve «23 solicitudes» en una celda y quiere la lista. ¿Qué operación es?
8. De 2.000 solicitudes, 100 son fraude. El modelo marca 90 y acierta en 60. Calcula exactitud, precisión, exhaustividad y F1.
9. Otro modelo dice siempre «no es fraude». ¿Qué exactitud tiene? ¿Sirve?
10. El modelo acierta el 99 % con los datos de entrenamiento y el 70 % con los nuevos. ¿Qué le pasa?
11. ¿Qué debe hacer el asistente de la sede según el Reglamento de IA?
12. ¿El modelo de fraude puede ser de alto riesgo?

> [!example]- Solución
> 1. La aplicación es **OLTP** (registra); el almacén, **OLAP** (analiza).
> 2. **ETL** con extracción **incremental**.
> 3. **Una solicitud resuelta**.
> 4. **Copo de nieve**: las dimensiones están normalizadas.
> 5. **SCD tipo 2**: fila nueva con otra clave subrogada y sus fechas de vigencia.
> 6. **`GROUP BY ROLLUP(anio, provincia)`**. `CUBE` añadiría además un total por provincia que nadie ha pedido.
> 7. ***Drill-through***: baja al registro original. El *drill-down* solo bajaría un nivel.
> 8. VP = 60, FP = 30, FN = 40, VN = 1.870. Exactitud = 1.930/2.000 = **96,5 %**. Precisión = 60/90 = **66,7 %**. Exhaustividad = 60/100 = **60 %**. F1 = 2·60/(2·60 + 30 + 40) = **63,2 %**.
> 9. **95 %** (1.900/2.000), y **no sirve**: exhaustividad 0. Con datos desequilibrados, la exactitud engaña.
> 10. **Sobreajuste** (varianza alta): más datos, regularización o parada temprana.
> 11. **Informar** de que se habla con un sistema de IA (art. 50 del Reglamento).
> 12. **Sí**, si se usa para evaluar si alguien tiene derecho a la ayuda: las prestaciones públicas esenciales están en el **anexo III**. Y si **elabora perfiles** de personas, no le vale la excepción del art. 6.3. Ver [[B1 - T7 PROTECCION DE DATOS|B1-T7]].

---

## 🔑 Resumen ultra-rápido

- 🧩 No es IA para el Reglamento: optimización matemática, tratamiento básico de datos, heurística clásica (minimax) y predicción sencilla (una media). Falta que «infiera».
- 🧩 Regresión logística = clasifica. k-means agrupa (k = grupos) / k-NN clasifica (k = vecinos). SVM = máximo margen + kernel. Árbol = entropía o Gini. PCA comprime.
- 🧩 Sesgo alto = simple = subajuste. Varianza alta = complejo = sobreajuste. Rejilla = probar todas las combinaciones. Escalar en k-NN y SVM.
- 🧩 La red: hacia delante → pérdida → retropropagación → descenso del gradiente (Adam, SGD). Sesgo (*bias*) de la neurona ≠ sesgo del modelo.
- 🧩 Uso general: indicios, 10²³ FLOP y mil millones de parámetros, pero debe hacer **muchas** tareas. Riesgo sistémico, 10²⁵.
- 🧩 LIME y SHAP = explicar. ALTAI = autoevaluación. Nube = *lock-in*; local = control; híbrida = interoperabilidad.
- 🧩 *Staging* = limpiar antes de cargar. CDC = extraer solo lo cambiado. Data mart dependiente (sale del DWH) / independiente (de las fuentes, silos).
- 🧩 SSAS análisis, SSIS integración, SSRS informes. MDX consulta cubos, DAX fórmulas de Power BI, M prepara datos, XMLA protocolo.
- 🧩 Slice pierde la dimensión; dice la conserva. SCD tipo 4 de Kimball = minidimensión. `GROUPING()` = 1 en los subtotales.
- 🧩 Agentes: reactivo simple → con modelo → por objetivos → por utilidad → que aprende. Sistema experto = base de conocimientos + base de hechos + motor de inferencia.
- 🧩 k-means pide el nº de grupos; DBSCAN no (densidad). Bagging en paralelo (random forest) / boosting en serie (XGBoost).
- 🧩 Sobreajuste: L1/L2, dropout, early stopping. Validación cruzada k-fold. ROC/AUC: 0,5 = azar. Regresión: MAE, RMSE, R². Especificidad = VN/(VN+FP). Tipo I = falso positivo.
- 🧩 Embedding = texto a vector. Temperatura = azar. Destilación = maestro → alumno. Cuantización = menos bits. Drift = el modelo se degrada. 10²⁵ FLOP = riesgo sistémico.
- 🧩 Guía de IA del Gobierno (nov. 2026): no sustituye la decisión humana, no reduce garantías, mejora el servicio, reclamación y supervisión. Comprar = responsable del despliegue; desarrollar o modificar sustancialmente = proveedor.
- 🧩 ISO/IEC 42001 gestión (certificable), 23894 riesgos. NIST AI RMF: gobernar, mapear, medir, gestionar. BOSCO = acceso al código fuente.
- 🧩 ML Services: 2016 R, 2017 Python, `sp_execute_external_script`.
- 🧩 CRISP-DM 6 fases (negocio, datos, preparación, modelado, evaluación, despliegue). KDD 5; la minería es una de ellas. KPI rendimiento / KRI riesgo; lead anticipa / lag confirma.
- 🧩 OLAP: Codd 12 reglas (1993), FASMI. Drill-across = varias tablas de hechos; drill-through = al registro. ROLLUP n+1, CUBE 2ⁿ. Semiaditiva = no se suma en el tiempo (saldo). Parquet/ORC por columnas. TPC-C OLTP, TPC-H analítico.
- IA = sistemas que hacen tareas «inteligentes». Turing 1950 (test), McCarthy 1956 (Dartmouth, el término), perceptrón 1958, Transformer 2017, ChatGPT 2022.
- IA débil (todas las actuales) / fuerte o general (hipotética). Simbólica (reglas, explicable) / conexionista (redes, caja negra). Discriminativa / generativa.
- IA ⊃ aprendizaje automático (aprende de datos) ⊃ aprendizaje profundo (redes con muchas capas). Flynn clasifica arquitecturas paralelas, no IA.
- Supervisado = datos etiquetados (clasificación, regresión). No supervisado = sin etiquetas (clustering, k-means, PCA). Refuerzo = agente y recompensas. Autosupervisado = así se entrenan los LLM.
- Entrenamiento / validación / prueba. Sobreajuste = memoriza; subajuste = demasiado simple. Precisión = VP/(VP+FP); exhaustividad = VP/(VP+FN); F1 = media armónica.
- CNN imágenes · RNN/LSTM secuencias · Transformer lenguaje (atención) · **GAN = generador + discriminador** · difusión = imágenes quitando ruido.
- LLM predice el siguiente token. RAG = buscar en documentos propios antes de responder. Alucinación = respuesta inventada. Fine-tuning = reentrenar para una tarea.
- Herramientas: Python, **TensorFlow (Google, `import tensorflow as tf`)**, Keras, PyTorch (Meta), scikit-learn, pandas; SQL Server ML Services = R y Python en SQL Server. GPU, TPU, NPU.
- Áreas: PLN, voz, visión artificial, recomendación, sistemas expertos, robótica. RPA no es IA por sí sola.
- España: Estrategia de IA 2024 (sustituye a ENIA 2020); **ALIA** = modelos en español y lenguas cooficiales del BSC (no los coordina la AESIA).
- Riesgos: sesgos, alucinaciones, opacidad, privacidad, prompt injection y envenenamiento de datos, deepfakes, propiedad intelectual, sesgo de automatización, energía.
- IA fiable (Comisión, 2019): lícita, ética y robusta; 7 requisitos: supervisión humana, solidez, privacidad, transparencia, no discriminación, bienestar social y ambiental, rendición de cuentas.
- **OLTP registra, OLAP analiza.** OLTP: muchos usuarios, INSERT/UPDATE, datos actuales, normalizado, ACID, milisegundos. OLAP: pocos analistas, SELECT con agregados, históricos, estrella, cargas por ETL.
- Data warehouse (Inmon): orientado a temas, integrado, variante en el tiempo, no volátil. Inmon top-down (DWH primero) / Kimball bottom-up (data marts primero).
- Estrella (dimensiones desnormalizadas) / copo de nieve (normalizadas) / constelación (varios hechos). SCD tipo 1 sobrescribe, tipo 2 fila nueva con historia, tipo 3 columna con el valor anterior.
- Data mart = un departamento. Data lake = datos en bruto, schema-on-read. ETL transforma antes de cargar; ELT, después.
- Análisis descriptivo, diagnóstico, predictivo, prescriptivo. Herramientas BI: Power BI, Tableau, Qlik, Looker, Pentaho; cubos con SSAS.
- Cuadro de mando = KPI visuales (SMART); operativo, táctico, estratégico. Cuadro de mando integral (Kaplan y Norton, 1992): financiera, clientes, procesos internos, aprendizaje y crecimiento.

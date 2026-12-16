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

## 🔑 Resumen ultra-rápido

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

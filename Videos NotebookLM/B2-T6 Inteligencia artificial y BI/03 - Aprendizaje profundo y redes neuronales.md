# Aprendizaje profundo y redes neuronales

> Tema 6 del Bloque II del temario de TAI (Técnico Auxiliar de Informática), Parte I — Inteligencia artificial. Apartado 3 de 10.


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
| **GAN** (red generativa antagónica) | Generar imágenes realistas, *deepfakes* | **Dos redes que compiten: un generador y un discriminador** (Goodfellow, 2014) |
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
| **RAG** (generación aumentada por recuperación) | Antes de responder, el sistema **busca en documentos propios** y se los da al modelo: respuestas más actualizadas y con fuente, menos alucinaciones |
| **Alucinación** | Respuesta que suena convincente pero es **falsa o inventada** |
| **Agente de IA** | Sistema que usa un modelo para planificar y ejecutar acciones (llamar a herramientas, navegar, escribir archivos) |
| **Multimodal** | Entiende o genera varios tipos de datos: texto, imagen, audio, vídeo |
